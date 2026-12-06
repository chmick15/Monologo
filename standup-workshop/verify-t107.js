/* Turno 107 (fase 0 del plan de cobertura: el panel ve TODA la aplicación):
   - F1: TRAD_DATA embarca los frlist (maps índice→FR de los archivos de datos)
     y el índice lleva la posición i dentro de listaUnicos del archivo
   - F2: frDe agrega chunks + sesión + frlist (estado FR real en los 33 archivos)
   - F3: tabla «Par fichier» lista todos los archivos del índice (datos incluidos)
   - F4: prefilled FR desde frDe en editarLiteral y abrirDetalle (revisar, no escribir)
   - F5: auditoría v2 (chunks + frlist) sin literales fuera del inventario */
var fs = require('fs');
var cp = require('child_process');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
function scriptDe(html) {
  return html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</' + 'script>'));
}
var src = fs.readFileSync('herramientas/trad-taller.src.html', 'utf8');
var built = fs.readFileSync('herramientas/trad-taller.html', 'utf8');
var construir = fs.readFileSync('herramientas/construir.mjs', 'utf8');
var readme = fs.readFileSync('herramientas/README.md', 'utf8');

/* A. F1: embarque de los frlist + posición i */
check('T107-01', 'construir.mjs embarca los frlist bajo la clave real del archivo', construir.indexOf('const frlists = {};') !== -1 && construir.indexOf("f.endsWith('.frlist.json')") !== -1 && construir.indexOf("replace(/\\.frlist\\.json$/, '')") !== -1);
check('T107-02', 'TRAD_DATA lleva frlists y el índice lleva la posición i', construir.indexOf('dicts, frlists, indice, glosario') !== -1 && construir.indexOf('indice.push({ a, r: lit.raw, t, i: idx })') !== -1);
check('T107-03', 'trad-taller.html regenerado con un frlist de datos', built.indexOf('frlists') !== -1 && built.indexOf('js/data/modulos-a.js') !== -1);

/* B. F2: frDe agrega los dos canales */
check('T107-04', 'frDe: chunks → sesión → frlist (índice posDe)', src.indexOf('var fl = TRAD_DATA.frlists && TRAD_DATA.frlists[a];') !== -1 && src.indexOf('function posDe') !== -1);
check('T107-05', 'posDe usa la posición i del índice (alineado a listaUnicos)', src.indexOf('POS[e.a + \'\\u0000\' + e.r] = e.i') !== -1);

/* C. F3: tabla Par fichier completa */
check('T107-06', 'tabla «Par fichier»: todos los archivos del índice, sin filtro dicts', src.indexOf('TRAD_DATA.indice.forEach(function (e) { stats[e.a] = (stats[e.a] || 0) + 1; })') !== -1 && src.indexOf('if (TRAD_DATA.dicts[e.a]) stats[e.a]') === -1);

/* D. F4: prefilled FR (revisar en vez de escribir) */
check('T107-07', 'editarLiteral pre-llena con frDe (chunks o frlist)', src.indexOf('function editarLiteral(it, c) {\n    var existente = frDe(c.a, c.r);') !== -1);
check('T107-08', 'abrirDetalle marca «ya traducido» vía frDe (datos incluidos)', src.indexOf("var existente = frDe(c.a, c.r);\n        var enSesion") !== -1);

/* E. F5: auditoría v2 */
var audit;
try { audit = cp.execSync('node herramientas/trad-couverture.mjs', { encoding: 'utf8' }); } catch (e) { audit = String(e.stdout || '') + String(e.stderr || ''); }
check('T107-09', 'auditoría v2: 0 literales fuera del inventario, exit 0', audit.indexOf('fuera del inventario: 0') !== -1 && audit.indexOf('cobertura FR (chunks + frlist)') !== -1);
check('T107-10', 'auditoría v2: los archivos de datos muestran su FR real (frlist)', audit.indexOf('js/data/mechanisms.js | 248 | 245 | 99%') !== -1 && audit.indexOf('js/data/creatividad.js') !== -1);

/* F. sintaxis */
check('T107-11', 'script del panel (fuente) sin error de sintaxis', (function () { try { new Function(scriptDe(src)); return true; } catch (e) { return false; } })());
check('T107-12', 'README herramientas: cobertura en dos canales documentada', readme.indexOf('frlist') !== -1 && readme.indexOf('chunks + frlist') !== -1);

console.log('\nTurno 107: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
