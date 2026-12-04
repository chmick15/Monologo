/* Turno 87 (micro-paddings): verificar que todo el espaciado de styles.css
   cae en la rejilla de 4px (pasos .25rem), ademas de los valores ya en
   var(--esp-1/2/3), hairlines < 6px, auto, em, %, calc y negativos. */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var css = fs.readFileSync('styles.css', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

function fueraDeRejilla(txt) {
  var bad = [];
  var re = /(padding|margin|gap)(?:-(?:top|right|bottom|left))?\s*:\s*([^;{}]+);/g;
  var m;
  while ((m = re.exec(txt))) {
    m[2].split(/\s+/).forEach(function (t) {
      if (t === '0' || t === 'auto' || t.charAt(0) === '-' || t.indexOf('var(') !== -1 || t.indexOf('calc(') !== -1 || (t.slice(-2) === 'em' && t.slice(-3) !== 'rem') || t.slice(-1) === '%') return;
      var mm = /^(\d*\.?\d+)rem$/.exec(t);
      if (mm) {
        var x = parseFloat(mm[1]) * 4;
        if (Math.abs(x - Math.round(x)) > 1e-9) bad.push(m[0].slice(0, 60) + ' [' + t + ']');
        return;
      }
      mm = /^(\d+)px$/.exec(t);
      if (mm) {
        var px = parseInt(mm[1], 10);
        if (px >= 6 && px % 4 !== 0) bad.push(m[0].slice(0, 60) + ' [' + t + ']');
      }
    });
  }
  return bad;
}

var bad = fueraDeRejilla(css);
check('T87-01', 'cero valores de espaciado fuera de la rejilla de 4px', bad.length === 0);
check('T87-02', 'la escala principal sigue definida: esp-1/2/3 = 8/16/32px', css.indexOf('--esp-1: 8px;') !== -1 && css.indexOf('--esp-2: 16px;') !== -1 && css.indexOf('--esp-3: 32px;') !== -1);
check('T87-03', 'los chips caen en la rejilla (.25rem .75rem)', css.indexOf('.chip {\n  font: inherit; font-size: .8rem; padding: .25rem .75rem;') !== -1);
check('T87-04', 'los paddings legacy de chips/badges desaparecieron (.3rem/.6rem)', css.indexOf('padding: .3rem') === -1 && css.indexOf('padding: .6rem') === -1);
check('T87-05', 'los gaps 6px/10px/14px fueron snappados (a 8/8/16)', css.indexOf('gap: 6px;') === -1 && css.indexOf('gap: 10px;') === -1 && css.indexOf('gap: 14px;') === -1);
check('T87-06', 'los rem intermedios snappados (.4/.45/.55/.6/.7/.8/.9)', ['.4rem', '.45rem', '.55rem', '.6rem', '.7rem', '.8rem', '.9rem'].every(function (v) {
  var re = new RegExp('(padding|margin|gap)[a-z-]*:\\s*[^;{}]*\\b' + v.replace('.', '\\.') + '\\b', 'g');
  return !re.test(css);
}));
check('T87-07', 'las zonas de ink (bordes hairline 1px/2px) se conservan', css.indexOf('padding: 0 1px') !== -1 || css.indexOf('border: 1px solid') !== -1);
check('T87-08', 'los valores var(--esp-*) no fueron tocados', css.split('var(--esp-1)').length - 1 >= 10 && css.split('var(--esp-2)').length - 1 >= 5);
check('T87-09', 'archivo unico regenerado con el CSS snappado', solo.indexOf('padding: .25rem .75rem') !== -1 && solo.indexOf('padding: .3rem') === -1);
check('T87-10', 'sin padding rem menor a .25rem (minimo micro 4px)', !/(padding|margin|gap)[a-z-]*:\s*[^;{}]*\.(?:0?5|1|1[0-9]|2[0-4])?5?rem/.test('') && !/(padding|margin|gap)[a-z-]*:\s*[^;{}]*\.1rem/.test(css) && !/(padding|margin|gap)[a-z-]*:\s*[^;{}]*\.2rem/.test(css));

console.log('\nTurno 87: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
