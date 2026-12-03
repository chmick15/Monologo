/* ============================================================
   Escáner de archivos de datos (Taller Nanard).
   Recorre un archivo JS de datos, localiza cada cadena / plantilla
   literal y registra su ruta (p. ej. modulos.0.secciones.2.h),
   su valor decodificado y su posición exacta en la fuente.

   Lo usan extraer.mjs (inventario) y aplicar.mjs (reinyección).
   Diseñado para los archivos de datos del taller: literales estáticos,
   sin interpolaciones ${} en plantillas, comentarios // y /…/ sí.

   Formas soportadas:
     window.DATA.x = [ … ] | { … }
     window.DATA.x.push( {…}, {…} )   (varias llamadas o varios args)
     function mech(n, nombre, …) + mech(1, '…', '…')  → mech.<idx>.<param>
     window.X = [ … ]
   ============================================================ */

export function decodificar(raw, quote) {
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (c !== '\\') { out += c; continue; }
    const n = raw[++i];
    switch (n) {
      case 'n': out += '\n'; break;
      case 't': out += '\t'; break;
      case 'r': out += '\r'; break;
      case 'b': out += '\b'; break;
      case 'f': out += '\f'; break;
      case 'v': out += '\v'; break;
      case '0': out += '\0'; break;
      case 'x': out += String.fromCharCode(parseInt(raw.substr(i + 1, 2), 16)); i += 2; break;
      case 'u': {
        if (raw[i + 1] === '{') {
          const fin = raw.indexOf('}', i + 2);
          out += String.fromCodePoint(parseInt(raw.slice(i + 2, fin), 16));
          i = fin;
        } else {
          out += String.fromCharCode(parseInt(raw.substr(i + 1, 4), 16));
          i += 4;
        }
        break;
      }
      case '\n': break;
      default: out += n; break;
    }
  }
  return out;
}

export function codificar(valor, quote) {
  const s = String(valor);
  let out = '';
  for (let ci = 0; ci < s.length; ci++) {
    const c = s[ci];
    if (quote === '`') {
      // plantilla: se conservan los saltos de línea reales (estilo del repo)
      if (c === '\\') out += '\\\\';
      else if (c === '`') out += '\\`';
      else if (c === '$' && s[ci + 1] === '{') out += '\\$';
      else out += c;
    } else {
      if (c === '\\') out += '\\\\';
      else if (c === quote) out += '\\' + quote;
      else if (c === '\n') out += '\\n';
      else if (c === '\t') out += '\\t';
      else if (c === '\r') out += '\\r';
      else out += c;
    }
  }
  return out;
}

function raiz(p) {
  return p.replace(/^window\./, '').replace(/^DATA\./, '').replace(/^MECHANISMS$/, 'mech');
}

/* Devuelve { literales: [{ path, value, start, end, quote }], params: {fn: [args]} } */
export function escanear(src) {
  const literales = [];
  const params = {};        // nombre de función -> lista de parámetros
  const pila = [];          // contextos: {kind:'obj'|'arr'|'call', …}
  const contadores = {};    // índices de elemento para arrays alimentados por push
  let expr = '';            // expresión en curso (window.DATA.modulos.push…)
  let tok = '';             // último identificador
  let asignacion = null;    // destino de la asignación en curso
  let trasAsignacion = false; // el próximo { o [ es el valor de esa asignación
  let i = 0;
  const n = src.length;

  const top = () => pila[pila.length - 1] || null;

  function pathHijo(padre, esObjeto) {
    if (padre) {
      if (padre.kind === 'obj') return padre.path + '.' + (padre.prop ?? '?');
      if (padre.kind === 'arr') return padre.path + '.' + padre.idx;
      if (padre.kind === 'call') {
        if (padre.fnParams) {
          const nombre = padre.fnParams[padre.argIdx];
          return padre.path + '.' + padre.elemIdx + '.' + (nombre ?? ('arg' + padre.argIdx));
        }
        return padre.targetPath + '.' + (contadores[padre.targetPath] ?? 0);
      }
    }
    if (asignacion) return raiz(asignacion);
    return '(raíz)';
  }

  while (i < n) {
    const c = src[i];

    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < n && !(src[i] === '*' && src[i + 1] === '/')) i++;
      i += 2;
      continue;
    }

    if (c === "'" || c === '"' || c === '`') {
      const quote = c;
      const start = i;
      i++;
      let raw = '';
      while (i < n) {
        if (src[i] === '\\') { raw += src[i] + src[i + 1]; i += 2; continue; }
        if (src[i] === quote) break;
        raw += src[i];
        i++;
      }
      i++;
      const value = decodificar(raw, quote);
      const t = top();
      let path;
      if (t && t.kind === 'obj') path = t.path + '.' + (t.prop ?? '?');
      else if (t && t.kind === 'arr') path = t.path + '.' + t.idx;
      else if (t && t.kind === 'call' && t.fnParams) {
        path = t.path + '.' + t.elemIdx + '.' + (t.fnParams[t.argIdx] ?? ('arg' + t.argIdx));
      } else if (t && t.kind === 'call') {
        path = t.targetPath + '.' + (contadores[t.targetPath] ?? 0);
      } else {
        path = asignacion ? raiz(asignacion) : '(raíz)';
      }
      literales.push({ path, value, start, end: i, quote });
      continue;
    }

    if (/[A-Za-z_$]/.test(c)) {
      let id = '';
      while (i < n && /[A-Za-z_$0-9]/.test(src[i])) { id += src[i]; i++; }
      tok = id;
      if (id === 'function') {
        while (i < n && /\s/.test(src[i])) i++;
        let nm = '';
        while (i < n && /[A-Za-z_$0-9]/.test(src[i])) { nm += src[i]; i++; }
        while (i < n && /\s/.test(src[i])) i++;
        if (src[i] === '(') {
          i++;
          let buf = '';
          let prof = 1;
          const argsList = [];
          let actual = '';
          while (i < n && prof > 0) {
            const ch = src[i];
            if (ch === '(') prof++;
            if (ch === ')') { prof--; if (prof === 0) break; }
            if (ch === ',' && prof === 1) { argsList.push(actual.trim()); actual = ''; }
            else if (prof === 1 && /[A-Za-z_$0-9]/.test(ch)) actual += ch;
            i++;
          }
          if (actual.trim()) argsList.push(actual.trim());
          if (nm) params[nm] = argsList;
        }
        expr = '';
        continue;
      }
      expr = expr === '' ? id : (expr.endsWith('.') ? expr + id : expr + '.' + id);
      continue;
    }

    if (c === '.') { expr += '.'; i++; continue; }

    if (/\s/.test(c)) { i++; continue; }

    if (c === '(') {
      const esPush = /(^|\.)push$/.test(expr);
      const fnParams = params[tok] || null;
      if (esPush) {
        const destino = raiz(expr.replace(/(^|\.)push$/, ''));
        pila.push({ kind: 'call', targetPath: destino, argIdx: 0, fnParams: null });
      } else if (fnParams) {
        const elemIdx = contadores['fn:' + tok] ?? 0;
        contadores['fn:' + tok] = elemIdx + 1;
        pila.push({ kind: 'call', path: raiz(tok), fnParams, argIdx: 0, elemIdx });
      } else {
        pila.push({ kind: 'call', targetPath: null, argIdx: 0, fnParams: null, opaca: true });
      }
      expr = ''; tok = '';
      i++;
      continue;
    }

    if (c === ')') { pila.pop(); i++; continue; }

    if (c === '{' || c === '[') {
      const kind = c === '{' ? 'obj' : 'arr';
      const t = top();
      let path;
      if (trasAsignacion) {
        path = raiz(asignacion);
      } else if (t && t.kind === 'call') {
        if (t.fnParams) {
          // no debería ocurrir (mech recibe literales), pero por si acaso
          path = t.path + '.' + t.elemIdx;
        } else if (t.targetPath) {
          const idx = contadores[t.targetPath] ?? 0;
          contadores[t.targetPath] = idx + 1;
          path = t.targetPath + '.' + idx;
        } else {
          path = '(anónimo)' + pila.length;
        }
      } else if (t) {
        path = t.kind === 'obj' ? t.path + '.' + (t.prop ?? '?') : t.path + '.' + t.idx;
      } else {
        path = asignacion ? raiz(asignacion) : '(raíz)';
      }
      pila.push({ kind, path, prop: null, idx: 0 });
      expr = ''; tok = '';
      trasAsignacion = false;
      i++;
      continue;
    }

    if (c === '}' || c === ']') { pila.pop(); i++; continue; }

    if (c === ':') {
      const t = top();
      if (t && t.kind === 'obj') t.prop = tok;
      expr = ''; tok = '';
      i++;
      continue;
    }

    if (c === ',') {
      const t = top();
      if (t && t.kind === 'arr') t.idx++;
      if (t && t.kind === 'call') t.argIdx++;
      expr = ''; tok = '';
      i++;
      continue;
    }

    if (c === '=') {
      asignacion = expr;
      expr = ''; tok = '';
      trasAsignacion = true;
      i++;
      continue;
    }

    if (c === ';') { asignacion = null; trasAsignacion = false; expr = ''; tok = ''; i++; continue; }

    i++;
  }

  return { literales, params };
}
