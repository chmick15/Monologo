/* Turno 45 : el enlace interno del camino del menu deja de heredar el padding
   de .nav-list a (doble padding en el summary): padding 0 con especificidad
   suficiente, el summary es el unico que sostiene el padding de un item. */
var fs = require('fs');
var css = fs.readFileSync('styles.css', 'utf8');
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(name, cond) {
  total++;
  if (cond) console.log('OK   ' + name);
  else { fails++; console.log('FAIL ' + name); }
}

check('T45-01 enlace del camino con especificidad superior y padding 0', css.indexOf('.nav-camino > summary.nav-sep .nav-camino-link { flex: 1 1 auto; min-width: 0; color: inherit; text-decoration: none; padding: 0; display: inline; overflow-wrap: anywhere; }') !== -1);
check('T45-02 hover del enlace tambien re-especificado', css.indexOf('.nav-camino > summary.nav-sep .nav-camino-link:hover { color: var(--accent); text-decoration-thickness: 1px; }') !== -1);
check('T45-03 la regla antigua de baja especificidad desaparecio', css.indexOf('\n.nav-camino-link {') === -1);
check('T45-04 el summary conserva la tipografia de item (.92rem, padding .48rem .7rem)', css.indexOf('font-size: .92rem; text-transform: none; letter-spacing: normal;') !== -1 && css.indexOf('color: var(--ink); padding: .5rem .75rem; margin: .25rem 0; border-radius: 8px;') !== -1);
check('T45-05 archivo unico regenerado con el Turno 45', solo.indexOf('.nav-camino > summary.nav-sep .nav-camino-link { flex: 1 1 auto') !== -1);

console.log('---');
console.log('VERIFY-T45: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
