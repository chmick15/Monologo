/* Turno 100 (P1 de l'analyse du flux de traduction):
   - M1: import de session dans trad-taller (propuestas FR + revisiones corrigées ou non)
   - M2: progression par page (localStorage + tableau + compteur de page)
   - M3: reporte classé texto/tech dans generar-fr + Carte à deux colonnes
   - M4: construction à jour */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var src = fs.readFileSync('herramientas/trad-taller.src.html', 'utf8');
var gen = fs.readFileSync('herramientas/generar-fr.mjs', 'utf8');
var rep = JSON.parse(fs.readFileSync('herramientas/trad/reporte.json', 'utf8'));
var built = fs.readFileSync('herramientas/trad-taller.html', 'utf8');

/* A. M1: import général */
check('T100-01', 'import accepte una session FR (propuestas)', src.indexOf('Array.isArray(data.propuestas)') !== -1 && src.indexOf('proposition(s) FR rechargée(s)') !== -1);
check('T100-02', 'import accepte révision corrigée et non corrigée', src.indexOf("data.tipo === 'revision-es-corregida'") !== -1 && src.indexOf('r.esFinal || r.esNuevo') !== -1);
check('T100-03', 'bouton générique + rappel d\u2019export régulier', src.indexOf('Charger une session (.json)') !== -1 && src.indexOf('exporte régulièrement pour ne rien perdre') !== -1);

/* B. M2: progression par page */
check('T100-04', 'progression par page supprimée (allègement Turno 105)', src.indexOf('trad-taller-paginas-v1') === -1 && src.indexOf('Progression par page') === -1);
check('T100-05', 'compteurs live FR et Rév. dans le panneau', src.indexOf('contarSesion()') !== -1 && src.indexOf('contarRev()') !== -1);
check('T100-06', 'compteur de fragments visibles à l’écran', src.indexOf('fragment(s) espagnol(s) visible(s) sur cette page') !== -1 && src.indexOf('items.length') !== -1);
check('T100-07', 'tableau du flux en 3 étapes, sans reset de progression', src.indexOf('Flux en 3 étapes') !== -1 && src.indexOf('pag-vidar') === -1);

/* C. M3: reporte classé */
check('T100-08', 'generar-fr clasifica restos (tipoResto, restosTexto/restosTech)', gen.indexOf('function tipoResto(') !== -1 && gen.indexOf('restosTexto') !== -1 && gen.indexOf('restosTech') !== -1);
check('T100-09', 'reporte.json porte les nouvelles champs', Object.keys(rep).every(function (k) { return rep[k].restosTexto !== undefined; }));
check('T100-10', 'Carte supprimée du panneau ; generar-fr classe toujours les restos', src.indexOf('renderMapa') === -1 && gen.indexOf('restosTexto') !== -1);
check('T100-11', 'classement plausible: notebook.js texto < restos total', rep['notebook.js'].restosTexto < rep['notebook.js'].restos);

/* D. M4: construction à jour */
check('T100-12', 'trad-taller.html régénéré : import + flux 3 étapes, sans progression ni carte', built.indexOf('importarCorregida') !== -1 && built.indexOf('Flux en 3 étapes') !== -1 && built.indexOf('LS_PAGINAS') === -1 && built.indexOf('renderMapa') === -1);

console.log('\nTurno 100: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
