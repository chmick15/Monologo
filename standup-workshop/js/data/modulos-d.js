/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 08, 09 y 10
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm08',
  slug: 'reescritura',
  num: '08',
  titulo: 'Reescritura y edición',
  sub: 'El oficio está en la segunda pasada, no en la primera.',
  objetivo: 'Aprender a mejorar un texto sin destruir su personalidad, con un sistema de versiones que conserva cada pasada.',
  comoUsarlo: 'Trabaja siempre sobre una copia: esta aplicación guarda cada versión que guardes y nunca sobrescribe silenciosamente tu trabajo anterior. Primero lee las reglas de edición; después aplica los tres ejercicios a un texto tuyo real.',

  secciones: [
    { t: 'La primera versión es materia, no obra', h: `
      <p>Gene Perret insiste en un principio central de la escritura profesional: el primer borrador es producción de material, y la escritura de verdad empieza en la reescritura. Borrar y recortar no es destruir tu trabajo: es el trabajo.</p>
      <p>Norma de taller: <strong>no edites el mismo día que escribiste</strong>. La distancia temporal (una noche como mínimo) te permite ver el texto como lo vería el público, que no estuvo en tu cabeza cuando lo escribió.</p>` },
    { t: 'La lista de revisión', h: `
      <p>Recorre estos doce puntos en cada revisión seria. No todos aplican a todos los textos, pero revísalos todos:</p>
      <ol class="compact">
        <li><strong>Primera versión:</strong> ¿guardaste la original antes de tocar nada?</li>
        <li><strong>Selección de material:</strong> ¿todo lo que hay pertenece a este texto?</li>
        <li><strong>Palabras innecesarias:</strong> ¿cada palabra trabaja? (ver ejercicio "Eliminar el 30 %")</li>
        <li><strong>Precisión:</strong> ¿los detalles son específicos o genéricos?</li>
        <li><strong>Premisa:</strong> ¿la opinión sigue clara y discutible?</li>
        <li><strong>Expectativa:</strong> ¿la preparación activa la suposición que el remate rompe?</li>
        <li><strong>Punchlines:</strong> ¿hay una mejor familia de remate? (revisa el chute libre)</li>
        <li><strong>Tags:</strong> ¿cada remate bueno tiene prolongaciones?</li>
        <li><strong>Explicaciones:</strong> ¿explicas algún chiste? Bórralo. Siempre.</li>
        <li><strong>Transiciones:</strong> ¿los puentes son naturales o hay "y entonces"?</li>
        <li><strong>Callbacks:</strong> ¿hay material anterior que merezca volver?</li>
        <li><strong>Oralidad:</strong> ¿leído en voz alta suena a persona o a texto?</li>
      </ol>` },
    { t: 'La oralidad: la prueba final', h: `
      <p>Un texto de stand-up no se lee: se dice. Antes de dar por buena cualquier versión, léela en voz alta (en serio, no por dentro). Donde tropieces, el público tropezará. Los síntomas clásicos de texto no oral:</p>
      <ul class="compact">
        <li>Frases que necesitas releer para entenderlas.</li>
        <li>Subordinadas con más de dos niveles.</li>
        <li>Palabras que no sabes pronunciar con naturalidad.</li>
        <li>Remates que aparecen antes de la última palabra de la frase.</li>
      </ul>
      <p>La reescritura oral es casi siempre un recorte: lo que sobra para la voz es el 20–40 % de lo que se escribe.</p>` },
    { t: 'El ensayo deliberado', h: `
      <p>Nihill separa dos cosas que los novatos confunden: <strong>ensayar</strong> (leer y repetir hasta que el texto sale solo) y <strong>ensayar deliberadamente</strong> (repetir apuntando a un fallo concreto identificado). El ensayo deliberado es a la reescritura lo que la segunda pasada a la primera: cada repetición tiene una misión distinta, no es un paseo más por el texto.</p>
      <p>Sus cuatro principios:</p>
      <ul class="compact">
        <li><strong>Ensayo en voz alta y de pie,</strong> siempre: el texto aprendido sentado y por dentro se cae cuando el cuerpo está nervioso.</li>
        <li><strong>Una misión por pasada:</strong> esta pasada solo cronometra; la siguiente solo marca respiraciones; la otra solo comprueba que cada remate termina antes de la última palabra de la frase.</li>
        <li><strong>Graba la pasada,</strong> escúchala una vez y anota un solo fallo: el que más veces aparezca. Ese es el objetivo de la siguiente repetición.</li>
        <li><strong>Ensayo el empalme, no solo el chiste:</strong> los huecos entre bloques son donde el nervio improvisa. Una transición sin ensayar es una invitación al desastre.</li>
      </ul>
      <p>Norma de taller: si puedes recitar el texto pero no puedes interrumpirte en el chiste tres y retomarlo en el cuatro, no lo sabes: lo has memorizado. El material dominado sobrevive a las interrupciones (móviles, bromas del público, apagones); el material solo memorizado no.</p>` }
  ],

  ejercicios: [
    { id: 'm08-tres', titulo: 'Tres versiones',
      objetivo: 'Conservar y comparar versión original, primera reescritura y segunda reescritura.',
      duracion: '30–40 min',
      consigna: `<p>Toma un texto tuyo (o crea uno rápido de 150–200 palabras). Haz tres pasadas separadas: original, primera reescritura (recorte y precisión) y segunda reescritura (remates y ritmo). También puedes usar el editor de <a href="#/textos">Mis textos</a>, cuyo historial conserva cada versión.</p>`,
      fields: [
        { key: 'v1', label: 'Versión original (no la edites después)', ph: '', tall: true },
        { key: 'v2', label: 'Primera reescritura: qué cortaste y por qué', ph: '', tall: true },
        { key: 'v3', label: 'Segunda reescritura: qué remates cambiaste', ph: '', tall: true },
        { key: 'lecciones', label: 'Qué aprendiste comparando', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra de decisiones de edición (inventada para este curso)', text: 'v1→v2: corté dos frases de contexto, cambié "un aparato antiguo" por "la tostadora de 2007", borré la explicación del chiste del humo.\nv2→v3: cambié el remate final de "fue un desastre" a "apagamos las velas y declaramos el aniversario resuelto"; añadí un tag sobre el detector de humo.' }],
      consejos: ['Guarda SIEMPRE la versión original: te dice cuánto has aprendido.', 'Entre pasada y pasada, deja pasar al menos una noche.'],
      criterios: ['¿Cada versión es sustancialmente distinta, no una revisión de tildes?', '¿La última versión es más corta y más rápida?'] },

    { id: 'm08-30', titulo: 'Eliminar el 30 %',
      objetivo: 'Recortar el texto un tercio conservando el sentido y mejorando el ritmo.',
      duracion: '15–20 min',
      consigna: `<p>Pega aquí un texto tuyo de al menos 150 palabras. Cuenta sus palabras (aprox.), fija el objetivo (70 %) y reescríbelo recortando. Prohibido perder información esencial o remates: solo pueden morir palabras que no trabajan.</p>`,
      fields: [
        { key: 'original', label: 'Texto original', ph: '', tall: true },
        { key: 'recortado', label: 'Versión recortada (−30 %)', ph: '', tall: true },
        { key: 'notas', label: 'Qué sobraba (patrón para el futuro)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra de recorte (inventada para este curso)', text: 'ANTES (52 palabras): "El otro día fui a la tienda del barrio a comprar pan, que es algo que hago con bastante frecuencia, y me encontré con que no había pan, lo cual me pareció una situación bastante curiosa para una tienda que se dedica principalmente a vender pan."\nDESPUÉS (30 palabras): "Fui a la panadería a comprar pan. No había pan. Me pareció curioso, en un establecimiento cuya única idea de negocio es el pan."' }],
      consejos: ['Los primeros candidatos: adjetivos decorativos, "bastante", "prácticamente", frases de contexto duplicadas.', 'Cuenta los remates: si pierdes alguno, recortaste de más.'],
      criterios: ['¿Lograste el objetivo de recorte?', '¿El texto recortado es más rápido de decir en voz alta?'] },

    { id: 'm08-peor', titulo: 'La peor versión',
      objetivo: 'Desbloquear la reescritura por la vía inversa (ejercicio «la pire version» de Standup France): escribir a propósito la peor versión posible para ver el material desde fuera.',
      duracion: '10–15 min',
      consigna: `<p>Toma un texto que tengas atascado (te gusta a medias, no ríe, no lo sueltas). Escríbele LA PEOR VERSIÓN POSIBLE: exagera sus defectos (contexto interminable, explicaciones, clichés, remate anticipado) sin cambiar el tema. Léela en voz alta y ríete. Después responde: ¿qué defecto mío de verdad aparece ampliado en la peor versión? Ese defecto, con nombre, es la reescritura pendiente. Cierra con la versión 3: la buena, escrita justo después de saber qué combatir.</p>`,
      fields: [
        { key: 'original', label: 'El texto atascado (resumen o pegado)', ph: '', tall: true },
        { key: 'peor', label: 'La peor versión posible (a propósito, con orgullo)', ph: '', tall: true },
        { key: 'defectos', label: 'Mis defectos reales amplificados en la peor versión', ph: '', tall: true },
        { key: 'buena', label: 'La versión 3 (la buena, ya desbloqueada)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Texto atascado: el bit de la boda con discurso.\nPeor versión: "En la boda había gente. Comían. Yo hice un discurso. El discurso trataba de los novios. Todos se rieron porque el discurso era gracioso. Fin".\nDefectos reales ampliados: 1) cuento el marco y no la escena (nada ocurre, solo informo); 2) explico el chiste en vez de montarlo; 3) el remate no reencuadra: solo cierra.\nVersión 3: "Hice el discurso de mi hermana. Sobreviví. Mi cuñado también, aunque dejó de llamarme tío: ahora soy «el que improvisa»."' }],
      consejos: ['La peor versión es un diagnóstico vestido de parodia: no la escribas con humor, escríbala con precisión.', 'Si la peor versión te da risa, anota por qué: a veces el desastre encontró un mecanismo que la buena había escondido.'],
      criterios: ['¿La peor versión amplifica defectos concretos del texto, no defectos genéricos?', '¿Identificaste al menos un defecto con nombre propio?', '¿La versión 3 corrige específicamente ese defecto?'] },

    { id: 'm08-sketch', titulo: 'Mejorar un sketch establecido',
      objetivo: 'Diagnosticar y mejorar un texto que ya consideras terminado.',
      duracion: '25–30 min',
      consigna: `<p>Elige un texto tuyo "acabado" y somételo a las cuatro preguntas: qué funciona (consérvalo intacto), qué no funciona (modifícalo), dónde se pierde la atención (mide dónde te aburres al releerlo), qué puede eliminarse o desarrollarse. Después escribe la versión mejorada.</p>`,
      fields: [
        { key: 'diagnostico', label: 'Diagnóstico (funciona / no funciona / dónde se pierde la atención)', ph: '', tall: true },
        { key: 'decisiones', label: 'Qué elimino / qué desarrollo', ph: '', tall: true },
        { key: 'mejorado', label: 'La versión mejorada', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra de diagnóstico (inventada para este curso)', text: 'Funciona: el personaje de la tostadora (conservar frases exactas).\nNo funciona: el párrafo de contexto del aniversario (me quita 20 segundos sin dar risa).\nSe pierde la atención: en la tercera explicación del chiste del humo (borrar del todo).\nDesarrollo: la escena del vecino llamando al portero merece un act-out.' }],
      consejos: ['Marca primero lo que SÍ funciona: la reescritura destructiva es el error clásico.', 'La zona donde te aburres al releer es exactamente donde el público se fue.'],
      criterios: ['¿El diagnóstico es concreto (frases, no sensaciones)?', '¿La versión mejorada conserva lo que funcionaba?'] },

    { id: 'm08-ensayo', titulo: 'El ensayo deliberado',
      objetivo: 'Aplicar el método de Nihill: pasadas con una misión cada una, grabación y un solo fallo por repetición.',
      duracion: '30–40 min (repartidos)',
      consigna: `<p>Toma el texto que reescribiste en los ejercicios anteriores y ensáyalo deliberadamente. Haz cuatro pasadas en voz alta y de pie, cada una con una sola misión (cronometraje / respiraciones / remates antes de la última palabra / empalmes), graba la última y anota tras cada pasada: qué misión tenía, qué fallo único detectaste y qué hará la siguiente pasada. Cierra con la prueba de interrupción: recita el chiste tres, párate en el cuatro, retoma. Si no puedes retomar, el material está memorizado, no aprendido.</p>`,
      fields: [
        { key: 'p1', label: 'Pasada 1 — misión: cronometraje', ph: 'Tiempo: … / Fallo único detectado: …', tall: true },
        { key: 'p2', label: 'Pasada 2 — misión: respiraciones y pausas', ph: 'Fallo único: … / Dónde se acumula el aire: …', tall: true },
        { key: 'p3', label: 'Pasada 3 — misión: remates antes de la última palabra', ph: 'Fallo único: …', tall: true },
        { key: 'p4', label: 'Pasada 4 (grabada) — misión: empalmes y transiciones', ph: 'Fallo único: … / Qué escucharé en la grabación: …', tall: true },
        { key: 'interrupcion', label: 'Prueba de interrupción (chiste tres → paro → cuatro)', ph: '¿Pude retomar sin volver a empezar? ¿Qué frase se me cayó?', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'P1 (crono): 2:40 cuando el objetivo era 2:00. Fallo único: me detengo a buscar la palabra exacta en el bloque de la tostadora.\nP2 (respiración): Fallo único: respiro en medio de la escalada, justo antes del remate, y le quito tensión.\nP3 (remates): Fallo único: el remate del aniversario lo suelto junto con la última palabra del setup.\nP4 (grabada/empalmes): Fallo único: la transición WhatsApp→ascensor la digo bajando la voz y se pierde.\nInterrupción: sí, pero perdí la frase «la norma era ley»; la anoto en la biblioteca como frase estrella (módulo 05).' }],
      consejos: ['Una misión por pasada: si apuntas a tres cosas, no apuntas a ninguna.', 'Escucha la grabación una sola vez por pasada: reescuchar sin corregir es procrastinación con auriculares.'],
      criterios: ['¿Cada pasada tenía una misión distinta y un fallo único anotado?', '¿El fallo de cada pasada es distinto del anterior (se corrigió el previo)?', '¿Superaste la prueba de interrupción o quedó documentado el punto exacto donde se rompe?'] }
  ],

  resultado: 'Un sistema de reescritura aplicado: tres versiones comparadas de un texto, un ejercicio de recorte del 30 % y una mejora documentada de un texto establecido, todo con historial de versiones conservado.'
},

{
  id: 'm09',
  slug: 'interpretacion-escenica',
  num: '09',
  titulo: 'Interpretación escénica',
  sub: 'El texto es la mitad del espectáculo. La otra mitad eres tú.',
  objetivo: 'Entrenar los instrumentos de la interpretación: voz, ritmo, pausas, actitud, movimiento, relación con el público y gestión de las risas.',
  comoUsarlo: 'Este módulo se practica de pie, en voz alta, con grabaciones. Necesitarás un teléfono para grabarte y un espejo o cámara. Los ejercicios tienen campos de texto para planificar y anotar, pero el trabajo real es físico. Sé valiente: escucharse es incómodo los primeros tres días y revelador el resto de la vida.',

  secciones: [
    { t: 'Los instrumentos', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Instrumento</th><th>Qué controla</th><th>Prueba rápida</th></tr></thead>
        <tbody>
          <tr><td>Voz</td><td>Volumen, tono, registro.</td><td>¿Se te oye al fondo de una sala con ruido?</td></tr>
          <tr><td>Dicción</td><td>Claridad de cada sílaba.</td><td>Grábate leyendo y verifica que se entiende todo.</td></tr>
          <tr><td>Respiración</td><td>Sostén de las frases largas y de las pausas.</td><td>¿Te quedas sin aire a mitad de la preparación?</td></tr>
          <tr><td>Ritmo</td><td>Velocidad y variación.</td><td>¿Tienes un solo tempo o sabes acelerar y frenar?</td></tr>
          <tr><td>Pausas y silencios</td><td>El tiempo antes y después del remate.</td><td>¿Puntas el remate con aire o lo pisas?</td></tr>
          <tr><td>Actitud</td><td>El estado emocional que se ve antes que el texto.</td><td>¿Tu cara dice algo antes de que hables?</td></tr>
          <tr><td>Mirada</td><td>Contacto con zonas del público.</td><td>¿Miras o recitas al aire?</td></tr>
          <tr><td>Movimiento</td><td>Posición y desplazamiento con propósito.</td><td>¿Te mueves por nervios o por intención?</td></tr>
          <tr><td>Energía</td><td>La cantidad de "presente" que das.</td><td>¿Parece estreno o ensayo del ensayo?</td></tr>
        </tbody>
      </table></div>` },
    { t: 'Las risas: cómo se manejan', h: `
      <p>El silencio más difícil del stand-up no es el de la sala vacía: es el de la sala riéndose mientras tú tienes la boca cerrada. Tres reglas de gestión:</p>
      <ul class="compact">
        <li><strong>No pises la risa:</strong> cuando el público ríe, calla y espera. Pisar la risa (seguir hablando encima) destruye el chiste siguiente y comunica nervios.</li>
        <li><strong>Risa diferida:</strong> a veces el público tarda un segundo en pillarlo (la comprensión viaja). No precipites la frase siguiente: deja el tiempo de comprensión. Es incómodo; es profesional.</li>
        <li><strong>La survanne en escena:</strong> si la risa es grande, puedes alargarla con un gesto o una prolongación preparada (módulo 05). Si es pequeña, sigue tu texto sin castigo.</li>
      </ul>
      <p>El "tiempo" (timing) no es un talento mágico: es la consecuencia de ensayar con las pausas anotadas. Escribe las pausas en tu guion como si fueran texto, porque lo son.</p>` }
  ],

  ejercicios: [
    { id: 'm09-actitud', titulo: 'La actitud antes del texto',
      objetivo: 'Comprobar que la actitud transmite más que las palabras.',
      duracion: '20–25 min',
      consigna: `<p>Elige un texto breve tuyo (60–90 segundos). Interprétalo (y graba cada versión) con seis actitudes: nerviosismo, indiferencia, arrogancia, vergüenza, enfado, entusiasmo. Después escucha las grabaciones y responde: ¿qué versión suena más a ti? ¿cuál hizo mejor el texto?</p>`,
      fields: [
        { key: 'notas', label: 'Notas de las seis versiones', ph: 'Nerviosismo: …\nIndiferencia: …\nArrogancia: …\nVergüenza: …\nEnfado: …\nEntusiasmo: …', tall: true },
        { key: 'conclusion', label: '¿Cuál suena más a ti?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Cómo evaluar la grabación', text: 'Escucha y pregunta por cada versión: ¿entendí el chiste? ¿creo a esta persona? ¿me sobra o me falta energía? La versión que hace el texto "mejor" y suena más a ti es el punto de partida de tu persona escénica.' }],
      consejos: ['Grábate solo audio: con cámara te autosupervisas y el ejercicio se falsea.', 'La actitud que te dé vergüenza hacer es la que probablemente necesita trabajo.'],
      criterios: ['¿Hiciste las seis versiones de verdad (se nota en la grabación)?', '¿Identificaste tu actitud natural?'] },

    { id: 'm09-silencios', titulo: 'Los silencios',
      objetivo: 'Marcar pausas antes y después de cada punchline y notar la diferencia.',
      duracion: '15–20 min',
      consigna: `<p>Toma un texto con al menos tres remates. Márcalo: una barra vertical antes de cada remate (pausa de espera) y dos después (tiempo de risa). Interprétalo dos veces: una sin respetar pausas, otra respetándolas al máximo. Graba ambas y compara.</p>`,
      fields: [
        { key: 'marcado', label: 'El texto marcado', ph: 'Usa | para pausa y || para el silencio tras el remate…', tall: true },
        { key: 'comparacion', label: 'Qué cambió entre versiones', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra de marcado', text: "Mi abuela me manda un corazón animado cada mañana. | Es su manera de decir que sigues soltero. ||\nY si no contesto, | me lo reenvía. || Con el corazón en negativo. ||" }],
      consejos: ['La pausa antes del remate es corta (medio segundo); la posterior, larga (lo que tarde la risa).', 'Si te da vértigo el silencio, cuenta mentalmente hasta dos: es lo que dura.'],
      criterios: ['¿El texto marcado tiene las pausas escritas?', '¿La versión con pausas suena más tranquila?'] },

    { id: 'm09-diferida', titulo: 'La risa diferida',
      objetivo: 'Entrenar la paciencia del tiempo de comprensión sin precipitar la frase siguiente.',
      duracion: '10–15 min',
      consigna: `<p>Elige los tres chistes más "intelectuales" de tu material (los que necesitan un segundo de proceso). Practícalos con una regla: después del remate, <strong>no digas nada hasta contar mentalmente hasta tres</strong>, aunque el silencio te parezca eterno. Grábate y escucha si hubo precipitación.</p>`,
      fields: [{ key: 'chistes', label: 'Los tres chistes elegidos', ph: '', tall: true }, { key: 'notas', label: 'Notas del ejercicio', ph: '¿Aguantaste los tres segundos? ¿Dónde precipitaste?', tall: true }],
      ejemplo: [{ label: 'Cómo saber si precipitaste', text: 'Escucha la grabación: si tu siguiente frase empieza mientras en tu cabeza todavía oyes el eco del remate, precipitaste. El público necesita ese eco para reír.' }],
      consejos: ['El silencio te parecerá el doble de largo de lo que es: confía en la grabación, no en tu sensación.', 'Si tras tres segundos no hay risa, sigue el texto sin comentario. Nunca pidas la risa.'],
      criterios: ['¿Aguantaste el tiempo en los tres?', '¿Detectaste tu patrón de precipitación?'] },

    { id: 'm09-voz', titulo: 'La voz',
      objetivo: 'Grabar y comparar distintas interpretaciones para encontrar tu registro escénico.',
      duracion: '20 min',
      consigna: `<p>Graba el mismo texto en cuatro registros: voz de conversación normal, voz un grado más alta (volumen y energía), voz baja y cercana (confidencia) y voz exagerada (caricatura). Escucha las cuatro y describe: en cuál se entiende mejor, en cuál suenas más tú, cuál es sostenible durante 15 minutos.</p>`,
      fields: [{ key: 'notas', label: 'Notas de los cuatro registros', ph: '', tall: true }, { key: 'registro', label: 'Mi registro escénico de partida', ph: '', tall: true }],
      ejemplo: [{ label: 'Cómo evaluar', text: 'El registro escénico suele estar entre tu conversación normal y un grado más: claro, proyectado, pero sostenible. La caricatura sirve para act-outs puntuales, no para narrar.' }],
      consejos: ['Repite el ejercicio cada mes: tu voz cambia cuando ganas confianza.', 'Si te incomoda oírte: a todos. El paso siguiente es aceptarlo.'],
      criterios: ['¿Hiciste y escuchaste las cuatro grabaciones?', '¿Elegiste un registro sostenible (no la caricatura)?'] },

    { id: 'm09-movimiento', titulo: 'El movimiento escénico',
      objetivo: 'Comprobar si el gesto y la posición ayudan al texto o lo distraen.',
      duracion: '20 min',
      consigna: `<p>Interpreta el mismo texto en tres versiones físicas: 1) quieto en un punto, 2) con desplazamientos en cada cambio de tema, 3) con act-outs (encarnar a los personajes). Graba vídeo si puedes y evalúa: ¿en qué versión se entiende mejor la historia? ¿Qué gesto sobra?</p>`,
      fields: [{ key: 'notas', label: 'Notas de las tres versiones', ph: '', tall: true }, { key: 'plan', label: 'Mi plan de movimiento para este texto', ph: 'Dónde me muevo, dónde actúo, dónde estoy quieto…', tall: true }],
      ejemplo: [{ label: 'Principio de taller', text: 'Un desplazamiento = un cambio de unidad de sentido. Si te mueves en medio de un remate, el público no sabe a dónde mirar. Los act-outs merecen un paso al lado: entras en el personaje, sales y vuelves a ti.' }],
      consejos: ['Movimiento con intención, no con nervios: si dudas, quédate quieto.', 'El act-out ahorra palabras: muestra la escena en lugar de explicarla.'],
      criterios: ['¿Probaste las tres versiones?', '¿Tu plan final tiene movimientos con propósito (no por nervios)?'] },

    { id: 'm09-emocional', titulo: 'El remate emocional',
      objetivo: 'Encontrar la emoción detrás del texto y probar conclusiones distintas, incluida una final sin punchline.',
      duracion: '20–25 min',
      consigna: `<p>Elige un bit tuyo. Responde: ¿qué siento de verdad detrás de este tema? Después escribe y prueba tres finales distintos: 1) el remate cómico actual, 2) un remate más oscuro o más serio, 3) un final sin punchline: una frase honesta que cierre el tema. Interprétalos y anota qué hace cada versión al público (o a ti, si aún no hay público).</p>`,
      fields: [
        { key: 'emocion', label: 'La emoción real detrás del tema', ph: '', tall: true },
        { key: 'tres', label: 'Los tres finales', ph: '1. Remate actual: …\n2. Final oscuro/serio: …\n3. Final sin punchline: …', tall: true },
        { key: 'veredicto', label: 'Veredicto', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Principio de taller', text: 'El "desenlace emocional" no sustituye al remate: lo asienta. Muchos grandes cierres de show son una frase honesta después de la última risa: el público se va con la risa y con algo que llevarse.' }],
      consejos: ['El final honesto solo funciona si lo has ganado con risas antes: no empieces por ahí.', 'La emoción real es el pegamento del bit: sin ella, son solo remates.'],
      criterios: ['¿Identificaste la emoción sin diluirla ("me da igual" no es emoción)?', '¿Probaste el final honesto en voz alta?'] }
  ],

  resultado: 'Un primer trabajo de interpretación documentado: actitudes probadas y grabadas, silencios marcados en tu guion, registro de voz elegido, plan de movimiento y una decisión sobre el remate emocional de tu bit principal.'
},

{
  id: 'm10',
  slug: 'construir-set',
  num: '10',
  titulo: 'Construir un set de stand-up',
  sub: 'De la colección de piezas a un espectáculo con forma.',
  objetivo: 'Organizar el material en sets de 2, 5 y 10 minutos y una estructura de 15, con control de duración, aperturas y cierres sólidos, y un método de prueba y reescritura pos-actuación.',
  comoUsarlo: 'Este módulo es el proyecto final. Necesitas material de todos los anteriores. La herramienta de organización de set está aquí mismo: añade tus bits, ordénalos y estima duraciones. Recuerda: la estimación es orientativa; las risas alargan y los nervios aceleran.',

  secciones: [
    { t: 'Qué es un set (y el error clásico)', h: `
      <p>Un <strong>set</strong> es una actuación completa con forma: apertura, desarrollo, transiciones, cierre. No es una lista de bits: la diferencia entre una lista de reproducción y un concierto. El error clásico del principiante es ordenar los bits "del mejor al peor", lo que produce una actuación en cuesta abajo que acaba muerta.</p>
      <p>La regla de construcción: <strong>abre fuerte, no con tu mejor material</strong>. La apertura debe ser un chiste sólido que gane la sala (confianza, no épica). El mejor material va al segundo tercio, donde el público ya está contigo. El cierre se construye con el material que deja mejor sabor, casi siempre apoyado en un callback.</p>` },
    { t: 'Estructura de una actuación', h: `
      <ul class="compact">
        <li><strong>Apertura (primeros 30–60 s):</strong> presentarte, anclar la persona escénica, primer chiste sólido. Nada experimental.</li>
        <li><strong>Desarrollo:</strong> 2–4 bloques temáticos (bits) conectados con transiciones. Aquí va el material más fuerte, en oleadas: remate, tag, remate.</li>
        <li><strong>Ritmo:</strong> alterna ritmo (chistes rápidos) y fondo (bits narrativos). Dos bits del mismo tempo seguidos se anulan.</li>
        <li><strong>Distribución de temas:</strong> no repitas territorio: si dos bits hablan del mismo tema, uno debe mutar de ángulo o esperar otra actuación.</li>
        <li><strong>Cierre:</strong> el último minuto se ensaya más que el primero. El público recuerda el final. Un callback bien colocado multiplica el cierre.</li>
      </ul>` },
    { t: 'Duración, ensayo y prueba', h: `
      <p><strong>Control de duración:</strong> el texto hablado a ritmo de escenario suele durar 130–150 palabras por minuto, pero las risas añaden un 20–40 % de tiempo real. Por eso el estimador de esta aplicación es orientativo: mide siempre con cronómetro y con público.</p>
      <p><strong>Ensayo:</strong> tres niveles: en voz alta solo (dominio del texto), grabado (ajuste de interpretación, módulo 09) y de pie ante alguien (test privado). Si no cabe en el tiempo ensayando en casa, no cabrá en el escenario.</p>
      <p><strong>Test público:</strong> busca micrófonos abiertos, salas pequeñas, cualquier sitio con gente real. Cada chiste se estrena en el sitio más barato posible: es la norma.</p>
      <p><strong>Reescritura pos-actuación:</strong> anota justo después (no de memoria al día siguiente): qué funcionó, qué murió, dónde hubo risa donde no esperabas. La sala es tu editor más caro: usa sus notas.</p>` },
    { t: 'El proyecto final progresivo', h: `
      <p>Construye por escalones, sin saltarte ninguno:</p>
      <ol class="compact">
        <li><strong>Set de 2 minutos:</strong> un bit pequeño o tres chistes con hilo. Es tu carta de presentación y tu banco de pruebas.</li>
        <li><strong>Set de 5 minutos:</strong> apertura + dos bits + cierre. Es el formato estándar de los micrófonos abiertos.</li>
        <li><strong>Set de 10 minutos:</strong> tres o cuatro bloques con callbacks entre ellos. Aquí ya se nota si tienes persona escénica.</li>
        <li><strong>Estructura de 15 minutos:</strong> el esqueleto: dónde entra cada bit, dónde están los cierres de sección y qué material falta. No hace falta tenerlo todo escrito: hace falta tener el mapa.</li>
      </ol>
      <p>Usa la herramienta de abajo para montar cada set: añade piezas, ordénalas y estima la duración.</p>` }
  ],

  ejercicios: [
    { id: 'm10-set2', titulo: 'Proyecto 1 · El set de 2 minutos',
      objetivo: 'Montar y cronometrar tu primera unidad de actuación.',
      duracion: '30–40 min',
      consigna: `<p>Elige 2–3 piezas cortas tuyas (chistes del módulo 04 o un bit pequeño del 05). Escribe el texto completo de la actuación: saludo, material, cierre. Márcalo con pausas (módulo 09). Cronométralo en voz alta: objetivo 2:00–2:30 reales.</p>`,
      fields: [
        { key: 'texto', label: 'El texto completo del set', ph: 'Con pausas marcadas: | antes del remate, || después…', tall: true },
        { key: 'crono', label: 'Resultado del cronometraje', ph: 'Tiempos de cada intento y ajustes…', tall: true }
      ],
      ejemplo: [{ label: 'Referencia de tiempo', text: '2 minutos ≈ 260–300 palabras a ritmo escénico, más margen para risas. Si tu texto pasa de 350 palabras, está sobrecargado para 2 minutos.' }],
      consejos: ['Ensáyalo de pie, no sentado: el cuerpo cambia el ritmo.', 'Si sobra tiempo, no aceleres: quita material.'],
      criterios: ['¿Cronometraste al menos dos veces?', '¿El cierre es una frase con intención, no un "y nada más"?'] },

    { id: 'm10-set5', titulo: 'Proyecto 2 · El set de 5 minutos',
      objetivo: 'Construir la estructura estándar de micrófono abierto: apertura + dos bits + cierre.',
      duracion: '45–60 min',
      consigna: `<p>Monta el set de 5 con esta estructura: apertura sólida (30 s), bit 1 (1:30), transición, bit 2 (1:30), un callback o tag final (1:00) y cierre. Usa el organizador de set de este módulo y escribe aquí el guion completo marcado.</p>`,
      fields: [{ key: 'guion', label: 'Guion del set de 5', ph: 'Con marcas de pausa y notas de interpretación…', tall: true }, { key: 'riesgos', label: 'El material más débil y mi plan si cae', ph: '', tall: true }],
      ejemplo: [{ label: 'Referencia de tiempo', text: '5 minutos ≈ 650–750 palabras + risas. El bit más fuerte va en el segundo tercio, nunca al principio ni al final absoluto (el final es del cierre).' }],
      consejos: ['Identifica tu eslabón débil y decide: reescribirlo, acortarlo o tener un sustituto.', 'El callback final debe conectar con material que YA funcionó en este set.'],
      criterios: ['¿Hay apertura, dos bloques y cierre diferenciados?', '¿Cronometraste por bloques, no solo el total?'] },

    { id: 'm10-set10', titulo: 'Proyecto 3 · El set de 10 minutos',
      objetivo: 'Sostener tres o cuatro bloques con callbacks y variación de ritmo.',
      duracion: '60–90 min',
      consigna: `<p>Amplía a 10 minutos: tres o cuatro bloques temáticos con transiciones trabajadas (módulo 05) y al menos dos callbacks. Marca en el guion los "metros de risa" previstos (dónde esperas risa grande) y el plan B para cada uno.</p>`,
      fields: [{ key: 'guion', label: 'Guion del set de 10', ph: '', tall: true }, { key: 'metros', label: 'Metros de risa previstos y planes B', ph: 'Minuto 1:40 — remate del vecino — plan B: tag del portero…', tall: true }],
      ejemplo: [{ label: 'Referencia de tiempo', text: '10 minutos ≈ 1.300–1.500 palabras + risas. Con un 30 % de tiempo de risa, estás cerca de 13 minutos reales: mejor sobrar material que faltar.' }],
      consejos: ['A 10 minutos, la persona escénica se nota: si el público no puede describirte en una frase, vuelve al módulo 06.', 'Ensayar 10 minutos requiere resistencia: alterna bloques en el ensayo, no siempre corridos.'],
      criterios: ['¿Hay al menos dos callbacks?', '¿El ritmo alterna (narrativo/rápido)?'] },

    { id: 'm10-set15', titulo: 'Proyecto 4 · La estructura de 15 minutos',
      objetivo: 'Diseñar el mapa completo: qué entra, qué falta y dónde.',
      duracion: '30–45 min',
      consigna: `<p>No escribas 15 minutos: diseña su mapa. Para cada tramo, indica qué bit entra, qué función cumple (abrir, sostener, remontar) y qué material falta por escribir. Usa el organizador de set para la duración estimada total.</p>`,
      fields: [{ key: 'mapa', label: 'El mapa de 15 minutos', ph: '0:00–1:00 apertura…\n1:00–3:00 bit X…\n…', tall: true }, { key: 'faltan', label: 'Material que falta y plan para escribirlo', ph: '', tall: true }],
      ejemplo: [{ label: 'Referencia de tiempo', text: '15 minutos ≈ 2.000–2.300 palabras + risas ≈ 18–20 minutos reales. Es la puerta a las "primeras medias horas" de los circuitos: si este mapa existe, el material llega.' }],
      consejos: ['Un mapa honesto con huecos es más valioso que 15 minutos inflados.', 'Marca los tres "momentos de risa grande" previstos: son la columna vertebral.'],
      criterios: ['¿El mapa tiene función asignada por bloque?', '¿Los huecos tienen plan de escritura?'] }
  ],

  resultado: 'Un set de 2 minutos cronometrado, uno de 5 con plan B, uno de 10 con callbacks y el mapa honesto de 15 minutos. Más el hábito definitivo: probar en público y reescribir después.'
}
);
