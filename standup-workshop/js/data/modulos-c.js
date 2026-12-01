/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 06 y 07
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm06',
  slug: 'persona-escenica',
  num: '06',
  titulo: 'Crear tu persona escénica',
  sub: 'El personaje que el público recuerda: no una impostura, una selección de ti.',
  objetivo: 'Construir una ficha de persona escénica propia y evolutiva, basada en la distancia entre la imagen que proyectas y la realidad que vives.',
  comoUsarlo: 'Este módulo trabaja contigo, no con tus temas. Sé honesto en los ejercicios: la persona escénica no es una máscara heroica, es tu material real organizado para el escenario.',

  secciones: [
    { t: 'Personalidad real y persona escénica', h: `
      <p>Tu persona escénica (stage persona) <strong>no eres tú al 100 %, pero tampoco es un personaje inventado</strong>: es una versión seleccionada, amplificada y ordenada de ti, con un punto de vista claro y un repertorio de reacciones reconocible. Judy Carter hace de esto el centro de su método: la persona escénica nace de tus rasgos reales más cómicamente explotables (ver bibliografía).</p>
      <p>¿Por qué no actuar "como eres"? Porque el escenario exagera: lo que en la vida es un matiz, en el escenario es un grito. Y porque el público necesita un filtro: si muestras todo, no retiene nada. La persona escénica es un zoom sobre tres o cuatro rasgos.</p>
      <div class="inset"><strong>Qué NO es:</strong> no es una identidad impuesta, ni un tipo de comedia obligatorio ("el furioso", "el torpe"), ni algo permanente. Es una hipótesis de trabajo que se edita con cada actuación.</div>` },
    { t: 'La máscara social y la realidad interior', h: `
      <p>Todo el mundo administra una imagen: la máscara social con la que nos presentamos. La comedia vive en la fisura entre esa máscara y lo que pasa por debajo. Por eso los mejores materiales de persona escénica responden a dos preguntas gemelas: <em>¿cómo quiero que me vean?</em> y <em>¿cómo soy realmente?</em></p>
      <p>Steve Kaplan describe el humor del personaje como el resultado de perseguir un objetivo desde una carencia: el personaje cómico no ve lo que todos ven (su propia desproporción). Tu persona escénica necesita exactamente eso: un área donde tú eres el último en enterarte (ver bibliografía).</p>` },
    { t: 'Los ingredientes de la ficha', h: `
      <ul class="compact">
        <li><strong>Contradicciones:</strong> imagen exterior vs realidad interior. El motor principal.</li>
        <li><strong>Defectos explotables:</strong> no vicios morales, sino manías, torpezas, terquedades con ritmo cómico.</li>
        <li><strong>Inseguridades:</strong> aquello de lo que te proteges. Confesado, se convierte en complicidad.</li>
        <li><strong>Obsesiones:</strong> lo que te saca de quicio. Define tus temas recurrentes.</li>
        <li><strong>Punto de vista:</strong> cómo juzgas el mundo. Debe ser discutible: si nadie podría llevarte la contraria, no es un punto de vista.</li>
        <li><strong>Comportamiento:</strong> cómo reaccionas (qué haces cuando algo sale mal). Es lo que el público <em>ve</em>, más que lo que dices.</li>
        <li><strong>Relación con el conflicto:</strong> huyes, atacas, te haces el tonto, negocias, te rindes con estilo.</li>
        <li><strong>Relación con el público:</strong> ¿eres el que confiesa, el que acusa, el que explica, el que se rinde?</li>
      </ul>` },
    { t: 'Del raye a la persona escénica: la voz del adolorido', h: `
      <p>El marco de Gonzalo Valderrama aporta una pieza que la teoría clásica de la persona escénica no desarrolla: <strong>la persona escénica como procesamiento del raye</strong> (ver bibliografía). Su frase central —la comedia es «hablar a través de los demonios interiores»— define un tipo de persona escénica reconocible al instante: no el que posee un estilo, sino el que <strong>tiene heridas visibles y ha aprendido a manejarlas en público</strong>. Al que la sala escucha de verdad es al que está convirtiendo su dolor en algo manipulable, en tiempo real, delante de todos.</p>
      <p>Qué añade esto a tu ficha de persona escénica:</p>
      <ul class="compact">
        <li><strong>El punto de vista del adolorido:</strong> tu persona escénica no necesita ser «graciosa» por naturaleza; necesita una relación reconocible con lo que le duele. El público identifica la fisura y la expectativa queda instalada: ¿cómo va a manejar este tipo ESTO?</li>
        <li><strong>La repetición como firma:</strong> el mismo raye contado de formas distintas durante años no es material repetido: es el personaje mostrando su mecanismo de afrontamiento, que evoluciona contigo.</li>
        <li><strong>La honestidad como autoridad:</strong> quien nombra su fisura gana permiso para el chiste más duro. La persona escénica del adolorido puede ir más lejos en el humor negro (módulo 12) que cualquier otra, porque la sala sabe de dónde viene.</li>
      </ul>
      <div class="inset"><strong>Cruce con el módulo 01:</strong> el ejercicio «E · Inventario de rayes» te dio la materia. Aquí la pregunta es distinta: no «qué me duele», sino «quién soy yo cuando lo cuento». La persona escénica es la respuesta consistente a esa segunda pregunta.</div>` }
  ],

  ejercicios: [
    { id: 'm06-autorretrato', titulo: 'Autorretrato cómico',
      objetivo: 'Responder las ocho preguntas que delimitan la distancia entre imagen y realidad.',
      duracion: '20–30 min',
      consigna: `<p>Contesta con frases concretas, no adjetivos. Si una respuesta suena a entrevista de trabajo, reescríbela hasta que suene a confesión.</p>`,
      fields: [
        { key: 'verme', label: '¿Cómo quiero que me vean?', ph: '' },
        { key: 'soy', label: '¿Cómo soy realmente?', ph: '', tall: true },
        { key: 'dominar', label: '¿Qué pretendo dominar?', ph: '' },
        { key: 'costar', label: '¿Qué me cuesta reconocer?', ph: '', tall: true },
        { key: 'critico', label: '¿Qué critico de los demás?', ph: '', tall: true },
        { key: 'hago', label: '¿Qué hago yo mismo (de lo que critico)?', ph: '', tall: true },
        { key: 'superior', label: '¿Qué me hace sentir superior?', ph: '' },
        { key: 'inseguro', label: '¿Qué me hace sentir inseguro?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra parcial (inventada para este curso)', text: '¿Cómo quiero que me vean? Como alguien despreocupado, que flota.\n¿Cómo soy realmente? Llevo tres listas para esta pregunta.\n¿Qué me cuesta reconocer? Que cuando digo "da igual", hay un documento con las opciones numeradas.' }],
      consejos: ['Las preguntas 5 y 6 juntas (qué critico / qué hago yo) son la mina más productiva: no las saltes.', 'Escribe en primera persona y en presente.'],
      criterios: ['¿Las respuestas son hechos, no adjetivos?', '¿Hay alguna que no contarías en una cena? Esa probablemente es la mejor.'] },

    { id: 'm06-contradiccion', titulo: 'La contradicción central',
      objetivo: 'Construir una tabla imagen exterior / realidad interior y elegir la contradicción central.',
      duracion: '15–20 min',
      consigna: `<p>Completa la tabla con al menos seis combinaciones tuyas. Después elige la que sientes más tuya y escríbela como "contradicción central": una frase que podría titular tu show.</p>`,
      fields: [
        { key: 'tabla', label: 'Tu tabla de contradicciones', ph: 'Quiero parecer X | En realidad Y\n(seis filas mínimo)', tall: true },
        { key: 'central', label: 'Mi contradicción central', ph: '' }
      ],
      ejemplo: [{ label: 'Muestras de estudio (inventadas para este curso)', text: 'Quiero parecer independiente | Necesito que me digan que lo estoy haciendo bien\nQuiero ser espontáneo | Lo planifico todo, incluida la espontaneidad\nQuiero parecer inteligente | No entiendo las instrucciones del café de cápsulas\nQuiero dar aire relajado | Tengo tres alarmas para recordarme respirar' }],
      consejos: ['La contradicción debe ser cotidiana: "quiero la paz mundial pero muerdo el bolígrafo" no es contradictoria, es desequilibrada.', 'La contradicción central debe poder generar chistes de distintos temas, no solo uno.'],
      criterios: ['¿Las dos columnas son verdaderas cada una por separado?', '¿Podrías explicar la central sin avergonzarte en exceso ni presumir?'] },

    { id: 'm06-superpoder', titulo: 'Tu defecto como superpoder',
      objetivo: 'Transformar un defecto en una característica cómica recurrente.',
      duracion: '15 min',
      consigna: `<p>Elige un defecto tuyo real. Reescríbelo tres veces: 1) como confesión honesta, 2) como superpoder (con nombre de superhéroe), 3) como servicio profesional que ofreces. La tercera versión, dicha en voz alta, te dirá cuál es la forma escénica del defecto.</p>`,
      fields: [
        { key: 'defecto', label: 'El defecto real', ph: '' },
        { key: 'tres', label: 'Las tres versiones', ph: '1. Confesión: …\n2. Superpoder: …\n3. Servicio profesional: …', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Defecto: llego tarde a todo.\n1. Confesión: "Tengo una relación conflictiva con las 20:30".\n2. Superpoder: "Soy Cronodeslizador: mi poder es doblar el tiempo de los demás".\n3. Servicio: "Ofrezco puntualidad de contraste: cuando llego, la reunión ya parece puntual".' }],
      consejos: ['El "superpoder" solo funciona si el defecto es real: la gracia está en la honestidad del material.', 'Guárdalo: una característica recurrente en distintos bits construye identidad.'],
      criterios: ['¿El defecto es real y específico?', '¿La versión escénica te representa sin humillarte?'] },

    { id: 'm06-tres', titulo: 'Tres personajes, una historia',
      objetivo: 'Comprobar cómo cambia una misma experiencia según la persona escénica que la narra.',
      duracion: '20–25 min',
      consigna: `<p>Elige una experiencia tuya. Cuéntala tres veces con tres personas escénicas distintas: 1) el que se justifica, 2) el que todo lo sarcástica, 3) el que se rinde con elegancia. Mantén los hechos; cambia la voz.</p>`,
      fields: [{ key: 'experiencia', label: 'La experiencia', ph: '' }, { key: 'tres', label: 'Las tres versiones', ph: 'El que se justifica: …\nEl sarcástico: …\nEl que se rinde con elegancia: …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Experiencia: quemé la cena de aniversario.\nEl que se justifica: "El manual decía 45 minutos. Nadie aclara que son 45 minutos EXISTIENDO".\nEl sarcástico: "Sí, salió humo. Es lo que hay cuando combinas cocina y confianza".\nEl que se rinde: "Apagué el horno, apagué la vela y dijimos: aniversario de sangre fría".' }],
      consejos: ['No juzgues todavía: el objetivo es oír las tres voces.', 'La versión más natural probablemente se parece a tu persona escénica real.'],
      criterios: ['¿Se oyen tres voces distintas?', '¿Puedes señalar cuál es la tuya?'] },
        { id: 'm06-raye', titulo: 'La voz del adolorido',
      objetivo: 'Definir quién eres tú en el escenario cuando cuentas lo que te duele, y fijarlo en la ficha de persona escénica.',
      duracion: '20–30 min',
      consigna: `<p>Toma el raye que trabajaste en el módulo 01 (o el más activo de tu lista). Responde: 1) ¿qué relación tienes con tu raye cuando lo cuentas (lo escondes, lo exhibes, lo peleas, le haces la comedia)?; 2) ¿qué espera la sala de ti cuando dices que vas a hablar de eso?; 3) escribe tres frases de «voz del adolorido»: la misma herida contada con tu punto de vista, haciéndote cargo y sin pedir permiso. Por último, decide si esta voz es parte de tu ficha de persona escénica y escribe la línea que se añade a la ficha.</p>`,
      fields: [
        { key: 'relacion', label: 'Mi relación con mi raye en el escenario', ph: '', tall: true },
        { key: 'expectativa', label: 'Qué espera la sala de mí cuando lo cuento', ph: '', tall: true },
        { key: 'frases', label: 'Las tres frases de la voz del adolorido', ph: '', tall: true },
        { key: 'ficha', label: 'La línea que añado a mi ficha de persona escénica', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Relación: lo exhibo, pero disfrazado de logística: cuento el abandono como si fuera un problema de agenda.\nEspera la sala: que me rompa un poco. Cuando no me rompo, se aburren.\nFrases: «Mi padre no faltaba a nada: al fútbol, al trabajo, a la casa nueva. Lo del cumpleaños era material descartable.» «Aprendí a pedir perdón por existir con una eficiencia que hoy admiro.» «Lo mío no fue un abandono: fue una externalización temprana.»\nLínea de ficha: «Cuenta las heridas como si fueran informes de gestión: la distancia ES el personaje.»' }],
      consejos: ['La voz del adolorido no es triste: es el mecanismo que usas para sobrevivir a lo tuyo, contado tal cual. Ese mecanismo, visto de fuera, ya es cómico.', 'Si las tres frases piden permiso o explican demasiado, son queja: reescribe haciéndote cargo.'],
      criterios: ['¿La relación con el raye está nombrada (esconder, exhibir, pelear, comedia)?', '¿Las tres frases se hacen cargo sin pedir permiso?', '¿La línea de ficha es específica tuya (otra persona no podría firmarla)?'] },

    { id: 'm06-nosoy', titulo: 'Quién no soy',
      objetivo: 'Definir la persona escénica por su espacio negativo (ejercicio «Qui n’êtes-vous pas?» de Standup France): lo que NO eres es tan distintivo como lo que eres.',
      duracion: '15–20 min',
      consigna: `<p>Escribe tres listas sobre tu persona escénica. 1) «No soy»: cinco adjetivos o papeles que el público podría asumir de ti y que no aplican (el soñador, el barbudo serio, el furioso…). 2) «No haré»: tres cosas que otros cómicos hacen y tú no (humor de impresiones, chistes de tu pareja, material político…). 3) «No digo»: dos frases típicas del escenario que jamás saldrían de tu boca. Después, la parte seria: para cada «no», escribe qué SÍ haces en su lugar. La persona escénica se define por lo que elige tanto como por lo que rechaza: tus rechazos son tu territorio.</p>`,
      fields: [
        { key: 'nosoy', label: 'No soy (cinco y su “en su lugar soy…”)', ph: '1. No soy … → en su lugar: …', tall: true },
        { key: 'nohare', label: 'No haré (tres y qué hago en su lugar)', ph: '', tall: true },
        { key: 'nodigo', label: 'No digo (dos frases prohibidas para mi voz)', ph: '', tall: true },
        { key: 'territorio', label: 'Mi territorio (una frase que resuma lo que queda)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'No soy: el valiente (→ soy el que se asusta con estilo), el experto (→ el que documenta su torpeza), el furioso (→ el que se irrita con cortesía notarial), el víctima (→ el auditor de sus desgracias), el amateur encantador (→ el torpe profesional).\nNo haré: impresiones (no salen ni pagando), humor de mi pareja (más vale conservar la pareja), chistes de avalanchas de estilo internacional (mi material vive en el portal de abajo).\nNo digo: «¿Estáis bien?» automático (yo pregunto cosas específicas), «sin ofender a nadie» (ofendo eligiendo bien el blanco).\nTerritorio: la burocracia emocional vista por un contable involuntario.' }],
      consejos: ['Cada «no» sin «en su lugar» es solo una queja: la persona escénica se construye con alternativas.', 'Vuelve a esta ficha cuando un texto suene a imitación: suele significar que pisaste tu «no haré».'],
      criterios: ['¿Los tres «no» tienen su alternativa positiva escrita?', '¿Los rechazos son específicos (no genéricos como «no soy malo»)?', '¿La frase de territorio es reconocible para quien te ha visto actuar?'] }
  ],

  resultado: 'Una ficha de persona escénica editable, guardada en "Mis personajes": contradicciones, defecto recurrente, punto de vista, relación con el público y espacio negativo (quién no eres, qué no harás, qué no dirás). Revisita la ficha cada mes: debe evolucionar con tu práctica.'
},

{
  id: 'm07',
  slug: 'estilo-propio',
  num: '07',
  titulo: 'Encontrar tu estilo',
  sub: 'Qué hace reconocible tu escritura cuando te leen sin firma.',
  objetivo: 'Identificar las tendencias de humor que dominan en tus textos y construir un perfil de evolución basado en tus propias producciones, sin etiquetas cerradas ni diagnósticos.',
  comoUsarlo: 'Este módulo se alimenta de lo que ya has escrito. Hazlo cuando tengas al menos diez piezas (ejercicios, chistes o textos) guardadas. El objetivo no es clasificarte: es hacerte consciente de tus inclinaciones para cultivarlas conscientemente.',

  secciones: [
    { t: 'Las grandes tendencias (no son excluyentes)', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Tendencia</th><th>Su motor</th><th>Pregunta de reconocimiento</th></tr></thead>
        <tbody>
          <tr><td>Observacional</td><td>Nombrar lo que todos viven callados.</td><td>¿Mis textos describen comportamientos colectivos?</td></tr>
          <tr><td>Autobiográfica</td><td>Historias propias con conflicto.</td><td>¿Narro anécdotas más que reflexiones?</td></tr>
          <tr><td>Sarcástica</td><td>Elogio fingido, filo directo.</td><td>¿Mis remates atacan?</td></tr>
          <tr><td>Absurda</td><td>Premisas imposibles desarrolladas en serio.</td><td>¿Mis mundos tienen reglas rotas pero coherentes?</td></tr>
          <tr><td>Irónica</td><td>Doble capa de sentido pactada con el público.</td><td>¿Digo a menudo lo contrario de lo que pienso?</td></tr>
          <tr><td>Narrativa</td><td>Escaladas, clímax, giros.</td><td>¿Mis piezas tienen historia más que lista de remates?</td></tr>
          <tr><td>Provocadora</td><td>Opiniones impopulares defendidas en serio.</td><td>¿Busco el disenso?</td></tr>
          <tr><td>Filosófica</td><td>Preguntas grandes sobre cosas pequeñas.</td><td>¿Mis chistes terminan en una tesis?</td></tr>
          <tr><td>Autocrítica</td><td>Yo como principal objetivo.</td><td>¿En mis remates suelo salir perdiendo?</td></tr>
          <tr><td>Satírica</td><td>Objetivos externos: sistemas, modas, poderes.</td><td>¿Ataco más a instituciones que a mí?</td></tr>
          <tr><td>Humor negro</td><td>Temas serios tratados con ligereza controlada.</td><td>¿Mis temas tabú reaparecen?</td></tr>
        </tbody>
      </table></div>
      <p>Ninguna tendencia es superior. Un gran cómico suele combinar dos o tres y dejar claro cuál es la dominante. El error de principiante opuesto es no tener ninguna: probar de todo sin profundizar en nada.</p>` },
    { t: 'El perfil de evolución (basado en tus producciones)', h: `
      <p>La sección <a href="#/evolucion">Mi evolución</a> de esta aplicación analiza tus propias piezas: qué técnicas usas más, en qué ejercicios puntúas más alto, qué categorías de creatividad repites. Es un espejo estadístico de tu escritura, no un diagnóstico de talento: <strong>las puntuaciones indican dónde dedicar trabajo, no valen tu humor</strong>.</p>
      <p>La regla de taller: si un rasgo aparece en el 70 % de tus textos, es tu firma, no tu manía. Cultívalo deliberadamente. Si aparece en el 100 %, es un techo: rompe uno a la semana a propósito.</p>` }
  ],

  ejercicios: [
    { id: 'm07-tres', titulo: 'A · El mismo tema, tres estilos',
      objetivo: 'Sentir en la mano la diferencia entre tendencias.',
      duracion: '20–25 min',
      consigna: `<p>Elige un tema tuyo y escribe un párrafo en tres estilos: observacional, autobiográfico y absurdo. Mantén el tema intacto; cambia solo la máquina.</p>`,
      fields: [{ key: 'tema', label: 'El tema', ph: '' }, { key: 'tres', label: 'Los tres párrafos', ph: 'Observacional: …\nAutobiográfico: …\nAbsurdo: …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tema: las llamadas de spam.\nObservacional: "Nadie descuelga ya el teléfono si no reconoce el número. Hemos convertido el timbre en un filtro de spam humano".\nAutobiográfico: "Contesté un 900 por costumbre. Acabé suscrito a algo. Todavía no sé a qué".\nAbsurdo: "Ya hay líneas telefónicas con selva virgen: en algún lugar suena un teléfono en una cabaña y nadie lo cuelga desde 1998".' }],
      consejos: ['Escribe rápido los tres: el objetivo es comparar, no pulir.', 'El estilo que te salga "solo" es probablemente tu dominante.'],
      criterios: ['¿Los tres son reconociblemente distintos?', '¿Cuál te divirtió más al escribirlo?'] },

    { id: 'm07-tecnicas', titulo: 'B · Las técnicas que salen solas',
      objetivo: 'Detectar tus mecanismos dominantes en material ya escrito.',
      duracion: '15 min',
      consigna: `<p>Abre tres piezas tuyas recientes (del cuaderno). Revisa cada remate y clasifícalo con los mecanismos del módulo 03. Anota el recuento y las conclusiones.</p>`,
      fields: [{ key: 'analisis', label: 'Análisis de tres piezas', ph: 'Pieza 1: remates y mecanismos…\nPieza 2: …\nPieza 3: …\nRecuento: …\nConclusiones: …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Pieza 1 (nevera): 2 remates → exageración, personificación.\nPieza 2 (gimnasio): 3 remates → contradicción, autodesprecio, observación.\nRecuento: dominan autodesprecio (4/9) y observación social (3/9).\nConclusión: mi registro natural es confesional. Falta trabajo de ironía.' }],
      consejos: ['Hazlo con piezas sin pulir: el estilo está en lo que escribes sin esfuerzo.', 'Los mecanismos ausentes son tu lista de entrenamiento del mes.'],
      criterios: ['¿Clasificaste al menos 8 remates?', '¿Hay un mecanismo dominante claro?'] },

    { id: 'm07-obsesiones', titulo: 'C · Analizar mis obsesiones',
      objetivo: 'Encontrar los temas a los que siempre vuelves.',
      duracion: '10–15 min',
      consigna: `<p>Lee tu banco de ideas completo y anota qué temas, personajes o situaciones se repiten. Esos patrones no son casualidad: son tu territorio. Enuméralos y elige los cinco recurrentes más fuertes.</p>`,
      fields: [{ key: 'patrones', label: 'Patrones detectados', ph: '', tall: true }, { key: 'top5', label: 'Mis cinco temas recurrentes', ph: '1. …\n2. …\n3. …\n4. …\n5. …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Patrones: aparatos que se portan mal, reuniones que no deciden nada, gente que me explica mi propia casa.\nTop 5: la tecnología doméstica, la burocracia, el deporte como culto, la puntualidad, el entusiasmo ajeno mal dirigido.' }],
      consejos: ['Un tema recurrente es un activo: profetiza tu identidad, no tu límite.', 'Si no hay patrones todavía, vuelve a este ejercicio cuando el banco crezca.'],
      criterios: ['¿Se basa en material real tuyo, no en lo que te gustaría escribir?', '¿Los cinco son distintas áreas, no cinco versiones de una?'] },

    { id: 'm07-manifiesto', titulo: 'D · Mi manifiesto humorístico',
      objetivo: 'Declarar por escrito qué te ríes, qué no y por qué.',
      duracion: '20 min',
      consigna: `<p>Escribe un manifiesto de 8–12 frases con el formato "Yo me río de… / Yo no me río de… / Creo que la comedia es…". Sé radicalmente honesto: el manifiesto no es publicidad, es brújula.</p>`,
      fields: [{ key: 'manifiesto', label: 'El manifiesto', ph: 'Yo me río de…\nYo no me río de…\nCreo que la comedia es…', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Yo me río de la solemnidad mal colocada y de los aparatos con personalidad.\nYo no me río de la gente que lo está pasando mal de verdad.\nCreo que la comedia es la ciencia de medir cosas con la unidad equivocada.' }],
      consejos: ['Revisita el manifiesto cada seis meses: si no cambia, o eres muy constante o muy perezoso.', 'El "no me río de" es tan importante como el "me río de": define tus límites.'],
      criterios: ['¿Podrías defender cada frase en un debate?', '¿Hay al menos una que te sorprende de ti mismo?'] },

    { id: 'm07-rasgos', titulo: 'E · Rasgos que se repiten en mis textos',
      objetivo: 'Identificar firmas de estilo: muletillas, estructuras y ritmos recurrentes.',
      duracion: '15 min',
      consigna: `<p>Analiza cuatro piezas tuyas y busca firmas: estructuras de frase que repites, tipos de remate habituales, temas que abres siempre del mismo modo. Anota tres firmas que quieras conservar y una que quieras romper.</p>`,
      fields: [{ key: 'firmas', label: 'Firmas detectadas', ph: '' }, { key: 'romper', label: 'Una firma que quiero romper', ph: '' }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Firmas: empiezo las historias por el final; remato con verbos administrativos ("oficializar", "gestionar"); uso mucha primera persona del plural irónica.\nRomper: la muletilla "y lo dicho", que ya es un tic.' }],
      consejos: ['Las firmas son un activo cuando son conscientes y un techo cuando son ciegas.', 'Romper una firma es un ejercicio: hazlo a propósito una vez por semana.'],
      criterios: ['¿Las firmas son observables en los textos, no suposiciones?', '¿Elegiste una de qué romper, con plan?'] }
  ],

  resultado: 'Un autoanálisis de estilo: tres estilos probados sobre un tema, técnicas dominantes detectadas, cinco temas recurrentes, un manifiesto personal y un plan de firmas (conservar/romper). Rehazlo cada trimestre.'
}
);
