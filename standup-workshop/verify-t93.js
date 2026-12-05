/* Fix candado (pantalla de bloqueo invisible tras activar la contrasena):
   - F1: ocultarSplash() centraliza el fundido y borrado del splash
   - F2: iniciarTaller usa ocultarSplash (comportamiento anterior intacto)
   - F3: showLock oculta el splash para que la tarjeta de desbloqueo sea visible
     (antes el splash, opaco y con z-index 200, tapaba el overlay con z-index 90) */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var app = fs.readFileSync('js/app.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. ocultarSplash centralizado */
check('T93-01', 'ocultarSplash existe y anade splash-out con borrado diferido', app.indexOf('function ocultarSplash() {') !== -1 && app.indexOf("splash.classList.add('splash-out');") !== -1 && app.indexOf('splash.parentNode.removeChild(splash); }, 450)') !== -1);
check('T93-02', 'el bloque de splash en linea ya no esta duplicado en iniciarTaller', app.indexOf("var splash = document.getElementById('splash');") !== -1 && app.indexOf('ocultarSplash();\n    if (window.NANARD') !== -1);

/* B. rutas de arranque */
check('T93-03', 'iniciarTaller llama a ocultarSplash', (app.match(/function iniciarTaller\(\) \{[\s\S]*?\n  \}/) || [''])[0].indexOf('ocultarSplash();') !== -1);
check('T93-04', 'showLock llama a ocultarSplash antes de montar el overlay', (app.match(/function showLock\(alAbrir\) \{[\s\S]*?var viejo/) || [''])[0].indexOf('ocultarSplash();') !== -1);
check('T93-05', 'el arranque sigue mostrando el candado cuando hay passHash', app.indexOf('if (STORE.encerrado() || STORE.data.perfil.passHash) { showLock(iniciarTaller); return; }') !== -1);

/* C. apilamiento visible */
check('T93-06', 'el splash sale con transicion y sin bloquear clics', css.indexOf('.splash-out { opacity: 0; pointer-events: none; }') !== -1);

/* D. Archivo unico regenerado */
check('T93-07', 'archivo unico con ocultarSplash en showLock', solo.indexOf('function ocultarSplash() {') !== -1 && solo.indexOf("function showLock(alAbrir) {\n    ocultarSplash();") !== -1);

console.log('\nFix candado (turno 93): ' + ok + ' OK, ' + fail + ' fallos');
