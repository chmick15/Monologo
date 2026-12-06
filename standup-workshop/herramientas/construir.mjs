/* ============================================================
   Construcción de las herramientas autónomas (Taller Nanard).

   Uso:  node herramientas/construir.mjs
   Genera:
     - herramientas/guia-personal.html  (plantilla + guia-data.js incrustado)
     - herramientas/revisor-guia.html   (plantilla + guia-data.js incrustado)
     - herramientas/trad-taller.html    (plantilla + cuerpo de index.html
                                          + reporte/dicts/índice de literales)

   Las plantillas son guia-personal.src.html, revisor-guia.src.html y
   trad-taller.src.html; los marcadores comentados se sustituyen:
     __GUIA_DATA__      → guia-data.js
     __APP_BODY__       → cuerpo de index.html sin <script>
     __TRAD_DATA__      → window.TRAD_DATA = {scripts, reporte, dicts, indice}
   ============================================================ */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { listaUnicos } from './trad/lib-lista.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const datos = fs.readFileSync(path.join(__dirname, 'guia-data.js'), 'utf8').trim();

function construir(plantilla, destino) {
  const src = fs.readFileSync(path.join(__dirname, plantilla), 'utf8');
  if (!src.includes('/*__GUIA_DATA__*/')) {
    throw new Error('Marcador /*__GUIA_DATA__*/ no encontrado en ' + plantilla);
  }
  const out = src.replace('/*__GUIA_DATA__*/', () => datos);
  fs.writeFileSync(path.join(__dirname, destino), out);
  console.log(destino + ': ' + Math.round(out.length / 1024) + ' KB');
}

construir('guia-personal.src.html', 'guia-personal.html');
construir('revisor-guia.src.html', 'revisor-guia.html');

/* ---------- trad-taller.html : l'app réelle + données de couverture ---------- */
function construirTradTaller() {
  const plantilla = fs.readFileSync(path.join(__dirname, 'trad-taller.src.html'), 'utf8');

  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const iniBody = index.indexOf('<body>') + '<body>'.length;
  const finBody = index.indexOf('<script src=');
  if (iniBody < 6 || finBody < 0) throw new Error('index.html: estructura inesperada');
  const cuerpo = index.slice(iniBody, finBody).replace(/<noscript>[\s\S]*?<\/noscript>/, '').trim();

  const scripts = { es: [...index.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]) };
  scripts.fr = scripts.es.filter(p => p !== 'js/data/fr-guia.js');

  const reporte = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'reporte.json'), 'utf8'));
  const inventario = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'inventario.json'), 'utf8'));
  const dicts = {};
  const frlists = {};
  for (const f of fs.readdirSync(path.join(__dirname, 'trad', 'dicts'))) {
    if (!f.endsWith('.json')) continue;
    if (f.endsWith('.frlist.json')) {
      frlists['js/' + f.replace(/__/, '/').replace(/\.frlist\.json$/, '')] =
        JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'dicts', f), 'utf8'));
      continue;
    }
    dicts['js/' + f.replace(/__/, '/').replace(/\.json$/, '')] =
      JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'dicts', f), 'utf8')).chunks || {};
  }

  const normar = s => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  const indice = [];
  for (const a of Object.keys(inventario)) {
    if (!inventario[a] || !inventario[a].lista) continue;
    let idx = 0;
    for (const lit of inventario[a].lista) {
      const t = normar(lit.raw);
      if (t) indice.push({ a, r: lit.raw, t, i: idx });
      idx++;
    }
  }

  let glosario = {};
  try { glosario = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'glosario.json'), 'utf8')); } catch (e) {}
  const data = 'window.TRAD_DATA = ' + JSON.stringify({ scripts, reporte, dicts, frlists, indice, glosario }) + ';';
  let out = plantilla.replace('<!--__APP_BODY__-->', () => cuerpo);
  out = out.replace('/*__TRAD_DATA__*/', () => data);
  if (out.includes('<!--__APP_BODY__-->') || out.includes('<script>/*__TRAD_DATA__*/</script>') || !out.includes('window.TRAD_DATA')) {
    throw new Error('trad-taller.src.html: marcador no sustituido');
  }
  fs.writeFileSync(path.join(__dirname, 'trad-taller.html'), out);
  console.log('trad-taller.html: ' + Math.round(out.length / 1024) + ' KB (indice: ' + indice.length + ' literales)');
}

construirTradTaller();
