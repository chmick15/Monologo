# Taller de Stand-Up — Laboratorio personal de escritura de comedia

Aplicación web **100 % local, interactiva y en español** para aprender a escribir stand-up desde cero: manual, curso de 20 módulos organizados en 4 fases, programa guiado de 8 sesiones, taller de creatividad (62 ejercicios), cuaderno personal con historial de versiones, herramientas para preparar textos y un banco de análisis y estructura (analizador de textos con pastillas ancladas al texto, telarañas de chistes y gráficas de evolución) con gamificación ligera: XP por escribir, niveles de carrera (Open mic → Headliner), 19 logros y nivel de formación calculado.

Al abrir la app aparece una **pantalla de carga (splash)** con el logo del bérét verde kaki de Nanard y el título «Taller de Nanard».

Sin cuentas, sin backend, sin APIs externas. Todo lo que escribes se guarda en tu propio navegador.

---

## Cómo ejecutarla

### Opción recomendada (con cualquier navegador)

1. Descarga o copia la carpeta `standup-workshop/` completa.
2. Abre una terminal en esa carpeta y lanza un servidor estático mínimo:

   ```bash
   python3 -m http.server 8080
   ```

3. Abre `http://localhost:8080` en el navegador.

### Opción directa (doble clic en `index.html`)

Abrir el archivo con `file://` también funciona: la aplicación usa JavaScript clásico (sin módulos ES) precisamente para ello. **Advertencia honesta:** algunos navegadores restringen `localStorage` en contextos `file://` (sobre todo Chrome con ciertas configuraciones, y modo incógnito/privado). Si al abrir la app el indicador de guardado muestra «Error al guardar» o los datos no persisten tras cerrar el navegador, usa la opción del servidor local de arriba. Firefox y Safari suelen funcionar bien con `file://`; Chromium depende de la versión y de la configuración.

No se necesita conexión a internet: no hay fuentes, librerías ni recursos externos.

---

## Qué incluye

| Sección | Contenido |
|---|---|
| **Mis respuestas** (Seguimiento) | Página nueva con **todas tus respuestas a ejercicios** (de módulos, sesiones y creatividad), ordenadas por fecha, con el enunciado y contexto enlazado (módulo, sesión o ejercicio de creatividad). Cada respuesta tiene un botón «→ Banco de ideas» que la convierte en idea reutilizable para escribir chistes, bits o textos. |
| **Cursos** (Aprender) | 20 módulos completos (1.1 materia prima → 4.7 estructura del show, más grabación/autoevaluación y aprendizaje de los maestros), organizados en 4 fases con porcentaje por fase (I Fundamentos, II Escritura, III Escena, IV Carrera y oficio). En lo alto, un **buscador de temas y sujetos** (escribe «vecinos», «familia», «miedo», «impro»… y solo quedan los módulos y sesiones que lo tratan; sin acentos, en títulos y contenido) es la vía de consulta libre. Cada módulo: **lecciones teóricas desplegables** (la primera pendiente se abre sola, cada una se valida al estudiarla y al validarlas todas el módulo queda validado), sus **ejercicios desplegables en línea** para hacerlos ahí mismo sin salir de la lección, ejemplos, Nanard avisa del tiempo que requiere el módulo, y «Términos de este módulo» con espaciado claro: al hacer clic cada término se abre en una **ventana emergente** con su definición y botón de cierre/volver. Cada paso de camino incluye su ancla y un botón «Continuar con el siguiente paso» para **navegar de semana en semana sin volver al índice**, conservando la posición de scroll al validar. Cada módulo muestra en qué caminos aparece. El módulo 1.3 incluye el laboratorio con los 24 mecanismos del humor. |
| **Sesiones** | 8 sesiones guiadas progresivas (la primera, de 90–120 min, con 12 ejercicios paso a paso, A–L) con autoevaluación de 5 afirmaciones. |
| **Creatividad diaria** | 62 ejercicios originales en 20+ categorías y 3 niveles presentados como **tarjetas desplegables** (abrir/cerrar cada una), con generador aleatorio, filtros por categoría/nivel, **filtro de estado (pendientes, hechos, favoritos)**, **buscador de texto** y recomendación diaria de Nanard según lo que te queda por hacer. |
| **Búsqueda y filtros en el cuaderno** | Las cuatro secciones (ideas, chistes, bits, textos) tienen una barra superior con **buscador y filtro de estado lado a lado** (no apilados): busca sin acentos en título y contenido y filtra por estado, con contador de resultados. |
| **Cuaderno personal** | En cada sección **primero ves tu material guardado**; añadir queda recogido en «+ Añadir…». Banco de ideas con **ejemplos de cómo escribir una buena idea** (Carter: materia prima = hecho real + tu postura), etiquetas como burbujas seleccionables y añadibles (con gestión global: renombrar o eliminar afecta a todo el cuaderno), banco de chistes con **formulario guiado pregunta a pregunta** (¿qué opinas de verdad? → premisa; cómo se lo cuentas → setup; el golpe → remate; ¿y después? → tag) y **selector de técnica en tarjetas**: «Técnica utilizada» se elige clicando una de las 24 tarjetas de mecanismos (se marca visualmente y se desmarca al volver a clicar), que muestra su explicación, una **idea de remate con esa técnica**, una pista de escritura y un consejo de Nanard, **ficha de la idea de origen** con su contenido para evolucionar, y consejo de la persona escénica para hacer *acting out*; **flujo de origen** (desde una idea existente con prellenado y checklist de evolución, desde una idea nueva que se guarda también en el banco, o libre; si falta algo avisa pero deja guardar), biblioteca de bits con **importación múltiple desde varios chistes**: eliges los chistes, marcas con casillas qué partes importas de cada uno (premisa, setup, remate, etiquetas) y obtienes copias editables sin tocar los originales; Nanard abre con la **descripción de lo que es un bit** y el orden recomendado: **primero eliges qué importas** (tarjetas de chistes con casillas por partes) y después respondes a preguntas guiadas (¿qué opinas de lo importado?, ¿en qué orden fluye?, ¿dónde va el remate más fuerte?, ¿qué eco retomas al cierre?) para construir el conjunto; en la **edición** puedes cambiar la persona y gestionar etiquetas; ficha de la persona ligada con sus rasgos y consejo de Nanard, y biblioteca de textos con **composición a partir de tus bits** (tarjetas con título, duración y premisa) y **persona elegible en la creación**, más la sección «**Cómo está construido el texto**»: cada párrafo con su rol (remate/acting/nota) en tipografía diferenciada y una caja de Nanard con la **estructura lista para narrar** (apertura, desarrollo, remate acumulado, callback final) y avisos de lo que falta; el texto es **exportable e imprimible** (copia única, usos registrados), historial de versiones, comparación lado a lado y restauración. En la edición de cualquier elemento las **etiquetas sugieren chips que se marcan y desmarcan al clic** (el estado se ve y se sincroniza con el campo). Etiquetas como burbujas con añadido en un clic desde las sugerencias y borrado directo en la tarjeta, sincronizadas con el Banco de ideas. En cada texto puedes elegir una persona y marcar qué rasgos de su personalidad alimentan el texto (con inserción en un clic en el punto del cursor). |
| **Reutilización de material** | Los chistes pueden nacer de una idea, los bits de un chiste y los textos de una idea o un bit; cualquier chiste, bit o texto puede tener asignada una persona escénica. Cada tarjeta muestra chips de trazabilidad (⟵ origen, 🎭 persona, ↪ usado en…) y Nanard sugiere qué material libre conviene convertir o programar. Los bloques insertados desde el editor de textos quedan registrados como usos. |
| **Mi personaje guiado** | Cada campo de la ficha tiene una **pregunta guía de Nanard** como placeholder («una pregunta por día») y la ficha se abre con un consejo para no llenarla de un tirón. Al elegir una persona en cualquier elemento del cuaderno, Nanard adapta su consejo: ficha vacía (busca la contradicción central), **a medio llenar** (te señala los campos vacíos que faltan) o completa (consejo de *acting-out* para interpretarla). |
| **Estructura del texto** | En el editor de textos puedes marcar cada párrafo con su rol (Preparación, Remate, Acting, Nota escénica) y ver una «versión final» de aprendizaje con los remates en negrita, el acting en cursiva y las notas escénicas atenuadas. |
| **Analizador de textos** (fusionado con Mis textos) | El análisis estructural vive en el **mismo editor de textos**: selecciona cualquier trozo y etiquétalo con pastillas de color (observación, contexto, premisa, setup, desvío, remate, tag, act-out, pausa, callback, chuta), con sugerencia de Nanard, leyenda completa, badge «Cambios sin guardar» y conversión de análisis anteriores en texto con un clic (la ruta antigua `#/analisis` redirige aquí). |
| **Pantalla de inicio** | Presentación del taller con tour guiado de Nanard, «¿Cuánto tiempo tienes ahora mismo?» (5/10/20/30/60 min con un plan concreto y avisos cuando el tiempo es corto), acceso al cuaderno, ejercicio recomendado y el **sumario del taller** («qué hay en cada parte») en una posición destacada. Nanard suelta consejos en notificaciones ocasionales mientras navegas. |
| **Caminos de aprendizaje** | 4 recorridos con progresión e hitos: Desde cero (12 semanas), Primer mic en 30 días, Los hilos de Pugliese (recorrido por colores: tópicos, actitud, premisa, persona escénica, el chiste) y Kit de rescate (1 semana). Cada paso enlaza su módulo o herramienta y se marca al completarse; el progreso se guarda y se muestra en cada camino. **Puedes seguir uno o varios caminos a la vez** («+ Seguir este camino»): Nanard lo anuncia, el camino nuevo aparece en una sección destacada **«Mis caminos activos» con el progreso actualizado en vivo**, y el resto se agrupa después en empezados, terminados y no empezados. Al seguir un camino aparece además **un grupo propio en el menú lateral** con sus pasos y el paso activo marcado. El grupo **se mantiene abierto al navegar** (puedes pasar de una semana a otra sin que se cierre) y muestra **un porcentaje de progreso actualizado en vivo**; el elemento activo del menú se marca con una **pequeña flecha**. |
| **Coherencia lecciones ↔ ejercicios ↔ caminos** | Cada módulo se presenta en dos partes: lecciones teóricas (con sus ejercicios asociados enlazados bajo cada lección) y ejercicios prácticos (cada uno indica su lección; mapa `EJ_SECCION`, 90 ejercicios). Cada módulo muestra en qué caminos aparece. En el inicio, Nanard explica las cuatro formas de trabajar (curso, caminos activos, ejercicios libres y descubrimiento con el buscador por frases, Ctrl/Cmd + K) y ofrece la «Presentación del taller» con el menú lateral cerrado por secciones. |
| **Joke Web** (Herramientas) | Telaraña de chistes según Sally Holloway: tema al centro, hasta 10 ramas, colisiones entre ramas convertibles en chistes y envío directo al banco de ideas. |
| **Mi carrera** (en Mi evolución) | XP, nivel de carrera con barra de progreso, vitrina de 19 logros y diploma/certificado exportable a PDF. |
| **Glosario** | 40+ términos con filtro en vivo y **resaltado del texto buscado** dentro de cada definición (también en modo oscuro). |
| **Mi evolución** | Estadísticas locales y gráficos sencillos (barras por criterio, línea de evolución de la media de autoevaluación, actividad mensual de respuestas evaluadas) y cadena de práctica estilo Seinfeld: rejilla de 35 días marcables con racha, récord y total. |
| **Nanard, compañero de taller** | Un consejero con béret caqui da consejos contextuales en cada página (se puede silenciar en Ajustes) y aparece en cajas de consejo puntuales, como la leyenda de Explorar y consultar. |
| **Perfil portátil .nrd** | Primera visita: una pantalla de bienvenida ofrece crear tu perfil (nombre y contraseña local opcional que pone un candado de apertura al taller; se gestiona en Ajustes) o abrir un archivo `.nrd` guardado. En Ajustes puedes exportar TODO el taller como archivo `.nrd` (con contraseña local opcional que pone un candado de apertura al taller; se gestiona en Ajustes). En Ajustes puedes exportar TODO el taller como archivo `.nrd` (opcionalmente cifrado con una frase contraseña) y abrirlo en otro navegador con esta misma app. |
| **Joke Web mejorado** | Canvas SVG con el tema en el centro y flechas hacia cada rama, creación y edición en pasos numerados (centro → ramas → colisiones), campos con etiquetas y explicación detallada de colisiones con ejemplos trabajados. Colisiones y ramas se muestran como post-its legibles con edición en línea, y las ramas se reordenan arrastrando tarjetas. |
| **Estadísticas** | Página nueva con números del taller: producción (ideas, chistes, bits, textos y versiones, palabras escritas), oficio (XP, nivel de carrera, logros, módulos), actividad de los últimos 14 días, material por estado, etiquetas más usadas y tiempo estimado de material. |
| **Varias personas escénicas** | Puedes crear varias fichas de persona escénica (yo de club, alter ego…), cambiar entre ellas y exportar la activa; la ficha clásica se mantiene como espejo de la activa. |
| **Comparador palabra a palabra** | Al comparar versiones de un texto, el diff marca con precisión palabras añadidas y eliminadas (con contador), no solo bloques laterales. |
| **Bibliografía** | Fuentes reales verificadas y sección «Cómo está construido este curso». |
| **Ajustes** | Tema claro/modo escenario, contraseña local (candado de apertura), exportar/importar copia JSON, exportar a PDF, documentación de guardado y reinicio con doble confirmación. |
| **Inicio unificado, barras de nivel y pantalla de bienvenida** | La presentación y el sumario de Inicio se funden en una sola sección (sin duplicado); la cabecera muestra dos **barras de progreso** con leyenda: el nivel de formación (% del programa completado) y la carrera (XP ganados, camino hacia el siguiente nivel y XP que faltan); al abrir el taller sin perfil aparece una **pantalla de bienvenida** que ofrece **crear un perfil nuevo** (nombre y contraseña local opcional) o **abrir un perfil .nrd guardado** (con o sin frase contraseña), con un enlace para explorar sin perfil por ahora. |
| **Ajustes, caminos en directo e infobulles Nanard** | En **Ajustes** el perfil muestra tu nombre (editable, con contraseña visible que se escribe dos veces) y tu nombre aparece en la barra superior; se elimina la sección «Copias de seguridad JSON» (queda el perfil portátil .nrd) y la exportación PDF de creatividad ya no falla; en los **caminos**, el % se actualiza en vivo en el menú y en la página (resumen con «Dónde estás», somario navegable y módulos auto-validados al estudiar todas sus lecciones, con aviso si la lección ya está validada en otro camino); los placeholders de escritura se convierten en **infobulles de Nanard** (con su boina) en ideas, chistes, bits y textos; Buscar y Estado quedan **lado a lado**; los formularios de edición reproducen los de creación (con ejemplos de ángulo clicables); en chistes y bits, la persona muestra solo la **interpretación** con consejos; los textos estrenan un **resumen rápido editable** (personaje, emoción, narración, remate, organización) y un resumen desplegable por bit; y en las **set lists**, «Elegir viendo el contenido» abre una **ventana emergente** con el material del cuaderno por categorías, desplegable y con su construcción visible. |
| **Nanard aide à écrire les transitions entre chistes de l’escalera** (Turno 34) | Dans **Mis Bits**, chaque puente entre deux chistes ne montre plus un conseil générique : Nanard affiche **ce qui vient de sonner** (le vrai remate de ton chiste) et **ce qui vient ensuite** (le vrai setup du suivant), pose **trois questions d’écriture** (recueillir un mot ou une image du remate, trouver ce que les deux chistes partagent, ouvrir par une action ou une question sans rien expliquer) et construit un **exemple avec TES chistes** (mot commun détecté automatiquement). Au montage, un contrôle te prévient des **puentes encore vides** (ex. « 1 → 2 ») pour que le public ne sente pas le saut. |
| **Contenu vivant dans le panel et cases à cocher toujours actives** (Turno 33) | Dans l'éditeur de textos, tout le volet pastillas travaille sur le **contenu vivant** de la zone de texte : ce que tu écris ou importes **sans encore enregistrer** apparaît tout de suite dans « Cómo está construido el texto » avec ses desplegables, la couche de couleur suit, et tu peux le catégoriser avant de sauvegarder (un bloc importé avec Remate, Tag, Preparación… porte déjà sa pastilla visible). Dans **Personalidad de la persona escénica**, les **cases à cocher sont toujours cochables** (l'avis « sans rellenar en Mi personaje » reste affiché pour les champs vides). |
| **Sélection toujours fiable et matériel importé categorizado** (Turno 32) | Dans l'éditeur de textos, la barre de pastillas **marche toujours** : elle utilise la **plage réelle de la sélection** (plusieurs paragraphes à la fois reçoivent la pastilla), compte le paragraphe même si le curseur est à sa fin exacte, et si le curseur est sur une ligne vide elle prend le **paragraphe le plus proche** au lieu d'échouer. Le matériel importé depuis « Añadir material del cuaderno » arrive **categorizado** : chaque pièce (setup, remate, tag, idée, opinion…) devient son propre paragraphe avec **sa pastilla déjà posée**, et ce qui n'a pas d'origine connue est catégorisé par la **suggestion de Nanard**. |
| **Pastillas par párrafo en «Cómo está construido el texto»** (Turno 31) | El mecanismo de pastillas del editor de textos se **sustituye**: cada párrafo del panel «Cómo está construido el texto» muestra ahora su **número, su chip de color con la pastilla actual y un desplegable para cambiarla** (todo visible y modificable en un solo sitio, con la capa de color y la composición repintándose al instante); la pastilla queda **anclada al texto** (editar, reordenar o añadir palabras no la desplaza). La barra de pastillas también se repara: **recuerda el párrafo activo** (cursor o selección) aunque el foco salga del texto, en vez de fallar al pulsar el botón. |
| **Escalera de bits, set lists retiradas y pastillas ancladas** (Turno 27) | En **Mis bits**, «+ Añadir a la escalera» coloca cada chiste en la **escalera del bit**: orden con ↑/↓, **nivel de tensión 1–5** por chiste (con aviso de Nanard si el remate más fuerte no cierra), **ordenación automática por tensión**, un **puente guiado entre cada par de chistes** (Nanard muestra qué recoger y qué abrir, con ejemplo) y «Montar el texto del bit» ensambla texto + puentes en el paso 3 con duración estimada. **Las set lists se retiran del taller** (menú, ruta, buscador, estadísticas, PDF y logro: el material ordenado vive en Mis bits y Mis textos; un enlace antiguo `#/setlist` avisa y lleva a Mis bits). En **Mis textos**, las **pastillas quedan ancladas al texto del párrafo** (no a su posición): editar, mover o añadir párrafos ya no desplaza las pastillas; las estructuras guardadas se migran sola. |
| **Pastillas conectadas en el editor y bloques importados con color** (Turno 30) | En el editor de textos, los desplegables de rol del panel «Cómo está construido el texto» vuelven a funcionar (estaban sin conectar: cambiar el rol no hacía nada) y sincronizan la capa de color y la composición al instante. Los bloques insertados desde «Añadir material del cuaderno al cursor» nacen con sus pastillas según su origen (remate → Remate, setup → Preparación, premisa → Premisa, tag → Tag, observación → Observación): el código de colores se ve nada más importar, y todo se ajusta después. |
| **Mismas tarjetas en ideas y chistes, pastillas pre-llenadas al crear un texto** (Turno 29) | Las tarjetas de **Mis ideas** y **Mis chistes** usan el mismo estilo que las de **Mis bits** (borde de acento y título serif). Al crear un texto desde una idea, un chiste o un bit (botón «Abrir como texto», ahora también en los chistes), el texto **nace con las pastillas ya puestas según su origen**: observación → Observación, opinión → Premisa, setup → Preparación, punchline → **Remate**, tags → Tag, notas → Nota escénica (en el bit, los remates se detectan en el texto montado y los puentes quedan libres); después ajustas cada pastilla en el editor como siempre. |
| **Formulario «Nuevo bit» reestilizado y capa de color alineada al scroll** (Turno 28) | Las **boítes de Nanard** (consejos en bloque) recuperan su estilo propio (`.nanard-box`): dejan de compartir clase con las infobulles (`.nanard-ico`), así que en el formulario de **Nuevo bit** cada caja, fieldset y slot de la escalera vuelve a ocupar su sitio (y la escalera envuelve en pantallas estrechas). En **Mis textos**, la capa de color que marca pastillas tras el texto usa **las mismas métricas de fuente que el textarea** (familia, tamaño, peso, interlineado, gutter de barra): al hacer scroll dentro del contenido, las pastillas ya no se desplazan respecto al texto. |
| **Mis bits y edición unificada de chistes, textos en Herramientas** | La parte vuelve a llamarse **Mis bits** (orden del cuaderno: Ideas → Chistes → Bits); editar un chiste **abre el mismo formulario de creación** (pre-lleno, con «Guardar cambios», «Guardar como nuevo chiste» y «Cancelar edición»: un solo formulario, nunca edición y creación a la vez); al crear un bit, tras copiar los chistes Nanard **conecta los chistes entre ellos** (ordenar por tensión, escribir el puente de cada transición con ejemplo, cortar lo que no sirva a la premisa); **Mis textos se traslada a Herramientas** y la pastilla colorea **solo el texto** (los espacios del campo quedan fuera del marcado); el **set list se convierte en pestaña de Mis bits** (mismos bits, vista de show, sin duplicar); el **export PDF adapta el estilo** a cada elemento (Remate en negrita, Acting en cursiva, Nota escénica en gris, pastilla por párrafo y guía de lectura) y las **infobulles de Nanard se colocan en lateral** (derecha → izquierda → debajo) midiendo su tamaño real para no tapar el contenido. |
| **Mis bloques, contenido coloreado y formularios legibles** | En **Mis bits → Mis bloques** la parte se renombra y se refuerza pedagógicamente: formulario en 6 pasos numerados (persona escénica, importación de chistes, hilo conductor, texto + **transiciones** trabajadas con ejemplo de Nanard + notas de puesta en escena, escalada de remates, guardado), los bloques muestran y editan transiciones/notas; en el **editor de textos** el campo Contenido se **colorea en vivo** con el fondo de la pastilla de cada párrafo (overlay detrás del texto) y «Cómo está construido el texto» usa los **colores reales de cada pastilla** (enlace con cursos, lecciones y ejercicios); las **infobulles de Nanard se reposicionan solas** (junto a la pregunta, nunca cortadas por el borde, tamaño limitado); el **formulario de chiste** se reorganiza en fieldsets numerados legibles; espaciado mejorado entre bloques y preguntas, y corrección de los desbordamientos de formulario. |
| **Editor centrado, persona en tarjetas y chistes con doble guardado** | En **Mis chistes** los campos Buscar y Estado quedan por fin lado a lado (corregida la especificidad CSS), el estado por defecto ya no es «Idea», al editar puedes **guardar los cambios o guardar como un chiste nuevo** y las infobulles de Nanard son cortas con **información + ejemplo** (con su boina, bien colocadas); **Mi personaje** muestra **tarjetas** de personas (rellenado, actitud, contradicción) con Usar/Editar/+ Nueva persona y la ficha se abre al editar; en el **editor de textos** se retiran el resumen rápido, la sección Estructura y los Bloques del cuaderno (todo integrado), la vista «Cómo está construido el texto» **se reactualiza en vivo** (remate en negrita, acting en cursiva, pastilla por párrafo), un bloque compacto inserta material del cuaderno donde tengas el cursor, la personalidad muestra solo los rasgos útiles (actitud, contradicción, defecto-superpoder, imagen) con Nanard explicando su importancia, la checkbox de bits queda junto al título y el **historial de versiones** se conserva. |
| **Cards desplegables y análisis unificado** | Todo el cuaderno (ideas, chistes, bits y textos) se presenta en **tarjetas desplegables** con resumen en la cabecera y el botón «+ Añadir…» arriba; las técnicas se eligen en una **ventana emergente** con explicación, idea de remate y consejo; en **Mis respuestas** hay buscador y filtro por contexto (módulos, sesiones, creatividad) y el envío al Banco de ideas guarda pregunta + respuesta con la etiqueta «helpers» como caja de inspiración; las notificaciones de Nanard son **cerrables con un clic** y el menú de caminos marca los pasos completados con **tick verde**. |

### Ficha de respuesta anterior

Al abrir cualquier ejercicio ya realizado aparece una **ficha que resume tu respuesta anterior** (fecha, campos, evaluación y notas) justo encima del formulario: se puede repetir el ejercicio y añadir una respuesta nueva sin perder la antigua.

### Herramientas transversales

- **Temporizador** de escritura (3, 5, 10, 15 min o personalizado). Nunca borra texto al terminar.
- **Modo práctica / modo estudio**: en modo práctica se ocultan teoría y ejemplos para escribir sin pistas.
- **Búsqueda global** (Ctrl/Cmd + K) sobre tu contenido (ideas, chistes, bits, textos, ficha de personaje, sets, análisis, joke webs y respuestas guardadas) y sobre todo el curso (módulos, sesiones, 90+62 ejercicios, mecanismos, glosario y bibliografía), con filtro por ámbito, búsqueda sin acentos y multi-palabra, resaltado, navegación por teclado (↑ ↓ + Enter) y búsquedas recientes.
- **Exportación PDF** con maqueta editorial A4 independiente de la pantalla (usa «Guardar como PDF» del navegador): módulo, sesión, ejercicio, persona escénica, texto, bit, set, cuaderno completo o resumen de progreso.
- **Autosave** con indicador de estado (Guardando… / Guardado · hora / Error) y fecha de última actividad.
- **URLs legibles y numeración por fases**: cada módulo tiene dirección propia tipo `#/modulo/estructura-show` (los identificadores clásicos `m01`…`m20` siguen funcionando) y numeración moderna por fase (1.1 … 4.7), con el número clásico visible como referencia (n.º 19) en el encabezado, el PDF y el buscador.
- **Historial de ejercicios**: los ejercicios se pueden repetir sin perder las respuestas anteriores (se pueden restaurar o borrar).

---

## Datos y persistencia

- Todo se guarda en **una sola clave** de `localStorage`: `sw:data`. No hay datos remotos ni de terceros.
- Guardado automático tras cada cambio (con retardo breve para agrupar escrituras) e indicador visible en la barra superior.
- Los datos sobreviven a recargas y cierres del navegador **siempre que el navegador permita localStorage en el origen usado** (ver advertencia `file://` más arriba).
- **Copia de seguridad**: Ajustes → «Exportar copia de seguridad» descarga un JSON con todos tus datos y progreso.
- **Importación**: validación del archivo, elección entre *fusionar* (sin duplicados, se conservan los elementos nuevos actuales; fusiona también análisis y joke webs) o *reemplazar* (con confirmación), y confirmaciones antes de sobrescribir nada.
- **Reinicio**: borrar todo pide doble confirmación y solo afecta a la clave `sw:data`.
- Límite práctico: `localStorage` suele estar entre 5 y 10 MB, más que suficiente para años de texto; si algún día te acercas, exporta una copia y usa «Reemplazar» tras liberar espacio. La app avisa con un toast si el guardado falla.

---

## Estructura del proyecto

```
standup-workshop/
├── index.html            Estructura de la aplicación (shell)
├── styles.css            Presentación: sistema de diseño + estilos de impresión A4
├── taller-standup-unsoloarchivo.html   Versión todo-en-uno: mismo código con CSS y JS incrustados (370 KB, cero dependencias externas). Basta con descargar ese único archivo y abrirlo; no necesita la carpeta js/ ni styles.css.
├── README.md             Este archivo
├── test-store.node.js    Prueba de persistencia fuera del navegador (solo desarrollo)
├── test-carga.node.js    Prueba de carga de los 27 scripts con DOM simulado (solo desarrollo)
└── js/
    ├── data/             Contenido pedagógico (datos, no lógica)
    │   ├── modulos-a.js … modulos-g.js   Módulos 1–20
    │   ├── mechanisms.js   Los 24 mecanismos del humor
    │   ├── sesiones.js     Las 8 sesiones guiadas
    │   ├── creatividad.js  Los 62 ejercicios de creatividad
    │   └── biblio.js       Bibliografía y transparencia pedagógica
    ├── store.js          Persistencia (localStorage) y capa de datos
    ├── carrera.js        XP, niveles de carrera, logros y misión semanal
    ├── render.js         Motor de tarjetas de ejercicio
    ├── course.js         Vistas de cursos (por fases): buscador de temas, lecciones desplegables, ejercicios en línea y popup de términos
    ├── glosario.js       Glosario del stand-up (40+ términos) con filtro en vivo y resaltado
    ├── creativity.js     Creatividad diaria: filtros, aleatorio, lista
    ├── notebook.js       Cuaderno: ideas, chistes, bits, personas, textos, versiones, etiquetas reutilizables y bloques arrastrables
├── estadisticas.js   Página de estadísticas del taller: producción, oficio, actividad y material por estado
├── nanard.js         Compañero Nanard: consejos contextuales, panel flotante y cajas de consejo
    ├── analysis.js       Analizador de textos: frases, pastillas, métricas, diagnóstico
    ├── jokeweb.js        Telarañas de chistes (Joke Web) y colisiones
    │   ├── rutas.js          Caminos de aprendizaje con progresión e hitos
    ├── progress.js       Recorrido y evolución (gráficos)
    ├── exporter.js       Maqueta editorial para PDF/imprimir
    └── app.js            Router, temporizador, búsqueda, modos, inicio, ajustes
```

Separación de responsabilidades: **contenido** (`js/data/`), **presentación** (`styles.css`, `index.html`), **lógica de vistas** (`render/course/creativity/notebook/progress/exporter`), **persistencia** (`store.js`) y **orquestación** (`app.js`).

---

## Fuentes y transparencia

El contenido se basa en los enfoques documentados de Judy Carter (*The New Comedy Bible*), Greg Dean (*Step by Step to Stand-Up Comedy*), Gene Perret (*The New Comedy Writing Step by Step*), Steve Kaplan (*The Hidden Tools of Comedy*), Gonzalo Valderrama (*Del Raye a la Rutina*), Kristof Micholt (*Manual de Stand Up I–II*), Sally Holloway (*The Serious Guide to Joke Writing*), David Nihill (*Do You Talk Funny?*), Stephen Rosenfield (*Mastering Stand-Up*) y el curso *El Libro del Stand Up — Nivel 1* de Martín Pugliese y Flor D’Agostino (Referentes del Stand Up), y usa las páginas de ejercicios de Standup France como inspiración pedagógica (enlaces concretos en la sección Bibliografía de la app).

No se reproducen textos protegidos de esos libros ni de esos sitios: los ejercicios son originales o adaptaciones propias, los ejemplos son ficticios y la sección «Cómo está construido este curso» dentro de la aplicación distingue cada capa. No es un curso oficial de ninguno de esos autores o sitios.

---

## Pruebas de desarrollo (opcionales)

Requieren Node.js; no son parte de la aplicación y pueden borrarse sin afectarla:

```bash
node test-store.node.js   # 32 comprobaciones de la capa de persistencia
node test-carga.node.js   # carga de los 27 scripts en orden con DOM simulado
```

Las interacciones puramente de navegador (diálogo de impresión/PDF, descarga del JSON, `confirm()` de borrados, temporizador en tiempo real, layout responsivo) solo pueden verificarse abriendo la aplicación en un navegador; no hay ninguna automatizada para ellas.
