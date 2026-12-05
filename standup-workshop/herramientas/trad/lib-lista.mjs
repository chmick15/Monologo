/* Lista determinista de literales únicos de un archivo (Turno 96).
   Misma función para extraer (inventario) y aplicar (alineamiento fr-list):
   orden por longitud desc, desempate por raw asc. */
export function literales(src) {
  const out = [];
  const n = src.length;
  let i = 0;
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { i += 2; while (i < n && !(src[i] === '*' && src[i + 1] === '/')) i++; i += 2; continue; }
    if (c === "'" || c === '"' || c === '`') {
      const quote = c; i++;
      let raw = '';
      while (i < n) {
        if (src[i] === '\\') { raw += src[i] + src[i + 1]; i += 2; continue; }
        if (src[i] === quote) break;
        if (quote === '`' && src[i] === '$' && src[i + 1] === '{') {
          let prof = 1; i += 2; let seg = '${';
          while (i < n && prof > 0) {
            if (src[i] === "'" || src[i] === '"' || src[i] === '`') {
              const q2 = src[i]; seg += src[i]; i++;
              while (i < n && src[i] !== q2) { if (src[i] === '\\') { seg += src[i]; i++; } seg += src[i]; i++; }
              if (i < n) { seg += src[i]; i++; }
              continue;
            }
            if (src[i] === '{') prof++;
            else if (src[i] === '}') prof--;
            seg += src[i]; i++;
          }
          raw += seg; continue;
        }
        raw += src[i]; i++;
      }
      i++;
      out.push({ raw, quote });
      continue;
    }
    i++;
  }
  return out;
}

export function listaUnicos(src) {
  const porRaw = new Map();
  for (const l of literales(src)) {
    const e = porRaw.get(l.raw) || { n: 0, quotes: new Set() };
    e.n++; e.quotes.add(l.quote);
    porRaw.set(l.raw, e);
  }
  return [...porRaw.entries()]
    .map(([raw, e]) => ({ raw, n: e.n, q: [...e.quotes].join('') }))
    .sort((a, b) => (b.raw.length - a.raw.length) || (a.raw < b.raw ? -1 : a.raw > b.raw ? 1 : 0));
}
