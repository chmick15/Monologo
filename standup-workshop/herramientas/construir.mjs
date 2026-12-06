/* ============================================================
   Construcción de las herramientas autónomas (Taller Nanard).

   Uso:  node herramientas/construir.mjs
   Genera:
     - herramientas/guia-personal.html  (plantilla + guia-data.js incrustado)
     - herramientas/revisor-guia.html   (plantilla + guia-data.js incrustado)

   Las plantillas son guia-personal.src.html y revisor-guia.src.html;
   los marcadores comentados se sustituyen:
     __GUIA_DATA__      → guia-data.js
     __APP_BODY__       → cuerpo de index.html sin <script>
     __TRAD_DATA__      → window.TRAD_DATA = {scripts, reporte, dicts, indice}
   ============================================================ */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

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

