/* Turno 104 (triage des 41 cas glossaire — harmonisation « séance » + anti-bruit):
   - M1: course.js — « Session(s) » visible → « Séance(s) » (glossaire sesión→séance)
   - M2: autolink FR — les références « séance 03 » deviennent cliquables (bug réel)
   - M3: trad-coherencia — occurrences collées à des ids/attributs/clés JS ignorées
   - M4: exception documentée pour « el taller ya me saluda » (garage, pas l'atelier)
   - M5: panneau trad-taller — chips glossaire sans faux positifs d'identifiants */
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
var course = JSON.parse(fs.readFileSync('herramientas/trad/dicts/course.js.json', 'utf8')).chunks;
var frVals = Object.values(course);
var frCourse = fs.readFileSync('js/fr/course.js', 'utf8');
var coh = fs.readFileSync('herramientas/trad-coherencia.mjs', 'utf8');
var tt = fs.readFileSync('herramientas/trad-taller.src.html', 'utf8');
var ttBuild = fs.readFileSync('herramientas/trad-taller.html', 'utf8');

check('T104-01', 'course.js: « Séance introuvable » et plus aucun « Session introuvable »', course['<p class="muted">Sesión no encontrada.</p>'] === '<p class="muted">Séance introuvable.</p>');
check('T104-02', 'course.js: « Séances guidées » conservé avec l\u2019id curso-sesiones intact', course['<section class="section" id="curso-sesiones"><h3>Sesiones guiadas ('] === '<section class="section" id="curso-sesiones"><h3>Séances guidées (');
check('T104-03', 'course.js: plus aucun FR visible avec « session » (hors 2 regex d\u2019autolink)', frVals.filter(function (v) { return /session/i.test(v) && v.indexOf('s[ée]ance') === -1 && v.indexOf('séances?') === -1; }).length === 0);
check('T104-04', 'course.js: « Huit séances progressives » + « Ouvrir la séance »', frVals.indexOf('<h2>Huit séances progressives</h2>') !== -1 && frVals.indexOf('">Ouvrir la séance</a></div></details>') !== -1);
var kv = Object.entries(course).find(function (e) { return e[0].indexOf('sesi[') === 0; });
var reExtra = new RegExp(kv[1], 'giu');
check('T104-05', 'autolink FR: la regex extrait « séance 03 » ET « session 3 »', JSON.stringify('voir séance 03 et plus'.match(reExtra)) === JSON.stringify(['séance 03']) && JSON.stringify('voir session 3'.match(reExtra)) === JSON.stringify(['session 3']));
var gv = course['/m[\\u00f3o]dulo|sesi[\\u00f3o]n/i'];
check('T104-06', 'autolink FR: la garde reconnaît « séance »', new RegExp(gv.slice(1, -1), 'i').test('la séance 1') === true);
check('T104-07', 'js/fr/course.js régénéré: « Séance introuvable », plus de « Session introuvable »', frCourse.indexOf('Séance introuvable.') !== -1 && frCourse.indexOf('Session introuvable') === -1 && frCourse.indexOf('(?:s[ée]ances?|sessions?)') !== -1);
check('T104-08', 'js/fr/course.js: syntaxe JS valide', (function () { try { new Function(frCourse); return true; } catch (e) { return false; } })());
check('T104-09', 'trad-coherencia: filtre occurrences réelles (identifiants/attributs/clés JS ignorés)', coh.indexOf('function terminoRealEn(') !== -1 && coh.indexOf('EXCEPCIONES') !== -1);
check('T104-10', 'trad-coherencia: rapport réel = 0 cas + 1 exception documentée', (function () {
  try {
    var out = cp.execSync('node herramientas/trad-coherencia.mjs', { encoding: 'utf8' });
    return out.indexOf('ausentes en la FR: 0') !== -1 && out.indexOf('excepciones legítimas (ecartées à la main): 1') !== -1;
  } catch (e) { return false; }
})());
check('T104-11', 'trad-coherencia --resumen: exécution sans cas ni erreur', (function () {
  try { cp.execSync('node herramientas/trad-coherencia.mjs --resumen', { encoding: 'utf8' }); return true; } catch (e) { return false; }
})());
check('T104-12', 'panneau: chips glossaire filtrées (source + compilée) et syntaxe OK', tt.indexOf('function terminoRealEn(') !== -1 && ttBuild.indexOf('function terminoRealEn(') !== -1 && (function () { try { new Function(scriptDe(tt)); return true; } catch (e) { return false; } })());

console.log('\nTurno 104: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
