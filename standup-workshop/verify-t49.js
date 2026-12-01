/* Turno 49 (parte 1): grupos de Mis escritos cerrados por defecto, sin boton
   Compartir por fila (el marcado llega al compartir la seleccion) y gestion
   del estado de la copia en Comedy Buddy (modificada / sin cambios / paquete
   enviado), mas el perfil de prueba perfil-ejemplo.nrd. */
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

check('T49-01', 'grupos cerrados por defecto (sin atributo open)', HAS('js/escritos.js', '<details class="esc-grupo"><summary class="esc-grupo-sum">') && !HAS('js/escritos.js', 'esc-grupo" open'));
check('T49-02', 'sin boton Compartir por fila (ni handler)', !HAS('js/escritos.js', 'data-esc-compartir') && !HAS('js/escritos.js', 'Dejar de compartir'));
check('T49-03', 'el marcado compartido llega al compartir la seleccion', HAS('js/escritos.js', 'sel.forEach(function (s) { window.STORE.setCompartido(s.tipo, s.id, true); })') && HAS('js/store.js', 'it.compartido = !!on;'));
check('T49-04', 'Buddy: estado de la copia por elemento', HAS('js/buddy.js', 'estadoDeCopia') && HAS('js/buddy.js', 'copia modificada') && HAS('js/buddy.js', 'copia sin cambios'));
check('T49-05', 'Buddy: chip de paquete enviado con fecha', HAS('js/buddy.js', 'paquete enviado el'));
check('T49-06', 'Buddy menciona el perfil de prueba', HAS('js/buddy.js', 'perfil-ejemplo.nrd'));
check('T49-07', 'perfil-ejemplo.nrd presente y valido', (function () {
  if (!fs.existsSync('perfil-ejemplo.nrd')) return false;
  try {
    var env = JSON.parse(fs.readFileSync('perfil-ejemplo.nrd', 'utf8'));
    if (env.formato !== 'nanard-perfil' || typeof env.datos !== 'string') return false;
    var json = decodeURIComponent(escape(Buffer.from(env.datos, 'base64').toString('latin1')));
    var d = JSON.parse(json);
    return d.ideas.length === 2 && d.chistes.length === 2 && d.bits.length === 2 && d.textos.length === 2;
  } catch (e) { return false; }
})());
check('T49-08', 'archivo unico regenerado con el Turno 49', solo.indexOf('perfil-ejemplo.nrd') !== -1 && solo.indexOf('estadoDeCopia') !== -1 && solo.indexOf('paquete enviado el') !== -1);

console.log('---');
console.log('VERIFY-T49: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
