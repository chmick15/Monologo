# Herramientas de la guía personalizada (Turno 80)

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
| `extraer.mjs` | Genera `guia-data.js`: **3.303 unidades** editables (22 módulos, 31 mecanismos, 73 ejercicios de creatividad, 8 sesiones, bibliografía, 4 caminos, glosario) con `es`, `fr`, `idea` (explicación existente del taller, nada inventado) y `estado`. |
| `guia-personal.src.html` → `guia-personal.html` | Herramienta del autor (autónoma, funciona por email/USB). Texto actual + idea al lado + reescritura; etiquetas HTML protegidas; sesión en localStorage; export/import JSON. |
| `revisor-guia.src.html` → `revisor-guia.html` | Herramienta del corrector (autónoma). Carga la sesión del autor, corrige sobre la reescritura, marca revisadas, avisa de espacios sospechosos, exporta `guia-corregida.json`. |
| `aplicar.mjs` | Reintegra al repo. Garantías: reescanea la fuente, verifica que el texto original no cambió desde la extracción, rechaza claves desconocidas o ambiguas, jamás toca nada fuera de los literales localizados, deja copia `.bak-aplicar`. |
| `construir.mjs` | Regenera los dos HTML incrustando `guia-data.js`. |

## Comandos

```bash
node herramientas/extraer.mjs            # regenera guia-data.js tras cambiar datos
node herramientas/construir.mjs          # regenera los dos HTML autónomos
node herramientas/aplicar.mjs --comprobar            # prueba de ida y vuelta
node herramientas/aplicar.mjs sesion.json            # aplica ES (+ FR si viene)
node herramientas/aplicar.mjs sesion.json --fr       # y regenera js/data/fr-guia.js
```

`--comprobar` actual: **5.772/5.819 literales byte-idénticos, 47 semánticamente
equivalentes, 0 fallos.**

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
- El FR se rellena **progresivamente** con el mismo flujo: pestaña FR de
  `guia-personal` → `revisor-guia` → `aplicar.mjs --fr`.
- Versión inicial de demostración incluida: cabecera y primera sección del
  módulo 01 + dos términos del glosario.

## Regeneración completa

```bash
node herramientas/extraer.mjs && node herramientas/construir.mjs
```
