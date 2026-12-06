# Herramientas de la guía personalizada (Turnos 80–81)

Flujo en tres pasos para convertir el contenido estándar del taller en una
**guía 100 % personalizada**, en español y en francés, y devolverla al repo.

```
PASO 1 (autor)          PASO 2 (corrector)          PASO 3 (reintegración)
guia-personal.html  →   revisor-guia.html      →    node herramientas/aplicar.mjs
reescribe con sus       ve original + reescrita,    guia-corregida.json
palabras, marca         corrige la ortografía       reescribe js/data/*.js (ES)
progreso                y valida                    y genera js/data/fr-guia.js (FR)
```

## Archivos

| Archivo | Rol |
|---|---|
| `lib/escaner.mjs` | Escáner JS: localiza cada literal editable con su ruta (`m01.secciones.2.h`, `mech.4.ejemplo`, `c05.consigna`, `glos.3.def`…) y su posición exacta en la fuente. |
| `lib/reetiquetar.mjs` | Convierte índices numéricos en claves semánticas estables (`modulos.0` → `m01`). |
| `extraer.mjs` | Genera `guia-data.js`: **3.823 unidades** editables (22 módulos con etiquetas, placeholders y frases de resultado, 31 mecanismos, 73 ejercicios de creatividad, 8 sesiones, bibliografía con títulos de fuentes/cursos/lecciones/libros, 4 caminos, glosario completo con términos y **42 consejos de Nanard**). Cada unidad lleva `es`, `fr`, `idea` (explicación existente del taller, nada inventado), `ctx` (qué es el texto y dónde aparece en la app) y `prop` (propuesta FR de partida). No extrae valores técnicos (ids `c09`, claves `fields.N.key`, tamaños `tall`, URLs, autores, placeholders vacíos): no son texto traducible. |
| `propuestas-fr.json` | 301 propuestas de primera traducción FR (consejos de Nanard, títulos y bajadas de los 22 módulos, resúmenes y explicaciones de los 31 mecanismos, explicaciones de los 73 ejercicios de creatividad, frases de resultado de los 22 módulos y los 58 términos del glosario). `extraer.mjs` las fusiona como `prop`; la herramienta las pre-carga en la pestaña FR etiquetadas «Propuesta automática — revísala». |
| `guia-personal.src.html` → `guia-personal.html` | Herramienta del autor (autónoma, funciona por email/USB). Texto actual + idea 💡 + contexto 📍 + textos vecinos del mismo bloque (para el tono y la fluidez) + reescritura; propuesta FR pre-cargada cuando existe; etiquetas HTML protegidas; sesión en localStorage; export/import JSON. |
| `revisor-guia.src.html` → `revisor-guia.html` | Herramienta del corrector (autónoma). Carga la sesión del autor, corrige sobre la reescritura, marca revisadas, avisa de espacios sospechosos, exporta `guia-corregida.json`. |
| `aplicar.mjs` | Reintegra al repo. Garantías: reescanea la fuente, verifica que el texto original no cambió desde la extracción, rechaza claves desconocidas o ambiguas, jamás toca nada fuera de los literales localizados, deja copia `.bak-aplicar`. |
| `construir.mjs` | Regenera los tres HTML incrustando `guia-data.js` (y para trad-taller: cuerpo de index.html + reporte + dicts + índice de literales). |
| `trad-taller.src.html` → `trad-taller.html` | **La app real como software de traducción** (autónoma, junto al repo). Carga la app viva en ES o FR (`?variante=`), y un panel de 3 pestañas: **Couverture** — voile amarillo sobre todo fragment español visible a pantalla, con sus literales fuente candidatos (índice de 9.000+ literales), edición FR con prefill y reglas (apóstrofo tipográfico, marcado intacto), todo por página; **Session** — propuestas agrupadas por archivo, persistidas en localStorage, export `sesion-trad.json`; **Carte** — restos por archivo según `generar-fr.mjs`. Botón « Voir en ES / Voir en FR » para verificar cada página en ambas variantes (i18n en modo sin redirección). |
| `trad-aplicar.mjs` | Reintegra la sesión a `trad/dicts/*.json`. Garantías: archivo de la lista de 30, literal ES presente en el fuente (aviso si n>1), FR no vacío/distinto, sobrescribe con aviso, copia `.bak-trad`, y `--generar` regenera `js/fr` en el mismo paso. | |

## Comandos

```bash
node herramientas/extraer.mjs            # regenera guia-data.js tras cambiar datos
node herramientas/construir.mjs          # regenera los dos HTML autónomos
node herramientas/aplicar.mjs --comprobar            # prueba de ida y vuelta
node herramientas/aplicar.mjs sesion.json            # aplica ES (+ FR si viene)
node herramientas/aplicar.mjs sesion.json --fr       # y regenera js/data/fr-guia.js
```

`--comprobar` actual: **5.825/5.872 literales byte-idénticos, 47 semánticamente
equivalentes, 0 fallos** (incluye ya `js/nanard.js`).

## Formato de sesión

```json
{ "meta": { "herramienta": "guia-personal" },
  "edits": { "m01.sub": { "es": "texto final ES", "fr": "texte FR" } } }
```

Solo se aplican las claves cuyo `es` difiere del original o cuyo `fr` no está
vacío. El mismo formato sirve para `guia-final.json` (autor) y
`guia-corregida.json` (corrector, el que se aplica).

## Francés en la aplicación

- `js/data/fr-guia.js` contiene las claves FR; `js/i18n.js` las aplica en
  runtime (botón **ES/FR** de la barra superior) y restaura el español al
  volver, sin recargar. Lo que no tenga traducción se muestra en español.
- Los **consejos de Nanard** (`nano.<página>.<n>`, `nano.generico.<n>`) se
  traducen aparte: `js/nanard.js` consulta `GUIA_FR` al pintar cada consejo
  del panel flotante, con caída al español por consejo.
- El FR se rellena **progresivamente** con el mismo flujo: pestaña FR de
  `guia-personal` (con propuesta pre-cargada) → `revisor-guia` →
  `aplicar.mjs --fr`.
- Versión inicial de demostración incluida: cabecera y primera sección del
  módulo 01 + dos términos del glosario.

## Verificación

```bash
node verify-t80.js                       # 21 comprobaciones del flujo base
node verify-t81.js                       # 22 comprobaciones de la ampliación (campos, biblio, resultados, glosario)
node test-carga.node.js && node test-store.node.js
node herramientas/aplicar.mjs --comprobar
```

## Regeneración completa

```bash
node herramientas/extraer.mjs && node herramientas/construir.mjs
```
