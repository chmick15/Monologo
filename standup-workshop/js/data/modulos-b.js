/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 03, 04 y 05
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm03',
  slug: 'mecanismos-humor',
  num: '03',
  titulo: 'Mecanismos del humor',
  sub: 'Por qué una situación puede provocar risa: el catálogo de herramientas.',
  objetivo: 'Entender y manejar 31 mecanismos prácticos de generación de humor, distinguiendo claramente entre teorías psicológicas (contexto) y técnicas de escritura (herramientas de trabajo).',
  comoUsarlo: 'No intentes aprender los 31 mecanismos de un tirón. Trabájalos como un catálogo: cada semana, elige dos y pruébalos sobre temas de tu inventario. Al final del módulo hay un laboratorio de asociaciones para entrenar el motor generador.',

  secciones: [
    { t: 'Teorías del humor y técnicas de escritura: no es lo mismo', h: `
      <p>Existen teorías psicológicas y filosóficas del humor (la teoría de la incongruencia, la teoría de la superioridad, la teoría de la liberación de la tensión). Son marcos descriptivos: explican <em>por qué</em> los humanos nos reímos. No son fórmulas: ninguna garantiza risa.</p>
      <p>Este módulo trabaja el otro nivel: <strong>técnicas de escritura</strong>, es decir, procedimientos concretos que puedes aplicar deliberadamente. Las técnicas no garantizan risas, pero aumentan mucho la probabilidad de producir material evaluable, reescribible y mejorable. Es la diferencia entre esperar la inspiración y tener un oficio.</p>
      <div class="inset"><strong>Advertencia honesta:</strong> ningún mecanismo es universal. Un mismo remate puede hacer reír a una sala y caer muerto en otra. Estas herramientas sirven para <em>generar y revisar</em>, no para pronosticar. La prueba real siempre es el público (módulos 09 y 10).</div>` },
    { t: 'Los tres grandes grupos', h: `
      <p>Para no perderte en el catálogo, piensa en tres familias:</p>
      <ul class="compact">
        <li><strong>La sorpresa</strong> (incongruencia, expectativa rota, contradicción, exageración, subestimación): cambian el tamaño o el marco de lo esperado.</li>
        <li><strong>Los giros de sentido</strong> (inversión, ironía, doble sentido, literalidad, falsa lógica, analogía, asociación, autodesprecio, misdirection, pullback and reveal, reverso): cambian el significado sin cambiar el tamaño.</li>
        <li><strong>El ritmo y la estructura</strong> (repetición, regla de tres, escalada, absurdo, especificidad, contraste, observación social, extrapolación, listas y números, «qué será lo próximo»): organizan el material en el tiempo.</li>
        <li><strong>Las figuras de lenguaje</strong> (antonomasia, calambur, paranomasia, eufemismo, disfemismo, oxímoron, paradoja): trabajan con la palabra misma como material.</li>
      </ul>
      <p>Los chistes completos suelen combinar dos o tres mecanismos a la vez. Descomponer chistes ajenos (y los tuyos) en mecanismos es uno de los entrenamientos más rentables que existen.</p>` },
    { t: 'El catálogo: 31 mecanismos', h: `
      <p>Despliega cada mecanismo. Cada uno incluye: explicación, ejemplo original, descomposición del ejemplo, variaciones, un ejercicio rápido y el error más frecuente. Los mecanismos 25 a 31 cubren el misdirection y sus dos tipos (contexto y acción), el pullback and reveal, la antonomasia, el calambur y la paranomasia, el eufemismo y el disfemismo, el oxímoron y la paradoja, y el recurso del «qué será lo próximo».</p>
      <div id="mech-list"></div>` }
  ],

  ejercicios: [
    { id: 'm03-lab', titulo: 'Laboratorio de asociaciones de ideas',
      objetivo: 'Entrenar el motor generador con seis protocolos de asociación forzada.',
      duracion: '20–30 min',
      consigna: `<p>Completa los seis bloques. No busques gracia: busca <em>conexiones</em>. La gracia aparece al reeler.</p>
      <p><strong>1. Palabras aleatorias:</strong> elige dos palabras al azar (usa el botón de palabras del ejercicio) y escribe tres frases que las conecten.</p>
      <p><strong>2. Universos incompatibles:</strong> describe tu semana laboral con el vocabulario de un documental de naturaleza.</p>
      <p><strong>3. Objetos personificados:</strong> da la palabra a tres objetos de tu casa.</p>
      <p><strong>4. Comparaciones improbables:</strong> «X es como Y porque…» con X doméstico e Y institucional.</p>
      <p><strong>5. Tragedias mínimas:</strong> narra un problema insignificante como una catástrofe histórica.</p>
      <p><strong>6. Analogías exageradas:</strong> explica algo simple con el vocabulario de un campo técnico complejo.</p>`,
      fields: [
        { key: 'aleatorias', label: '1 · Palabras aleatorias', ph: 'Palabras: … y …\nFrases: …', tall: true },
        { key: 'universos', label: '2 · Mi semana como documental de naturaleza', ph: '', tall: true },
        { key: 'objetos', label: '3 · Los objetos hablan', ph: 'La aspiradora: …\nEl congelador: …\nLa camiseta de instituto: …', tall: true },
        { key: 'comparaciones', label: '4 · Comparaciones improbables', ph: '', tall: true },
        { key: 'tragedias', label: '5 · Tragedias mínimas', ph: '', tall: true },
        { key: 'analogias', label: '6 · Analogías exageradas', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestras (inventadas para este curso)', text: '2) "El macho adulto se acerca a la nevera a las 23:40. La luz se enciende. Es su momento. Cazará lo primero que vea y lo llamará cena."\n\n3) El congelador: "Llevo tres años custodiando media baguette. Nadie me dice si la esperan o no".' }],
      consejos: ['Cronometra cada bloque: 3 minutos, sin tachar.', 'Guarda los mejores hallazgos en el Banco de ideas con la etiqueta "laboratorio".'],
      criterios: ['¿Completaste los seis bloques?', '¿Hay al menos dos frases que reutilizarías en un texto real?'] }
  ],

  resultado: 'Un catálogo de 31 mecanismos comprendidos y probados, más un lote de material del laboratorio de asociaciones. Guarda las mejores conexiones: son ladrillos para los chistes del módulo 04.'
},

{
  id: 'm04',
  slug: 'construccion-chistes',
  num: '04',
  titulo: 'Construcción de chistes',
  sub: 'De la premisa al remate: la ingeniería del chiste.',
  objetivo: 'Aprender a construir chistes completos entendiendo cada pieza (premisa, preparación, expectativa, suposición, remate, etiqueta) y dominando cinco ejercicios de taller con proceso guiado.',
  comoUsarlo: 'Este módulo es técnico. Empieza por la teoría de las piezas, y luego haz los cinco ejercicios en orden. Usa chistes de tu inventario del módulo 01: trabajar con material propio multiplica el aprendizaje.',

  secciones: [
    { t: 'Las piezas del chiste', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Pieza</th><th>Función</th><th>Ejemplo</th></tr></thead>
        <tbody>
          <tr><td><strong>Premisa (premise)</strong></td><td>El enunciado con tensión del que parte todo. Opinión + tema.</td><td>«En mi familia el afecto se mide en megas.»</td></tr>
          <tr><td><strong>Preparación (setup)</strong></td><td>Las frases que construyen la escena y activan la expectativa.</td><td>«Mi abuela me manda un corazón animado cada mañana.»</td></tr>
          <tr><td><strong>Expectativa</strong></td><td>Lo que el público empieza a suponer que pasará.</td><td>«Va a decir algo tierno sobre su abuela.»</td></tr>
          <tr><td><strong>Suposición (assumption)</strong></td><td>La lectura concreta que la preparación provoca; el remate la atacará.</td><td>«El corazón es un mensaje de cariño.»</td></tr>
          <tr><td><strong>Remate (punchline)</strong></td><td>La revelación que reinterpreta la preparación.</td><td>«Es su manera de decir “sigues soltero”.»</td></tr>
          <tr><td><strong>Etiqueta (tag)</strong></td><td>Remates breves adicionales sobre el mismo remate, sin nueva preparación.</td><td>«Y si no contesto, me lo reenvía. Con el corazón en negativo.»</td></tr>
          <tr><td><strong>Callback</strong></td><td>Referencia a un chiste anterior, más adelante en el set.</td><td>—</td></tr>
        </tbody>
      </table></div>
      <p>Distingue bien las funciones: la <em>premisa</em> es contenido (qué opinas), la <em>preparación</em> es estructura (cómo lo montas) y el <em>remate</em> es el evento (dónde se rompe la suposición). Un chiste débil casi siempre tiene el problema en la suposición: el público no cayó en la trampa, así que el remate no rompe nada.</p>` },
    { t: 'Conceptos relacionados: qué es qué', h: `
      <ul class="compact">
        <li><strong>Misdirection (desvío):</strong> la técnica de dirigir la atención hacia una lectura A para revelar B. Es el mecanismo de todo remate clásico. No confundir con el chiste entero: el misdirection es el truco, el chiste es la pieza completa.</li>
        <li><strong>Reinterpretación:</strong> el corazón del misdirection: dar un segundo sentido a lo ya dicho. Greg Dean lo formaliza como "reinterpretar el objetivo" (target): eliges un elemento concreto de la preparación y lo releyes.</li>
        <li><strong>Run:</strong> una serie de remates encadenados sobre la misma preparación (sin preparar de nuevo). Diferente del tag: la run suele cambiar de familia de gracia a cada golpe.</li>
        <li><strong>Act-out:</strong> representar al personaje dentro de la escena (cambiar de voz, postura) en lugar de narrarlo. Es interpretación aplicada al chiste: ahorra palabras y suma teatro.</li>
        <li><strong>Economía del lenguaje:</strong> todo lo que no construye la suposición ni el remate estorba. Cada palabra debe tener trabajo.</li>
      </ul>` },
    { t: 'El diagnóstico del chiste flojo', h: `
      <p>Cuando un chiste no funciona, casi siempre falla una de estas cinco cosas. Revísalas en orden:</p>
      <ol class="compact">
        <li><strong>No hay opinión:</strong> la preparación describe pero no opina. Solución: añade tu postura a la premisa.</li>
        <li><strong>La suposición no se activa:</strong> el público no cae en la lectura A. Solución: refuerza las señales de la preparación (última frase antes del remate).</li>
        <li><strong>El remate llega tarde:</strong> demasiadas palabras entre la suposición y la revelación. Solución: acerca el remate al final de la frase, nunca antes de la última palabra.</li>
        <li><strong>El remate explica:</strong> explicas el chiste después de contarlo. Solución: borra la explicación. Si necesita explicación, hay que reescribir la preparación.</li>
        <li><strong>El remate es genérico:</strong> servía para diez chistes distintos. Solución: anclarlo a un detalle específico de <em>esta</em> escena.</li>
      </ol>` }
  ],

  ejercicios: [
    { id: 'm04-maquina', titulo: 'La máquina de chistes',
      objetivo: 'Proceso guiado en 8 pasos para fabricar un chiste completo desde la premisa.',
      duracion: '25–35 min',
      consigna: `<p>Sigue los pasos en orden. En cada campo, escribe y no retrocedas: la máquina funciona en una dirección.</p>`,
      pasos: ['Elegir una premisa.', 'Escribir la situación de partida.', 'Identificar la expectativa del público.', 'Encontrar una interpretación alternativa.', 'Crear una punchline.', 'Escribir tres alternativas de punchline.', 'Leerlas en voz alta.', 'Comparar su claridad y su sorpresa y elegir.'],
      fields: [
        { key: 'premisa', label: '1 · Premisa', ph: 'Una opinión con tensión…' },
        { key: 'situacion', label: '2 · Situación de partida', ph: 'La escena concreta: quién, dónde, cuándo…', tall: true },
        { key: 'expectativa', label: '3 · Expectativa del público', ph: '¿Qué supondrá el público que vas a decir?', tall: true },
        { key: 'alternativa', label: '4 · Interpretación alternativa', ph: '¿Qué otra lectura existe del mismo hecho?', tall: true },
        { key: 'punchline', label: '5 · Punchline', ph: '', tall: true },
        { key: 'alternativas', label: '6 · Tres alternativas de punchline', ph: 'A) …\nB) …\nC) …', tall: true },
        { key: 'comparacion', label: '8 · Comparación y elección', ph: 'Cuál es más clara, cuál más sorprendente, cuál eliges y por qué…', tall: true }
      ],
      ejemplo: [{ label: 'Muestra completa (inventada para este curso)', text: '1. Premisa: "El teletrabajo convirtió la casa en oficina y la oficina en recuerdo vago".\n2. Situación: videoconferencia de las 9:00 con la cámara encendida.\n3. Expectativa: voy a contar lo incómodo que es ver a todos en pijama.\n4. Interpretación alternativa: el problema no es la imagen, es que el sofá opina.\n5. Punchline: "Puse fondo virtual de oficina. El sofá se ofendió".\n6. A) "Mi cama aparece en la reunión. Nadie dice nada: ya somos tres".\n   B) "La cámara me ve desde el sofá. Técnicamente estoy tumbado en mi puesto de trabajo".\n   C) "El fondo virtual de oficina es una confesión: sé dónde estoy".\n8. La más clara es C, la más sorprendente la 5. Me quedo la 5; C me sirve de tag.' }],
      consejos: ['Paso 3: si la expectativa es débil, refuérzala con la última frase antes del remate.', 'Paso 6: fuerza familias distintas (una absurda, una sarcástica, una de autodérision), no tres variantes de la misma.'],
      criterios: ['¿El paso 3 está escrito con precisión (no "algo gracioso")?', '¿La punchline elegida es la más corta que funciona?'] },

    { id: 'm04-chute', titulo: 'Chute libre',
      objetivo: 'Adaptación del ejercicio "Chute libre" (Standup France, ver bibliografía): producir cinco familias de remate para una misma premisa y compararlas.',
      duracion: '15–20 min',
      consigna: `<p>Escribe una premisa y produce un remate de cada familia: sencilla, absurda, sarcástica, de autodérision y de exageración. Después anota cuál guardarías y por qué.</p>`,
      fields: [
        { key: 'premisa', label: 'Premisa', ph: '' },
        { key: 'remates', label: 'Cinco remates', ph: 'Sencilla: …\nAbsurda: …\nSarcástica: …\nAutodérision: …\nExageración: …', tall: true },
        { key: 'comparacion', label: '¿Cuál sobrevive y por qué?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Premisa: "Las apps de meditación te cobran por calmarte".\nSencilla: "Pagar por respirar: ya estamos en la lista del gimnasio y en la del aire".\nAbsurda: "Mi app de meditación tiene anuncios. En plena inhalación: seguros de vida".\nSarcástica: "Precioso: la ansiedad con plan de suscripción".\nAutodérision: "Pagué el año completo. Llevo tres días de prueba mental"\nExageración: "Llegará el día en que respirar tendrá dos modalidades: gratis con anuncios o premium sin pop-ups".' }],
      consejos: ['Cronometra: dos minutos por remate, sin corregir.', 'Las cuatro familias que no elijas no se tiran: son material de tags.'],
      criterios: ['¿Cada remate pertenece de verdad a su familia?', '¿Notas cuál te sale más natural? Ese dato vale para el módulo 07.'] },

    { id: 'm04-hiperbole', titulo: 'La hipérbole controlada',
      objetivo: 'Exagerar un rasgo hasta el límite absurdo manteniendo la lógica interna.',
      duracion: '15–20 min',
      consigna: `<p>Cinco pasos, sin saltarte ninguno: describe la situación normal, súbela un grado, encuentra el límite absurdo, comprueba que la lógica interna aguanta y construye un remate visual (algo que se pueda ver).</p>`,
      fields: [
        { key: 'normal', label: '1 · La situación normal', ph: '' },
        { key: 'intensidad', label: '2 · Un grado más intenso', ph: '' },
        { key: 'limite', label: '3 · El límite absurdo', ph: '' },
        { key: 'logica', label: '4 · Comprobación de lógica interna', ph: '¿Cada paso se deduce del anterior?', tall: true },
        { key: 'remate', label: '5 · Remate visual', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '1. Normal: caliento agua para el té y me distraigo.\n2. Intenso: la tetera pita, corro desde el pasillo, la salvo a tiempo.\n3. Límite absurdo: instalo una cámara con detector de teteras y recibo notificaciones de emergencia.\n4. Lógica: cada paso es la solución al fallo del paso anterior; la obsesión crece coherentemente.\n5. Remate visual: "Ahora hay una cápsula antiincendios sobre la tetera. Los vecinos creen que tengo un bautismo permanente".' }],
      consejos: ['El remate visual es superior porque no requiere explicación: se ve.', 'Si al exagerar pierdes el tema original, has exagerado otra cosa: vuelve al paso 1.'],
      criterios: ['¿Se mantiene el tema de principio a fin?', '¿El remate se ve, no se explica?'] },

    { id: 'm04-retournement', titulo: 'El retournement (el giro)',
      objetivo: 'Adaptación del ejercicio "Maîtriser l\'art du retournement" (Standup France, ver bibliografía): construir un giro que reencuadre toda la historia en la última frase.',
      duracion: '20–25 min',
      consigna: `<p>Crea una premisa seria (algo que de verdad te importa). Identifica la lectura que el público esperará, encuentra una interpretación inesperada de los mismos hechos y construye el giro como última frase. Después revisa: el giro debe sonar natural, no forzado.</p>`,
      fields: [
        { key: 'premisa', label: '1 · Premisa seria', ph: '' },
        { key: 'expectativa', label: '2 · La expectativa del público', ph: '' },
        { key: 'inesperada', label: '3 · La lectura inesperada', ph: '', tall: true },
        { key: 'giro', label: '4 · El giro (última frase)', ph: '', tall: true },
        { key: 'revision', label: '5 · ¿El giro suena natural?', ph: 'Reescríbelo hasta que suene a conversación, no a truco…', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '1. Premisa seria: cuidé a mi abuela sus últimos meses.\n2. Expectativa: una historia emotiva de agradecimiento.\n3. Lectura inesperada: ella dirigía aquello como una producción; yo era el equipo técnico.\n4. Giro: "Todos decían que yo la cuidaba. La verdad: era la única de la casa que sabía dónde estaban las cosas, así que técnicamente yo era el mobiliario con piernas".' }],
      consejos: ['El giro es más fuerte si retroactivamente tiene sentido: datos que ya habías soltado cobran otro significado.', 'Cuida el tono: en temas serios, el giro debe honrar el tema, no burlarse de él.'],
      criterios: ['¿El giro reencuadra TODA la historia?', '¿Suena a persona hablando?'] },

    { id: 'm04-regla3', titulo: 'La regla de tres',
      objetivo: 'Dominar la estructura A, A, B con diez ejemplos de estudio y producción propia.',
      duracion: '15–20 min',
      consigna: `<p>Estudia los diez ejemplos de abajo (fíjate en que el tercer elemento cambia de familia pero mantiene el ritmo). Después escribe cinco reglas de tres tuyas sobre temas de tu inventario.</p>`,
      fields: [{ key: 'mias', label: 'Cinco reglas de tres tuyas', ph: '1. …\n2. …\n3. …\n4. …\n5. …', tall: true }],
      ejemplo: [{ label: 'Diez ejemplos originales de estudio', text: '1. "Para organizar una cena necesitas: comida, mesa y la admisión de que no tienes mesa."\n2. "Mi rutina matinal: café, noticias y una pequeña crisis existencial con vistas."\n3. "En el gimnasio hay tres tipos de gente: los que entrenan, los que miran y yo".\n4. "Para viajar ligero lleva: una maleta, una alternativa y la esperanza".\n5. "El papeleo del alquiler pide tres cosas: nómina, aval y fe".\n6. "Mi plan de jubilación: pensión, lotería y una indiferencia elegante".\n7. "Para arreglar el grifo necesito: una llave inglesa, un tutorial y una disculpa al grifo".\n8. "El transporte público tiene tres estados: retraso, retraso anunciado y retraso con disculpa cantada".\n9. "Para dormir bien: oscuridad, silencio y que no exista mañana".\n10. "Mi presupuesto mensual tiene tres capítulos: alquiler, comida y sorpresas que son alquiler".' }],
      consejos: ['El tercer elemento debe tener el mismo tamaño rítmico que los dos primeros.', 'Prueba el orden: a veces el giro mejora si lo pones segundo.'],
      criterios: ['¿El tercer elemento rompe la familia, no solo el significado?', '¿Podrías decirlo sin respirar a mitad?'] }
  ],

  resultado: 'Un chiste completo construido con la máquina, cinco familias de remate de chute libre, una hipérbole con remate visual, un giro de retournement y cinco reglas de tres propias. Todos guardados con fecha y evaluación.'
},

{
  id: 'm05',
  slug: 'storytelling-bits',
  num: '05',
  titulo: 'Storytelling y construcción de bits',
  sub: 'De la frase suelta a la secuencia que sostiene dos minutos.',
  objetivo: 'Aprender a convertir anécdotas en bits con estructura (contexto, objetivo, obstáculo, escalada, clímax, remate), a conectar ideas con transiciones y a prolongar risas con la survanne.',
  comoUsarlo: 'Necesitas material del módulo 01 y al menos un chiste del módulo 04. Un bit no es "varios chistes seguidos": es una historia con tensión sostenida, aunque tenga pocos remates. Entrena a pensar en minutos, no en frases.',

  secciones: [
    { t: 'Qué es un bit (y qué no)', h: `
      <p>Un <strong>bit</strong> es una unidad cómica desarrollada: un tema con premisa, estructura narrativa y varios momentos de risa, que dura normalmente entre 1 y 5 minutos. La diferencia con una punchline es la diferencia entre una canción y un estribillo: la punchline es un instante, el bit es la pieza completa que la contiene.</p>
      <p>Un <strong>sketch</strong>, en cambio, es una escena dramatizada con personajes distintos del cómico (interacción, diálogo). En stand-up casi todo es bit: tú narras; el act-out (interpretar a los personajes) es el punto de contacto con el sketch.</p>
      <p>Regla de taller: si puedes contar tu material en 20 segundos, es un chiste. Si necesita contexto, tiene un objetivo, un obstáculo y una escalada, es un bit.</p>` },
    { t: 'La anatomía del bit', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Pieza</th><th>Función</th><th>Pregunta que responde</th></tr></thead>
        <tbody>
          <tr><td>Premisa central</td><td>La opinión que unifica todo el bit.</td><td>¿Qué pienso yo de esto?</td></tr>
          <tr><td>Contexto</td><td>Los datos mínimos para que la escena exista.</td><td>¿Dónde, cuándo, quién?</td></tr>
          <tr><td>Objetivo</td><td>Lo que el protagonista quiere.</td><td>¿Qué quiero conseguir?</td></tr>
          <tr><td>Obstáculo</td><td>Lo que lo impide (persona, norma, mi propio carácter).</td><td>¿Qué se interpone?</td></tr>
          <tr><td>Escalada</td><td>Los intentos cada vez más desesperados o absurdos.</td><td>¿Qué hago y qué me pasa?</td></tr>
          <tr><td>Revelación / clímax</td><td>El momento en que la situación se tuerce del todo.</td><td>¿Cuándo se rompe todo?</td></tr>
          <tr><td>Remate</td><td>La conclusión cómica que reencuadra todo.</td><td>¿Cómo cierro?</td></tr>
        </tbody>
      </table></div>
      <p>El storytelling cómico tiene una regla de oro: <strong>el objetivo debe ser pequeño y el empeño, desproporcionado</strong>. Cuanto más trivial la meta y más épico el esfuerzo, más grande la comedia (principio de desproporción que Steve Kaplan sitúa en el centro del comportamiento cómico del personaje).</p>` },
    { t: 'Transiciones: el hilo lógico', h: `
      <p>Una transición es el puente entre dos unidades de material. No todas las transiciones necesitan un chiste: a veces basta una palabra, un cambio de tono o una pausa. Tipos principales:</p>
      <ul class="compact">
        <li><strong>Por palabra:</strong> una palabra del remate anterior reaparece en la nueva historia.</li>
        <li><strong>Por asociación:</strong> "Esto me recuerda…" (usar con moderación: es la más visible).</li>
        <li><strong>Por emoción:</strong> el estado de ánimo se mantiene aunque cambie el tema.</li>
        <li><strong>Por consecuencia:</strong> "Y eso tuvo una consecuencia…" (la más natural en bits narrativos).</li>
        <li><strong>Por recuerdo:</strong> activas un flashback con un detalle concreto.</li>
        <li><strong>Por detalle:</strong> un objeto de la escena anterior reaparece en la siguiente.</li>
      </ul>
      <p>Un set bien transitado se siente como una conversación, no como un recital de temas numerados. Los callbacks (retomar un chiste anterior) son la transición más poderosa, pero exigen que el material anterior haya funcionado.</p>` },
    { t: 'Callbacks: el segundo pago', h: `
      <p>David Nihill (Do You Talk Funny?) propone tratar los callbacks no como un golpe de suerte, sino como un <strong>sistema</strong>: cada vez que un chiste funciona en vivo, se anota en la biblioteca de material con una etiqueta de «reutilizable». El callback es, según Nihill, la risa más barata del oficio: el público ya conoce al personaje o la frase, así que el trabajo de preparación está hecho y basta un eco de dos o tres palabras para reactivar la risa.</p>
      <p>Las tres formas canónicas de recuperar un chiste anterior:</p>
      <ul class="compact">
        <li><strong>El eco directo:</strong> repetir la palabra o frase estrella tal cual, en un contexto nuevo (la forma más fácil y la más vista).</li>
        <li><strong>La variación:</strong> retomar el mecanismo del chiste, no la frase literal: la misma lógica aplicada a una situación nueva (más elegante, exige saber por qué funcionó el original).</li>
        <li><strong>El cierre-recuerdo:</strong> reservar el callback para el remate final del set: el público premia el orden porque percibe diseño, no suerte. Es el segundo pago del material: el primer pago lo dio cuando se estrenó, el segundo llega gratis.</li>
      </ul>
      <p>Regla de taller: nunca hagas callback de un chiste que no consiguió risa la primera vez. El callback amplifica la memoria; no crea una de nuevo.</p>` }
  ],

  ejercicios: [
    { id: 'm05-cinco', titulo: 'Una anécdota en cinco etapas',
      objetivo: 'Estructurar una historia real con contexto, objetivo, obstáculo, escalada y conclusión.',
      duracion: '25–35 min',
      consigna: `<p>Elige una anécdota de tu inventario del módulo 01. Rellena las cinco etapas por separado, sin aún preocuparte por hacer reír. Después lee el conjunto en voz alta y cronometra.</p>`,
      fields: [
        { key: 'contexto', label: '1 · Contexto (mínimo indispensable)', ph: '' },
        { key: 'objetivo', label: '2 · Objetivo (qué quería conseguir)', ph: '' },
        { key: 'obstaculo', label: '3 · Obstáculo', ph: '' },
        { key: 'escalada', label: '4 · Escalada (los intentos)', ph: '', tall: true },
        { key: 'conclusion', label: '5 · Conclusión (qué pasó al final / qué aprendí a mi pesar)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '1. Contexto: cena de empresa, discursos voluntarios, yo con dos copas de valor.\n2. Objetivo: decir algo memorable sin quedar como el peculiar de la oficina.\n3. Obstáculo: el micrófono, que tenía opiniones propias.\n4. Escalada: primer intento (incomprensible), segundo (se acopla el volumen y se oye mi respiración), tercero (lo abandono y aplaudo yo primero).\n5. Conclusión: el recuerdo de la cena es mi aplauso en solitario. Tres años después, mi jefe me lo imita en reuniones.' }],
      consejos: ['El contexto debe caber en dos frases: lo que no sirva a la escena, fuera.', 'La escalada necesita al menos tres intentos: uno no es escalada, es un chiste.'],
      criterios: ['¿Se entiende qué querías y qué lo impedía?', '¿La escalada agrava de verdad, o repite?'] },

    { id: 'm05-escalada', titulo: 'La escalada',
      objetivo: 'Desarrollar consecuencias progresivamente más absurdas desde un hecho banal.',
      duracion: '15–20 min',
      consigna: `<p>Parte de un hecho mínimo ("llegué cinco minutos tarde") y escribe una cadena de 6–8 consecuencias, cada una deducida de la anterior pero más grave, absurda o grandiosa. No salte pasos: el encanto está en el razonamiento.</p>`,
      fields: [{ key: 'cadena', label: 'La cadena de escalada', ph: 'Paso 1: …\nPaso 2: …\n…', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Llegué cinco minutos tarde → me perdí la foto de grupo → ahora no existo en la historia de la empresa → el compañero nuevo cree que soy una leyenda urbana → me contrató RRHH para verificar que existo → ahora cobro por aparecer.' }],
      consejos: ['Cada paso debe ser inevitable visto el anterior, aunque el conjunto sea una locura.', 'El último paso es donde el absurdo se instala: remátalo con naturalidad.'],
      criterios: ['¿Cada paso se deduce del anterior?', '¿Hay un punto claro donde la realidad se rompe?'] },

    { id: 'm05-survanne', titulo: 'La survanne (prolongar la risa)',
      objetivo: 'Adaptación del ejercicio "La survanne" (Standup France, ver bibliografía): extraer más risa de un remate que ya funciona.',
      duracion: '15–20 min',
      consigna: `<p>Toma un remate que funcione (tuyo o de tus ejercicios del módulo 04) y escribe cuatro prolongaciones: por exageración, por asociación, por respuesta del propio personaje y por desviación que conserva el tema.</p>`,
      fields: [
        { key: 'remate', label: 'El remate original', ph: '' },
        { key: 'exageracion', label: 'Prolongación por exageración', ph: '', tall: true },
        { key: 'asociacion', label: 'Prolongación por asociación', ph: '', tall: true },
        { key: 'respuesta', label: 'Prolongación por respuesta del personaje', ph: '', tall: true },
        { key: 'desviacion', label: 'Desviación que conserva el tema', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Remate: "Mi nevera hace un ruido de margarita industrial a las 3:47".\nExageración: "Y no es un ruido: es un horario. Tengo una nevera con jornada laboral".\nAsociación: "Me planteé llamar a un técnico, pero ¿qué le digo? ¿Que mi nevera canta?".\nRespuesta del personaje: "Le pregunté qué quiere de mí. Silencio. Típico".\nDesviación: "Mi horno, en cambio, es discreto. Trabaja en silencio. Un profesional".' }],
      consejos: ['La survanne solo funciona si el remate original funcionó: no prolongues un chiste flojo.', 'Tres o cuatro golpes y fuera: prolongar de más mata el chiste.'],
      criterios: ['¿Cada prolongación conserva el tema original?', '¿Podrías decir las cuatro seguidas sin perder ritmo?'] },

    { id: 'm05-transiciones', titulo: 'Las transiciones',
      objetivo: 'Conectar dos ideas distintas mediante seis tipos de puente.',
      duracion: '15–20 min',
      consigna: `<p>Elige dos temas tuyos sin relación aparente. Escríbelos conectados de seis maneras: por palabra, por asociación, por emoción, por consecuencia, por recuerdo y por detalle. Marca las dos que suenan más naturales en tu voz.</p>`,
      fields: [{ key: 'temas', label: 'Los dos temas', ph: '' }, { key: 'seis', label: 'Las seis conexiones', ph: 'Por palabra: …\nPor asociación: …\nPor emoción: …\nPor consecuencia: …\nPor recuerdo: …\nPor detalle: …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Temas: los muebles de montaje / la banca online.\nPor palabra: "…y eso me dejó sin mesa. Como el banco, que me dejó sin cuenta".\nPor consecuencia: "Al final de la mudanza quedé sin muebles y con una cuenta bloqueada: un mes entero de autoabastecimiento espiritual".' }],
      consejos: ['"Esto me recuerda" es una muleta visible: úsala en el borrador, sustitúyela al reescribir.', 'A veces basta cambiar el tono de voz: no todo puente necesita palabras.'],
      criterios: ['¿Las transiciones parecen inevitables, no forzadas?', '¿Al menos dos funcionarían en voz alta?'] },

    { id: 'm05-callbacks', titulo: 'Callbacks sistemáticos',
      objetivo: 'Convertir tu material ya estrenado en segunda risa: planear tres callbacks con las formas de Nihill y auditar tus candidatos.',
      duracion: '20–25 min',
      consigna: `<p>Sobre el material que ya te ha funcionado (mínimo tres chistes o bits estrenados), construye tres callbacks planeados: uno por eco directo, uno por variación (el mecanismo, no la frase) y uno reservado como cierre-recuerdo. Después audita: ¿qué frase o palabra estrella tiene cada chiste tuyo que haya reído la sala? Esa frase es tu moneda de callback. Anótala en <a href="#/bits">Mis bits</a> y en <a href="#/biblioteca">la biblioteca de material</a>: un callback que no está escrito en la biblioteca se olvida, y un callback olvidado es un minuto de risa perdido.</p>`,
      fields: [
        { key: 'eco', label: 'Callback 1: eco directo (palabra estrella tal cual)', ph: 'Chiste original de donde sale: …\nFrase estrella: …\nNuevo contexto donde reaparece: …', tall: true },
        { key: 'variacion', label: 'Callback 2: variación (el mecanismo, no la frase)', ph: 'Mecanismo original (p. ej. la norma absurda del WhatsApp): …\nAplicación nueva del mecanismo: …', tall: true },
        { key: 'cierre', label: 'Callback 3: cierre-recuerdo (reservado para el remate final)', ph: 'A qué chiste remite: …\nFrase de cierre planeada: …', tall: true },
        { key: 'moneda', label: 'Auditoría de frases estrella (una por chiste estrenado)', ph: 'Chiste → frase estrella\n…', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Eco directo: el chiste del reloj inteligente terminó en «llevo sentado demasiado tiempo». En el bloque de la boda reaparece: «me levanté solo dos veces: para el discurso y para recoger mi reloj, que también llevaba sentado demasiado tiempo».\nVariación: el mecanismo del WhatsApp (una norma doméstica absurda y soberana) se traslada al baño del despacho: «en mi oficina el papel higiénico tiene su propia política de horarios».\nCierre-recuerdo: remate final del set de cinco: «mi reloj dice que me siente a esperar a que la abuela me perdone; será un rato» (recupera el reloj del eco Y el tema de la abuela del primer bit: doble callback).\nAuditoría: reloj → «sentado demasiado tiempo»; WhatsApp → «la norma era ley»; abuela → «producción con vistas»; tostadora → «año 2007».' }],
      consejos: ['Escribe la frase estrella exacta, no la idea: en escena no hay tiempo de traducir.', 'El callback de cierre es el que más rinde: si solo puedes construir uno, construye ese.'],
      criterios: ['¿Los tres callbacks usan las tres formas distintas (eco, variación, cierre)?', '¿Cada callback remite a material que ya consiguió risa real?', '¿Las frases estrella quedaron anotadas en la biblioteca de material?'] }
  ],

  resultado: 'Una anécdota estructurada en cinco etapas, una cadena de escalada, una survanne completa y un par de temas conectados con seis transiciones. Tienes los ladrillos de tu primer set de 5 minutos.'
}
);
