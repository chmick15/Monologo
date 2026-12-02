/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 15, 16 y 17
   m15: ritmo y música del chiste (On Jokes, de Jimmy Carr,
   Amanda Baker y Abi Grant; Standup France).
   m16: voz, cuerpo y silencio (Standup France, nivel avanzado;
   complementa el módulo 09).
   m17: profesionalización (Manual de Stand Up II, de Kristof
   Micholt; Standup France).
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm15',
  slug: 'ritmo-chiste',
  num: '15',
  titulo: 'El ritmo del chiste: la música del habla',
  sub: 'Un chiste es significado y también música: el significado sorprende, la música aterriza.',
  objetivo: 'Aprender a tratar el texto como partitura: desglosar el chiste en componentes separables, reconocer sus formas recurrentes, construir con ritmo ternario y recortar cada palabra innecesaria hasta que el remate caiga sobre el pulso.',
  comoUsarlo: 'Este módulo se trabaja EN VOZ ALTA. Toda escritura debe leerse con un aplauso, un pie o un metrónomo de fondo: si una frase no se dice bien, no está escrita bien. Hazlo después de los módulos 04 y 08: aquí se refina material que ya existe.',
  secciones: [
    { t: 'El chiste como música: el significado no basta', h: `
      <p>Los cómicos de chiste a chiste (one-liner) insisten en algo que la teoría clásica trata poco: <strong>el material tiene que encajar en la boca</strong>. Un chiste con la lógica perfecta puede fallar porque su ritmo obliga a decir la palabra clave en un mal lugar, o porque la frase final es demasiado larga para sostener la tensión. La comedia es un arte del habla, y el habla tiene pulso, acento y duración.</p>
      <p>En <em>On Jokes</em>, Jimmy Carr, Amanda Baker y Abi Grant proponen escribir pensando en el pulso: <strong>la palabra clave del remate debe caer sobre el tiempo fuerte</strong>, no arrastrarse en una sílaba sin acento ni perderse tras tres palabras de relleno. Si el remate termina en palabra débil, el oído de la sala recibe la sorpresa tarde: la risa se parte en dos.</p>
      <div class="inset"><strong>Prueba de boca:</strong> lee tu remate y marca con un golpe de pie cada tiempo. ¿La palabra que dispara la risa cae en el golpe? Si no, reordena la frase: casi siempre puedes mover la palabra clave al final sin perder claridad.</div>` },
    { t: 'Anatomía separable: premisa, ángulo, preparación, desvío, remate, tag', h: `
      <p>La anatomía clásica (preparación, preparación del público, remate) se puede refinar: cada chiste es una cadena de piezas <strong>identificables y sustituibles por separado</strong>. El libro <em>On Jokes</em> la desglosa así:</p>
      <ul class="compact">
        <li><strong>Premisa:</strong> el territorio y la tensión (el tema que la sala reconoce).</li>
        <li><strong>Ángulo:</strong> tu mirada particular sobre esa premisa: lo que la hace tuya y no genérica.</li>
        <li><strong>Preparación (setup):</strong> el relato que instala las suposiciones del público.</li>
        <li><strong>Desvío (misdirect):</strong> el paso donde el público cree saber hacia dónde vas. Es la palanca del chiste.</li>
        <li><strong>Remate (punchline):</strong> la revelación que rompe la suposición.</li>
        <li><strong>Tag:</strong> el remate secundario que reaprovecha la misma suposición rota.</li>
      </ul>
      <p>La utilidad práctica es quirúrgica: si un chiste falla, puedes operar <em>una sola pieza</em>. Un chiste flojo con buen remate necesita un desvío mejor, no un remate nuevo. Esta diagnosis por componentes ahorra horas de reescritura ciega.</p>` },
    { t: 'El catálogo de formas: patrones que ya funcionan', h: `
      <p>Parte del trabajo de <em>On Jokes</em> es catalogar formas recurrentes del chiste. No son fórmulas mágicas: son <strong>moldes de expectativa</strong> que el público ya conoce a medias, y conocerlos te da opciones de construcción:</p>
      <ul class="compact">
        <li><strong>Paraprosdokian:</strong> la frase que obliga a reinterpretar su primera mitad («Tomé las escaleras: el ascensor estaba ocupado hablando por teléfono…»).</li>
        <li><strong>Switcheroo:</strong> invertir papeles o roles de una situación reconocible.</li>
        <li><strong>Símil absurdo:</strong> comparar con algo que comparte un solo rasgo y aplasta los demás.</li>
        <li><strong>Repetición y eco:</strong> reintroducir una frase de una historia anterior en el peor momento posible.</li>
        <li><strong>Rant:</strong> la escalada de indignación con ritmo creciente y remate de rendición.</li>
        <li><strong>Chiste largo (long-form):</strong> una sola historia con varios remates internos y un remate que reencuadra todo.</li>
      </ul>
      <p>Identifica en qué forma está escrito cada chiste tuyo: cada forma falla por motivos distintos y se repara de manera distinta.</p>` },
    { t: 'La regla de tres y el ritmo ternario', h: `
      <p>El ternario es el patrón rítmico más estable del humor: <strong>dos elementos que establecen un patrón + un tercero que lo rompe</strong>. Standup France lo llama la «règle des triples» y el «rythme ternaire»: la primera instancia instala, la segunda confirma el patrón, la tercera rompe. La gracia no vive en el tercer elemento por sí solo, sino en la <em>confirmación</em> que hacen los dos primeros.</p>
      <p>Errores típicos del ternario:</p>
      <ol class="compact">
        <li>Los tres elementos tienen la misma longitud: no hay ritmo, hay lista. Corta el tercero a la mitad.</li>
        <li>El patrón no se confirma: si el segundo elemento ya es raro, la rotura del tercero no sorprende.</li>
        <li>El tercero es el más largo y el más explicado: el remate ternario debe ser el más corto.</li>
      </ol>` },
    { t: 'Economía de texto: cada palabra inútil debilita el chiste', h: `
      <p>El principio de Standup France es contundente: <em>cada palabra innecesaria debilita la broma</em>. El remate es una caja de resonancia: cada palabra sobrante antes de la palabra clave amortigua el golpe. La dieta del chiste:</p>
      <ul class="compact">
        <li><strong>Elimina los conectores de arranque:</strong> «pues», «entonces», «o sea», «un poco», «como que». El público no los necesita.</li>
        <li><strong>Recorta el contexto al mínimo legible:</strong> el público reconoce la situación con tres datos, no con diez (ver módulo 03).</li>
        <li><strong>Termina el remate en la palabra clave:</strong> nada después de la palabra que dispara la risa. Ni un «¿verdad?», ni una risita propia.</li>
        <li><strong>Cuenta las palabras del remate:</strong> si tiene más de diez, probablemente haya una versión con seis.</li>
      </ul>
      <p>El criterio de Jimmy Carr es brutal y útil: si un chiste no funciona tras tres intentos en mic, se corta, te guste o no. La economía también es editorial: tu tiempo de escenario es finito y cada minuto debe estar pagado.</p>` }
  ],
  ejercicios: [
    { id: 'm15-anatomia', titulo: 'A · Cirugía por componentes',
      objetivo: 'Desglosar tres chistes propios en sus seis componentes y operar el componente débil de cada uno.',
      duracion: '25–35 min',
      consigna: `<p>Elige tres chistes tuyos (o de tus borradores). Para cada uno, identifícalo en la tabla: premisa, ángulo, preparación, desvío, remate y tag (si tiene). Después marca el componente <strong>más débil</strong> y escribe dos variantes que lo refuercen SIN tocar los demás componentes.</p>`,
      fields: [
        { key: 'c1', label: 'Chiste 1 · componentes y pieza débil', ph: 'Premisa: … / Ángulo: … / Prep: … / Desvío: … / Remate: … / Tag: … → débil: …', tall: true },
        { key: 'v1', label: 'Chiste 1 · dos variantes de la pieza débil', ph: '', tall: true },
        { key: 'c2', label: 'Chiste 2 · componentes y pieza débil', ph: '', tall: true },
        { key: 'v2', label: 'Chiste 2 · dos variantes', ph: '', tall: true },
        { key: 'c3', label: 'Chiste 3 · componentes y pieza débil', ph: '', tall: true },
        { key: 'v3', label: 'Chiste 3 · dos variantes', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Chiste: «Mi terapeuta dice que tengo que aprender a soltar. Le dije que lo consultara con su facturación mensual.»\nPremisa: la terapia. Ángulo: sospecha de que nunca termina. Desvío: el público espera un chiste sobre mí soltando. Remate: la facturación. Débil: el desvío (se adivina). Variante: dar al público una pista falsa de que soy yo quien mejorará («…pero antes quiero terminar de ponerme a prueba: llevo dos años y una coartada por sesión»).' }],
      consejos: ['No toques más de un componente por variante: si cambias dos, no sabrás cuál arregló (o rompió) el chiste.', 'Si el desvío es débil, pregúntate qué suposición alternativa podría tener el público en ese punto.'],
      criterios: ['¿Los seis componentes están identificados en cada chiste?', '¿Cada variante modifica solo la pieza débil?', '¿Al menos una variante supera al original en voz alta?'] },

    { id: 'm15-beat', titulo: 'B · La palabra sobre el pulso',
      objetivo: 'Reescribir remates para que la palabra clave caiga en el tiempo fuerte del ritmo del habla.',
      duracion: '15–20 min',
      consigna: `<p>Toma cinco remates tuyos. Para cada uno: 1) márcalo en voz alta golpeando la mesa en cada tiempo fuerte (o usa un metrónomo a 90–95 bpm, el pulso conversacional); 2) identifica en qué posición queda la palabra clave; 3) si no cae en un tiempo fuerte o no es la última palabra, reescríbelo. Prueba las dos versiones en voz alta tres veces cada una.</p>`,
      fields: [
        { key: 'remates', label: 'Los cinco remates (versión original)', ph: 'Uno por línea…', tall: true },
        { key: 'marcado', label: 'Dónde cae la palabra clave (y qué falla)', ph: 'Remate 1: cae en sílaba débil…', tall: true },
        { key: 'nueva', label: 'Las cinco versiones reescritas', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Original: «Y entonces me dijo que la reunión era muy importante… como para cancelarla dos veces.»\nProblema: «cancelarla» cae en tiempo débil y quedan tres palabras después.\nReescritura: «La reunión era tan importante que la cancelaron. Dos veces.» — la palabra clave («dos veces») es el final del pulso.' }],
      consejos: ['El pulso conversacional ronda los 90 bpm: más rápido es un rant, más lento es un documental.', 'Si necesitas «dos veces» como golpe final, no lo digas antes: el número al final es el golpe.'],
      criterios: ['¿La palabra clave es la última palabra de cada remate reescrito?', '¿Cada versión reescrita es más corta que la original?', '¿Leíste cada versión tres veces en voz alta (no solo la miraste)?'] },

    { id: 'm15-tres', titulo: 'C · Fábrica de ternarios',
      objetivo: 'Construir cinco reglas de tres correctas sobre un mismo tema, con el tercer elemento siempre más corto.',
      duracion: '10–15 min',
      consigna: `<p>Elige un tema tuyo (un trabajo, un familiar, una afición). Escribe cinco ternarios: los dos primeros elementos confirman un patrón, el tercero lo rompe. Restricciones: el tercer elemento debe ser el más corto de los tres, y los dos primeros deben ser aburridamente creíbles. Luego invierte: busca un ternario fallido tuyo antiguo y diagnostica cuál de los tres errores estructurales tenía.</p>`,
      fields: [
        { key: 'tema', label: 'El tema elegido', ph: '' },
        { key: 'ternarios', label: 'Los cinco ternarios', ph: '1) …, …, y …', tall: true },
        { key: 'diagnostico', label: 'Un ternario antiguo fallido y su diagnóstico', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tema: mi gym.\n«En mi gym hay tres tipos de gente: la que entrena, la que se filma entrenando, y yo, que evalúo la música.»\nLos dos primeros confirman el patrón (gente que hace algo), el tercero rompe y es el más corto.' }],
      consejos: ['Escribe diez ternarios para quedarte con cinco: la descarte es parte del ejercicio.', 'Si el tercero necesita explicación, no rompe: interrumpe.'],
      criterios: ['¿El tercer elemento es siempre el más corto?', '¿Los dos primeros confirman el patrón sin ser graciosos todavía?', '¿El diagnóstico del ternario antiguo nombra uno de los tres errores estructurales?'] },

    { id: 'm15-dieta', titulo: 'D · La dieta del chiste',
      objetivo: 'Reducir tres chistes en al menos un 30 % de palabras sin perder un solo dato necesario.',
      duracion: '15–20 min',
      consigna: `<p>Elige tres chistes tuyos de más de 40 palabras. Cuenta las palabras exactas y anota el número. Recorta: conectores de arranque, contexto superfluo, palabras después de la clave. Vuelve a contar. La meta: 30 % menos de palabras, cero datos necesarios perdidos. Por último, lee las dos versiones en voz alta con metrónomo y marca qué versión aterriza mejor.</p>`,
      fields: [
        { key: 'o1', label: 'Chiste 1 · original (con conteo de palabras)', ph: 'Original: XX palabras…', tall: true },
        { key: 'r1', label: 'Chiste 1 · recortado (con conteo)', ph: '', tall: true },
        { key: 'o2', label: 'Chiste 2 · original y recortado', ph: '', tall: true },
        { key: 'o3', label: 'Chiste 3 · original y recortado', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Original (48 palabras): «El otro día, o sea, el jueves, fui con mi hermana a un restaurante que nos habían recomendado y resulta que…»\nRecortado (29 palabras): «Fuimos al restaurante recomendado. El camarero nos reconoció de la última crítica que dejamos.»' }],
      consejos: ['Cuenta palabras reales, no a ojo: el número es el que te obliga a decidir.', 'El contexto mínimo legible son tres datos: quién, dónde, qué raro pasó.'],
      criterios: ['¿Lograste al menos un 30 % de reducción en los tres?', '¿Ningún dato necesario desapareció?', '¿La versión corta aterriza mejor en voz alta? Si no, ¿qué dato perdiste?'] }
  ],
  resultado: 'Tres chistes desglosados por componentes con su pieza débil operada, cinco remates reescritos con la palabra clave sobre el pulso, cinco ternarios correctos y tres chistes reducidos en un 30 %. Más un hábito: leer todo remate nuevo en voz alta con pulso antes de darlo por escrito.'
},

{
  id: 'm16',
  slug: 'voz-cuerpo-silencio',
  num: '16',
  titulo: 'Voz, cuerpo y silencio: la interpretación avanzada',
  sub: 'El principiante se mueve para llenar; el avanzado se mueve para narrar. Este módulo entrena lo que la sala ve y oye antes de entender.',
  objetivo: 'Dominar las tres capas no verbales de la interpretación: el cuerpo que narra antes de hablar, la voz como instrumento (ritmo, tensión, sinceridad) y el silencio como réplica con la que se dirigen la risa diferida y la chuta emocional. Complementa el módulo 09: allí se introduce el texto; aquí se puliría el instrumento.',
  comoUsarlo: 'Necesitas un teléfono con grabadora y un espacio donde hacer ruido. Cada ejercicio alterna escritura y registro en vídeo o audio: la regla es no juzgar nada hasta haberlo visto grabado. Trabájalo con un bit que ya funcione: nunca estrenes técnica nueva con material nuevo.',
  secciones: [
    { t: 'El cuerpo cómico: hacer reír antes de hablar', h: `
      <p>Standup France lo formula como diagnóstico: <strong>«el comediante principiante se mueve para llenar; el avanzado se mueve para contar»</strong>. El movimiento nervioso (pesarse de un pie a otro, gesticular sin referencia, recorrer el escenario) gasta la atención de la sala sin añadirla nada. El movimiento narrativo ocupa su lugar: cada desplazamiento o gesto abre un capítulo, sitúa una escena o encarna un personaje.</p>
      <p>Herramientas de cuerpo narrativo:</p>
      <ul class="compact">
        <li><strong>Los tres puntos del escenario:</strong> asigna zonas (casa, trabajo, «y aquí estoy yo ahora»). Volver a una zona reactiva la escena entera en la memoria de la sala.</li>
        <li><strong>El cuerpo del personaje:</strong> en los act-outs, cambia el eje de hombros o el nivel de mirada, no solo la voz. El cuerpo delata al personaje antes que la imitación.</li>
        <li><strong>La quietud como remate:</strong> congelarse en el momento del remate enfoca toda la atención en la palabra. El movimiento después del remate lo deshace.</li>
      </ul>
      <p>La gracia puede nacer del cuerpo incluso antes de la primera frase: una postura absurda sostenida con seriedad instala una expectativa que la primera frase cobra.</p>` },
    { t: 'La voz como arma oculta', h: `
      <p>La voz tiene cuatro palancas y casi todos los principiantes solo usan una (el volumen): <strong>ritmo, música, tensión y sinceridad</strong>.</p>
      <ul class="compact">
        <li><strong>Ritmo:</strong> la velocidad con la que encadenas frases. Cambiar de ritmo marca fronteras de escena: rápido para la escalada, lento para el dato que importa.</li>
        <li><strong>Música:</strong> la melodía de tus frases. El mismo texto con entonación de noticia trágica o de anuncio de televenta son dos chistes distintos.</li>
        <li><strong>Tensión:</strong> la voz que se aprieta comunica incomodidad real: es el motor del humor de incomodidad. La voz relajada en un tema tenso crea la distancia cómica.</li>
        <li><strong>Sinceridad:</strong> el registro de conversación real. Es la voz por defecto del monólogo: si todo el rato «haces comedia», la sala descansa cuando dejas de hacerlo.</li>
      </ul>
      <p>La herramienta de diagnóstico más barata y más eficaz: <strong>grábate contando una historia simple</strong> (qué hiciste hoy) sin intentar ser gracioso. Escucha el resultado tres veces: una solo por el ritmo, una por la melodía, una por la sinceridad. Tu voz natural es mejor material de trabajo que tu «voz de escenario»: la escena se construye desviándose de ella en momentos concretos, no viviendo en la desviación.</p>` },
    { t: 'Gestionar el silencio: pausa, respiración y risa diferida', h: `
      <p>El silencio no es ausencia de texto: es una réplica que diriges tú. Tres silencios distintos, tres funciones distintas (el módulo 09 los presenta; aquí se entrenan):</p>
      <ol class="compact">
        <li><strong>La pausa de instalación:</strong> un segundo antes de la premisa. Da a la sala tiempo de «entrar» y a ti tiempo de respirar. Su duración se siente eterna en el escenario y es invisible para la sala.</li>
        <li><strong>La risa diferida:</strong> la segunda de silencio entre el remate y la comprensión. Algunos chistes no funcionan si el público entiende demasiado rápido: el remate llega, la sala procesa, y la risa estalla un beat después. No rellenes ese silencio: es parte del chiste.</li>
        <li><strong>El silencio de gestión:</strong> cuando la sala ríe, no sigas hablando. Cuanta más risa, más silencio antes de continuar. Hablar sobre la risa la corta; esperarla la respeta y te da el control.</li>
      </ol>
      <p>La respiración es el reloj de todo esto: la mayoría de los «rehenes de ritmo» (hablar rápido, no parar) son falta de aire planificado. Marca en tu texto dónde respirar igual que marcarías dónde hay un remate.</p>` },
    { t: 'La chuta emocional: terminar en resonancia', h: `
      <p>La chuta emocional es el final que no busca la risa: busca <strong>el silencio cargado</strong>. Después del último remate, una frase breve y verdadera deja a la sala en una emoción con nombre (ternura, melancolía, complicidad) y esa emoción es lo que se llevan a casa. Es lo que separa un buen set de un buen show.</p>
      <p>Reglas de construcción:</p>
      <ul class="compact">
        <li><strong>Último lugar, no último chiste:</strong> la frase emocional va después del remate más fuerte, no en su lugar. Primero la descarga, luego la resonancia.</li>
        <li><strong>Máximo dos frases:</strong> a partir de la tercera ya es un discurso. Una sola frase verdadera pesa más.</li>
        <li><strong>Del mismo tema del set:</strong> la chuta emocional reencuadra el material que la sala acaba de reír, no abre un tema nuevo.</li>
        <li><strong>Sin pedir nada:</strong> no es una moraleja ni un aplauso pedido. Es una verdad dicha al pasar.</li>
      </ul>` },
    { t: 'El micrófono, el pie y el escenario', h: `
      <p>La logística escénica que el curso de Pugliese y D'Agostino dedica a una clase entera, porque los desastres técnicos cuestan más risas que los chistes malos. Tres operaciones, ensayadas antes de necesitarlas:</p>
      <ul class="compact">
        <li><strong>Sacar el micrófono del pie</strong> es el primer gesto que ve la sala. Ensáyalo: una mano firme, sin mirar el mic, mientras dices tu primera frase. El gesto torpe se ve desde la última fila y contagia nervio.</li>
        <li><strong>La distancia al mic:</strong> puño + muñeca entre la rejilla y tu boca. Más cerca satura; más lejos te obliga a gritar y pierdes matices. Cuando gires la cabeza para un act-out, gira con el mic: el volumen del personaje no debe depender de dónde miras.</li>
        <li><strong>El pie y el cable:</strong> ocupa tu espacio en los primeros segundos (dónde está el pie, por dónde baja el cable). Decidirlo antes de la primera frase libera la cabeza para el texto; descubrirlo en pleno bit produce mudanzas incómodas y chistes pisados.</li>
      </ul>
      <p>Y la regla general: cada sala es distinta (altura del mic, sonido, monitores). Antes de tu turno, mira cómo suenan los demás y ajusta tu distancia mental. Preguntar al técnico nunca resta profesionalidad (módulo 14: etiqueta del circuito).</p>` },
    { t: 'Autoficción y cuarta pared: tú eres el personaje', h: `
      <p>El stand-up no representa a un personaje: <strong>exhibe una versión acentuada de ti</strong>. Eso es la autoficción: tu vida real, ordenada con criterio dramático. De ahí salen dos herramientas de interpretación avanzada:</p>
      <ul class="compact">
        <li><strong>Actuar la actitud, no la emoción:</strong> no "pongas tristeza": adopta la actitud del personaje que tú eres en el bit (el que siempre paga, el que no se entera, el experto de nada). La actitud dirige el cuerpo y la voz sin que tengas que pensar en ellos.</li>
        <li><strong>Romper la cuarta pared con intención:</strong> mirar al público de frente, señalar el propio chiste, comentar la sala en directo. La rotura funciona cuando es deliberada y escasa: un guiño por bit. Si rompes la pared constantemente, no hay pared y por tanto no hay rotura.</li>
      </ul>
      <p>Y la regla que lo ordena todo: <strong>tú ya eres una incongruencia</strong>. Tu cuerpo, tu voz y tu tema no encajan del todo (y esa es la gracia). La interpretación no consiste en esconderlo: consiste en dirigirlo.</p>` }
  ],

  ejercicios: [
    { id: 'm16-cuerpo', titulo: 'A · Los tres puntos del escenario',
      objetivo: 'Convertir un bit existente en bit corporativo: zonas escénicas, cuerpo de personaje y quietud en los remates.',
      duracion: '30–40 min',
      consigna: `<p>Elige un bit tuyo con al menos dos escenas. 1) Asigna una zona del escenario a cada escena y ensaya los desplazamientos. 2) En cada act-out, decide un cambio físico (hombros, nivel de mirada, manos), no solo de voz. 3) Congélate un segundo en cada remate. Grábate en vídeo una vez por semana durante tres semanas y compara el movimiento: cuenta cuántos movimientos nerviosos (sin función narrativa) sobreviven.</p>`,
      fields: [
        { key: 'zonas', label: 'Bit elegido · zonas escénicas asignadas', ph: 'Zona izquierda: … / centro: … / derecha: …', tall: true },
        { key: 'cuerpo', label: 'Cambio físico de cada act-out', ph: '', tall: true },
        { key: 'seguimiento', label: 'Semana 1 / 2 / 3 · movimientos nerviosos detectados', ph: 'Semana 1: … movimientos (cuáles)…', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Bit: mi madre y el WhatsApp. Zona izquierda: ella (hombros caídos, teléfono a 20 cm de la cara). Centro: yo narrador. Derecha: la sala familiar en Navidad.\nAct-out: hombros caídos + mirada al suelo con el brazo en alto (el emoji de la risa que ella envía en físico).' }],
      consejos: ['Si un movimiento no abre escena, sitúa personaje o remata un chiste, es nervioso: elimínalo.', 'La cámara no miente: mira el vídeo una vez a velocidad normal y otra en silencio (solo verás el cuerpo).'],
      criterios: ['¿Cada zona corresponde a una escena estable del bit?', '¿Cada act-out tiene un cambio físico definido por escrito?', '¿Los movimientos nerviosos disminuyen entre la semana 1 y la 3?'] },

    { id: 'm16-grabacion', titulo: 'B · La historia de hoy, a las cuatro palancas',
      objetivo: 'Diagnosticar la voz propia con una grabación diaria y controlar las cuatro palancas (ritmo, música, tensión, sinceridad).',
      duracion: '10–15 min diarios, 5 días',
      consigna: `<p>Cinco días seguidos, grábate contando en 2 minutos la historia más simple posible de tu día (sin intentar ser gracioso). Cada día escucha la grabación tres veces con una sola palanca por pasada: ritmo (¿dónde te aceleras?), música (¿dónde tu melodía contradice el contenido?), tensión (¿dónde te aprietas?) y sinceridad (¿dónde «haces comedia» y dejas de hablar?). Anota el hallazgo del día.</p>`,
      fields: [
        { key: 'd1', label: 'Día 1 · ritmo', ph: 'Qué grabé / dónde me acelero…', tall: true },
        { key: 'd2', label: 'Día 2 · música', ph: '', tall: true },
        { key: 'd3', label: 'Día 3 · tensión', ph: '', tall: true },
        { key: 'd4', label: 'Día 4 · sinceridad', ph: '', tall: true },
        { key: 'd5', label: 'Día 5 · síntesis (mi voz por defecto)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Día 4 (sinceridad): cuando cuento que dormí mal, subo el tono y sonrío en la grabación: estoy «representando cansancio» en vez de decirlo. Con la misma frase en registro plano suena a verdad… y es más graciosa, porque el cansancio real ya es cómico.' }],
      consejos: ['Nada de guion: cuenta de memoria y en presente, como se lo contarías a un amigo.', 'Guarda las grabaciones: la comparación del día 1 con el día 5 es la prueba real de progreso.'],
      criterios: ['¿Cinco días con grabación y tres escuchas cada uno?', '¿Cada día tiene un hallazgo concreto (con minuto de la grabación, si puede ser)?', '¿El día 5 define tu voz por defecto en una frase?'] },

    { id: 'm16-silencios', titulo: 'C · Partitura de silencios',
      objetivo: 'Escribir sobre el papel las pausas de un bit: instalación, risa diferida y gestión de risa.',
      duracion: '20–30 min',
      consigna: `<p>Toma un bit que funcione y conviértelo en partitura: marca con barras verticales | cada pausa, escribe su tipo (instalación / diferida / gestión) y su duración estimada (1 s, 2 s, «hasta que la risa baje»). Marca también con un símbolo los sitios donde respiras. Ensaya la partitura tres veces y ajusta: casi siempre las pausas escritas necesitan ser un 50 % más largas de lo que te parece natural.</p>`,
      fields: [
        { key: 'partitura', label: 'El bit con su partitura', ph: 'Frase | (instalación, 1 s) frase | frase… (RISA) [esperar] …', tall: true },
        { key: 'respiraciones', label: 'Marcas de respiración', ph: '', tall: true },
        { key: 'ajustes', label: 'Qué ajusté tras ensayar (y por qué)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '«Mi padre me enseñó a nadar | (instalación, 1 s) tirándome del barco. | Ese fue el tutorial entero. | (diferida, 2 s) Aprendí a nadar | (gestión: hasta que baje) y a no confiar en la pédagogía familiar.»\nRespiración marcada antes de «Aprendí», porque la frase final necesita aire para salir lenta.' }],
      consejos: ['El silencio es una decisión escrita, no un accidente de nervios: si no está en la partitura, no existe.', 'Si una risa diferida no funciona, no la recortes: comprueba si el remate llegó demasiado rápido para empezar.'],
      criterios: ['¿Las pausas tienen tipo y duración (no solo barras)?', '¿Hay respiraciones marcadas antes de las frases largas?', '¿Ensayaste la partitura tres veces y anotaste los ajustes?'] },

    { id: 'm16-autoficcion', titulo: 'D · Autoficción y cuarta pared',
      objetivo: 'Definir la actitud de tu personaje real y escribir dos roturas de cuarta pared con intención.',
      duracion: '25–35 min',
      consigna: `<p>Elige un bit tuyo que ya funcione. Primero, nombra tu actitud dominante en ese bit (una sola: el que paga, el que no se entera, el experto accident…) y qué hace tu cuerpo y tu voz cuando la actitud manda (módulo 16: cuerpo y voz). Después escribe dos roturas de cuarta pared con sitio y hora exactos: qué dices mirando al público y en qué minuto del bit. Graba el bit con las dos roturas y decide si se quedan, se mueven o se quitan.</p>`,
      fields: [
        { key: 'actitud', label: 'Mi actitud dominante en el bit (y cómo la llevan cuerpo y voz)', ph: '', tall: true },
        { key: 'roturas', label: 'Las dos roturas de cuarta pared (qué dices y en qué minuto)', ph: '', tall: true },
        { key: 'prueba', label: 'Resultado de la grabación: se quedan, se mueven o se quitan', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Bit: el del gimnasio y la racha de 3 visitas.\nActitud: el alumno modelo que presume de lo mínimo. Cuerpo: pecho fuera, pasos cortos de victoria. Voz: anuncios de supermercado.\nRoturas: 1) minuto 0:40 — mirada directa: «sí, esta racha también va a acabar, aguantad». 2) minuto 1:30 — señalar el propio chiste: «ese remate lleva tres años en el gimnasio conmigo».\nPrueba: la 1 se queda (la sala rió antes del remate); la 2 se quita (avisaba del golpe, lo desactivaba).' }],
      consejos: ['Una rotura por bit, máximo dos: la escasez es el efecto.', 'La actitud debe salir sola del cuerpo: si tienes que pensarla en escena, el bit no está montado.'],
      criterios: ['¿La actitud es una sola y describle en una palabra o dos?', '¿Cada rotura tiene minuto, frase y veredicto tras la grabación?'] }
  ],

  resultado: 'Un bit convertido en bit corporativo con zonas escénicas y seguimiento de tres semanas, cinco grabaciones con diagnóstico por palancas y una definición de tu voz por defecto, y un bit con partitura de silencios ensayada. Más una destreza: distinguir movimiento narrativo de movimiento nervioso, en tu propio vídeo.'
},

{
  id: 'm17',
  slug: 'vivir-del-standup',
  num: '17',
  titulo: 'Vivir del stand-up: MC, eventos y producción',
  sub: 'Del open mic gratuito al show propio: la segunda mitad del oficio no es escrita, se gestiona.',
  objetivo: 'Aprender la parte profesional que ningún módulo anterior cubre: presentar shows como MC, improvisar con el público con seguridad, adaptar el material a eventos sociales y empresariales, y producir tu propio unipersonal con presupuesto y contratos.',
  comoUsarlo: 'Este módulo se trabaja cuando ya tienes 15 minutos que funcionan con regularidad (módulos 10 y 14). No lo adelantes: la escena profesional premia la paciencia y castiga el material a medio hornear. Los ejercicios producen documentos reutilizables: guárdalos en el cuaderno.',
  secciones: [
    { t: 'El mapa profesional: del mic al pago', h: `
      <p>El circuito tiene una progresión relativamente estable, y conocerla evita dos errores simétricos: saltarse etapas y quedarse estancado en una. Kristof Micholt, en el <em>Manual de Stand Up II</em>, la organiza en niveles:</p>
      <ol class="compact">
        <li><strong>Open mic:</strong> sin pago. Tu única meta es tiempo de escena y material verificado (módulo 14).</li>
        <li><strong>Invitado de 5–10 minutos:</strong> pequeño pago o gastos. La sala ya no es de cómicos: tu material debe funcionar para público general.</li>
        <li><strong>Spot de 15–20 minutos:</strong> pago regular. Aquí importa la fiabilidad: el organizador compra tu capacidad de sostener 20 minutos sin caída.</li>
        <li><strong>MC residente:</strong> trabajo estable. No brillas: haces brillar (siguiente sección).</li>
        <li><strong>Unipersonal propio:</strong> un show de una hora que tú produces, vendes y sostienes (última sección).</li>
      </ol>
      <p>La regla práctica de Micholt: no subas de nivel con material nuevo, sube con material verificado. Cada nivel exige menos experimentación y más consistencia.</p>` },
    { t: 'El MC: hacer brillar, no brillar', h: `
      <p>El rol de maestro de ceremonias es el empleo más común del stand-up profesional y el peor comprendido. Standup France lo resume: <strong>«el MC no está para brillar, está para hacer brillar»</strong>. Tu materia prima no son tus chistes: son las transiciones, la energía de la sala y la entrada de cada cómico.</p>
      <ul class="compact">
        <li><strong>La introducción:</strong> nunca leas el currículo. Una frase que sitúe al cómico y una que cree expectativa («lo que va a contar le pasó de verdad, y él lo sabe»). Pregunta a cada cómico cómo quiere ser presentado.</li>
        <li><strong>La recogida de la sala:</strong> después de cada actuación, un gesto breve de gratitud que devuelva la energía al público antes del siguiente nombre.</li>
        <li><strong>El material propio del MC:</strong> chistes cortos de contexto (la sala, el orden, la noche), nunca tu material más personal ni tu set más oscuro. El MC es la voz de la noche, no de su catálogo.</li>
        <li><strong>La gestión del retraso y del desastre:</strong> el MC absorbe los imprevistos (micrófono roto, cómico que no llega) para que el show parezca diseñado así.</li>
      </ul>` },
    { t: 'Improvisar con el público: interacción segura', h: `
      <p>En los shows profesionales, la interacción con el público es una parte programada del show, no un accidente. Micholt dedica un bloque entero a entrenarla. Las reglas de seguridad:</p>
      <ul class="compact">
        <li><strong>Preguntas de respuesta corta:</strong> «¿a qué te dedicas?» es un pozo; «¿trabajo o estudios?» es una moneda. Cuanto más corta la respuesta esperada, más control conservas.</li>
        <li><strong>Nunca dos la conversación al mismo detalle:</strong> si el espectador dice algo gracioso, suya es la risa y tuya la tarea: recoges y vuelves al show con una frase puente.</li>
        <li><strong>El blanco siempre disponible:</strong> la interacción es con alguien que vino a un show: puede jugar. Pero si una respuesta delata incomodidad real, cierra con generosidad y cambia de objetivo.</li>
        <li><strong>Plan B escrito:</strong> para cada pregunta que haces, ten una reacción preparada a las tres respuestas posibles: la graciosa, la aburrida y la hostil. Sin plan B, la interacción es una apuesta; con plan B, es material.</li>
      </ul>
      <p>El error del principiante es creer que la interacción es «no tener material preparado». Es lo contrario: es tener preparado todo excepto la respuesta del espectador.</p>` },
    { t: 'Eventos sociales y empresariales: adaptar el material', h: `
      <p>Los eventos (bodas, cenas de empresa, congresos) pagan mejor y exigen más adaptación. El material no se cambia: se viste. Protocolo de adaptación:</p>
      <ol class="compact">
        <li><strong>Inventario previo:</strong> pregunta quién contrata, quiénes son y qué NO se puede tocar. Un chiste que funciona en un club puede costar un contrato en una empresa; el organizador te lo dirá si le preguntas, y no te lo perdonará si no.</li>
        <li><strong>El blanco del evento:</strong> en una boda ríete de los novios (con cariño y desde el privilegio de haber sido invitado), de ti mismo y de la institución del matrimonio. Nunca de un invitado que no pidió protagonismo.</li>
        <li><strong>La versión limpia del chiste:</strong> casi todo tu material tiene una versión sin malas palabras que conserva el mecanismo. Practícala por separado: no es tu set normal hablando bajito.</li>
        <li><strong>La salida por la derecha:</strong> cierra los eventos con el remate más seguro de tu catálogo, no con el más valiente. El recuerdo del evento es el último minuto.</li>
      </ol>` },
    { t: 'Producir tu unipersonal: sala, presupuesto y contratos', h: `
      <p>El unipersonal es el primer producto que vendes como marca completa: una hora, un título, una sala. Micholt y las guías de negociación de Standup France coinciden en el orden de las decisiones:</p>
      <ul class="compact">
        <li><strong>El material primero:</strong> una hora verificada (módulo 10) antes que cualquier alquiler. Un show propio con 35 minutos reales es una deuda con el público.</li>
        <li><strong>La sala al revés:</strong> elige la sala por capacidad que puedas llenar, no por prestigio. 40 espectadores en una sala de 40 es un éxito; 40 en una de 200 es una imagen de fracaso con butacas.</li>
        <li><strong>El presupuesto honesto:</strong> alquiler, técnico, promoción, cachets de invitados. Restar antes de fijar el precio de la entrada. El escenario de un unipersonal con pérdidas es el mismo, pero la carrera es más corta.</li>
        <li><strong>El contrato por escrito:</strong> con salas y con productores: fecha, duración, cachet, quién aporta qué (sonido, taquilla, promoción) y qué pasa si se cancela. Standup France insiste: la negociación de cachets se aprende por escrito, no por confianza. Lo que no está en el contrato es una conversación, y las conversaciones se olvidan.</li>
        <li><strong>El título como promesa:</strong> el título del show promete una experiencia. «Una hora sobre [tu tema] y por qué no pude dejarlo» vende mejor que tu nombre (que todavía no es la marca).</li>
      </ul>` }
  ],
  ejercicios: [
    { id: 'm17-mc', titulo: 'A · El kit del MC',
      objetivo: 'Preparar un kit de presentación y transiciones reutilizable para presentar un show real o simulado.',
      duracion: '30–40 min',
      consigna: `<p>Imagina un show con cinco cómicos ficticios (o reales, si vas a presentar uno). Para cada uno escribe: la introducción de dos frases (situar + crear expectativa) y la transición de salida tras su actuación. Añade tres chistes de contexto genérico (la sala, la noche, el orden) y dos protocolos de desastre escritos (micrófono roto, hueco de cinco minutos por ausencia). Lee el kit entero en voz alta cronometrando: no debe pasar de 4 minutos.</p>`,
      fields: [
        { key: 'intros', label: 'Las cinco introducciones', ph: 'Cómic 1: … / Cómic 2: …', tall: true },
        { key: 'transiciones', label: 'Las cinco transiciones de salida', ph: '', tall: true },
        { key: 'contexto', label: 'Tres chistes de contexto', ph: '', tall: true },
        { key: 'desastres', label: 'Dos protocolos de desastre', ph: 'Si el micro se rompe: …', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Introducción: «El próximo ha jurado que todo lo que va a contar es verdad, y su abogado le ha pedido que aclare que no.» Transición de salida: «¡[Nombre]! Ahora sabeis por qué le llamamos el cerrajero: se lleva la llave de todo.»' }],
      consejos: ['La introducción nunca cuenta el chiste del otro: sitúa, no resume.', 'Cronometra el kit entero: el MC que ocupa 8 minutos está robando el show.'],
      criterios: ['¿Cada introducción tiene dos frases (situar + expectativa) y no resume el material?', '¿Los protocolos de desastre son operativos (frases exactas, no intenciones)?', '¿El kit entero cabe en 4 minutos?'] },

    { id: 'm17-publico', titulo: 'B · Interacción con plan B',
      objetivo: 'Diseñar un protocolo de interacción completo: preguntas, respuestas preparadas y salidas.',
      duracion: '20–30 min',
      consigna: `<p>Elige tres preguntas de interacción de respuesta corta. Para cada una, escribe el plan B triple: tu reacción si la respuesta es graciosa (recoges y vuelves), si es aburrida (segunda pregunta de rescate) y si es hostil (salida con generosidad). Después practica con un ser humano real (familia, amigo) que responda al azar, y anota qué versión del plan B usaste y si funcionó.</p>`,
      fields: [
        { key: 'p1', label: 'Pregunta 1 · plan B triple', ph: 'Graciosa: … / Aburrida: … / Hostil: …', tall: true },
        { key: 'p2', label: 'Pregunta 2 · plan B triple', ph: '', tall: true },
        { key: 'p3', label: 'Pregunta 3 · plan B triple', ph: '', tall: true },
        { key: 'practica', label: 'Práctica real · qué usaste y qué funcionó', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Pregunta: «¿Cuántos años lleváis casados? »\nGraciosa («demasiados»): «Esa respuesta la prepago el anterior espectador. [Vuelta al show]».\nAburrida («cinco»): «¿Cinco? ¿Y qué tal el sexto sentimiento, el de la Hipoteca?» (rescate).\nHostil («por qué te importa»): «Porque soy el único de la sala que no puede consultar el móvil. Un aplauso para la pareja valiente.» (salida).' }],
      consejos: ['La salida hostil premia al espectador, no te venga: la sala recuerda cómo dejaste a la gente.', 'Practica con alguien que no sepa tus planes: la utilidad del plan B se mide con respuestas reales.'],
      criterios: ['¿Las tres preguntas esperan respuesta corta?', '¿Cada plan B tiene las tres variantes por escrito (frases, no ideas)?', '¿La práctica real está anotada con resultado?'] },

    { id: 'm17-evento', titulo: 'C · La versión del evento',
      objetivo: 'Adaptar tres chistes del catálogo a un evento concreto sin vaciarlos de gracia.',
      duracion: '25–35 min',
      consigna: `<p>Elige un evento tipo (boda, cena de empresa, cumpleaños de 50). Escribe el inventario previo (quién contrata, quiénes son, qué no se toca). Después elige tres chistes tuyos y produce para cada uno: la versión limpia (misma mecánica, registro adaptable), la conexión local (un detalle del evento que lo ancle a la sala) y la decisión de blanco (de quién me río y por qué está en escena). Cierra con la «salida por la derecha»: qué remate de tu catálogo cierra el evento.</p>`,
      fields: [
        { key: 'inventario', label: 'Inventario previo del evento', ph: 'Contrata: … / Público: … / No se toca: …', tall: true },
        { key: 'adaptaciones', label: 'Los tres chistes adaptados', ph: 'Chiste 1: versión limpia / conexión local / blanco…', tall: true },
        { key: 'salida', label: 'La salida por la derecha', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Evento: cena de empresa de una asesoría fiscal.\nChiste original: sobre la declaración de la renta y el miedo ancestral a Hacienda.\nVersión limpia: sin la palabrota del final (el mecanismo es la resignación, no la palabra).\nConexión local: «trabajo en el único sector donde decir "es para ti, no para mí" es una estrategia fiscal».\nBlanco: Hacienda (poder) y yo mismo (implicado). Nunca el jefe que contrató.' }],
      consejos: ['La versión limpia se escribe completa y se practica sola: no es tu set normal con filtro en vivo.', 'Si un chiste necesita el inventario para decidir si se puede contar, es candidato a no contarse.'],
      criterios: ['¿El inventario previo nombra al menos dos temas prohibidos reales?', '¿Cada adaptación conserva el mecanismo (no solo cambia palabras)?', '¿El blanco de cada chiste está justificado en una frase?'] },

    { id: 'm17-produccion', titulo: 'D · El dossier de tu unipersonal',
      objetivo: 'Producir el documento de planificación completo de un show de una hora: material, sala, presupuesto, título y contrato.',
      duracion: '45–60 min',
      consigna: `<p>Escribe el dossier de tu primer (o próximo) unipersonal: 1) el inventario honesto de material verificado que tienes (minutos reales, no minutos con suerte) y qué falta; 2) la sala: capacidad realista que puedes llenar y su coste de alquiler; 3) el presupuesto con líneas (alquiler, técnico, promoción, invitados) y el precio de entrada que lo cubre con 60 % de ocupación; 4) tres títulos candidatos con la promesa de cada uno; 5) los cinco puntos que debe fijar tu contrato con la sala (fecha, duración, cachet, aportaciones, cancelación).</p>`,
      fields: [
        { key: 'material', label: 'Inventario de material verificado (y faltante)', ph: 'Verificados: XX min / Falta: XX min sobre…', tall: true },
        { key: 'sala', label: 'La sala y su capacidad realista', ph: '', tall: true },
        { key: 'presupuesto', label: 'Presupuesto y precio de entrada', ph: '', tall: true },
        { key: 'titulos', label: 'Tres títulos con su promesa', ph: '', tall: true },
        { key: 'contrato', label: 'Los cinco puntos del contrato', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Material: 34 min verificados (bits m04, m05) + 12 min en pruebas = falta una hora; plan: 2 meses de mics a 4 por semana.\nSala: 45 butacas, 120 €/noche.\nPresupuesto: 120 alquiler + 60 técnico + 80 promoción = 260 € → entrada a 10 € con 60 % de ocupación cubre y deja margen para invitados.' }],
      consejos: ['El presupuesto se hace antes del entusiasmo, no después: es lo que separa un show de un capricho.', 'Rehaz el dossier cada tres meses: el material crece y la sala correcta cambia con él.'],
      criterios: ['¿El inventario distingue minutos verificados de minutos en pruebas?', '¿El precio de entrada cubre el presupuesto con un 60 % de ocupación (número, no esperanza)?', '¿Los cinco puntos del contrato están en una lista cerrada y firmable?'] },

    { id: 'm17-pitch', titulo: 'E · El pitch de tu humor',
      objetivo: 'Resumir tu humor en tres formatos (ejercicios «résumer son spectacle», «résumez votre humour» y «le pitch version twitter» de Standup France): una frase, 30 segundos y un tuit.',
      duracion: '15–20 min',
      consigna: `<p>El pitch no vende el show: orienta al que escucha (un productor, un programa, una sala) sobre qué va a ver. Escribe tu humor en tres formatos. 1) La frase (una línea, sin nombres de cómicos ajenos): «Hago stand-up sobre… con una mirada…». 2) Los 30 segundos (40–60 palabras): qué temas, qué actitud, qué el espectador se lleva. 3) El tuit (280 caracteres): la versión con un chiste tuyo dentro, no una descripción de chistes. Prueba de fuego: díselo a alguien que nunca te ha visto y pídele que resuma qué hace tu humor; si su resumen se parece al tuyo, funciona.</p>`,
      fields: [
        { key: 'frase', label: 'La frase (una línea)', ph: 'Hago stand-up sobre… con una mirada…', tall: true },
        { key: 'treinta', label: 'Los 30 segundos (40–60 palabras)', ph: '', tall: true },
        { key: 'tuit', label: 'El tuit (280 caracteres, con un chiste dentro)', ph: '', tall: true },
        { key: 'prueba', label: 'La prueba: qué respondió alguien que no te ha visto', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Frase: «Hago stand-up sobre la burocracia emocional: todo lo que gestionamos mal, con acta firmada».\n30 segundos: «Cuento mi vida como si fuera un trámite: la mudanza con acta, el luto con formulario, la familia con comisión mixta. Humor de gestión: torpe, documentado y con incidencias. Sales pensando que tu desorden doméstico, al menos, no tiene expediente».\nTuit: «Mi gimnasio me cobra por no ir. Es el único sitio donde mi inactividad genera facturas. El ayuntamiento lo intenta, pero aún no le sale el papeleo. Stand-up sobre la burocracia emocional, viernes, 19:00».\nPrueba: respondió «lo de los papeles y las emociones» — el núcleo aguantó.' }],
      consejos: ['Prohibido citar cómicos ajenos en el pitch («es como X pero…»): describe TU territorio, no una comparación de mercado.', 'Los tres formatos deben decir lo mismo con distinta longitud: si el tuit contradice a la frase, el pitch está roto.'],
      criterios: ['¿Los tres formatos son coherentes entre sí?', '¿El tuit contiene un chiste real, no una descripción?', '¿La prueba con terceros confirma que el núcleo llega?'] }
  ],
  resultado: 'Un kit de MC completo y cronometrado, un protocolo de interacción con plan B probado con personas reales, tres chistes adaptados a un evento con blanco justificado, el dossier completo de un unipersonal (material, sala, presupuesto, título y contrato) y el pitch de tu humor en tres formatos. Más un cambio de criterio: el nivel profesional se sube con material verificado, no con material nuevo.'
}
);
