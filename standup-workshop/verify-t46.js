/* Turno 46 : niveles visibles (anterior / actual / siguiente + lista con estado
   desbloqueado-bloqueado) y cambio de contrasena exigiendo la contrasena actual. */
var fs = require('fs');
function HAS(f, needle) { return fs.readFileSync(f, 'utf8').indexOf(needle) !== -1; }
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

check('T46-01', 'nivel anterior superado (o primer escalon)', HAS('js/progress.js', 'nivel-anterior') && HAS('js/progress.js', 'Nivel anterior superado'));
check('T46-02', 'lista completa de niveles renderizada', HAS('js/progress.js', 'niveles-lista') && HAS('js/progress.js', 'NIVELES.map') && HAS('js/progress.js', 'Niveles de la carrera'));
check('T46-03', 'estado desbloqueado / bloqueado por XP minimo', HAS('js/progress.js', 'desbloqueado') && HAS('js/progress.js', 'bloqueado') && HAS('js/progress.js', 'xp >= n.min'));
check('T46-04', 'marcacion del nivel actual en la lista', HAS('js/progress.js', "idx === car.i ? ' actual'") && HAS('js/progress.js', 'nivel actual'));
check('T46-05', 'CSS de la lista de niveles', HAS('styles.css', '.niveles-lista') && HAS('styles.css', '.nivel-fila.actual') && HAS('styles.css', '.nivel-fila.cerrado'));

check('T46-06', 'campo contrasena actual en Mi perfil', HAS('js/app.js', 'perfil-pass-actual') && HAS('js/app.js', 'Contrase\u00f1a actual'));
check('T46-07', 'el campo actual solo aparece con candado activo', HAS('js/app.js', "(STORE.data.perfil.passHash\n        ? '<label>Contrase\u00f1a actual"));
check('T46-08', 'el handler exige la contrasena actual via contrasenaOk', HAS('js/app.js', 'STORE.contrasenaOk(actual)') && HAS('js/app.js', 'La contrase\u00f1a actual no coincide'));
check('T46-09', 'sin candado, no se pide la actual (guardado libre)', HAS('js/app.js', 'var hayCandado = !!STORE.data.perfil.passHash;'));
check('T46-10', 'texto de ayuda actualizado (cambiar / quitar / activar)', HAS('js/app.js', 'para cambiarla escribe la actual y la nueva; para quitarla, escribe solo la actual'));
check('T46-11', 'placeholder de la nueva contrasena aclarado', HAS('js/app.js', 'Nueva contrase\u00f1a (vac\u00eda = se mantiene la actual)'));
check('T46-12', 'boton Ver para el campo de contrasena actual', HAS('js/app.js', 'data-pass-ver3') && HAS('js/app.js', "[data-pass-ver], [data-pass-ver2], [data-pass-ver3]"));
check('T46-13', 'store conserva contrasenaOk y setContrasena', HAS('js/store.js', 'contrasenaOk: function') && HAS('js/store.js', 'setContrasena: function'));
check('T46-14', 'archivo unico regenerado con el Turno 46', solo.indexOf('niveles-lista') !== -1 && solo.indexOf('perfil-pass-actual') !== -1);

console.log('---');
console.log('VERIFY-T46: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
