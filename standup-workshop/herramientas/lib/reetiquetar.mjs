/* ============================================================
   Reetiquetado de rutas: índices numéricos de primer nivel → ids
   semánticos y estables (m01, c01, s01, desde-cero, …).

   modulos.0.secciones.2.h        → m01.secciones.2.h
   creatividad.4.consigna         → c05.consigna
   sesiones.0.teoria.1.h          → s01.teoria.1.h
   rutas.2.pasos.3.accion         → ruta.<id>.pasos.3.accion
   GLOSARIO.7.def                 → glos.7.def
   mech.<i>.<prop>                → se conserva (orden estable)
   biblio.<sec>…                  → se conserva
   var.TIPS.<pag>.<n>             → nano.<pag>.<n>   (consejos de Nanard)
   var.GENERICOS.<n>              → nano.generico.<n>
   ============================================================ */

export function reetiquetar(literales) {
  const out = [];
  const idsPorRaiz = new Map(); // 'modulos.0' -> 'm01'

  function idDeElemento(rutaBase) {
    if (idsPorRaiz.has(rutaBase)) return idsPorRaiz.get(rutaBase);
    const lit = literales.find(l => l.path === rutaBase + '.id');
    let id = null;
    if (lit && typeof lit.value === 'string' && /^[a-z0-9-]+$/i.test(lit.value)) id = lit.value;
    idsPorRaiz.set(rutaBase, id);
    return id;
  }

  for (const l of literales) {
    const segs = l.path.split('.');
    if (segs[0] === 'RUTAS') segs[0] = 'rutas';
    if (segs[0] === 'var' && segs[1] === 'TIPS') {
      out.push({ ...l, path: ['nano', ...segs.slice(2)].join('.') });
      continue;
    }
    if (segs[0] === 'var' && segs[1] === 'GENERICOS') {
      out.push({ ...l, path: ['nano', 'generico', ...segs.slice(2)].join('.') });
      continue;
    }
    l.path = segs.join('.');
    let base = null;
    if ((segs[0] === 'modulos' || segs[0] === 'creatividad' || segs[0] === 'sesiones' || segs[0] === 'rutas') && /^\d+$/.test(segs[1] || '')) {
      base = segs[0] + '.' + segs[1];
    }
    if (segs[0] === 'GLOSARIO' && /^\d+$/.test(segs[1] || '')) {
      base = null;
      const nuevo = ['glos', ...segs.slice(1)].join('.');
      out.push({ ...l, path: nuevo });
      continue;
    }
    if (base) {
      const id = idDeElemento(base);
      const prefijo = segs[0] === 'rutas' ? 'ruta.' : '';
      const nuevo = id ? prefijo + id + '.' + segs.slice(2).join('.')
                       : prefijo + segs.join('.');
      out.push({ ...l, path: nuevo });
      continue;
    }
    out.push({ ...l });
  }
  return out;
}
