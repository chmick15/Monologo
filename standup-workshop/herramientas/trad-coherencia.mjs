/* ============================================================
   Coherencia terminológica entre los dicts FR (Turno 101).

   Uso:
     node herramientas/trad-coherencia.mjs            informe resumido
     node herramientas/trad-coherencia.mjs --todo     muestra todos los casos
     node herramientas/trad-coherencia.mjs --resumen  casos del glosario agrupados por término
     node herramientas/trad-coherencia.mjs --strict   sale 1 si hay casos

   Comprueba, sobre herramientas/trad/glosario.json:
     1. Término del glosario presente en la clave ES cuyo esperado FR
        falta en el valor FR (incoherencia de terminología).
     2. Misma clave ES presente en varios dicts con FR distintas
        (riesgo de divergencia entre archivos).
   Nunca modifica nada: solo informa.
   ============================================================ */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DICTS = path.join(__dirname, 'trad', 'dicts');
const glosario = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'glosario.json'), 'utf8'));
const TODO = process.argv.includes('--todo');
const STRICT = process.argv.includes('--strict');
const RESUMEN = process.argv.includes('--resumen');

function terminosDe(txt) {
  const bajos = String(txt).toLowerCase();
  return Object.keys(glosario).filter(t => {
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^a-záéíóúñü])' + esc + '([^a-záéíóúñü]|$)', 'i').test(bajos);
  });
}

const dicts = {};
for (const f of fs.readdirSync(DICTS)) {
  if (!f.endsWith('.json') || f.endsWith('.frlist.json')) continue;
  dicts[f.replace(/\.json$/, '')] = JSON.parse(fs.readFileSync(path.join(DICTS, f), 'utf8')).chunks || {};
}

const casosGlosario = [];
const porClave = {};
for (const [nom, chunks] of Object.entries(dicts)) {
  for (const [es, fr] of Object.entries(chunks)) {
    (porClave[es] = porClave[es] || []).push({ nom, fr });
    for (const t of terminosDe(es)) {
      const esperado = glosario[t];
      if (t === esperado) continue;
      if (String(fr).toLowerCase().includes(esperado.toLowerCase())) continue;
      casosGlosario.push({ nom, es, fr, t, esperado });
    }
  }
}

/* Deux FR qui ne diffèrent que par l'échappement (\u00e9 vs é) se rendent
   à l'identique : on compare le rendu, pas l'échappement. */
function desescapar(s) {
  return String(s).replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

const casosDivergencia = [];
for (const [es, usos] of Object.entries(porClave)) {
  const frs = [...new Set(usos.map(u => desescapar(u.fr)))];
  if (usos.length > 1 && frs.length > 1) casosDivergencia.push({ es, usos });
}

console.log('— Coherencia terminológica (glosario: ' + Object.keys(glosario).length + ' términos) —');
console.log('términos del glosario ausentes en la FR:', casosGlosario.length);
const porArchivo = {};
casosGlosario.forEach(c => { porArchivo[c.nom] = (porArchivo[c.nom] || 0) + 1; });
Object.entries(porArchivo).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log('  ', k.padEnd(30), n));

if (RESUMEN) {
  const porTermino = {};
  casosGlosario.forEach(c => { const k = c.t + ' → ' + c.esperado; (porTermino[k] = porTermino[k] || []).push(c.nom); });
  console.log('\n— Resumen por término —');
  Object.entries(porTermino).sort((a, b) => b[1].length - a[1].length).forEach(([k, lits]) => {
    const porArch = {};
    lits.forEach(n => { porArch[n] = (porArch[n] || 0) + 1; });
    console.log('  ', k.padEnd(28), String(lits.length).padStart(3), ' |',
      Object.entries(porArch).sort((a, b) => b[1] - a[1]).map(([a, n]) => a + '×' + n).join(', '));
  });
  process.exit(0);
}
if (TODO) casosGlosario.slice(0, 80).forEach(c =>
  console.log(' -', c.nom, '|', JSON.stringify(c.t), '→ esperado', JSON.stringify(c.esperado), '|', JSON.stringify(c.es.slice(0, 60)), '=>', JSON.stringify(c.fr.slice(0, 60))));
console.log('claves ES compartidas con FR divergentes:', casosDivergencia.length);
if (TODO || casosDivergencia.length <= 20) casosDivergencia.forEach(c => {
  console.log(' -', JSON.stringify(c.es.slice(0, 60)), '=>', c.usos.map(u => u.nom + ':' + JSON.stringify(u.fr.slice(0, 40))).join(' | '));
});

if (STRICT && (casosGlosario.length || casosDivergencia.length)) process.exit(1);
