/* Extrae los datos del taller (window.DATA, MECHANISMS, GLOSARIO) a JSON
   para el generador de PDF. Uso:  node extraer-datos.js  */
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const ctx = { window: { DATA: {}, MECHANISMS: [] }, console };
vm.createContext(ctx);

const dataDir = path.join(ROOT, 'js', 'data');
for (const f of fs.readdirSync(dataDir).sort()) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), ctx, { filename: f });
}
vm.runInContext(
  fs.readFileSync(path.join(ROOT, 'js', 'glosario.js'), 'utf8'),
  ctx, { filename: 'glosario.js' });

const w = ctx.window;
const out = {
  DATA: w.DATA,
  MECHANISMS: w.MECHANISMS || [],
  GLOSARIO: w.GLOSARIO || []
};
fs.writeFileSync(path.join(__dirname, 'data.json'), JSON.stringify(out));
console.log('data.json:',
  (out.DATA.modulos || []).length, 'modulos,',
  (out.MECHANISMS || []).length, 'mecanismos,',
  (out.DATA.creatividad || []).length, 'creatividad,',
  (out.DATA.sesiones || []).length, 'sesiones,',
  (out.GLOSARIO || []).length, 'glosario');
