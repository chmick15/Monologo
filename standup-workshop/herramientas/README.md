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
| `trad-taller.src.html` → `trad-taller.html` | **La app real como software de reformulación** (autónoma, junto al repo). Carga la app viva en ES o FR (`?variante=`) y el panel sigue la lengua abierta — sin selector: variante **ES → Étape 1, reformula el español con sus palabras**; variante **FR → Étape 2, reformula el francés** (botón « Voir en ES / Voir en FR » para pasar de una a otra). Onglet **Aide** ouvert d’office à la première visite (objectif + pas-à-pas, bouton « C’est parti »), puis deux pestañas de travail: **Fragments** — velo amarillo sobre todo fragmento español visible, con sus literales fuente candidatos (índice de 9.000+ literales), edición con reglas (apóstrofo tipográfico, marcado intacto), chips del glosario, diff en vivo y vecinos; **Session** — flujo en 3 etapas con contadores, export `sesion-revision.json` / `sesion-trad.json`, import de sesiones y las dos comandos de aplicación; **navegador por archivo** (tabla « Par fichier » en la Session): los 30 archivos con dicts, todo literal — visible o no en pantalla — es clicable para traducirlo o reformularlo (filtro « Voir tous » y filtro por texto). Turno 107: los **33 archivos** del inventario están en la tabla (UI y datos), el estado FR agrega chunks + frlist, y el campo FR llega **pre-llenado** con la FR existente (revisar, no escribir de cero). |
| `trad-aplicar.mjs` | Reintegra la sesión a `trad/dicts/*.json`. Garantías: archivo de la lista de 30, literal ES presente en el fuente (aviso si n>1), FR no vacío/distinto, sobrescribe con aviso, copia `.bak-trad`, y `--generar` regenera `js/fr` en el mismo paso. | |
| `trad-couverture.mjs` | Auditoría estática de cobertura: lista los literales únicos de los 33 archivos (misma lista que `trad-extraer.mjs`) y verifica que cada uno está en el inventario — `exit 1` si algún literal queda fuera (ejecutar `trad-extraer.mjs` entonces). Muestra la cobertura FR por archivo con dicts. Desde el Turno 107 cuenta los dos canales (chunks y frlist). Referencia: **9.867 literales únicos, 0 fuera del inventario, 54 % FR**. |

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

## Flux de reformulación (Turno 105)

El flujo sigue el objetivo, sin selector de modo: **la lengua en la que abres la app decide la etapa**. La herramienta se abre de lleno en el onglet **Aide**, que enuncia el objetivo y el paso a paso.

1. **Reformular el ES con sus palabras** — abre `trad-taller.html` en variante `?variante=es` (« Étape 1 · Reformule l’espagnol (tes mots) »): clic sobre un fragment → reformulación + nota, estado por unidad (`reformulado` / `verificado`), sesión persistida, export **`sesion-revision.json`**.
2. **Reformular el FR** — mismo mecanismo en la variante FR (« Étape 2 · Reformule le français »), botón « Voir en ES / Voir en FR » para alternar → export **`sesion-trad.json`**.
3. **Validar la ortografía del ES propuesto** — otra persona abre **`sesion-revision.json`** en **`herramientas/trad-revisor.html`**: ES original vs reformulación con diff palabra a palabra, campo con corrector del navegador (`spellcheck lang="es"`), casilla « vérifiée » y export **`sesion-revision-corregida.json`**; se recarga en trad-taller (los estados pasan a « orthographe vérifiée »). Pase ortográfica del FR opcional por la misma página (modo Traducción FR → `sesion-trad-corregida.json`).
4. **Todo actualizado en la app** — en el repo: `node herramientas/trad-revisar.mjs sesion-revision-corregida.json --generar` (sustituye el ES en los 30 fuentes, re-clave los dicts conservando la FR, verifica sintaxis y balizamiento, `.bak-revisar`, regenera `js/fr` + `trad-taller.html`; aborta sin sesión corregida salvo `--sin-revisor`) y `node herramientas/trad-aplicar.mjs sesion-trad.json --generar` (fusiona las propuestas FR en los dicts y regenera `js/fr`).

El contexto de edición (chips del glosario, diff en vivo, vecinos del mismo archivo) acompaña las dos etapas de reformulación.

## Seguimiento del flujo (Turno 100, aligerado en el Turno 105)

- **Import de sesión en trad-taller**: el botón « Charger une session (.json) » recarga una `sesion-trad.json` (propuestas FR), una `sesion-revision.json` (no corregida) o la `sesion-revision-corregida.json` — el trabajo del navegador ya no se pierde.
- **Reporte clasificado**: `generar-fr.mjs` separa los restos en **texto** (español visible real) y **tech** (identificadores, rutas, ids) en `herramientas/trad/reporte.json`; el velo de la pestaña Fragments, él, muestra lo que se pinta de verdad en pantalla.
- La progresión por página y la pestaña Carte se retiraron en el Turno 105 para aligerar el panel: los contadores del flux en 3 etapas bastan.

## Contexto de edición y coherencia (Turno 101, P2)

- **`herramientas/trad/glosario.json`** — fuente única de 30 términos del
  curso (`remate→chute`, `chiste→blague`, `taller→atelier`, `sesión→séance`…),
  embarcado en `TRAD_DATA.glosario` por construir.mjs.
- **En trad-taller**, cada pantalla de edición muestra: chips del glosario
  presente en el literal ES, chips rojos « attendu : … » si la FR escrita no
  usa el término esperado, **diff en vivo** FR existente ↔ lo que escribes, y
  **vecinos del mismo archivo** (±3 literales adyacentes, con estado FR) para
  el tono y la coherencia.
- **`herramientas/trad-coherencia.mjs`** — informe (no modifica):
  incoherencias de glosario por archivo y claves ES compartidas con FR
  divergentes, ignorando las ocurrencias pegadas a identificadores, atributos
  HTML o claves de objeto JS (desde el Turno 104: 0 falsos positivos).
  `--todo` muestra los casos; `--resumen` los agrupa por término para arbitrar
  por familia; `--strict` sale 1. Las traducciones legítimas que nunca
  contendrán el término esperado se listan en `EXCEPCIONES` con su motivo.
- Corregido de paso: `exporter.js` tenía «Texto sin titulo» y «Bit sin
  titulo» sin traducir en la variante FR.

## Verificación

```bash
node verify-t99.js                       # 14 comprobaciones del flujo de revisión
node verify-t100.js                      # 12 comprobaciones del seguimiento P1
node verify-t101.js                      # 10 comprobaciones del contexto de edición
node verify-t103.js                      # 12 comprobaciones de la finalización P3 (revisor FR + resumen)
node verify-t105.js                      # 14 comprobaciones de la refonte du flux (guidé par la variante, allégé)
node verify-t106.js                      # 13 comprobaciones de la cobertura (todo literal traducible y revisable)
node verify-t107.js                      # 12 comprobaciones de la fase 0 (el panel ve toda la app, frlist + pre-llenado)
node herramientas/trad-couverture.mjs    # auditoría de cobertura (0 literal fuera del inventario)
node herramientas/trad-coherencia.mjs    # informe de coherencia terminológica (0 divergencias desde el Turno 102)
node verify-t80.js                       # 21 comprobaciones del flujo base
node verify-t81.js                       # 22 comprobaciones de la ampliación (campos, biblio, resultados, glosario)
node test-carga.node.js && node test-store.node.js
node herramientas/aplicar.mjs --comprobar
```

## Regeneración completa

```bash
node herramientas/extraer.mjs && node herramientas/construir.mjs
```
