/* verify-t72.js — Turno 72: ensayo como sección autónoma + desfile corregido + Buscar como pop-up.
   1) Nueva sección #/ensayo con selector de material (textos, bits, chistes, ideas) y tomas compartidas/aisladas.
   2) El desfile del teleprompter scrollea el overlay (contenedor real del scroll), no el textarea interno.
   3) El panel Buscar es un pop-up fijo bajo el botón y se cierra al hacer clic fuera.
   Ejecutar: node verify-t72.js */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Seccion autonoma #/ensayo ---------- */
check('T72-01', 'ruta ensayo registrada y delegando en ENSAYO.renderSeccion', HAS('js/app.js', "'ensayo': function (a, arg) { if (window.ENSAYO) ENSAYO.renderSeccion(view, a, arg); }"));
check('T72-02', 'entrada Ensayo en el menu Herramientas con data-nav propia', HAS('index.html', 'href="#/ensayo" data-nav="ensayo"'));
check('T72-03', 'ensayo.js: seccion completa con picker de material del cuaderno', HAS('js/ensayo.js', 'window.ENSAYO.renderSeccion = function (viewEl, actionsEl, arg)') && HAS('js/ensayo.js', 'id="ensayo-pick"') && HAS('js/ensayo.js', 'id="ensayo-work"'));
check('T72-04', 'el material cubre textos, bits, chistes e ideas y filtra contenido vacio', HAS('js/ensayo.js', "tipo: 'texto'") && HAS('js/ensayo.js', "tipo: 'bit'") && HAS('js/ensayo.js', "tipo: 'chiste'") && HAS('js/ensayo.js', "tipo: 'idea'") && HAS('js/ensayo.js', 'String(x.contenido || \'\').trim()'));
check('T72-05', 'selector persiste la eleccion en STORE.data.ensayoSel', HAS('js/ensayo.js', "STORE.data.ensayoSel = { tipo: it.tipo, id: it.id }") && HAS('js/ensayo.js', 'STORE.scheduleSave()'));
check('T72-06', 'tomas compartidas para textos (id plano) y aisladas para el resto (tipo:id)', HAS('js/ensayo.js', "var idTomas = it.tipo === 'texto' ? it.id : it.tipo + ':' + it.id"));
check('T72-07', 'render del bloque relee el material vivo del cuaderno', HAS('js/ensayo.js', 'var vivo = material().filter'));
check('T72-08', 'info con conteo de palabras y enlace a su pagina', HAS('js/ensayo.js', 'UTIL.words(it.contenido)') && HAS('js/ensayo.js', 'Abrir en su pagina'));
check('T72-09', 'mensaje honesto cuando el cuaderno no tiene material', HAS('js/ensayo.js', 'Todavia no hay material con contenido'));
check('T72-10', 'la seccion usa la firma render(wrap, live, idTomas)', HAS('js/ensayo.js', 'render: function (wrap, live, idTomas)'));
check('T72-11', 'el bloque dentro de cada texto sigue vivo (notebook.js intacto)', HAS('js/notebook.js', 'ensayo-seccion') && HAS('js/notebook.js', "ENSAYO.render(view.querySelector('#ensayo-wrap'), textoVivo)"));

/* ---------- 2. Desfile corregido + velocidad ajustable + grabar ---------- */
check('T72-12', 'el desfile scrollea el overlay (contenedor real del scroll) con velocidad variable', HAS('js/ensayo.js', 'ov.scrollTop += vel') && NOT('js/ensayo.js', 'texta.scrollTop += 1'));
check('T72-21', 'boton de velocidad en la barra del teleprompter, cicla de x0.5 a x5', HAS('js/ensayo.js', 'data-ens-vel') && HAS('js/ensayo.js', 'var VELOCIDADES = [0.5, 1, 2, 3, 5]'));
check('T72-22', 'cambiar la velocidad reinicia el desfile sin perder el estado on', HAS('js/ensayo.js', 'if (desfile) arrancarDesfile();'));
check('T72-23', 'grabar desde el teleprompter: boton, zona de grabacion y parada propias', HAS('js/ensayo.js', 'data-ens-recov') && HAS('js/ensayo.js', 'data-ens-zonaov') && HAS('js/ensayo.js', 'data-ens-tiempoov') && HAS('js/ensayo.js', 'data-ens-pararov') && HAS('js/ensayo.js', 'function grabarOv()'));
check('T72-24', 'la toma del teleprompter usa el mismo idTomas (aparece en A/B del bloque y de la seccion)', HAS('js/ensayo.js', 'textoId: textoId, titulo: t.titulo') && NOT('js/ensayo.js', 'textoId: t.id'));
check('T72-25', 'cerrar el teleprompter detiene una grabacion en curso (y la guarda)', HAS('js/ensayo.js', "if (ovRec && ovRec.state === 'recording') ovRec.stop();") && HAS('js/ensayo.js', 'refrescarTomas();'));

/* ---------- 3. Buscar como pop-up ---------- */
check('T72-13', 'panel Buscar fijo bajo el boton (popover, no banda ancha)', HAS('styles.css', 'position: fixed; top: 56px; right: 10px; width: min(640px, 94vw)'));
check('T72-14', 'popover con borde, sombra y radio, ocultable de verdad con [hidden]', HAS('styles.css', 'box-shadow: 0 10px 30px rgba(0,0,0,.2)') && HAS('styles.css', '.search-panel[hidden] { display: none; }'));
check('T72-15', 'en movil el popover ocupa casi todo el ancho', HAS('styles.css', '@media (max-width: 640px) { .search-panel { right: 3vw; width: 94vw; } }'));
check('T72-16', 'el popover sigue fuera de la impresion', HAS('styles.css', '.no-print, .topbar, .sidebar, .footer, .search-panel'));

/* ---------- 4. Cierre al hacer clic fuera ---------- */
check('T72-17', 'listener pointerdown cierra el panel al pulsar fuera', HAS('js/app.js', "document.addEventListener('pointerdown', function (ev) {\n      if (panel.hidden) return;"));
check('T72-18', 'no cierra si el clic es dentro del panel o sobre el boton Buscar', HAS('js/app.js', 'if (panel.contains(t)) return;') && HAS('js/app.js', "if (btn && (t === btn || btn.contains(t))) return;"));

/* ---------- 5. Sintaxis + archivo unico ---------- */
check('T72-19', 'sintaxis valida en todos los js/', (function () {
  var bien = true;
  fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; }).forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T72-20', 'archivo unico regenerado con la seccion y el popover', solo.indexOf('window.ENSAYO.renderSeccion') !== -1 && solo.indexOf("it.tipo === 'texto' ? it.id : it.tipo + ':' + it.id") !== -1 && solo.indexOf('#/ensayo') !== -1);

console.log(fails === 0 ? 'VERIFY-T72: ' + total + '/' + total + ' OK' : 'VERIFY-T72: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
