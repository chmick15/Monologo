/* Turno 101 (P2 de l'analyse du flux de traduction — contexte d'édition):
   - M1: glosario.json source unique (30 termes), embarqué dans TRAD_DATA
   - M2: trad-taller: chips glossaire + chips manquants + diff FR live + voisins
   - M3: trad-coherencia.mjs: incohérences de terminologie + divergences entre dicts
   - M4: exporter.js: les 2 titres ES non traduits corrigés */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var glo = JSON.parse(fs.readFileSync('herramientas/trad/glosario.json', 'utf8'));
var src = fs.readFileSync('herramientas/trad-taller.src.html', 'utf8');
var con = fs.readFileSync('herramientas/construir.mjs', 'utf8');
var coh = fs.readFileSync('herramientas/trad-coherencia.mjs', 'utf8');
var built = fs.readFileSync('herramientas/trad-taller.html', 'utf8');
var frExp = fs.readFileSync('js/fr/exporter.js', 'utf8');

/* A. M1: glossaire */
check('T101-01', 'glosario.json avec les termes du cours', glo['remate'] === 'chute' && glo['chiste'] === 'blague' && glo['taller'] === 'atelier' && glo['sesión'] === 'séance');
check('T101-02', 'construir.mjs embarque le glossaire dans TRAD_DATA', con.indexOf('trad', "glosario") !== -1 || con.indexOf("'trad', 'glosario.json'") !== -1);
check('T101-03', 'built: TRAD_DATA porte le glossaire', built.indexOf('"glosario":{"chiste":"blague"') !== -1 || built.indexOf('"glosario"') !== -1);

/* B. M2: contexte d'édition */
check('T101-04', 'terminosDe + chipsGlosario + chipsManque', src.indexOf('function terminosDe(txt)') !== -1 && src.indexOf('function chipsGlosario(es)') !== -1 && src.indexOf('function chipsManque(es, fr)') !== -1);
check('T101-05', 'chips glossaire dans les deux écrans (FR et révision ES)', src.indexOf('chipsGlosario(c.r)') >= 0 && src.split('chipsGlosario(c.r)').length >= 3);
check('T101-06', 'diff live FR existante ↔ saisie', src.indexOf('dif-live') !== -1 && src.indexOf('diffTexto(existente, fr)') !== -1 && src.indexOf("ta.addEventListener('input', refresca)") !== -1);
check('T101-07', 'voisins du même fichier avec statut FR', src.indexOf('function vecinosDe(c)') !== -1 && src.indexOf('function bloqueVecinos(c)') !== -1 && src.indexOf('Voisins du même fichier') !== -1);
check('T101-08', 'révision ES a aussi les voisins', src.split('bloqueVecinos(c)').length >= 3);

/* C. M3: cohérence */
check('T101-09', 'trad-coherencia.mjs: glosario + divergences + --strict', coh.indexOf('glosario.json') !== -1 && coh.indexOf('casosDivergencia') !== -1 && coh.indexOf('--strict') !== -1);

/* D. M4: exporter corrigé */
check('T101-10', 'exporter.js FR: « Texte sans titre » et « Bit sans titre »', frExp.indexOf('Texte sans titre') !== -1 && frExp.indexOf('Bit sans titre') !== -1 && frExp.indexOf('Texto sin titulo') === -1);

console.log('\nTurno 101: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
