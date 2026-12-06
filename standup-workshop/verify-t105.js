/* Turno 105 (refonte du flux de traduction : guidé par la langue ouverte, allégé):
   - M1: plus de sélecteur de mode — la variante décide (ES → reformulation, FR → traduction)
   - M2: deux onglets (Fragments / Session), Carte et progression par page supprimés
   - M3: la Session affiche le flux en 3 étapes + les commandes d'application
   - M4: l'étape orthographe ES reste portée par trad-revisor.html (inchangé)
   - M5: construction à jour et syntaxe valide */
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
var rev = fs.readFileSync('herramientas/trad-revisor.html', 'utf8');
var readme = fs.readFileSync('herramientas/README.md', 'utf8');

/* A. M1: flux guidé par la variante */
check('T105-01', 'plus de sélecteur : le mode suit la variante ouverte', src.indexOf('var MODO = VARIANTE') !== -1 && src.indexOf('id="trad-modo"') === -1 && src.indexOf('LS_MODO') === -1);
check('T105-02', 'étape affichée selon la langue ouverte', src.indexOf('Reformule l\u2019espagnol (tes mots)') !== -1 && src.indexOf('Reformule le fran\u00e7ais') !== -1);

/* B. M2: panneau allégé */
check('T105-03', 'deux onglets (Fragments / Session), plus de Carte', src.indexOf('>Fragments</button>') !== -1 && src.indexOf('data-tab="sesion"') !== -1 && src.indexOf('data-tab="mapa"') === -1);
check('T105-04', 'mécanismes inutiles supprimés (progression par page, renderMapa)', src.indexOf('LS_PAGINAS') === -1 && src.indexOf('renderMapa') === -1 && src.indexOf('pag-vidar') === -1);
check('T105-05', 'bouton d\u2019édition selon l\u2019étape (Reformuler ES / Traduire FR)', src.indexOf("'Reformuler ce litt\u00e9ral' : 'Traduire ce litt\u00e9ral'") !== -1);

/* C. M3: session = flux en 3 étapes + application */
check('T105-06', 'flux en 3 étapes (reformulation ES, orthographe validée, reformulation FR)', src.indexOf('Flux en 3 \u00e9tapes') !== -1 && src.indexOf('1. Reformulation ES (tes mots)') !== -1 && src.indexOf('2. Orthographe ES valid\u00e9e') !== -1 && src.indexOf('3. Reformulation FR') !== -1);
check('T105-07', 'étape 4 : les deux commandes d\u2019application documentées dans le panneau', src.indexOf('node herramientas/trad-revisar.mjs sesion-revision-corregida.json --generar') !== -1 && src.indexOf('node herramientas/trad-aplicar.mjs sesion-trad.json --generar') !== -1);
check('T105-08', 'étape 3 : orthographe ES via trad-revisor.html (sesion-revision.json)', src.indexOf('sesion-revision.json') !== -1 && src.indexOf('herramientas/trad-revisor.html') !== -1);

/* D. M4: le correcteur orthographique reste en place */
check('T105-09', 'trad-revisor.html accepte toujours la révision ES et exporte la corrigée', rev.indexOf('revision-es') !== -1 && rev.indexOf("tipo: 'revision-es-corregida'") !== -1);

/* E. M5: construction et syntaxe */
check('T105-10', 'script du panneau (source) sans erreur de syntaxe', (function () { try { new Function(scriptDe(src)); return true; } catch (e) { return false; } })());
check('T105-11', 'trad-taller.html régénéré : flux guidé, sans Carte ni progression', built.indexOf('trad-etape') !== -1 && built.indexOf('Flux en 3 \u00e9tapes') !== -1 && built.indexOf('renderMapa') === -1 && built.indexOf('LS_PAGINAS') === -1);
check('T105-13', 'onglet Aide ouvert d’office à la première visite', src.indexOf('data-tab="aide"') !== -1 && src.indexOf("if (!localStorage.getItem(LS_VU)) TAB = 'aide'") !== -1 && src.indexOf('aide-go') !== -1);
check('T105-14', 'l’aide énonce l’objectif et le geste (fragment surligné, enregistrer, exporter)', src.indexOf('tout le contenu de l’application avec vos propres mots') !== -1 && src.indexOf('surlignés en jaune') !== -1 && src.indexOf('exportez régulièrement') !== -1);
check('T105-12', 'README herramientas : flux en 3 étapes + une commande par étape', readme.indexOf('Flux de reformulaci\u00f3n') !== -1 && readme.indexOf('trad-revisar.mjs') !== -1 && readme.indexOf('trad-aplicar.mjs') !== -1);

console.log('\nTurno 105: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
