/* ============================================================
   PROGRAMA GUIADO — 8 sesiones
   La sesión 1 está desarrollada a fondo (90–105 min).
   Las demás son compactas pero completas y remiten a los módulos.
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.sesiones = [
{
  id: 's01',
  titulo: 'Sesión 01 · Encontrar material personal',
  duracion: '90–105 min',
  objetivos: [
    'Producir tu primer inventario de material personal (contradicciones, obsesiones, injusticias, historias).',
    'Convertir observaciones en premisas con punto de vista.',
    'Construir tus dos primeros chistes completos, con tags.',
    'Redactar un primer borrador de persona escénica.'
  ],
  teoria: [
    { t: 'Cómo funciona esta sesión', h: `
      <p>Esta sesión está pensada para hacerse <strong>de una tirada o en dos bloques</strong>, con temporizador. La regla de la casa: <em>escribes primero, juzgas después</em>. Ningún ejercicio de esta sesión se corrige mientras lo haces; la relectura y la edición llegan en la Sesión 02, donde sí se edita.</p>
      <p>Necesitas: papel o esta aplicación, 90–105 minutos sin interrupciones, y honestidad. La comedia premia al que se arriesga a parecer ridículo en privado.</p>` },
    { t: 'Método: del hecho a la frase', h: `
      <p>Toda la sesión sigue una misma cadena, que es el esqueleto de todo el curso:</p>
      <p class="lead"><strong>hecho → emoción → opinión → ángulo → premisa → chiste → tag → persona → bit → texto</strong></p>
      <p>Cada paso de las sesiones 1 y 2 trabaja un eslabón de esta cadena: la Sesión 01 llega hasta el bit, la Sesión 02 prueba estilos, edita y cierra el texto. Si al final tienes un bit imperfecto pero TUYO, la sesión ha funcionado. La perfección no es el objetivo de la sesión 1; es el objetivo de la sesión 7.</p>` }
  ],
  ejercicios: [
    { id: 's01-a', titulo: 'Paso A · Inventario de contradicciones',
      objetivo: 'Detectar la distancia entre tu imagen y tu conducta: la cantera principal.',
      duracion: '10 min (cronometrado)',
      consigna: `<p>Pon un temporizador de 10 minutos y escribe <strong>10 contradicciones tuyas</strong> con el formato "Quiero parecer X / En realidad hago Y". No pares a pensar: si te paras, es que estás editando. Las contradicciones pequeñas y domésticas valen más que las grandes y filosóficas.</p>`,
      fields: [{ key: 'contradicciones', label: '10 contradicciones', ph: '1. Quiero parecer… / En realidad…\n2. …', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: '1. Quiero parecer espontáneo / En realidad el "plan improvisado" lo redacté el jueves.\n2. Quiero parecer Minimalista / En realidad conservo cargadores de teléfonos que ya no existen.\n3. Quiero parecer buen conversador / En realidad escucho con la mente en mi próxima frase.\n4. Quiero parecer relajado con el dinero / En realidad llevo la cuenta de la cocina compartida con decimales.\n5. Quiero parecer buen cocinero / En realidad mi plato estrella es "pasta con lo que hubiera".' }],
      consejos: ['Si una contradicción te da un poco de vergüenza, es buena: déjala.', 'No repitas el mismo tema diez veces: cambia de área (casa, trabajo, amigos, dinero).'],
      criterios: ['¿Llegaste a 10 sin parar el cronómetro?', '¿Hay al menos tres que podrías contar en voz alta?'] },

    { id: 's01-b', titulo: 'Paso B · Obsesiones e injusticias personales',
      objetivo: 'Listar aquello que te saca de quicio: la gasolina emocional del material.',
      duracion: '10 min (cronometrado)',
      consigna: `<p>Otros 10 minutos, dos listas de 5: <strong>obsesiones</strong> (cosas en las que piensas más de lo razonable) e <strong>injusticias personales</strong> (pequeñas o grandes cosas que te parecen mal y que nadie parece denunciar). Formato recomendado: "Lo que me vuelve loco de X no es X, es Y".</p>`,
      fields: [{ key: 'listas', label: '5 obsesiones + 5 injusticias', ph: 'Obsesiones:\n1. …\nInjusticias:\n1. …', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Obsesiones:\n1. Las personas que entran al ascensor antes de que salgamos.\n2. El "te llamo" que es una forma de despedida, no un plan.\nInjusticias:\n1. El envase de la mozzarella: cuatro capas de plástico por una bola.\n2. Que el asiento "preferente" sea el más incómodo del transporte.' }],
      consejos: ['La estructura "no es X, es Y" ya es medio chiste: obliga a precisión.', 'Guarda las dos listas: los pasos siguientes las usan.'],
      criterios: ['¿Escribiste las 10?', '¿Al menos una te emociona de verdad (cabreo, risa, rabia)?'] },

    { id: 's01-c', titulo: 'Paso C · Encontrar material autobiográfico',
      objetivo: 'Extraer tres historias reales con conflicto y detalle específico.',
      duracion: '15 min',
      consigna: `<p>Repasa tu vida por etapas (infancia, instituto, primera casa, familia, trabajo, viajes). Para cada etapa, una historia que SIEMPRE cuentas en las cenas. Elige tres y escribe cada una en 5 líneas: qué pasó, qué querías, qué lo impidió y el mejor detalle (un objeto, una frase dicha, un olor).</p>`,
      fields: [{ key: 'historias', label: 'Tres historias con conflicto y detalle', ph: 'Historia 1:\n…\nHistoria 2:\n…\nHistoria 3:\n…', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Historia: mi primera entrevista de trabajo.\nQué pasó: llegué 40 minutos pronto y esperé en un banco a que fuera "la hora".\nQué quería: parecer tranquilo y profesional.\nQué lo impidió: me dormí en el banco y entraron a buscarme dos veces.\nMejor detalle: la recepcionista me llamó tres veces con la mano antes de tocarme el hombro, como se despierta a un estatua.' }],
      consejos: ['El "mejor detalle" es la joya de la historia: sin él, es un resumen; con él, es una escena.', 'Prefiere historias donde TÚ sales mal: más complicidad.'],
      criterios: ['¿Cada historia tiene objetivo + obstáculo?', '¿Anotaste un detalle concreto en cada una?'] },

    { id: 's01-d', titulo: 'Paso D · Identificar ángulos',
      objetivo: 'Encontrar al menos cuatro ángulos distintos para tus mejores temas.',
      duracion: '10 min',
      consigna: `<p>Elige los dos temas más potentes de los pasos A-C. Para cada uno, escribe cuatro ángulos con la fórmula de actitud: exageración, ironía, autodesprecio y mala fe. Una frase por ángulo.</p>`,
      fields: [{ key: 'angulos', label: 'Dos temas × cuatro ángulos', ph: 'Tema 1:\n- Exageración: …\n- Ironía: …\n- Autodesprecio: …\n- Mala fe: …\nTema 2:\n…', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Tema: quedarme dormido en la entrevista.\n- Exageración: "Fui tan puntual que llegué al día anterior. Literalmente: me dormí en él".\n- Ironía: "Adoro dar una primera impresión. La mía fue sonora".\n- Autodesprecio: "Soy la única persona que suspendió una entrevista por descansar".\n- Mala fe: "No me dormí: practicaba escucha activa con los ojos cerrados".' }],
      consejos: ['Los cuatro ángulos deben sonar a cuatro personas distintas.', 'Marca el ángulo que más se parece a cómo hablas: pista de tu persona (paso H).'],
      criterios: ['¿Ocho ángulos en total?', '¿Al menos dos te hacen sonreír al releerlos?'] },

    { id: 's01-e', titulo: 'Paso E · Transformar observaciones en premisas',
      objetivo: 'Convertir tus observaciones en enunciados con opinión y tensión.',
      duracion: '10 min',
      consigna: `<p>Toma cinco observaciones de los pasos anteriores y conviértelas en premisas con la fórmula: <strong>[tema específico] + [tu opinión extrema pero defendible]</strong>. Una premisa no es un dato: es una afirmación con la que alguien podría discrepar.</p>`,
      fields: [{ key: 'premisas', label: 'Cinco premisas', ph: '1. …\n2. …', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Observación: los grupos de familiares envían cadenas de buenos días.\nPremisa: "En mi familia, el afecto se mide en megas de reenvío".\nObservación: me dormí en la entrevista.\nPremisa: "Soy la prueba de que la puntualidad es una trampa diseñada para gente que madruga".' }],
      consejos: ['Si tu premisa podría estar en un titular de prensa sin molestar a nadie, no es una premisa: es una noticia.', 'Prueba de discutibilidad: ¿podrías imaginar a alguien respondiendo "¿y por qué dices eso?"?'],
      criterios: ['¿Las cinco tienen punto de vista?', '¿Alguna es tan tuya que nadie más podría haberla escrito?'] },

    { id: 's01-f', titulo: 'Paso F · Construir punchlines',
      objetivo: 'Producir los dos primeros remates completos de tu carrera.',
      duracion: '15 min',
      consigna: `<p>Elige tus dos mejores premisas. Para cada una, escribe: preparación (2–3 frases que activan una expectativa) y remate (la frase que la rompe). Después escribe una alternativa de remate para cada chiste y elige.</p>`,
      fields: [{ key: 'chistes', label: 'Dos chistes completos', ph: 'Chiste 1:\nPreparación: …\nRemate: …\nAlternativa: …\nChiste 2:\n…', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Premisa: el afecto se mide en megas.\nPreparación: "Mi abuela me manda un corazón animado cada mañana a las 8:00. Puntual. Con música de fondo de una boda que no existe."\nRemate: "Es su manera de decirme: sigues soltero. Y sonríe: tiene datos".\nAlternativa: "Si no contesto antes del mediodía, me lo reenvía con el corazón en negativo".' }],
      consejos: ['El remate va al final de la última frase, siempre: nunca antes de la última palabra.', 'Si el remate necesita explicación, no es el remate: es el problema.'],
      criterios: ['¿Se entiende la expectativa que rompe cada remate?', '¿Los remates son cortos (menos de 20 palabras)?'] },

    { id: 's01-g', titulo: 'Paso G · Crear tags',
      objetivo: 'Añadir prolongaciones a tus remates para multiplicar la risa.',
      duracion: '10 min',
      consigna: `<p>Para cada chiste del paso F, escribe dos tags: frases breves que prolongan el mismo remate sin nueva preparación. Cambia el ángulo (exagera, da voz al personaje, saca una consecuencia).</p>`,
      fields: [{ key: 'tags', label: 'Dos tags por chiste', ph: 'Chiste 1 tags:\n1. …\n2. …\nChiste 2 tags:\n…', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Remate: "Es su manera de decirme: sigues soltero".\nTag 1 (exageración): "Y los cumpleaños: dos corazones. Es su 11-S emocional".\nTag 2 (voz del personaje): "Le pregunté por qué. Contestó con otro corazón. Táctica".' }],
      consejos: ['Los tags deben ser más cortos que el remate.', 'Si un tag es mejor que el remate, tienes un problema agradable: cámbialos de puesto.'],
      criterios: ['¿Cuatro tags en total, breves?', '¿Conservan el tema del chiste original?'] },

    { id: 's01-h', titulo: 'Paso H · Primera persona escénica',
      objetivo: 'Redactar el primer borrador de tu ficha de persona escénica.',
      duracion: '10 min',
      consigna: `<p>Con todo lo anterior a la vista, responde en primera persona: ¿cómo quiero que me vean?, ¿cómo soy en realidad?, ¿cuál es mi contradicción central?, ¿qué defiendo?, ¿cómo reacciono cuando algo sale mal? Escribe la ficha en 8–10 frases. La encontrarás editable en la sección "Mis personajes".</p>`,
      fields: [{ key: 'ficha', label: 'La ficha (borrador 1)', ph: '', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Quiero parecer alguien tranquilo que lo lleva todo con soltura.\nEn realidad gestiono mi vida con recordatorios que ignoro con estilo.\nMi contradicción central: predico la calma y administro el pánico con hoja de cálculo.\nDefiendo: que la mayoría de los problemas serios son problemas de horario.\nCuando algo sale mal: lo documento. Para futuros argumentos.' }],
      consejos: ['No imites a ningún cómico: usa las respuestas de los pasos A-D.', 'Esta ficha es un borrador: se editará con cada mes de práctica.'],
      criterios: ['¿Se puede leer sin saber quién eres y aun así reconocerte?', '¿Hay una contradicción clara?'] },

    { id: 's01-i', titulo: 'Paso I · Transformar una anécdota en bit',
      objetivo: 'Convertir una de tus historias del paso C en una secuencia cómica de 1 minuto.',
      duracion: '15 min',
      consigna: `<p>Elige la mejor historia del paso C y escríbela en cinco etapas: contexto (2 frases), objetivo (1), obstáculo (1–2), escalada (3 intentos), conclusión con remate. Inserta al menos uno de tus chistes o tags del paso F-G si encaja.</p>`,
      fields: [{ key: 'bit', label: 'El bit de 1 minuto', ph: 'Contexto: …\nObjetivo: …\nObstáculo: …\nEscalada: …\nConclusión: …', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Contexto: primera entrevista de trabajo. Traje nuevo, corbata prestada.\nObjetivo: parecer profesional, tranquilo, con el futuro bajo control.\nObstáculo: llegué 40 minutos pronto.\nEscalada: 1) decidí esperar en un banco; 2) el banco tenía sol y yo tenía ojos; 3) me dormí. Me despertó una recepcionista con tres toques ceremoniales.\nConclusión: "En la entrevista me preguntaron si estaba cómodo. Dije que sí. Técnicamente: dormido en la calle".' }],
      consejos: ['Cronométralo en voz alta: 60–90 segundos.', 'El contexto debe caber en dos frases: el resto es escalada.'],
      criterios: ['¿Las cinco etapas están presentes?', '¿Hay un remate de conclusión que reencuadre?'] },

  ],
  resultado: 'Un inventario completo de material personal (contradicciones, obsesiones, historias), cuatro ángulos, dos chistes con tags y un bit de 1 minuto listo para la Sesión 02.',
  autoeval: [
    'Encontré material suficiente (contradicciones e historias).',
    'Mis premisas tienen punto de vista propio.',
    'Mis remates rompen una expectativa clara.',
    'El bit tiene estructura (objetivo y obstáculo).',
    'Terminé con un bit que podría decir en voz alta sin leerlo todo el rato.'
  ],
  siguiente: 'Cuando el material repose (idealmente 1–2 días), pasa a la Sesión 02: ahí sí se edita —estilos, reescritura y primer texto— y después se desarrollan premisas nuevas. Antes de eso, no edites: descansa la vista y vuelve con ojos de público.'
},

{
  id: 's02',
  titulo: 'Sesión 02 · Cerrar el primer texto y desarrollar premisas',
  duracion: '75–90 min',
  objetivos: [
    'Cerrar el primer texto con una pasada de estilos y edición.',
    'Ampliar tu material de la sesión 01 con nuevos ángulos.',
    'Distinguir observación de opinión en tus propios textos.',
    'Producir 10 premisas nuevas de calidad variable (el filtro llega después).',
    'Elegir tus 3 premisas más potentes para la sesión 03.'
  ],
  teoria: [
    { t: 'Recordatorio rápido', h: `
      <p>Repasa las secciones <a href="#/modulo/m02">Módulo 02 · Mirada cómica</a>: qué es un ángulo, el catálogo de actitudes y la regla del extremo honesto. Los pasos A-C cierran el material de la Sesión 01 (estilos, edición y primer texto guardado); los pasos D-F generan ángulos, premisas y sus variantes.</p>` }
  ],
  ejercicios: [
    { id: 's01-j', titulo: 'Paso A · Probar diferentes estilos',
      objetivo: 'Reescribir tu bit en dos estilos distintos para conocer tu voz.',
      duracion: '10 min',
      consigna: `<p>Toma tu bit del Paso I (Sesión 01) y escribe dos versiones abreviadas: una en registro observacional (menos "yo", más "todos") y una en registro sarcástico (más filo, menos historia). Compara las tres versiones: ¿cuál suena más a ti?</p>`,
      fields: [{ key: 'versiones', label: 'Dos versiones + elección', ph: 'Observacional: …\nSarcástico: …\nMe quedo con… porque…', tall: true }],
      ejemplo: [{ label: 'Ejemplo completo (inventado para este curso)', text: 'Observacional: "Llegar 40 minutos pronto a una entrevista es una forma elegante de decir que tienes miedo. Todos lo hemos hecho."\nSarcástico: "Sí, me dormí en la calle antes de mi entrevista. Elegante hasta el final".' }],
      consejos: ['No busques la "mejor": busca la más tuya. Ese dato alimenta la persona escénica.', 'Guarda las tres versiones en Mis textos si quieres.'],
      criterios: ['¿Las versiones son realmente distintas?', '¿Tomaste una decisión consciente?'] },

    { id: 's01-k', titulo: 'Paso B · Reescribir',
      objetivo: 'Primera pasada de edición sobre tu material del día.',
      duracion: '10 min',
      consigna: `<p>Tu bit elegido y tu mejor chiste, a prueba de tres filtros: 1) elimina toda palabra que no trabaje; 2) acerca cada remate al final de su frase; 3) lee en voz alta y corrige donde tropieces. No añadas nada nuevo: solo recorta y afina.</p>`,
      fields: [{ key: 'editado', label: 'Las versiones editadas', ph: 'Pega aquí el bit y el chiste editados…', tall: true }, { key: 'cambios', label: 'Qué cambió', ph: '', tall: true }],
      ejemplo: [{ label: 'Antes / después (inventado para este curso)', text: 'ANTES: "Bueno, pues resulta que yo ese día llegué cuarenta minutos antes de la hora de la entrevista porque quería estar tranquilo, y me senté en un banco".\nDESPUÉS: "Llegué cuarenta minutos pronto. Quería estar tranquilo. Me senté en un banco." (12 palabras menos, mismo sentido, más ritmo).' }],
      consejos: ['Si dudas entre dos versiones, la más corta.', 'Léelo en voz alta dos veces: la segunda, a un oyente imaginario.'],
      criterios: ['¿El texto es al menos un 20 % más corto?', '¿Se puede decir sin tropiezos?'] },

    { id: 's01-l', titulo: 'Paso C · Crear un primer texto',
      objetivo: 'Cerrar la sesión con un texto de 1 minuto guardado, versionado y evaluado.',
      duracion: '10 min',
      consigna: `<p>Ensambla tu bit editado + tu chiste + un tag en un texto de 1 minuto con comienzo ("Buenas, soy… y hoy vengo a hablar de…") y cierre. Guárdalo en <a href="#/textos">Mis textos</a> con estado "Primera versión". Después continúa con el Paso D: premisas nuevas para la siguiente sesión.</p>`,
      fields: [{ key: 'texto', label: 'El texto de 1 minuto', ph: '', tall: true }, { key: 'sensacion', label: '¿Cómo ha ido esta primera sesión de escritura, en una frase?', ph: '', tall: true }],
      ejemplo: [{ label: 'Estructura del texto', text: '1. Comienzo: presentación y tema (10 s).\n2. El chiste principal (20 s).\n3. El bit (40 s).\n4. Tag y cierre (10 s).' }],
      consejos: ['Guarda el texto con fecha: dentro de un mes, compararlo será la mejor métrica de tu progreso.', 'No lo des por malo ni por bueno: es la versión 1.'],
      criterios: ['¿Está guardado en Mis textos?', '¿Puedes decirlo en 60–75 segundos?'] },

    { id: 's02-a', titulo: 'Paso D · Calentamiento: diez premisas rápidas',
      objetivo: 'Producción masiva sin filtro, 15 minutos cronometrados.',
      duracion: '15 min',
      consigna: `<p>Diez premisas en 15 minutos con la fórmula [tema específico] + [opinión defendible]. Prohibido borrar. La calidad media no importa; el volumen sí.</p>`,
      fields: [{ key: 'premisas', label: 'Diez premisas', ph: '1. …', tall: true }],
      ejemplo: [{ label: 'Ritmo objetivo', text: '90 segundos por premisa. Si te bloqueas, cambia de área: casa, transporte, dinero, familia, tecnología.' }],
      consejos: ['No juzgues ninguna hasta terminar las diez.', 'Las más absurdas a veces son las que más dan después.'],
      criterios: ['¿Diez en 15 minutos?', '¿Al menos cinco son discutibles?'] },
    { id: 's02-b', titulo: 'Paso E · Cinco ángulos por premisa',
      objetivo: 'Aplicar el catálogo de actitudes a tus tres mejores premisas.',
      duracion: '20 min',
      consigna: `<p>Elige tres premisas del ejercicio A. Para cada una, cinco ángulos con las actitudes del módulo 02. Luego haz el ejercicio "Twiste ton angle" del módulo 02 sobre la mejor.</p>`,
      fields: [{ key: 'angulos', label: 'Tres premisas × cinco ángulos', ph: '', tall: true }],
      ejemplo: [{ label: 'Guía', text: 'Usa la tabla de actitudes del Módulo 02 como menú: exageración, ironía, sarcasmo, absurdo, autodesprecio, mala fe, perspectiva inesperada.' }],
      consejos: ['Marca el ángulo que te resulte más natural: es tu firma otra vez.', 'Guarda las premisas con sus ángulos en el Banco de ideas.'],
      criterios: ['¿Quince ángulos?', '¿Identificaste tus dos actitudes dominantes?'] },
    { id: 's02-c', titulo: 'Paso F · El filtro: seleccionar tres premisas',
      objetivo: 'Aplicar criterios de selección en lugar de gustos.',
      duracion: '15 min',
      consigna: `<p>De todo lo generado, elige TRES premisas para la sesión 03 con estos criterios: 1) te importa de verdad; 2) el público la reconocería; 3) aguanta desarrollo (hay personaje y obstáculo). Escribe por qué las eliges.</p>`,
      fields: [{ key: 'seleccion', label: 'Las tres elegidas y por qué', ph: '', tall: true }],
      ejemplo: [{ label: 'Prueba de selección', text: 'Pregunta decisiva: si solo pudieras hablar de UNA cosa durante dos minutos, ¿cuál? Esa va primera.' }],
      consejos: ['Las premisas que quedaron fuera no se pierden: guárdalas con etiqueta "reserva".'],
      criterios: ['¿Las tres pasan los tres criterios?', '¿Podrías defender la elección?'] }
  ],
  resultado: 'Un primer texto cerrado (estilos probados, pasada de edición y texto guardado en Mis textos), diez premisas nuevas, quince ángulos y tres premisas seleccionadas para construcción de chistes.',
  autoeval: [
    'Cerré el texto de la Sesión 01: está guardado en Mis textos, como el resto del material.',
    'Generé premisas sin bloquearme.',
    'Mis ángulos suenan a personas distintas.',
    'Elegí con criterios, no por gusto.',
    'Sé qué premisa voy a construir en la sesión 03.'
  ],
  siguiente: 'Sesión 03: convertir esas tres premisas en chistes completos con la máquina de chistes y el chute libre.'
},

{
  id: 's03',
  titulo: 'Sesión 03 · Construir chistes y punchlines',
  duracion: '60–90 min',
  objetivos: [
    'Construir tres chistes completos desde las premisas de la sesión 02.',
    'Practicar cinco familias de remate (chute libre).',
    'Añadir tags y una regla de tres al material.',
    'Leer todo en voz alta y elegir versiones.'
  ],
  teoria: [
    { t: 'Recordatorio rápido', h: `
      <p>Repasa <a href="#/modulo/m04">Módulo 04 · Construcción de chistes</a>: piezas del chiste, diagnóstico del chiste flojo. Ten a mano tus premisas elegidas.</p>` }
  ],
  ejercicios: [
    { id: 's03-a', titulo: 'A · La máquina de chistes ×3',
      objetivo: 'Tres chistes completos con el proceso de 8 pasos.',
      duracion: '30 min',
      consigna: `<p>Ejecuta la "máquina de chistes" del módulo 04 tres veces, una por premisa. No te detengas en perfeccionar el primero: termina los tres y luego compara.</p>`,
      fields: [{ key: 'chistes', label: 'Tres chistes completos', ph: 'Chiste 1: preparación / remate…', tall: true }],
      ejemplo: [{ label: 'Guía', text: 'Pasos: premisa → situación → expectativa → lectura alternativa → punchline → 3 alternativas → leer en voz alta → elegir.' }],
      consejos: ['Si un chiste no cuaja en 10 minutos, apártalo y pasa al siguiente.'],
      criterios: ['¿Tres chistes con expectativa clara y remate al final de la frase?'] },
    { id: 's03-b', titulo: 'B · Chute libre sobre el mejor',
      objetivo: 'Cinco familias de remate sobre tu mejor chiste.',
      duracion: '15 min',
      consigna: `<p>Tu mejor chiste, pasado por el "chute libre" del módulo 04: remate sencillo, absurdo, sarcástico, de autodérision y de exageración. Guarda los que no elijas: son tags futuros.</p>`,
      fields: [{ key: 'remates', label: 'Cinco remates', ph: '', tall: true }],
      ejemplo: [{ label: 'Guía', text: 'Dos minutos por remate. Sin corregir.' }],
      criterios: ['¿Cinco familias distintas?', '¿Elegiste con razón escrita?'] },
    { id: 's03-c', titulo: 'C · Tags y regla de tres',
      objetivo: 'Rodear tus chistes de material de apoyo.',
      duracion: '15 min',
      consigna: `<p>Dos tags por chiste y una "regla de tres" construida desde uno de ellos (dos elementos lógicos + el tercero roto). Lee el conjunto en voz alta y cronometra.</p>`,
      fields: [{ key: 'tags', label: 'Tags y regla de tres', ph: '', tall: true }],
      criterios: ['¿El conjunto dura 40–60 segundos seguidos?'] }
  ],
  resultado: 'Tres chistes completos, un chute libre, tags y una regla de tres. El mejor conjunto, guardado en Mis chistes con técnica y evaluación.',
  autoeval: [
    'Mis preparaciones activan una expectativa clara.',
    'Mis remates llegan al final de la frase.',
    'Puedo leer los chistes en voz alta sin tropiezos.',
    'Los tags prolongan sin repetir.',
    'Tengo al menos un chiste que repetiría ante gente real.'
  ],
  siguiente: 'Sesión 04: dar con la persona escénica que sostendrá ese material.'
},

{
  id: 's04',
  titulo: 'Sesión 04 · Crear una persona escénica',
  duracion: '60–75 min',
  objetivos: [
    'Profundizar el borrador de persona de la sesión 01.',
    'Encontrar tu contradicción central.',
    'Probar la persona reescribiendo un chiste tuyo con ella.',
    'Validar que el material del módulo 04 "suena" a tu persona.'
  ],
  teoria: [
    { t: 'Recordatorio rápido', h: `
      <p>Repasa <a href="#/modulo/m06">Módulo 06 · Persona escénica</a>: máscara social vs realidad interior, ingredientes de la ficha. Tu ficha de la sesión 01 está en <a href="#/personaje">Mis personajes</a>: ábrela.</p>` }
  ],
  ejercicios: [
    { id: 's04-a', titulo: 'A · Rehacer el autorretrato con distancia',
      objetivo: 'Una segunda pasada del autorretrato, una semana después del primero.',
      duracion: '20 min',
      consigna: `<p>Vuelve a responder las ocho preguntas del autorretrato (módulo 06) SIN mirar la primera versión. Después compáralas: dónde coinciden, ahí hay persona; donde no, hay estado de ánimo.</p>`,
      fields: [{ key: 'v2', label: 'Segunda versión del autorretrato', ph: '', tall: true }, { key: 'comparacion', label: 'Coincidencias con la primera', ph: '', tall: true }],
      criterios: ['¿Hay al menos tres respuestas coincidentes?'] },
    { id: 's04-b', titulo: 'B · La contradicción central definitiva',
      objetivo: 'Elegir y escribir tu contradicción central de trabajo.',
      duracion: '15 min',
      consigna: `<p>De tu tabla de contradicciones, elige una y escríbela en tres formatos: como titular de tu show, como respuesta a "¿de qué hablas?", y como chiste en sí misma.</p>`,
      fields: [{ key: 'tres', label: 'La contradicción en tres formatos', ph: '', tall: true }],
      criterios: ['¿Los tres formatos dicen lo mismo sin repetir palabras?'] },
    { id: 's04-c', titulo: 'C · Tu persona lee tus chistes',
      objetivo: 'Verificar coherencia entre persona y material.',
      duracion: '20 min',
      consigna: `<p>Toma tus chistes de la sesión 03 y reescríbelos "con la voz de tu persona escénica" (su vocabulario, su actitud ante el conflicto). ¿Cambian? ¿Mejoran? Anota qué ajustes hace la persona al material.</p>`,
      fields: [{ key: 'reescritos', label: 'Chistes reescritos con la persona', ph: '', tall: true }, { key: 'notas', label: 'Qué cambió', ph: '', tall: true }],
      criterios: ['¿Los chistes reescritos suenan a la misma persona?', '¿Actualiza tu ficha en Mis personajes?'] }
  ],
  resultado: 'Ficha de persona escénica consolidada (autorretrato v2, contradicción central, ajuste de material). El resto del curso se escribe "con esta voz".',
  autoeval: [
    'Mi persona tiene una contradicción clara.',
    'Puedo describirla en una frase.',
    'Mi material existente suena a esa persona.',
    'La ficha está actualizada en Mis personajes.',
    'Sé qué emociones manejo en escena (confesar, acusar, rendirme).'
  ],
  siguiente: 'Sesión 05: de chistes sueltos a bits con historia.'
},

{
  id: 's05',
  titulo: 'Sesión 05 · Storytelling y desarrollo de bits',
  duracion: '75–90 min',
  objetivos: [
    'Estructurar una anécdota en cinco etapas.',
    'Desarrollar una escalada y una survanne.',
    'Conectar dos temas con transiciones trabajadas.',
    'Tener un primer bit de 2 minutos.'
  ],
  teoria: [
    { t: 'Recordatorio rápido', h: `
      <p>Repasa <a href="#/modulo/m05">Módulo 05 · Storytelling y bits</a>: anatomía del bit, tipos de transición, la regla "objetivo pequeño, empeño desproporcionado".</p>` }
  ],
  ejercicios: [
    { id: 's05-a', titulo: 'A · Anécdota en cinco etapas + escalada',
      objetivo: 'Un bit estructurado con escalada interna.',
      duracion: '30 min',
      consigna: `<p>Haz los ejercicios "Una anécdota en cinco etapas" y "La escalada" del módulo 05 sobre la misma historia: primero la estructura, luego la cadena de consecuencias absurdas. Ensambla ambos en un borrador.</p>`,
      fields: [{ key: 'bit', label: 'El borrador del bit', ph: '', tall: true }],
      criterios: ['¿Tiene contexto, objetivo, obstáculo y al menos tres pasos de escalada?'] },
    { id: 's05-b', titulo: 'B · Survanne y transiciones',
      objetivo: 'Proteger las risas y conectar los bloques.',
      duracion: '25 min',
      consigna: `<p>Aplica la survanne (módulo 05) al mejor remate de tu bit, y conecta tu bit con el chiste de la sesión 03 mediante dos tipos de transición distintos.</p>`,
      fields: [{ key: 'survanne', label: 'Suvanne', ph: '', tall: true }, { key: 'transiciones', label: 'Dos transiciones', ph: '', tall: true }],
      criterios: ['¿Las transiciones suenan naturales en voz alta?'] },
    { id: 's05-c', titulo: 'C · El bit completo de 2 minutos',
      objetivo: 'Ensamblar y cronometrar.',
      duracion: '20 min',
      consigna: `<p>Ensambla apertura + bit + tag + cierre en un texto de 2 minutos. Crónometralo de pie, en voz alta. Guárdalo en Mis textos con estado "En desarrollo".</p>`,
      fields: [{ key: 'texto', label: 'El bit de 2 minutos', ph: '', tall: true }, { key: 'crono', label: 'Tiempos', ph: '', tall: true }],
      criterios: ['¿2:00–2:30 reales?'] }
  ],
  resultado: 'Un bit de 2 minutos estructurado, con survanne y transiciones, guardado y cronometrado.',
  autoeval: [
    'Mi bit tiene una historia reconocible.',
    'La escalada agrava paso a paso.',
    'Las transiciones no fuerzan.',
    'El conjunto dura lo que debe.',
    'Sé qué remate es el más fuerte del bit.'
  ],
  siguiente: 'Sesión 06: mirar todo lo escrito y encontrar tu estilo.'
},

{
  id: 's06',
  titulo: 'Sesión 06 · Encontrar estilo y voz propia',
  duracion: '60–75 min',
  objetivos: [
    'Analizar el material acumulado de las sesiones 1–5.',
    'Detectar técnicas y temas recurrentes.',
    'Escribir tu manifiesto humorístico.',
    'Definir dos firmas de estilo que conservar y una que romper.'
  ],
  teoria: [
    { t: 'Recordatorio rápido', h: `
      <p>Repasa <a href="#/modulo/m07">Módulo 07 · Encontrar tu estilo</a>: tendencias y perfil de evolución. Ten a mano el <a href="#/evolucion">panel Mi evolución</a>: sus estadísticas alimentan este análisis.</p>` }
  ],
  ejercicios: [
    { id: 's06-a', titulo: 'A · Auditoría de tu material',
      objetivo: 'Clasificar remates y detectar patrones.',
      duracion: '25 min',
      consigna: `<p>Haz los ejercicios B, C y E del módulo 07 (técnicas que salen solas, obsesiones, firmas). Con los datos, responde: ¿qué tendencia domina? ¿cuál falta?</p>`,
      fields: [{ key: 'auditoria', label: 'Conclusiones de la auditoría', ph: '', tall: true }],
      criterios: ['¿Se basa en piezas concretas, no en impresiones?'] },
    { id: 's06-b', titulo: 'B · El manifiesto',
      objetivo: 'Escribir tu manifiesto humorístico.',
      duracion: '20 min',
      consigna: `<p>Ejercicio D del módulo 07: el manifiesto. Después escribe una frase de "carta de presentación" que resuma tu estilo en una línea (tu "mundo en una frase", actualizada).</p>`,
      fields: [{ key: 'manifiesto', label: 'Manifiesto + frase de presentación', ph: '', tall: true }],
      criterios: ['¿Podrías colgarla como bio?'] }
  ],
  resultado: 'Un mapa de tu estilo actual (tendencias dominantes, técnicas, temas, firmas) y un manifiesto guardado.',
  autoeval: [
    'Mi análisis se basa en material real.',
    'Sé qué técnicas dominan en mí.',
    'Sé qué me falta entrenar.',
    'El manifiesto me representa.',
    'Sé qué firma quiero romper.'
  ],
  siguiente: 'Sesión 07: reescritura seria y construcción del set de 5.'
},

{
  id: 's07',
  titulo: 'Sesión 07 · Reescribir y construir un set',
  duracion: '90–120 min',
  objetivos: [
    'Aplicar la lista de revisión a tu mejor material.',
    'Practicar el recorte del 30 %.',
    'Montar el set de 5 minutos con apertura, dos bloques y cierre.',
    'Preparar el material para el test en público.'
  ],
  teoria: [
    { t: 'Recordatorio rápido', h: `
      <p>Repasa <a href="#/modulo/m08">Módulo 08 · Reescritura</a> y <a href="#/modulo/m10">Módulo 10 · Construir un set</a>: lista de revisión, oralidad, estructura de actuación.</p>` }
  ],
  ejercicios: [
    { id: 's07-a', titulo: 'A · Reescritura completa',
      objetivo: 'Dos pasadas de edición sobre tu bit.',
      duracion: '30 min',
      consigna: `<p>Aplica los ejercicios "Tres versiones" y "Eliminar el 30 %" del módulo 08 a tu bit de 2 minutos. Deja pasar una noche entre pasadas si puedes.</p>`,
      fields: [{ key: 'versiones', label: 'Las versiones', ph: '', tall: true }],
      criterios: ['¿La última versión es más corta y suena oral?'] },
    { id: 's07-b', titulo: 'B · El set de 5 minutos',
      objetivo: 'Apertura + bit 1 + bit 2 + callback + cierre.',
      duracion: '40 min',
      consigna: `<p>Monta el set de 5 con el ejercicio "Proyecto 2" del módulo 10 y el organizador de set. Guion completo marcado con pausas.</p>`,
      fields: [{ key: 'guion', label: 'Guion del set de 5', ph: '', tall: true }],
      criterios: ['¿5:00–6:00 reales con cronómetro?'] },
    { id: 's07-c', titulo: 'C · Plan de fuego',
      objetivo: 'Preparar el test público.',
      duracion: '15 min',
      consigna: `<p>Identifica el eslabón débil del set y escribe tu plan: qué haces si ese chiste cae (tag de reserva, transición de emergencia). Ensaya el set completo una vez de pie.</p>`,
      fields: [{ key: 'plan', label: 'Eslabón débil y plan B', ph: '', tall: true }],
      criterios: ['¿El plan B cabe en el hueco sin romper el ritmo?'] }
  ],
  resultado: 'Bit reescrito en dos pasadas, set de 5 minutos montado y cronometrado, plan B para el material débil.',
  autoeval: [
    'Reescribí sin destruir lo que funcionaba.',
    'El texto es notablemente más corto.',
    'El set tiene estructura clara.',
    'Cronometré por bloques.',
    'Tengo plan B para el material débil.'
  ],
  siguiente: 'Sesión 08: interpretación y preparación escénica. A partir de aquí, el trabajo es de pie.'
},

{
  id: 's08',
  titulo: 'Sesión 08 · Interpretación y preparación escénica',
  duracion: '90–120 min',
  objetivos: [
    'Marcar y ensayar el set con pausas y actitudes.',
    'Grabarte y corregir precipitaciones.',
    'Ensayar el movimiento y los act-outs.',
    'Salir con el set listo para un primer público.'
  ],
  teoria: [
    { t: 'Recordatorio rápido', h: `
      <p>Repasa <a href="#/modulo/m09">Módulo 09 · Interpretación</a>: instrumentos, gestión de risas, risa diferida. Necesitarás teléfono para grabar.</p>` }
  ],
  ejercicios: [
    { id: 's08-a', titulo: 'A · Marcado y ensayo técnico',
      objetivo: 'Guion marcado y tres pasadas de pie.',
      duracion: '30 min',
      consigna: `<p>Marca tu set de 5 (pausas | y ||), ensáyalo tres veces de pie en voz alta y graba la tercera. Escucha: ¿dónde precipitas? ¿dónde se cae la energía?</p>`,
      fields: [{ key: 'marcado', label: 'Guion marcado', ph: '', tall: true }, { key: 'notas', label: 'Notas de las grabaciones', ph: '', tall: true }],
      criterios: ['¿Tres pasadas grabadas al menos?'] },
    { id: 's08-b', titulo: 'B · Actitudes y movimiento',
      objetivo: 'Ajustar actitud y plan de movimiento.',
      duracion: '30 min',
      consigna: `<p>Haz los ejercicios "La actitud antes del texto" y "El movimiento escénico" del módulo 09 sobre la apertura y el cierre de tu set (las dos zonas más expuestas). Decide actitud y movimientos finales.</p>`,
      fields: [{ key: 'decisiones', label: 'Actitud y movimientos finales', ph: '', tall: true }],
      criterios: ['¿Cada movimiento tiene propósito?'] },
    { id: 's08-c', titulo: 'C · Simulacro y lista de salida',
      objetivo: 'Ensayo general y preparación del test público.',
      duracion: '30 min',
      consigna: `<p>Ensayo general completo: de pie, cronómetro, público imaginario o real. Después escribe tu lista de salida para la actuación real: dónde buscar micrófono abierto, qué llevas (guion impreso con pausas), tu plan si la sala está vacía, y la nota que te dejarás tras actuar (la reescritura pos-actuación, módulo 10).</p>`,
      fields: [{ key: 'simulacro', label: 'Notas del ensayo general', ph: '', tall: true }, { key: 'salida', label: 'Lista de salida', ph: '', tall: true }],
      criterios: ['¿Ensayo completo sin pararte a corregir?', '¿La lista de salida incluye dónde actuar?'] }
  ],
  resultado: 'Set de 5 minutos ensayado, marcado, grabado y corregido; actitud y movimiento decididos; plan de test público escrito. El ciclo completo del curso: material → chistes → persona → bits → set → escenario.',
  autoeval: [
    'El guion está marcado con pausas.',
    'Sé dónde precipito y lo he corregido.',
    'Mi actitud de apertura es consciente.',
    'El ensayo general fluyó sin paradas.',
    'Tengo fecha o sitio para el primer test público.'
  ],
  siguiente: 'Actúa. Anota justo después. Reescribe. Y vuelve a empezar: la sesión 1, un mes después, con mejor material.'
}
];
