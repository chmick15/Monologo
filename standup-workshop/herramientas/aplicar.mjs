/* ============================================================
   Aplicación de la guía personalizada al repo (Taller Nanard).

   Uso:
     node herramientas/aplicar.mjs <sesion.json>          aplica ES (y escribe informe)
     node herramientas/aplicar.mjs <sesion.json> --fr     regenera js/data/fr-guia.js
     node herramientas/aplicar.mjs --comprobar            prueba de ida y vuelta sin cambios

   Formato de <sesion.json> (export de guia-personal / revisor-guia):
     { "edits": { "<clave>": { "es": "texto final ES", "fr": "texto FR" } },
       "meta": { … } }
   Solo se aplican las claves cuyo texto difiera del original.

   Garantías:
     - Se reescanea cada archivo de datos y se localiza el literal por ruta.
     - Si el texto actual del repo difiere del texto que vio la herramienta,
       la clave se rechaza (aviso) y no se toca nada para esa clave.
     - Nunca se modifica nada fuera de los literales localizados.
   ============================================================ */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { escanear, codificar, decodificar as decodificarImport } from './lib/escaner.mjs';
import { reetiquetar } from './lib/reetiquetar.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(__dirname, '..');
const GUIA_DATA = path.join(__dirname, 'guia-data.js');

function leerUnidades() {
  const json = fs.readFileSync(GUIA_DATA, 'utf8').replace(/^[\s\S]*?window\.GUIA = /, '').replace(/;\s*$/, '');
  return JSON.parse(json).unidades;
}

const SUF = '.bak-aplicar';

function escanearArchivo(rutaAbs) {
  const src = fs.readFileSync(rutaAbs, 'utf8');
  const { literales } = escanear(src);
  return { src, literales: reetiquetar(literales) };
}

function aplicarEdits(sesion) {
  const unidades = leerUnidades();
  const porClave = new Map(unidades.map(u => [u.k, u]));
  const edits = sesion.edits || {};
  const claves = Object.keys(edits).filter(k => {
    const e = edits[k];
    return e && ((typeof e.es === 'string' && e.es !== '') || (typeof e.fr === 'string' && e.fr !== ''));
  });

  const porArchivo = new Map();
  const informe = { aplicadas: [], rechazadas: [], sinCambio: [], frNuevas: 0 };
  const frMap = {};

  for (const k of claves) {
    const u = porClave.get(k);
    const e = edits[k];
    if (e.fr && e.fr.trim()) { frMap[k] = e.fr; }
    if (!u) { informe.rechazadas.push([k, 'clave desconocida (¿guia-data.js desactualizado?)']); continue; }
    if (typeof e.es !== 'string' || !e.es.trim() || e.es === u.es) {
      if (typeof e.es === 'string' && e.es === u.es) informe.sinCambio.push(k);
      else if (!e.es) { /* solo FR */ }
      else informe.rechazadas.push([k, 'texto ES vacío']);
      continue;
    }
    if (!porArchivo.has(u.archivo)) porArchivo.set(u.archivo, escanearArchivo(path.join(RAIZ, u.archivo)));
    porArchivo.get(u.archivo).__edits = porArchivo.get(u.archivo).__edits || [];
    porArchivo.get(u.archivo).__edits.push({ k, nueva: e.es, esperada: u.es, unidad: u });
  }

  for (const [archivo, datos] of porArchivo) {
    const rutaAbs = path.join(RAIZ, archivo);
    const { src, literales } = datos;
    const porRuta = new Map();
    for (const l of literales) {
      if (porRuta.has(l.path)) { porRuta.set(l.path, null); continue; } // ambiguo
      porRuta.set(l.path, l);
    }
    let nuevoSrc = src;
    let offset = 0;
    const reemplazos = [];
    for (const ed of datos.__edits) {
      const lit = porRuta.get(ed.unidad.k);
      if (!lit) { informe.rechazadas.push([ed.k, 'ruta no encontrada en ' + archivo]); continue; }
      if (lit === null) { informe.rechazadas.push([ed.k, 'ruta ambigua en ' + archivo]); continue; }
      if (lit.value !== ed.esperada) {
        informe.rechazadas.push([ed.k, 'el texto del repo cambió desde la extracción — regenera guia-data.js']);
        continue;
      }
      reemplazos.push({ start: lit.start, end: lit.end, texto: lit.quote + codificar(ed.nueva, lit.quote) + lit.quote, k: ed.k });
    }
    reemplazos.sort((a, b) => a.start - b.start);
    for (let i = 1; i < reemplazos.length; i++) {
      if (reemplazos[i].start < reemplazos[i - 1].end) {
        informe.rechazadas.push([reemplazos[i].k, 'solape de literales']);
        reemplazos.splice(i, 1);
        i--;
      }
    }
    for (const r of reemplazos) {
      nuevoSrc = nuevoSrc.slice(0, r.start + offset) + r.texto + nuevoSrc.slice(r.end + offset);
      offset += r.texto.length - (r.end - r.start);
      informe.aplicadas.push([r.k, archivo]);
    }
    if (reemplazos.length) {
      fs.copyFileSync(rutaAbs, rutaAbs + SUF);
      fs.writeFileSync(rutaAbs, nuevoSrc);
    }
  }

  return { informe, frMap };
}

function generarFr(frMap) {
  const cuerpo = JSON.stringify({ generado: new Date().toISOString(), textos: frMap }, null, 1);
  const salida =
    '/* fr-guia.js — generado por herramientas/aplicar.mjs --fr. NO editar a mano.\n' +
    '   Textos FR de la guía personalizada; los aplica js/i18n.js en runtime. */\n' +
    'window.GUIA_FR = ' + cuerpo + ';\n';
  fs.writeFileSync(path.join(RAIZ, 'js', 'data', 'fr-guia.js'), salida);
  return Object.keys(frMap).length;
}

function comprobar() {
  // Prueba de ida y vuelta: recodificar cada literal debe ser inofensivo.
  // Criterio: byte-idéntico cuando el estilo lo permite; si no, igualdad
  // semántica (decodificar(reencodificado) === valor original).
  const unidades = leerUnidades();
  const archivos = [...new Set(unidades.map(u => u.archivo))];
  let total = 0, octetos = 0, semanticos = 0, fallos = [];
  for (const archivo of archivos) {
    const rutaAbs = path.join(RAIZ, archivo);
    const { src, literales } = escanearArchivo(rutaAbs);
    const porRuta = new Map();
    for (const l of literales) porRuta.set(l.path, l);
    const lista = [...porRuta.values()].sort((a, b) => a.start - b.start);
    for (const lit of lista) {
      total++;
      const reenc = codificar(lit.value, lit.quote);
      const entre = src.slice(lit.start + 1, lit.end - 1);
      if (reenc === entre) { octetos++; continue; }
      if (decodificarImport(reenc, lit.quote) === lit.value) { semanticos++; continue; }
      fallos.push(archivo + ' ' + lit.path);
    }
  }
  console.log('Ida y vuelta: ' + octetos + '/' + total + ' byte-idénticos, ' + semanticos + ' semánticos (equivalentes), ' + fallos.length + ' fallos');
  if (fallos.length) { console.log('FALLOS:\n' + fallos.join('\n')); process.exitCode = 1; }
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--comprobar')) { comprobar(); return; }
  const fichero = args.find(a => !a.startsWith('--'));
  if (!fichero) {
    console.log('Uso: node herramientas/aplicar.mjs <sesion.json> [--fr] | --comprobar');
    process.exit(1);
  }
  const sesion = JSON.parse(fs.readFileSync(fichero, 'utf8'));
  const { informe, frMap } = aplicarEdits(sesion);
  console.log('Aplicadas: ' + informe.aplicadas.length);
  console.log('Sin cambio: ' + informe.sinCambio.length);
  console.log('Rechazadas: ' + informe.rechazadas.length);
  informe.rechazadas.slice(0, 20).forEach(([k, m]) => console.log('  ✗ ' + k + ' — ' + m));
  if (args.includes('--fr')) {
    const n = generarFr(frMap);
    console.log('FR: ' + n + ' textos escritos en js/data/fr-guia.js');
  }
}

main();
