/* Turno 102 (harmonisation terminologique selon le glossaire):
   - M1: Séance partout (course + exporter), plus de « Session » pour Sesión —
   - M2: « De quoi je me sens peu sûr / supérieur » dans les deux fichiers
   - M3: « Note de scène » dans exporter et notebook (variantes échappées incluses)
   - M4: trad-coherencia ignore les fausses divergences d'échappement */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
function dict(nom) { return JSON.parse(fs.readFileSync('herramientas/trad/dicts/' + nom + '.json', 'utf8')).chunks; }
var course = dict('course.js'), exporter = dict('exporter.js'), notebook = dict('notebook.js');
var coh = fs.readFileSync('herramientas/trad-coherencia.mjs', 'utf8');
var frCourse = fs.readFileSync('js/fr/course.js', 'utf8');
var frExp = fs.readFileSync('js/fr/exporter.js', 'utf8');
var frNb = fs.readFileSync('js/fr/notebook.js', 'utf8');

check('T102-01', 'course.js: « Séance — » (glossaire sesión→séance)', course['Sesión — '] === 'Séance — ');
check('T102-02', 'exporter.js: « Séance — » conservé', exporter['Sesión — '] === 'Séance — ');
check('T102-03', '« De quoi je me sens peu sûr » harmonisé', exporter['De qué me siento inseguro'] === 'De quoi je me sens peu sûr' && notebook['De qué me siento inseguro'] === 'De quoi je me sens peu sûr');
check('T102-04', '« De quoi je me sens supérieur » harmonisé', exporter['De qué me siento superior'] === 'De quoi je me sens supérieur' && notebook['De qué me siento superior'] === 'De quoi je me sens supérieur');
check('T102-05', '« Note de scène » dans exporter (2 variantes)', exporter['Nota esc\\u00e9nica'] === 'Note de scène' && exporter['Nota escénica'] === 'Note de scène');
check('T102-06', '« Note de scène » dans notebook (2 variantes)', notebook['Nota esc\\u00e9nica'] === 'Note de scène' && notebook['Nota escénica'] === 'Note de scène');
check('T102-07', 'variantes FR régénérées avec les termes harmonisés', frCourse.indexOf('Séance — ') !== -1 && frExp.indexOf('De quoi je me sens peu sûr') !== -1 && frNb.indexOf('Note de scène') !== -1);
check('T102-08', 'plus de « incertain » / « Sur quoi » dans exporter', frExp.indexOf('je me sens incertain') === -1 && frExp.indexOf('Sur quoi je me sens') === -1);
check('T102-09', 'coherencia compare le rendu (desescapar)', coh.indexOf('function desescapar(') !== -1 && coh.indexOf('desescapar(u.fr)') !== -1);

console.log('\nTurno 102: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
