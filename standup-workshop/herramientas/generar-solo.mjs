/* Genera taller-standup-unsoloarchivo.html: index.html con styles.css
   incrustado en <style> y cada <script src> con su contenido inline.
   Uso: node herramientas/generar-solo.mjs */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(__dirname, '..');

let html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');

const css = fs.readFileSync(path.join(RAIZ, 'styles.css'), 'utf8');
html = html.replace('<link rel="stylesheet" href="styles.css">', () => '<style>\n' + css + '\n</style>');

html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
  const contenido = fs.readFileSync(path.join(RAIZ, src), 'utf8');
  if (contenido.includes('</script')) throw new Error(src + ' contiene </script');
  return '<script>\n' + contenido + '\n</script>';
});

const destino = path.join(RAIZ, 'taller-standup-unsoloarchivo.html');
fs.writeFileSync(destino, html);
console.log('taller-standup-unsoloarchivo.html: ' + Math.round(html.length / 1024) + ' KB');
