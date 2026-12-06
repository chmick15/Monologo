/* Turno 103 (P3 — finalisation du flux de traduction):
   - M1: trad-revisor.html accepte la session FR (sesion-trad.json, propuestas)
   - M2: mode FR — ES original ↔ proposition FR, correction spellcheck lang="fr"
   - M3: export sesion-trad-corregida.json au format {propuestas} → trad-aplicar.mjs
   - M4: aide trad-taller documente la passe orthographique FR
   - M5: trad-coherencia --resumen groupe les cas glossaire par terme */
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
var rev = fs.readFileSync('herramientas/trad-revisor.html', 'utf8');
var tt = fs.readFileSync('herramientas/trad-taller.src.html', 'utf8');
var ttBuild = fs.readFileSync('herramientas/trad-taller.html', 'utf8');
var coh = fs.readFileSync('herramientas/trad-coherencia.mjs', 'utf8');

check('T103-01', 'trad-revisor: détecte la session FR (propuestas) et la session ES (revisiones)', rev.indexOf('Array.isArray(data.propuestas)') !== -1 && rev.indexOf('Array.isArray(data.revisiones)') !== -1);
check('T103-02', 'trad-revisor: mode FR — correction avec correcteur du navigateur en français', rev.indexOf('spellcheck="true" lang="fr"') !== -1 && rev.indexOf('Proposition FR de l\u2019auteur') !== -1);
check('T103-03', 'trad-revisor: export FR au tipo sesion-trad-corregida', rev.indexOf("tipo: 'sesion-trad-corregida'") !== -1 && rev.indexOf('propuestas: props') !== -1);
check('T103-04', 'trad-revisor: export ES intact (revision-es-corregida)', rev.indexOf("tipo: 'revision-es-corregida'") !== -1 && rev.indexOf('revisiones: out') !== -1);
check('T103-05', 'trad-revisor: clés FR isolées dans localStorage (préfixe fr\\u0000)', rev.indexOf("modo === 'fr' ? 'fr\\u0000' : ''") !== -1);
check('T103-06', 'trad-revisor: cases à cocher distinctes ES / FR', rev.indexOf('l\u2019espagnol') !== -1 && rev.indexOf('le français') !== -1);
check('T103-07', 'trad-revisor: script sans erreur de syntaxe', (function () { try { new Function(scriptDe(rev)); return true; } catch (e) { return false; } })());
check('T103-08', 'trad-taller (source): aide documente la passe orthographique FR', tt.indexOf('sesion-trad-corregida.json') !== -1 && tt.indexOf('mode Traduction FR') !== -1);
check('T103-09', 'trad-taller (compilée): aide régénérée', ttBuild.indexOf('sesion-trad-corregida.json') !== -1);
check('T103-10', 'trad-coherencia: option --resumen (groupement par terme)', coh.indexOf("--resumen") !== -1 && coh.indexOf('Resumen por término') !== -1);
check('T103-11', 'trad-coherencia --resumen: exécution et sortie attendue', (function () {
  try {
    var out = cp.execSync('node herramientas/trad-coherencia.mjs --resumen', { encoding: 'utf8' });
    return out.indexOf('Resumen por término') !== -1 && out.indexOf('→') !== -1;
  } catch (e) { return false; }
})());
check('T103-12', 'trad-coherencia: toujours 0 divergence entre clés partagées', (function () {
  try {
    var out = cp.execSync('node herramientas/trad-coherencia.mjs', { encoding: 'utf8' });
    return out.indexOf('divergentes: 0') !== -1;
  } catch (e) { return false; }
})());

console.log('\nTurno 103: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
