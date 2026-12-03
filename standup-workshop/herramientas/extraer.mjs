/* ============================================================
   Extracción del contenido editable del taller → guia-data.js

   Uso:  node herramientas/extraer.mjs
   Genera: herramientas/guia-data.js  (window.GUIA.unidades)

   Cada unidad: { k, fam, famTit, tit, tipo, es, fr, idea }
     k      clave estable (m01.secciones.2.h, mech.4.ejemplo, c05.consigna…)
     fam    familia para agrupar en la interfaz
     famTit etiqueta visible de la familia
     tit    título corto de contexto (módulo / ejercicio / sección)
     tipo   'txt' | 'html' (html ⇒ las etiquetas se protegen al editar)
     es     texto actual (español, fuente del repo)
     fr     versión francesa ('' hasta que se traduzca)
     idea   explicación existente del taller (sin inventar nada)
   ============================================================ */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';
import { escanear } from './lib/escaner.mjs';
import { reetiquetar } from './lib/reetiquetar.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(__dirname, '..');

const ARCHIVOS = [
  'js/data/modulos-a.js',
  'js/data/modulos-b.js',
  'js/data/modulos-c.js',
  'js/data/modulos-d.js',
  'js/data/modulos-e.js',
  'js/data/modulos-f.js',
  'js/data/modulos-g.js',
  'js/data/mechanisms.js',
  'js/data/creatividad.js',
  'js/data/sesiones.js',
  'js/data/biblio.js',
  'js/rutas.js',
  'js/glosario.js'
];

const esHTML = s => /<[a-zA-Z/][^>]*>/.test(s);

function construir(archivo, literalesBrutas) {
  const literales = reetiquetar(literalesBrutas);
  const porRuta = new Map();
  for (const l of literales) {
    if (!porRuta.has(l.path)) porRuta.set(l.path, l.value);
  }
  const val = r => porRuta.get(r);
  const unidades = [];
  const num = s => String(s).match(/\d+/)?.[0] || '';
  const limpio = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

  function add(k, fam, famTit, tit, value, idea, tipoForzado) {
    if (value == null) return;
    const s = String(value);
    if (!s.trim()) return;
    unidades.push({
      k, fam, famTit,
      tit: tit || '',
      tipo: tipoForzado || (esHTML(s) ? 'html' : 'txt'),
      es: s, fr: '',
      idea: idea || ''
    });
  }

  const modulosVistos = new Set();
  for (const l of literales) {
    const m = l.path.match(/^m(\d+)\.(.*)$/);
    if (!m) continue;
    const id = 'm' + m[1];
    const resto = m[2];
    const tituloMod = val(id + '.titulo') || id.toUpperCase();
    const objetivoMod = val(id + '.objetivo') || '';
    const comoUsarlo = val(id + '.comoUsarlo') || '';
    const famTit = 'Módulo ' + num(id) + ' · ' + limpio(tituloMod);
    const contextoMod = (objetivoMod ? 'Objetivo del módulo: ' + limpio(objetivoMod) : '') +
      (comoUsarlo ? ' · Cómo usarlo: ' + limpio(comoUsarlo) : '');

    if (modulosVistos.has(id)) continue;
    modulosVistos.add(id);

    add(id + '.titulo', id, famTit, famTit, tituloMod);
    add(id + '.sub', id, famTit, famTit, val(id + '.sub'), contextoMod);
    add(id + '.objetivo', id, famTit, famTit, objetivoMod, contextoMod);
    add(id + '.comoUsarlo', id, famTit, famTit, comoUsarlo, contextoMod);

    // secciones
    for (const l2 of literales) {
      const ms = l2.path.match(new RegExp('^' + id + '\\.secciones\\.(\\d+)\\.(t|h)$'));
      if (!ms) continue;
      const [, j, campo] = ms;
      const titSec = val(id + '.secciones.' + j + '.t') || ('Sección ' + (Number(j) + 1));
      add(id + '.secciones.' + j + '.' + campo, id, famTit,
        'Sección ' + (Number(j) + 1) + ' · ' + limpio(titSec),
        l2.value, campo === 't' ? '' : contextoMod);
    }

    // ejercicios (con id propio)
    for (const l2 of literales) {
      const me = l2.path.match(new RegExp('^' + id + '\\.ejercicios\\.(\\d+)\\.(.+)$'));
      if (!me) continue;
      const [, j, campo] = me;
      const eid = val(id + '.ejercicios.' + j + '.id') || (id + '.ej' + j);
      const titEj = val(id + '.ejercicios.' + j + '.titulo') || eid;
      const objEj = val(id + '.ejercicios.' + j + '.objetivo') || '';
      const etiqueta = 'Ejercicio · ' + limpio(titEj);
      if (campo === 'id' || campo === 'duracion') continue;
      if (/^fields\.\d+\.(label|ph)$/.test(campo)) continue;
      if (/^ejemplo\.\d+\.label$/.test(campo)) continue;
      add(id + '.ejercicios.' + j + '.' + campo, id, famTit, etiqueta + ' · ' + campo, l2.value, objEj);
    }
  }

  // mechanisms: mech.<i>.<prop>
  const litsMech = literales.filter(l => /^mech\.\d+\./.test(l.path));
  const mechVistos = new Set();
  for (const l of litsMech) {
    const mm = l.path.match(/^mech\.(\d+)\.(\w+)$/);
    if (!mm) continue;
    const [, i, prop] = mm;
    if (!mechVistos.has(i)) {
      mechVistos.add(i);
    }
    const nombre = val('mech.' + i + '.nombre') || ('Mecanismo ' + (Number(i) + 1));
    const resumen = val('mech.' + i + '.resumen') || '';
    const famTit = 'Mecanismos (módulo 03)';
    add(l.path, 'mech', famTit,
      'Mecanismo ' + (Number(i) + 1) + ' · ' + limpio(nombre) + ' · ' + prop,
      l.value, prop === 'resumen' ? '' : resumen);
  }

  // creatividad: c<nn>.<prop…>
  const vistosC = new Set();
  for (const l of literales) {
    const mc = l.path.match(/^c(\d+)\.(.+)$/);
    if (!mc) continue;
    const id = 'c' + mc[1];
    const campo = mc[2];
    if (vistosC.has(id + '.' + campo)) continue;
    vistosC.add(id + '.' + campo);
    const titulo = val(id + '.titulo') || id;
    const explic = val(id + '.explicacion') || '';
    const cat = val(id + '.cat') || '';
    const famTit = 'Creatividad · ' + cat;
    if (campo === 'cat' || campo === 'nivel' || campo === 'duracion') continue;
    if (/^fields\.\d+\.(label|ph)$/.test(campo)) continue;
    add(id + '.' + campo, id, famTit, limpio(titulo) + ' · ' + campo, l.value,
      campo === 'explicacion' ? '' : explic);
  }

  // sesiones: s<n>.…
  const vistosS = new Set();
  for (const l of literales) {
    const ms = l.path.match(/^s(\d+)\.(.+)$/);
    if (!ms) continue;
    const id = 's' + ms[1];
    const campo = ms[2];
    if (vistosS.has(id + '.' + campo)) continue;
    vistosS.add(id + '.' + campo);
    const titulo = val(id + '.titulo') || id;
    const famTit = limpio(titulo);
    const objetivos = [];
    for (const l2 of literales) {
      const mo = l2.path.match(new RegExp('^' + id + '\\.objetivos\\.(\\d+)$'));
      if (mo) objetivos.push(l2.value);
    }
    const contexto = objetivos.length ? 'Objetivos de la sesión: ' + objetivos.map(limpio).join(' / ') : '';
    if (campo === 'duracion') continue;
    if (/^ejercicios\.\d+\.(id|duracion)$/.test(campo)) continue;
    if (/^ejercicios\.\d+\.fields\.\d+\.(label|ph)$/.test(campo)) continue;
    if (/^ejercicios\.\d+\.ejemplo\.\d+\.label$/.test(campo)) continue;
    if (/^ejercicios\.\d+\./.test(campo)) {
      const j = campo.match(/^ejercicios\.(\d+)\./)[1];
      const eid = val(id + '.ejercicios.' + j + '.id') || (id + '.ej' + j);
      const titEj = val(id + '.ejercicios.' + j + '.titulo') || eid;
      const objEj = val(id + '.ejercicios.' + j + '.objetivo') || '';
      add(id + '.' + campo, id, famTit, 'Ejercicio · ' + limpio(titEj) + ' · ' + campo, l.value, objEj);
      continue;
    }
    add(id + '.' + campo, id, famTit, limpio(titulo) + ' · ' + campo, l.value,
      /^teoria\./.test(campo) ? contexto : (campo === 'objetivos' ? '' : contexto));
  }

  // biblio
  const famBiblio = 'Bibliografía y fuentes';
  for (const l of literales) {
    const ml = l.path.match(/^biblio\.libros\.(\d+)\.aportacion$/);
    if (ml) {
      const autor = val('biblio.libros.' + ml[1] + '.autor') || '';
      const titulo = val('biblio.libros.' + ml[1] + '.titulo') || '';
      add(l.path, 'biblio', famBiblio, 'Libro · ' + limpio(autor) + ' · ' + limpio(titulo), l.value);
      continue;
    }
    const mi = l.path.match(/^biblio\.(\w+)\.intro$/);
    if (mi) {
      add(l.path, 'biblio', famBiblio, 'Fuente · ' + mi[1] + ' · intro', l.value);
      continue;
    }
    const mo = l.path.match(/^biblio\.(\w+)\.otros\.(\d+)\.(tema|nota)$/);
    if (mo) {
      add(l.path, 'biblio', famBiblio, 'Fuente · ' + mo[1] + ' · ' + mo[3], l.value);
      continue;
    }
    const mn = l.path.match(/^biblio\.(\w+)\.inspiraNota$/);
    if (mn) {
      add(l.path, 'biblio', famBiblio, 'Fuente · ' + mn[1] + ' · nota de inspiración', l.value);
      continue;
    }
    const mc2 = l.path.match(/^biblio\.comoEstaConstruido\.capas\.(\d+)\.(t|h)$/);
    if (mc2) {
      add(l.path, 'biblio', famBiblio, 'Cómo está construido · capa ' + (Number(mc2[1]) + 1) + ' · ' + mc2[2], l.value);
      continue;
    }
    if (l.path === 'biblio.comoEstaConstruido.advertencia') {
      add(l.path, 'biblio', famBiblio, 'Cómo está construido · advertencia', l.value);
      continue;
    }
  }

  // rutas: ruta.<id>.…
  const vistosR = new Set();
  for (const l of literales) {
    const mr = l.path.match(/^ruta\.([a-z0-9-]+)\.(.+)$/);
    if (!mr) continue;
    const id = mr[1];
    const campo = mr[2];
    if (vistosR.has(id + '.' + campo)) continue;
    vistosR.add(id + '.' + campo);
    const titulo = val('ruta.' + id + '.titulo') || id;
    const sub = val('ruta.' + id + '.sub') || '';
    const famTit = 'Camino · ' + limpio(titulo);
    if (campo === 'id' || campo === 'emoji' || campo === 'duracion' || /^pasos\.\d+\.(k|tipo|ref)$/.test(campo)) continue;
    add('ruta.' + id + '.' + campo, 'ruta-' + id, famTit, limpio(titulo) + ' · ' + campo, l.value, sub);
  }

  // glosario: glos.<i> (solo definiciones; el término no se reescribe)
  for (const l of literales) {
    const mg = l.path.match(/^glos\.(\d+)\.def$/);
    if (!mg) continue;
    const termino = val('glos.' + mg[1] + '.t') || ('Término ' + mg[1]);
    const cat = val('glos.' + mg[1] + '.cat') || '';
    add(l.path, 'glos', 'Glosario · ' + cat, 'Término · ' + limpio(termino), l.value);
  }

  // deduplicar por clave (conservar la primera aparición)
  const vistos = new Set();
  const finales = [];
  for (const u of unidades) {
    if (vistos.has(u.k)) continue;
    vistos.add(u.k);
    finales.push(u);
  }
  return finales;
}

function main() {
  const todas = [];
  const aves = [];
  for (const archivo of ARCHIVOS) {
    const rutaAbs = path.join(RAIZ, archivo);
    if (!fs.existsSync(rutaAbs)) { aves.push('Falta ' + archivo); continue; }
    const src = fs.readFileSync(rutaAbs, 'utf8');
    const { literales } = escanear(src);
    const us = construir(archivo, literales);
    for (const u of us) u.archivo = archivo;
    todas.push(...us);
  }

  const cuerpo = JSON.stringify({
    generado: new Date().toISOString(),
    fuente: 'extraído de standup-workshop (js/data + rutas + glosario)',
    unidades: todas
  }, null, 1);

  const salida =
    '/* guia-data.js — generado por herramientas/extraer.mjs. NO editar a mano:\n' +
    '   regenerar con `node herramientas/extraer.mjs` tras cambiar los datos. */\n' +
    'window.GUIA = ' + cuerpo + ';\n';

  const destino = path.join(__dirname, 'guia-data.js');
  fs.writeFileSync(destino, salida);

  const familias = {};
  for (const u of todas) familias[u.fam] = (familias[u.fam] || 0) + 1;
  console.log('Unidades: ' + todas.length + '  (' + destino + ')');
  console.log('Familias:');
  for (const [f, n] of Object.entries(familias)) console.log('  ' + f + ': ' + n);
  if (aves.length) console.log('Avisos:\n' + aves.join('\n'));
}

main();
