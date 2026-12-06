/* Turno 106 (cobertura total: todo literal traducible y revisable):
   - C1: auditor\u00eda trad-couverture.mjs \u2014 0 literal fuera del inventario, exit 0
   - C2: bug de acceso a los dicts corregido (dicts[a][r] directo, sin .chunks)
   - C3: navegador por archivo en el taller \u2014 VUE/FIC/renderFichier, todos los
     literales clicables aunque no aparezcan en pantalla
   - C4: cancelar devuelve a la vista de origen (retourEdition)
   - C5: construcci\u00f3n a fecha y sintaxis v\u00e1lida */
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
var readme = fs.readFileSync('herramientas/README.md', 'utf8');

/* A. C1: auditor\u00eda de cobertura */
var audit;
try { audit = cp.execSync('node herramientas/trad-couverture.mjs', { encoding: 'utf8' }); } catch (e) { audit = String(e.stdout || '') + String(e.stderr || ''); }
check('T106-01', 'auditor\u00eda de cobertura ejecutada sin fallo (exit 0)', audit.indexOf('fuera del inventario: 0') !== -1 && audit.indexOf('TOTAL unicos:') !== -1);
check('T106-02', 'la auditor\u00eda cubre los 33 archivos y muestra cobertura FR', (audit.match(/\|/g) || []).length > 33 && audit.indexOf('cobertura FR') !== -1);
check('T106-03', 'inventario al d\u00eda: js/data/fr-guia.js presente en la auditor\u00eda', audit.indexOf('js/data/fr-guia.js') !== -1);

/* B. C2: acceso directo a los dicts (sin .chunks) */
check('T106-04', 'bug corregido: los dicts se leen sin .chunks[', src.indexOf('.chunks[') === -1);
check('T106-05', 'frDe consulta dicts + sesi\u00f3n (estado \u00abFR ok\u00bb real)', src.indexOf('TRAD_DATA.dicts[a] && TRAD_DATA.dicts[a][r]') !== -1 && src.indexOf('function frDe') !== -1);

/* C. C3: navegador por archivo */
check('T106-06', 'navegador por archivo: VUE/FIC/renderFichier/ouvrirFichier', src.indexOf("var VUE = 'scan'") !== -1 && src.indexOf('function ouvrirFichier') !== -1 && src.indexOf('function renderFichier') !== -1 && src.indexOf('class="fic-row"') !== -1);
check('T106-07', 'tabla \u00abPar fichier\u00bb en la sesi\u00f3n: cada literal traducible y revisable', src.indexOf('Par fichier \u2014 chaque litt\u00e9ral est traduisible et r\u00e9visable ici') !== -1);
check('T106-08', 'clic en un literal del navegador abre la edici\u00f3n (ES revisar / FR editar)', src.indexOf("MODO === 'es') revisarLiteral(pseudo, m)") !== -1 && src.indexOf('else editarLiteral(pseudo, m)') !== -1);
check('T106-09', 'filtros del navegador: ver todos + filtro por texto', src.indexOf('id="fic-tous"') !== -1 && src.indexOf('id="fic-q"') !== -1);

/* D. C4: cancelar vuelve a la vista de origen */
check('T106-10', 'cancelar devuelve a la vista (retourEdition en los dos modos)', src.indexOf('function retourEdition') !== -1 && (src.match(/retourEdition\(it\)/g) || []).length >= 2);

/* E. C5: construcci\u00f3n y sintaxis */
check('T106-11', 'script del panel (fuente) sin error de sintaxis', (function () { try { new Function(scriptDe(src)); return true; } catch (e) { return false; } })());
check('T106-12', 'trad-taller.html regenerado con el navegador por archivo', built.indexOf('renderFichier') !== -1 && built.indexOf('ouvrirFichier') !== -1 && built.indexOf('Par fichier') !== -1);
check('T106-13', 'README herramientas: auditor\u00eda documentada', readme.indexOf('trad-couverture.mjs') !== -1);

console.log('\nTurno 106: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
