/* ============================================================
   Extracción del contenido editable del taller → guia-data.js

   Uso:  node herramientas/extraer.mjs
   Genera: herramientas/guia-data.js  (window.GUIA.unidades)

   Cada unidad: { k, fam, famTit, tit, tipo, es, fr, idea, ctx, prop }
     k      clave estable (m01.secciones.2.h, mech.4.ejemplo, c05.consigna,
            nano.inicio.0 — consejos de Nanard…)
     fam    familia para agrupar en la interfaz
     famTit etiqueta visible de la familia
     tit    título corto de contexto (módulo / ejercicio / sección)
     tipo   'txt' | 'html' (html ⇒ las etiquetas se protegen al editar)
     es     texto actual (español, fuente del repo)
     fr     versión francesa ('' hasta que se traduzca)
     idea   explicación existente del taller (sin inventar nada)
     ctx    contexto: qué es el texto y dónde aparece en la app
     prop   propuesta de traducción FR de partida (opcional, propuesta-fr.json)

   No se extraen valores técnicos: ids (cNN.id, sN.id), claves de campos
   (fields.N.key) ni tamaños (fields.N.tall) — no son texto visible.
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
  'js/glosario.js',
  'js/nanard.js'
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

  function add(k, fam, famTit, tit, value, idea, ctx, tipoForzado) {
    if (value == null) return;
    const s = String(value);
    if (!s.trim()) return;
    unidades.push({
      k, fam, famTit,
      tit: tit || '',
      tipo: tipoForzado || (esHTML(s) ? 'html' : 'txt'),
      es: s, fr: '',
      idea: idea || '',
      ctx: ctx || '',
      prop: ''
    });
  }

  const DESC_CAMPO = {
    titulo: 'el título',
    sub: 'la bajada bajo el título',
    objetivo: 'el objetivo (qué se lleva el usuario)',
    comoUsarlo: 'las instrucciones de cómo usarlo',
    consigna: 'la consigna: la instrucción que el usuario debe seguir',
    pista: 'la pista que se muestra para ayudar',
    ejemplo: 'el ejemplo mostrado al usuario',
    resumen: 'la frase-resumen de la tarjeta',
    explicacion: 'la explicación de la idea (el panel 💡)',
    error: 'el error típico que se advierte',
    ejercicio: 'el mini-ejercicio propuesto',
    descomposicion: 'la descomposición paso a paso',
    variaciones: 'las variaciones',
    def: 'la definición',
    accion: 'la acción que hace el usuario en este paso',
    nota: 'la nota',
    intro: 'el texto introductorio',
    aportacion: 'la aportación del libro al taller',
    h: 'el cuerpo de la lección (teoría que lee el usuario)',
    t: 'el título'
  };
  const nombreCampo = campo => DESC_CAMPO[campo] || ('el campo «' + campo + '»');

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

    add(id + '.titulo', id, famTit, famTit, tituloMod, contextoMod,
      'Título del módulo. Aparece en el menú del curso, en Mi recorrido, en el buscador y en la cabecera de la página del módulo.');
    add(id + '.sub', id, famTit, famTit, val(id + '.sub'), contextoMod,
      'Bajada del módulo (frase bajo el título). Se ve en el menú del curso y en la cabecera de la página del módulo.');
    add(id + '.objetivo', id, famTit, famTit, objetivoMod, contextoMod,
      'Objetivo del módulo: qué se lleva el usuario al terminarlo. Se ve en la cabecera de la página del módulo.');
    add(id + '.comoUsarlo', id, famTit, famTit, comoUsarlo, contextoMod,
      'Cómo se trabaja el módulo. Se ve en la cabecera de la página del módulo.');
    add(id + '.resultado', id, famTit, famTit, val(id + '.resultado'), contextoMod,
      'Frase de resultado: qué se lleva ya hecho el usuario al terminar el módulo. Se ve en la cabecera de la página del módulo, junto al objetivo.');

    // secciones
    for (const l2 of literales) {
      const ms = l2.path.match(new RegExp('^' + id + '\\.secciones\\.(\\d+)\\.(t|h)$'));
      if (!ms) continue;
      const [, j, campo] = ms;
      const titSec = val(id + '.secciones.' + j + '.t') || ('Sección ' + (Number(j) + 1));
      add(id + '.secciones.' + j + '.' + campo, id, famTit,
        'Sección ' + (Number(j) + 1) + ' · ' + limpio(titSec),
        l2.value, campo === 't' ? '' : contextoMod,
        campo === 't'
          ? 'Título de la sección ' + (Number(j) + 1) + ' del módulo. Es el índice de la lección: se ve en la lista de secciones y arriba de la teoría.'
          : 'Cuerpo de la sección «' + limpio(titSec) + '» del módulo: es la lección que lee el usuario en la página del módulo.');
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
      if (/^fields\.\d+\.(key|tall)$/.test(campo)) continue;
      const mfEj = campo.match(/^fields\.(\d+)\.(label|ph)$/);
      const mlEj = campo.match(/^ejemplo\.(\d+)\.label$/);
      let ctxEj;
      if (campo === 'titulo') ctxEj = 'Título del ejercicio dentro de la página del módulo.';
      else if (mfEj) ctxEj = mfEj[2] === 'label'
        ? 'Etiqueta del campo ' + (Number(mfEj[1]) + 1) + ' del formulario del ejercicio «' + limpio(titEj) + '» del módulo: es el texto que nombra el campo sobre el que escribe el usuario.'
        : 'Placeholder del campo ' + (Number(mfEj[1]) + 1) + ' del formulario del ejercicio «' + limpio(titEj) + '» del módulo: es el texto de ejemplo que se ve dentro del campo mientras está vacío.';
      else if (mlEj) ctxEj = 'Cabecera que anuncia el ejemplo ' + (Number(mlEj[1]) + 1) + ' del ejercicio «' + limpio(titEj) + '» del módulo.';
      else if (/^ejemplo\./.test(campo)) ctxEj = 'Ejemplo mostrado dentro del ejercicio «' + limpio(titEj) + '» del módulo.';
      else ctxEj = 'Texto del ejercicio «' + limpio(titEj) + '» del módulo: ' + nombreCampo(campo.split('.')[0]) + '.';
      add(id + '.ejercicios.' + j + '.' + campo, id, famTit, etiqueta + ' · ' + campo, l2.value, objEj, ctxEj);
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
    const baseCtx = 'Mecanismo «' + limpio(nombre) + '» (nº ' + (Number(i) + 1) + ' del catálogo del Módulo 03). El usuario lo consulta al buscar una técnica para escribir chistes. ';
    const ctxProp = {
      nombre: 'Nombre visible del mecanismo en la tarjeta.',
      resumen: 'Resumen de una línea en la tarjeta del mecanismo.',
      explicacion: 'Explicación desarrollada del mecanismo.',
      ejemplo: 'Ejemplo mostrado en la tarjeta.',
      descomposicion: 'Descomposición paso a paso del mecanismo.',
      variaciones: 'Variaciones del mecanismo.',
      ejercicio: 'Mini-ejercicio propuesto al usuario.',
      error: 'Error típico que se advierte evitar.'
    }[prop] || ('Campo «' + prop + '» de la tarjeta del mecanismo.');
    add(l.path, 'mech', famTit,
      'Mecanismo ' + (Number(i) + 1) + ' · ' + limpio(nombre) + ' · ' + prop,
      l.value, prop === 'resumen' ? '' : resumen, baseCtx + ctxProp);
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
    const nivel = val(id + '.nivel') || '';
    const duracion = val(id + '.duracion') || '';
    const famTit = 'Creatividad · ' + cat;
    if (campo === 'id' || campo === 'cat' || campo === 'nivel' || campo === 'duracion') continue;
    if (/^fields\.\d+\.(key|tall)$/.test(campo)) continue;
    const baseCtx = 'Ejercicio de creatividad «' + limpio(titulo) + '» (' + limpio(cat) +
      (nivel ? ' · nivel ' + limpio(nivel) : '') + (duracion ? ' · ' + limpio(duracion) : '') +
      '). El usuario lo recibe en el generador de creatividad diaria. ';
    const mfC = campo.match(/^fields\.(\d+)\.(label|ph)$/);
    const ctxCampo = mfC ? (mfC[2] === 'label'
      ? 'Etiqueta del campo ' + (Number(mfC[1]) + 1) + ' del formulario del ejercicio: el texto que nombra el campo sobre el que escribe el usuario.'
      : 'Placeholder del campo ' + (Number(mfC[1]) + 1) + ' del formulario del ejercicio: texto de ejemplo que se ve dentro del campo mientras está vacío.') : null;
    const ctxProp = ctxCampo || {
      titulo: 'Título del ejercicio.',
      consigna: 'Consigna: la instrucción que ve el usuario para escribir.',
      explicacion: 'Explicación de la idea que hay detrás de la consigna (el panel 💡 que la acompaña).',
      ejemplo: 'Ejemplo mostrado al usuario.'
    }[campo] || ('Campo «' + campo + '» del ejercicio.');
    add(id + '.' + campo, id, famTit, limpio(titulo) + ' · ' + campo, l.value,
      campo === 'explicacion' ? '' : explic, baseCtx + ctxProp);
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
    const baseCtx = 'Sesión guiada «' + limpio(titulo) + '» (teoría + ejercicios con temporizador). ';
    if (campo === 'id' || campo === 'duracion') continue;
    if (/^ejercicios\.\d+\.(id|duracion)$/.test(campo)) continue;
    if (/^ejercicios\.\d+\.fields\.\d+\.(key|tall)$/.test(campo)) continue;
    if (/^ejercicios\.\d+\./.test(campo)) {
      const j = campo.match(/^ejercicios\.(\d+)\./)[1];
      const eid = val(id + '.ejercicios.' + j + '.id') || (id + '.ej' + j);
      const titEj = val(id + '.ejercicios.' + j + '.titulo') || eid;
      const objEj = val(id + '.ejercicios.' + j + '.objetivo') || '';
      const sub = campo.replace(/^ejercicios\.\d+\./, '');
      const mfS = sub.match(/^fields\.(\d+)\.(label|ph)$/);
      const mlS = sub.match(/^ejemplo\.(\d+)\.label$/);
      const ctxEjS = mfS ? (mfS[2] === 'label'
        ? 'Etiqueta del campo ' + (Number(mfS[1]) + 1) + ' del formulario del ejercicio «' + limpio(titEj) + '» de la sesión: el texto que nombra el campo sobre el que escribe el usuario.'
        : 'Placeholder del campo ' + (Number(mfS[1]) + 1) + ' del formulario del ejercicio «' + limpio(titEj) + '» de la sesión: texto de ejemplo que se ve dentro del campo mientras está vacío.')
        : mlS ? 'Cabecera que anuncia el ejemplo ' + (Number(mlS[1]) + 1) + ' del ejercicio «' + limpio(titEj) + '» de la sesión.'
        : 'Texto del ejercicio «' + limpio(titEj) + '» de la sesión: ' + nombreCampo(sub.split('.')[0]) + '.';
      add(id + '.' + campo, id, famTit, 'Ejercicio · ' + limpio(titEj) + ' · ' + campo, l.value, objEj, ctxEjS);
      continue;
    }
    const ctxSesion = /^teoria\.\d+\.t$/.test(campo)
      ? 'Título de una parte de la teoría de la sesión.'
      : /^teoria\.\d+\.h$/.test(campo)
        ? 'Cuerpo de teoría de la sesión: el texto que lee el usuario antes de hacer los ejercicios.'
        : /^objetivos/.test(campo)
          ? 'Objetivo de la sesión, listado en su cabecera.'
          : 'Campo «' + campo + '» de la sesión.';
    add(id + '.' + campo, id, famTit, limpio(titulo) + ' · ' + campo, l.value,
      /^teoria\./.test(campo) ? contexto : (campo === 'objetivos' ? '' : contexto), baseCtx + ctxSesion);
  }

  // nano: consejos de Nanard (panel flotante)
  const famNano = 'Consejos de Nanard';
  const PAG_NANO = {
    inicio: 'Página de inicio',
    recorrido: 'Mi recorrido',
    curso: 'Curso',
    glosario: 'Glosario',
    sesiones: 'Sesiones guiadas',
    creatividad: 'Creatividad diaria',
    ideas: 'Banco de ideas',
    chistes: 'Chistes',
    bits: 'Bits',
    personaje: 'Personajes',
    textos: 'Textos (cuaderno)',
    analisis: 'Análisis',
    jokeweb: 'Joke Web',
    rutas: 'Caminos',
    evolucion: 'Evolución',
    estadisticas: 'Estadísticas',
    bibliografia: 'Bibliografía',
    ajustes: 'Ajustes',
    modulo: 'Página de un módulo',
    sesion: 'Página de una sesión',
    texto: 'Editor de texto'
  };
  for (const l of literales) {
    const mn = l.path.match(/^nano\.([a-z]+)\.(\d+)$/);
    if (!mn) continue;
    const [, pag, n] = mn;
    if (pag === 'generico') {
      add(l.path, 'nano', famNano, 'Consejo general · nº ' + (Number(n) + 1), l.value, '',
        'Consejo que dice Nanard, el compañero de taller, en su panel flotante de cualquier página. Sale al azar entre varios consejos: debe sonar a voz hablada, directa y cálida, como un compañero que tutéa.');
    } else {
      add(l.path, 'nano', famNano, 'Consejo · ' + (PAG_NANO[pag] || pag) + ' · nº ' + (Number(n) + 1), l.value, '',
        'Consejo que dice Nanard, el compañero de taller, en su panel flotante de la página «' + (PAG_NANO[pag] || pag) + '». Sale al azar entre varios consejos: debe sonar a voz hablada, directa y cálida, como un compañero que tutéa.');
    }
  }

  // biblio
  const famBiblio = 'Bibliografía y fuentes';
  for (const l of literales) {
    const mf2 = l.path.match(/^biblio\.(\w+)\.fuentes\.(\d+)\.titulo$/);
    if (mf2) {
      add(l.path, 'biblio', famBiblio, 'Fuente · ' + mf2[1] + ' · título', l.value, '',
        'Título de un ejercicio o recurso fuente de la sección «' + mf2[1] + '» de la página Bibliografía (el enlace se lista debajo y no se traduce).');
      continue;
    }
    const mcu = l.path.match(/^biblio\.(\w+)\.cursos\.(\d+)\.t$/);
    if (mcu) {
      add(l.path, 'biblio', famBiblio, 'Curso · ' + mcu[1] + ' · título', l.value, '',
        'Título de un curso de la sección «' + mcu[1] + '» de la página Bibliografía (incluye el nombre del profesor).');
      continue;
    }
    const mcl = l.path.match(/^biblio\.(\w+)\.cursos\.(\d+)\.lecciones\.(\d+)$/);
    if (mcl) {
      const titCurso = val('biblio.' + mcl[1] + '.cursos.' + mcl[2] + '.t') || ('curso ' + (Number(mcl[2]) + 1));
      add(l.path, 'biblio', famBiblio, 'Curso · ' + limpio(titCurso) + ' · lección ' + (Number(mcl[3]) + 1), l.value, '',
        'Descripción de una lección del curso «' + limpio(titCurso) + '» en la página Bibliografía.');
      continue;
    }
    const mlt = l.path.match(/^biblio\.libros\.(\d+)\.(titulo|etiquetaEnlace)$/);
    if (mlt) {
      const autor = val('biblio.libros.' + mlt[1] + '.autor') || '';
      const titulo = val('biblio.libros.' + mlt[1] + '.titulo') || '';
      add(l.path, 'biblio', famBiblio, 'Libro · ' + limpio(autor) + ' · ' + limpio(titulo), l.value, '',
        mlt[2] === 'titulo'
          ? 'Título del libro en la página Bibliografía (el autor y el enlace no se traducen).'
          : 'Etiqueta del enlace al libro en la página Bibliografía (el texto del botón, p. ej. «ver en la librería»).');
      continue;
    }
    const ml = l.path.match(/^biblio\.libros\.(\d+)\.aportacion$/);
    if (ml) {
      const autor = val('biblio.libros.' + ml[1] + '.autor') || '';
      const titulo = val('biblio.libros.' + ml[1] + '.titulo') || '';
      add(l.path, 'biblio', famBiblio, 'Libro · ' + limpio(autor) + ' · ' + limpio(titulo), l.value, '',
        'Qué aporta este libro al taller, tal como se lista en la página Bibliografía.');
      continue;
    }
    const mi = l.path.match(/^biblio\.(\w+)\.intro$/);
    if (mi) {
      add(l.path, 'biblio', famBiblio, 'Fuente · ' + mi[1] + ' · intro', l.value, '',
        'Texto introductorio de la sección «' + mi[1] + '» de la página Bibliografía.');
      continue;
    }
    const mo = l.path.match(/^biblio\.(\w+)\.otros\.(\d+)\.(tema|nota)$/);
    if (mo) {
      add(l.path, 'biblio', famBiblio, 'Fuente · ' + mo[1] + ' · ' + mo[3], l.value, '',
        (mo[3] === 'tema' ? 'Tema' : 'Nota') + ' de una fuente adicional de la sección «' + mo[1] + '» de la Bibliografía.');
      continue;
    }
    const mn = l.path.match(/^biblio\.(\w+)\.inspiraNota$/);
    if (mn) {
      add(l.path, 'biblio', famBiblio, 'Fuente · ' + mn[1] + ' · nota de inspiración', l.value, '',
        'Nota sobre en qué se inspira el taller, en la sección «' + mn[1] + '» de la Bibliografía.');
      continue;
    }
    const mc2 = l.path.match(/^biblio\.comoEstaConstruido\.capas\.(\d+)\.(t|h)$/);
    if (mc2) {
      add(l.path, 'biblio', famBiblio, 'Cómo está construido · capa ' + (Number(mc2[1]) + 1) + ' · ' + mc2[2], l.value, '',
        (mc2[2] === 't' ? 'Título de la capa ' : 'Texto de la capa ') + (Number(mc2[1]) + 1) + ' de «Cómo está construido» (Bibliografía).');
      continue;
    }
    if (l.path === 'biblio.comoEstaConstruido.advertencia') {
      add(l.path, 'biblio', famBiblio, 'Cómo está construido · advertencia', l.value, '',
        'Advertencia sobre las fuentes, en «Cómo está construido» (Bibliografía).');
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
    const baseCtx = 'Camino guiado «' + limpio(titulo) + '» (recorrido alternativo al curso). ';
    const ctxRuta = /^pasos\.(\d+)\./.test(campo)
      ? 'Paso ' + (Number(campo.match(/^pasos\.(\d+)\./)[1]) + 1) + ' del camino: ' + nombreCampo(campo.split('.').pop()) + '.'
      : (campo === 'titulo' ? 'Título del camino.' : campo === 'sub' ? 'Bajada bajo el título del camino.' : 'Campo «' + campo + '» del camino.');
    add('ruta.' + id + '.' + campo, 'ruta-' + id, famTit, limpio(titulo) + ' · ' + campo, l.value, sub, baseCtx + ctxRuta);
  }

  // glosario: glos.<i>.t (término) + glos.<i>.def (definición)
  for (const l of literales) {
    const mg = l.path.match(/^glos\.(\d+)\.(t|def)$/);
    if (!mg) continue;
    const termino = val('glos.' + mg[1] + '.t') || ('Término ' + mg[1]);
    const cat = val('glos.' + mg[1] + '.cat') || '';
    if (mg[2] === 't') {
      add(l.path, 'glos', 'Glosario · ' + cat, 'Término · ' + limpio(termino), l.value, '',
        'El término que encabeza la tarjeta del Glosario. Muchos son términos consagrados del stand-up (setup, remate, callback…): tradúcelo solo si existe un equivalente francés asentado; si no, mantenlo.');
    } else {
      add(l.path, 'glos', 'Glosario · ' + cat, 'Término · ' + limpio(termino), l.value, '',
        'Definición del término «' + limpio(termino) + '» en el Glosario (el término va en la cabecera de la tarjeta).');
    }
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

  // propuestas de traducción FR (opcional): herramientas/propuestas-fr.json
  const rutaProp = path.join(__dirname, 'propuestas-fr.json');
  let propuestas = 0;
  if (fs.existsSync(rutaProp)) {
    try {
      const datos = JSON.parse(fs.readFileSync(rutaProp, 'utf8'));
      const mapa = datos.propuestas || {};
      for (const u of todas) {
        if (typeof mapa[u.k] === 'string' && mapa[u.k].trim()) { u.prop = mapa[u.k]; propuestas++; }
      }
    } catch (e) { aves.push('propuestas-fr.json ilegible: ' + e.message); }
  }

  const cuerpo = JSON.stringify({
    generado: new Date().toISOString(),
    fuente: 'extraído de standup-workshop (js/data + rutas + glosario + nanard)',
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
  console.log('Propuestas FR: ' + propuestas);
  console.log('Familias:');
  for (const [f, n] of Object.entries(familias)) console.log('  ' + f + ': ' + n);
  if (aves.length) console.log('Avisos:\n' + aves.join('\n'));
}

main();
