/* ============================================================
   DATOS PEDAGÓGICOS — Módulo 18
   m18: estructura del show (Mastering Stand-Up, de Stephen
   Rosenfield; Manual de Stand Up II, de Kristof Micholt;
   Standup France). Complementa los módulos 10, 16 y 17.
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm18',
  slug: 'estructura-show',
  num: '18',
  titulo: 'Estructura del show: del set al espectáculo',
  sub: 'Un conjunto de bits es un catálogo; un show es un viaje. Este módulo es el arquitecto.',
  objetivo: 'Aprender a construir el arco de un show (5, 15, 45 y 60 minutos): elegir apertura y cierre, organizar bloques de energía y continuidad, coser con transiciones y dibujar el mapa completo antes de subirlo a escena. Usa el set list builder de las Herramientas.',
  comoUsarlo: 'Trabájalo con material verificado (módulos 10 y 17): la estructura no arregla material flojo, lo ordena. Los ejercicios producen documentos (mapa del show, fichas de apertura y cierre) que alimentan directamente el constructor de set lists.',
  secciones: [
    { t: 'El arco: por qué un show no es una lista', h: `
      <p>Stephen Rosenfield, fundador del American Comedy Institute, insiste en la diferencia entre un conjunto de chistes y un espectáculo: el espectáculo <strong>tiene forma temporal</strong> — la sala entra con una expectativa, sube, se reasienta, ríe más fuerte que al principio, y sale con una sensación final concreta. Un set que solo encadena bits «que funcionan» produce una sensación de lista, no de show: el público no sabe dónde está ni cuándo aplaudir.</p>
      <p>El arco mínimo reconocible en cualquier duración:</p>
      <ol class="compact">
        <li><strong>Aterrizaje:</strong> los primeros segundos deciden si la sala te presta atención. No empiezas con tu mejor chiste: empiezas con el que instala quién eres.</li>
        <li><strong>Subida:</strong> dos o tres piezas que confirman que merece la pena escucharte. Aquí va material sólido y conocido.</li>
        <li><strong>Pico:</strong> tu mejor bloque, precedido de una transición que lo anuncia sin prometerlo.</li>
        <li><strong>Reasentamiento:</strong> un momento deliberadamente más bajo (una historia, un cambio de tema) que prepara el segundo pico o el cierre.</li>
        <li><strong>Cierre:</strong> el remate más seguro + la chuta emocional (módulo 16) si la duración lo permite.</li>
      </ol>
      <p>En un set de 5 minutos el arco cabe comprimido (aterrizaje → subida → cierre). En una hora hay que diseñarlo con bloques completos: es la diferencia entre escribir y componer.</p>` },
    { t: 'La apertura: ganar la sala sin gastar el arsenal', h: `
      <p>La apertura tiene un trabajo concreto: <strong>instalar tu persona escénica y el contrato de la noche</strong>. Errores clásicos documentados en casi todas las guías: abrir con el chiste más fuerte (y no tener dónde subir después), abrir con material de contexto improvisado durante cinco minutos (la sala espera el show), o abrir con una disculpa (disculparse es el único recurso que nunca funciona).</p>
      <p>Qué sí hace una buena apertura:</p>
      <ul class="compact">
        <li><strong>Se afirma en lo local:</strong> una frase sobre la sala, la noche o la ciudad demuestra que no es un disco rayado. Una sola, no un monólogo de contexto.</li>
        <li><strong>Presenta el territorio:</strong> si tu show va de tu familia, la apertura ya huele a familia. La sala se orienta.</li>
        <li><strong>Consigue la primera risa rápido:</strong> con el chiste número 40 de tu catálogo, no con el número 1. Fiable por encima de brillante.</li>
        <li><strong>No depende del público:</strong> la interacción (módulo 17) nunca es la apertura: si la sala está fría, empiezas igual.</li>
      </ul>` },
    { t: 'El cierre: la última impresión es la impresión', h: `
      <p>El público no recuerda la media del show: recuerda el último minuto. Por eso el cierre se elige con criterio distinto al resto: <strong>no el chiste más valiente, el más fiable</strong>. Rosenfield recomienda cerrar con material ya probado muchas veces y cuya reacción conoces de memoria: la sala se lleva la seguridad, no la sorpresa.</p>
      <p>Herramientas de cierre, en orden creciente de ambición:</p>
      <ol class="compact">
        <li><strong>El remate seguro:</strong> tu chiste con mejor porcentaje histórico. Simple y honesto.</li>
        <li><strong>El callback final:</strong> cerrar con el eco de un chiste del principio. Requiere planificación (módulo 05) y recompensa a quien estuvo atento toda la noche: es el cierre de los shows redondos.</li>
        <li><strong>La chuta emocional:</strong> remate + una frase verdadera (módulo 16). Para shows de 45–60 minutos; en un set de 5 suele sobrar.</li>
      </ol>
      <p>Regla técnica: <strong>nunca estrenes un cierre</strong>. El material nuevo estrena en el bloque medio, donde un fallo no define la noche.</p>` },
    { t: 'Bloques de energía y continuidad', h: `
      <p>Por encima de 15 minutos, el show se organiza en <strong>bloques temáticos</strong>: grupos de 2–4 piezas que comparten territorio (la familia, el trabajo, el cuerpo, el vecindario). Los bloques hacen tres trabajos: dan forma reconocible al show, permiten reordenar sin reescribir (mueves el bloque entero) y marcan los momentos de reasentamiento entre ellos.</p>
      <p>La energía dentro del bloque también tiene forma: cada bloque empieza mediano, sube a su propio pico y baja. Dos picos consecutivos sin valle entre medio agotan a la sala; dos valles seguidos la pierden. En el constructor de set lists, la columna de energía (1–5) existe exactamente para dibujar esto antes del mic.</p>
      <p>La continuidad (Standup France lo llama «l’Art de la Continuité») es la coherencia implícita entre bloques: aunque los temas cambien, <strong>la persona escénica es la misma</strong>. El show de una hora con tres estilos distintos de chiste funciona si detrás hay una sola mirada; falla si hay tres personajes sin relación.</p>` },
    { t: 'Las transiciones: la costura invisible', h: `
      <p>La transición es la frase (o el silencio) que lleva de un bloque al siguiente. Es la parte más olvidada del show y la que separa los sets «de fragmentos» de los sets redondos. Tipos básicos:</p>
      <ul class="compact">
        <li><strong>Por tema:</strong> nombra el nuevo territorio («y si mi familia es un circo, mi edificio es la jaula…»). La más segura.</li>
        <li><strong>Por contraste:</strong> usa el bloque anterior como tabla de salto («eso fue mi semana; mi año fue peor»).</li>
        <li><strong>Por callback:</strong> la transición dispara un eco del material anterior y el nuevo tema sale de ahí. La más elegante, la más difícil.</li>
        <li><strong>Por gesto:</strong> cambio físico de zona escénica (módulo 16) sin palabra: la sala entiende que empieza otro capítulo.</li>
      </ul>
      <p>Micholt recomienda escribir las transiciones completas, igual que los chistes: son las frases que más veces dices en una noche y las que se memorizan peor. En el mapa del show, cada costura se escribe: una transición improvisada se nota.</p>` },
    { t: 'Elegir y ordenar los bloques de una hora', h: `
      <p>Una hora no se rellena: se <strong>elige</strong>. El método del diario de un primer show (David Arnau, ver bibliografía) es el mapa: primero mide lo que tienes de verdad (minutos reales grabados, no "más o menos una hora"), después decide qué entra.</p>
      <p><strong>Elegir:</strong> tres criterios en orden. 1) Verificado: solo entra lo que ya funcionó delante de público desconocido (módulo 10). 2) Variedad: alternar temas, energías y formatos (narración, one liners, act-out, chuta emocional) para que la hora no sea una canción única. 3) Hito: cada bloque fuerte se sostiene sobre uno pequeño que lo prepara; si todo es pico, nada lo es.</p>
      <p><strong>Ordenar:</strong> la energía del show es una curva, no una línea: apertura local y rápida, primer pico antes del minuto cinco, valle deliberado a mitad (dónde pones el bloque lento decide si la hora respira), escalada final y cierre ensayado. Y la regla de cohesión: bloques distintos se sienten un espectáculo si comparten tu punto de vista (módulo 21) — la cohesión no la dan los temas, la da la tesis.</p>` },
    { t: 'Ensayar la hora antes del estreno (sin estrenarla)', h: `
      <p>El estreno de una hora no es el primer ensayo: es el último. Antes hay tres niveles de prueba que no gastan el estreno:</p>
      <ol class="compact">
        <li><strong>Ensayo de escritorio:</strong> la hora entera de pie, cronómetro, sin público. Objetivo: duración real y costuras (transiciones) escritas.</li>
        <li><strong>Ensayo con público amable:</strong> tres o cuatro personas de confianza. Objetivo: detectar dónde te aceleras y dónde te pierdes — no pedir risas (no las darán de verdad) sino medir atención.</li>
        <li><strong>Bloques sueltos en mics normales:</strong> estrenas piezas de la hora en tus mics de siempre, como siempre has hecho (módulo 10). La hora entera solo se entera ante el estreno; los bloques ya pagaron su entrada.</li>
      </ol>
      <div class="inset"><strong>Último consejo del diario:</strong> después del estreno empieza la segunda vida de la hora — reescribir lo que no funcionó y decidir qué bloque muere. Una hora no se termina: se mantiene.</div>` }
  ],

  ejercicios: [
    { id: 'm18-arco', titulo: 'A · El mapa del arco',
      objetivo: 'Dibujar el arco de tu próximo set (5, 15 o 45 min) con piezas reales de tu cuaderno.',
      duracion: '30–45 min',
      consigna: `<p>Elige la duración objetivo. Haz inventario de material verificado (módulo 10) y asigna cada pieza a una fase del arco: aterrizaje, subida, pico, reasentamiento, cierre. Las piezas que no encajen en ninguna fase son material sin lugar: no entran. Después replica el orden en el constructor de set lists (Herramientas) y comprueba la curva de energía.</p>`,
      fields: [
        { key: 'objetivo', label: 'Duración objetivo y cantidad de material verificado', ph: 'Ej.: 15 min · tengo 11 min verificados…', tall: true },
        { key: 'fases', label: 'Piezas por fase del arco', ph: 'Aterrizaje: … / Subida: … / Pico: … / Reasentamiento: … / Cierre: …', tall: true },
        { key: 'fuera', label: 'Material que no encaja (y por qué)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '15 min · verificados: 12.\nAterrizaje: entradilla del gimnasio (cuerpo del personaje, sin chiste fuerte).\nSubida: bit del WhatsApp de mi madre (7 min).\nPico: bit del taxi (4 min).\nReasentamiento: observación de la sala (2 min, escrita para el día).\nCierre: remate de la dieta (el más fiable de mi catálogo).\nFuera: bit del dentista (3 min, flojo para mí: sin lugar este mes).' }],
      consejos: ['El reasentamiento es obligatorio a partir de 15 minutos: sin valle, no hay pico.', 'Si el material verificado no llena el arco, el show es de esa longitud: no lo rellenes con suerte.'],
      criterios: ['¿Cada fase tiene al menos una pieza (excepto reasentamiento en sets de 5)?', '¿El cierre es material verificado, no estreno?', '¿El orden está replicado en el constructor de set lists?'] },

    { id: 'm18-opener', titulo: 'B · Ficha de apertura',
      objetivo: 'Escribir tres aperturas completas de 60–90 segundos para el mismo show y elegir la mejor.',
      duracion: '25–35 min',
      consigna: `<p>Escribe tres aperturas distintas para el mismo set: 1) la de contexto (una frase de sala + tu chiste fiable n.º 40); 2) la de territorio (tu tema central anunciado con humor desde la primera frase); 3) la de personaje (tu persona escénica instalándose con un act-out antes de contar nada). Lee las tres en voz alta cronometrando 60–90 segundos y elige: ¿cuál instala mejor quién eres? Guárdala como apertura por defecto.</p>`,
      fields: [
        { key: 'contexto', label: 'Apertura 1 · contexto', ph: '', tall: true },
        { key: 'territorio', label: 'Apertura 2 · territorio', ph: '', tall: true },
        { key: 'personaje', label: 'Apertura 3 · personaje', ph: '', tall: true },
        { key: 'eleccion', label: 'La elegida y por qué', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Contexto: «Bonita sala: mis brazos llegan exactamente a la barra, primera vez que un bar me respeta. [chiste fiable del gimnasio]»\nTerritorio: «Voy a hablar de mi madre y de WhatsApp. Sobreviví a los dos, por eso estoy aquí.»\nPersonaje: (entradilla con los hombros caídos y el teléfono a 20 cm de la cara, sin palabra, 4 segundos, y luego:) «Mi madre descubrió los audios de 11 minutos.»' }],
      consejos: ['La apertura por defecto es un documento vivo: se actualiza con cada sala nueva, pero su estructura no cambia.', 'Nunca repitas la misma apertura de contexto en mics distintos: la sala de tu ciudad ya la escuchó.'],
      criterios: ['¿Cada apertura dura entre 60 y 90 segundos cronometrados?', '¿La primera risa de cada una es material fiable?', '¿La elegida está marcada como apertura por defecto (set list o notas)?'] },

    { id: 'm18-bloques', titulo: 'C · Bloques y energía',
      objetivo: 'Organizar el material en bloques temáticos con forma de energía propia.',
      duracion: '30–40 min',
      consigna: `<p>Agrupa tu catálogo en 3–4 bloques temáticos (2–4 piezas cada uno). Para cada bloque: nómbralo, ordena sus piezas en forma de energía (mediano → pico → bajada) y escribe la transición de salida hacia el bloque siguiente (por tema, contraste, callback o gesto). Después monta el orden completo en el constructor de set lists con energías 1–5 y revisa que ningún par de picos consecutivos quede sin valle.</p>`,
      fields: [
        { key: 'bloques', label: 'Los bloques (nombre + piezas en orden)', ph: 'Bloque 1 «La familia»: …', tall: true },
        { key: 'transiciones', label: 'Las transiciones de salida (escritas completas)', ph: '', tall: true },
        { key: 'revision', label: 'Qué corregiste tras ver la curva de energía', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Bloque 1 «La familia»: entradilla gimnasio (3) → WhatsApp madre (4) → tag abuela (2).\nTransición por contraste: «Esa fue mi familia. Mi edificio es igual pero con votaciones.»\nBloque 2 «El edificio»: …' }],
      consejos: ['El bloque con tu mejor pieza no tiene por qué ir último: el pico medio sostiene la hora entera.', 'Si una transición necesita explicación, cambia de tipo: las costuras no se notan.'],
      criterios: ['¿Cada bloque tiene 2–4 piezas con energía en forma (sube, pico, baja)?', '¿Las transiciones están escritas frase a frase?', '¿La curva del set list no tiene dos picos 5 consecutivos?'] },

    { id: 'm18-cierre', titulo: 'D · El candidato a cierre',
      objetivo: 'Elegir y preparar el cierre por datos, no por cariño: porcentaje de éxito, no brillo.',
      duracion: '20–30 min',
      consigna: `<p>Saca tu diario de mics (módulo 14) y lista tus 5 remates más utilizados con su porcentaje de éxito estimado (cuántas veces funcionó de cuántas se usó). Elige el cierre: el de mejor porcentaje entre los que te sigan gustando decir. Escribe el cierre completo: remate + (si el show supera 45 min) la chuta emocional de dos frases como máximo. Marca el último elemento de tu set list con la casilla «cierre».</p>`,
      fields: [
        { key: 'candidatos', label: 'Los 5 candidatos con su porcentaje', ph: 'Remate: 8/10 mics funcionó…', tall: true },
        { key: 'elegido', label: 'El cierre elegido (y por qué)', ph: '', tall: true },
        { key: 'chuta', label: 'Chuta emocional (si aplica)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Candidatos: «dieta del chiste» 9/11 · «taxi» 8/9 · «dentista» 5/12 · «gimnasio» 10/12 · «terapeuta» 6/8.\nElegido: gimnasio (10/12 y me sigue gustando decirlo; el terapeuta falla en salas jóvenes).\nChuta (para el show de 45): «Entreno para poder cargar con la vida. De momento solo cargo con la barra… y con los audios de mi madre.»' }],
      consejos: ['El porcentaje se estima honesto del diario, no deseado: el cierre es matemática con cariño.', 'Si tu mejor remate es también el más valiente, prepara los dos cierres y decide según la sala antes de salir.'],
      criterios: ['¿Los porcentajes vienen del diario de mics (no de la memoria)?', '¿El cierre elegido es el de mejor porcentaje entre los que aún te gustan?', '¿El elemento de cierre está marcado en el set list?'] },

    { id: 'm18-hora', titulo: 'E · La selección y el orden de mi hora',
      objetivo: 'Pasar del catálogo de bits al plan de una hora: qué entra, en qué orden y por qué.',
      duracion: '35–50 min',
      consigna: `<p>Inventaría tu material verificado con minutos reales (del cuaderno o de las grabaciones del módulo 19). Aplica los tres criterios de selección (verificado, variedad, hito) y descarta con motivo lo que no entra. Después ordena la curva: apertura, primer pico, valle deliberado, escalada, cierre, con minutos estimados por bloque y las costuras (transiciones) escritas entre bloques.</p>`,
      fields: [
        { key: 'inventario', label: 'Inventario de material verificado (minutos reales por pieza)', ph: '', tall: true },
        { key: 'descartes', label: 'Descartes con motivo (qué no entra y por qué)', ph: '', tall: true },
        { key: 'curva', label: 'La curva de mi hora: bloques, minutos y transiciones', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Inventario verificado: 52 min (gimnasio 9, mudanzas 8, WhatsApp familiar 12, ascensores 5, dentista 6, sobremesa 7, app del banco 5).\nDescartes: app del banco (actualidad, caduca antes del final del giro); sobremesa (repite energía con WhatsApp familiar, mismo tipo de chiste).\nCurva: apertura local (3) → WhatsApp familiar (12, primer pico) → ascensores (5, respiro) → mudanzas (8) → dentista (6, valle deliberado) → gimnasio (9, escalada) → cierre nuevo (4) = 47 min + margen.\nCosturas: la nevera del WhatsApp conduce a la mudanza de la nevera; el dentista termina en "menos agujeros" y abre el gimnasio.' }],
      consejos: ['Descartar con motivo escrito es lo que evita el remordimiento del mes que viene.', 'La hora debe caber en 50–55 minutos: el público también ríe más lento que tu ensayo.'],
      criterios: ['¿Los minutos son reales (grabados), no estimados a ojo?', '¿Cada descarte tiene motivo?', '¿La curva tiene pico, valle deliberado y cierre?'] },

    { id: 'm18-estreno', titulo: 'F · El ensayo general del estreno',
      objetivo: 'Diseñar y ejecutar el plan de pruebas de tu hora antes del estreno real.',
      duracion: '2–3 semanas (plan) · 60 min (ensayo de escritorio)',
      consigna: `<p>Escribe tu plan de pre-estreno con los tres niveles (escritorio, público amable, bloques en mics) con fechas reales: cuándo ensayas la hora entera de pie, a quién reunes para el ensayo amable y qué piezas estrenas en qué mics de tu calendario. Después haz ya el nivel 1: la hora completa de pie, cronómetro, anotando los tres puntos donde te pierdes o aceleras y la duración real.</p>`,
      fields: [
        { key: 'plan', label: 'El plan de tres niveles con fechas', ph: '', tall: true },
        { key: 'escritorio', label: 'Resultado del ensayo de escritorio (duración real + 3 puntos débiles)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Plan: 1) 12 de mayo, hora entera de pie en casa. 2) 19 de mayo, cuatro amigos, medir atención (sin pedir risas). 3) 23 y 30 de mayo: mudanzas y dentista en mics de siempre; apertura local escrita el día del mic.\nEscritorio: 54:20 real (bien, margen de 6 min). Puntos: acelero en la costura mudanzas→dentista (la transición no está escrita); me pierdo en el minuto 30 (falta el respiro anotado); el cierre nuevo se nota nuevo (lo grabaré en el mic del 30).' }],
      consejos: ['El ensayo amable mide atención, no risas: pedir risas a amigos enseña datos falsos.', 'Lo que notas en el ensayo de escritorio se arregla por escrito, no repitiendo de memoria.'],
      criterios: ['¿El plan tiene fechas reales para los tres niveles?', '¿Hay duración real medida y tres puntos débiles anotados?'] }
  ],

  resultado: 'El mapa del arco de tu próximo set con material real, una ficha de apertura elegida entre tres, el material organizado en bloques con transiciones escritas y curva de energía revisada, y un cierre elegido por datos del diario de mics. Más un documento nuevo: tu apertura por defecto, guardada y viva.'
}
);

window.DATA.modulos.push(
{
  id: 'm19',
  slug: 'grabacion-autoevaluacion',
  num: '19',
  titulo: 'Grabación y autoevaluación: la sala de verdad es tu móvil',
  sub: 'Lo que crees que dijiste, lo que dijiste y lo que el público oyó son tres cosas distintas. Este módulo las pone en la misma mesa.',
  objetivo: 'Montar un sistema personal de grabación y análisis de mics: grabar siempre, escuchar con método (no con vergüenza), medir risas por minuto y porcentajes, localizar los minutos muertos y convertir cada escucha en reescritura concreta. Basado en el sistema de grabación de Matt Nihill (Do You Talk Funny?) y en los ejercicios de autoevaluación de Standup France.',
  comoUsarlo: 'Cada ejercicio produce una ficha que alimenta la siguiente: primero el protocolo de grabación, después el análisis de un set concreto, después la métrica y por último la reescritura. Combínalo con el diario de mics (módulo 15) y el analizador de texto de las Herramientas.',
  secciones: [
    { t: 'Grabar siempre: el archivo es el maestro', h: `
      <p>Matt Nihill dedica un capítulo entero a esto: <strong>graba todos tus sets, todos, sin excepción</strong> — incluidos los desastrosos. La memoria del comediante es generosa consigo mismo en las noches buenas y cruel en las malas; la grabación es el único dato objetivo. Un archivo por set, con fecha, sala y minutos, crea con los meses algo más valioso que cualquier consejo: tu <strong>línea base</strong>, el registro de cómo sonabas cuando empezaste.</p>
      <p>Protocolo mínimo (vale con el móvil):</p>
      <ul class="compact">
        <li>Graba <strong>desde la sala</strong> si puedes (una mesita, un amigo, la barra): la referencia es lo que oye el público, no lo que sale del altavoz.</li>
        <li>Anota en el diario de mics la fecha y el orden de piezas <strong>antes</strong> de subir: después no lo recordarás.</li>
        <li>Nombra los archivos con fecha y sala. Un archivo llamado <em>audio_003.m4a</em> no se escucha nunca.</li>
        <li>La noche del mic no se analiza: se graba. El análisis es trabajo de mesa, con tiempo.</li>
      </ul>` },
    { t: 'Escuchar con método: risas, sonrisas y silencios', h: `
      <p>Escuchar tu propio set sin método solo produce vergüenza. Con método produce material. La primera escucha (una sola vez, sin detener) marca tres cosas: <strong>dónde rió la sala</strong> (risa real), <strong>dónde solo sonrió</strong> (complicidad, no risa) y <strong>dónde se oyó silencio con toses</strong> (muerte). No corrijas nada mientras escuchas: solo marca tiempos.</p>
      <p>En la segunda escucha, para cada marca, anota la causa probable:</p>
      <ol class="compact">
        <li><strong>Risa grande:</strong> ¿por qué funcionó? (sorpresa, callback, actitud, atrevimiento) — esto es tu firma, protégela.</li>
        <li><strong>Sonrisa sin risa:</strong> casi siempre setup demasiado largo o remate enterrado entre palabras. Es material recortable, no malo.</li>
        <li><strong>Silencio:</strong> ¿faltaba el remate, se entendió la premisa, era el tema equivocado para esa sala? Tres muertes seguidas en el mismo tema = el tema aún no es tuyo.</li>
        <li><strong>Risas del propio comediante o relleno</strong> («¿sabéis?, ¿no?, o sea»): ruido que come tiempo. Se corta sin piedad.</li>
      </ol>` },
    { t: 'Métricas personales: densidad, mejor minuto y minuto muerto', h: `
      <p>Con dos o tres sets grabados puedes calcular tus números reales, los mismos que usa el diario de mics pero ahora con evidencia: <strong>porcentaje de piezas que funcionan</strong> (risas reales / piezas totales), <strong>risas por minuto</strong> (la densidad de risa que persigue todo el oficio) y el <strong>minuto muerto</strong> — el tramo más largo sin reacción del público. Ese minuto es tu tarea de escritura número uno: no añadas material nuevo, arregla el que ya tienes.</p>
      <p>Reglas de interpretación honestas:</p>
      <ul class="compact">
        <li>Compara contra <strong>ti mismo</strong>, no contra los especiales: un 15 % de piezas grandes en un open mic es un buen número.</li>
        <li>Una pieza solo es «verificada» cuando ha reaccionado la sala en <strong>dos salas distintas</strong>. Una noche no es un dato.</li>
        <li>La mejora real entre sets es de 1–2 piezas por ciclo. Si «reescribiste todo», no mediste nada.</li>
      </ul>` },
    { t: 'El bucle: grabar, escuchar, reescribir, repetir', h: `
      <p>El oficio avanza en ciclos: <strong>subir → grabar → escuchar con método → reescribir lo marcado → volver a probar lo reescrito</strong>. Nihill insiste en que el segundo punto — volver a probar — es donde se abandona todo: el material reescrito que no vuelve al escenario es solo literatura. Cada ciclo debería durar una o dos semanas, y cada ciclo debería terminar con una versión nueva en el cuaderno (el editor de textos guarda la versión anterior: úsalo para comparar qué cambió).</p>
      <p>Señal de madurez: cuando puedas predecir antes de subir qué va a funcionar y qué no, y acertar. Ese momento llega solo con grabaciones acumuladas — nunca antes.</p>` }
  ],
  ejercicios: [
    { id: 'm19-protocolo', titulo: 'A · Tu protocolo de grabación',
      objetivo: 'Definir y por escrito el sistema con el que grabarás los próximos mics.',
      duracion: '15 min',
      consigna: `<p>Decide las reglas fijas de tu sistema: dónde colocas el móvil o quién graba, cómo nombras los archivos, qué anotas antes de subir y qué dejas para la escucha. Un protocolo decidido hoy evita el «no lo grabé» de mañana.</p>`,
      fields: [
        { key: 'sistema', label: 'Dónde y cómo grabaré (móvil, amigo, grabadora de la sala)', ph: 'Ej.: móvil en la mesa del fondo, modo avión, grabadora nativa…', tall: true },
        { key: 'nombrar', label: 'Cómo nombraré cada archivo', ph: 'Ej.: 2026-03-14_barsito_set1.m4a', tall: false },
        { key: 'antes', label: 'Qué anotaré SIEMPRE antes de subir', ph: 'Ej.: fecha, sala, orden de piezas, objetivo de la noche…', tall: true },
        { key: 'despues', label: 'Qué dejaré para la escucha (no analizar la misma noche)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Móvil en la mesa del fondo, modo avión, grabadora nativa.\nArchivos: AAAA-MM-DD_sala_set.\nAntes de subir anoto: sala, orden y objetivo de la noche.\nLa escucha, al día siguiente con café.' }],
      consejos: ['El mejor sistema es el que funcionará un martes de pereza: cuantos menos pasos, mejor.', 'Prueba el protocolo una noche entera antes de declararlo definitivo.'],
      criterios: ['\u00bfEl protocolo cabe en una frase por punto?', '\u00bfDepende de ti y no de que la sala colabore?'] },
    { id: 'm19-escucha', titulo: 'B · Las tres escuchas de un set',
      objetivo: 'Analizar una grabación real (o imaginada con detalle) en dos pasadas con marcas de tiempo.',
      duracion: '30\u201340 min',
      consigna: `<p>Toma un set grabado (si aún no tienes, usa el último que recuerdes pieza por pieza). Primera escucha: marca risas (R), sonrisas (S) y silencios (—) con minutos aproximados. Segunda escucha: para cada marca anota la causa probable y la acción: proteger, recortar, reescribir o retirar.</p>`,
      fields: [
        { key: 'marcas', label: 'Mapa del set (minuto + R/S/—)', ph: 'Ej.: 0:30 R grande / 2:10 S / 3:40 — …', tall: true },
        { key: 'causas', label: 'Causa probable de cada marca', ph: '', tall: true },
        { key: 'acciones', label: 'Acción por pieza: proteger / recortar / reescribir / retirar', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '0:00 apertura S · 0:40 primer chiste R · 2:10 historia familiar — · 3:00 remate nuevo R · 4:30 tag S.\nCausa del silencio de 2:10: setup de 45 segundos sin imagen.\nAcción: recortar a 20 y añadir un detalle visual.' }],
      consejos: ['Escucha la primera pasada sin parar: si te detienes a editar, el mapa miente.', 'Escribe la causa como hipótesis, no como sentencia: la sala de abajo confirmará o matará la teoría.'],
      criterios: ['\u00bfHay marcas con minutos concretos, no impresiones?', '\u00bfCada marca tiene una acción asignada?'] },
    { id: 'm19-metricas', titulo: 'C · Tus números reales',
      objetivo: 'Calcular porcentaje de éxito, densidad de risa y minuto muerto de un set.',
      duracion: '20 min',
      consigna: `<p>Con el mapa del ejercicio B (o del diario de mics), calcula: piezas que rió la sala ÷ piezas totales; risas grandes ÷ minutos de set; y el tramo más largo sin reacción. Compara con tu set anterior, no con nadie más.</p>`,
      fields: [
        { key: 'porcentaje', label: 'Porcentaje de piezas que funcionaron', ph: 'Ej.: 7 de 12 = 58 %', tall: false },
        { key: 'densidad', label: 'Risas grandes por minuto', ph: 'Ej.: 3 risas en 8 min = 0,4/min', tall: false },
        { key: 'muerto', label: 'Tu minuto muerto (minuto inicio\u2013fin y qué había ahí)', ph: '', tall: true },
        { key: 'comparar', label: 'Comparado con tu set anterior: qué subió y qué bajó', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '7 de 9 piezas rieron: 78 %.\nRisas grandes: 5 en 6 minutos (0,8 por minuto; el mes pasado, 0,5).\nMinuto muerto: 4:10–5:20, la historia del gimnasio.\nComparado con el set anterior sube la densidad y baja la apertura.' }],
      consejos: ['Compara contigo, no con el comediante del vídeo: públicos y salas no son comparables.', 'Un solo número no decide nada: mira la tendencia de tres sets antes de reescribir una pieza.'],
      criterios: ['\u00bfLos números salen de un mapa con marcas, no de la memoria?', '\u00bfEl minuto muerto está localizado en el tiempo?'] },
    { id: 'm19-reescritura', titulo: 'D · Operación minuto muerto',
      objetivo: 'Reescribir el tramo sin risas usando una sola herramienta, no cinco.',
      duracion: '25 min',
      consigna: `<p>Coge el minuto muerto identificado. Elige UNA operación: recortar el setup a la mitad, adelantar el remate a la primera frase posible, cambiar el orden de las piezas alrededor, o retirar una pieza que frena. Escribe la versión antes y la versión después y compáralas en el editor de textos (guarda versión).</p>`,
      fields: [
        { key: 'antes', label: 'Versión actual del tramo', ph: '', tall: true },
        { key: 'operacion', label: 'La única operación elegida (y por qué esa)', ph: '', tall: true },
        { key: 'despues', label: 'Versión reescrita', ph: '', tall: true },
        { key: 'prueba', label: 'Cuándo lo probarás de nuevo (sala y fecha)', ph: '', tall: false }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Antes (70 s): presentación del gimnasio + tres motivos + remate.\nDespués (35 s): motivo absurdo primero, remate en la segunda frase, el resto fuera.\nOperación elegida: adelantar el remate.\nPrueba: open mic del jueves.' }],
      consejos: ['Una operación por pasada: si mezclas recortar, reordenar y reescribir, nunca sabrás qué funcionó.', 'Guarda la versión anterior: los minutos muertos a veces vuelven con otro público.'],
      criterios: ['\u00bfSe eligió UNA operación y se ejecutó entera?', '\u00bfLa versión nueva es más corta o más directa que la anterior?'] }
  ],
  resultado: 'Un protocolo de grabación por escrito, un set analizado con mapa de marcas y causas, tus tres métricas reales calculadas, y el minuto muerto reescrito con una sola operación y fecha de nueva prueba. Más el hábito que queda instalado: cada mic genera una grabación y cada grabación genera una reescritura.'
},
{
  id: 'm20',
  slug: 'aprender-maestros',
  num: '20',
  titulo: 'Aprender de los maestros: visión activa de los especiales clásicos',
  sub: 'Ver comedia como fan ya lo haces. Este módulo enseña a verla como artesano: con ficha, lápiz y preguntas.',
  objetivo: 'Convertir los especiales clásicos en material de estudio: analizar estructura, persona escénica, mecanismos y callbacks con una ficha de visionado activo, comparar estilos sobre el mismo mecanismo y trasladar lo aprendido a tu propio material. Con los grandes referentes del medio: George Carlin, Richard Pryor, Bill Hicks y Hannah Gadsby.',
  comoUsarlo: 'Necesita tiempo de visionado real: elige un especial por semana. La ficha del ejercicio A es reutilizable para cualquier especial; los ejercicios se pueden repetir con cada maestro. Regla de oro del módulo: se roba la estructura, nunca el chiste.',
  secciones: [
    { t: 'Ver como artesano, no como fan', h: `
      <p>Hay dos maneras de ver un especial: dejarse llevar (legítimo, es su trabajo) o <strong>ver con la pregunta constante de \u00ab¿cómo lo está haciendo?\u00bb</strong>. La visión activa cambia las preguntas: no «¿es gracioso?» sino «¿por qué ha reído la sala AHORA y no diez segundos antes?», «¿qué me ha contado de sí mismo antes de soltar el primer chiste?», «¿dónde guarda la información que usará el callback final?».</p>
      <p>Tres ajustes inmediatos para ver como artesano:</p>
      <ul class="compact">
        <li><strong>Primera pasada completa</strong> como espectador (sin lápiz). Si no funciona como show, el análisis sobra.</li>
        <li><strong>Segunda pasada por bloques</strong> de 5\u201310 minutos, con pausa, anotando estructura y mecanismos.</li>
        <li><strong>Una sola pregunta por pasada</strong> (hoy: solo callbacks; mañana: solo actitudes). Verlo todo a la vez es no ver nada.</li>
      </ul>` },
    { t: 'Los especiales de referencia', h: `
      <p>Cuatro especiales clásicos y fáciles de encontrar, cada uno enseña una lección distinta:</p>
      <ul class="compact">
        <li><strong>Richard Pryor \u2014 Live in Concert (1979):</strong> la persona escénica total. Pryor no cuenta chistes: encarna personajes, actúa las escenas (act-out) y convierte su propia vida \u2014 con sus heridas incluidas \u2014 en el material. Míralo para estudiar <strong>act-out y verdad personal</strong>.</li>
        <li><strong>George Carlin \u2014 Jammin' in New York (1992):</strong> la escritura como arquitectura. Carlin trabajaba cada palabra durante años y montaba los especiales como piezas con tema y variaciones. Míralo para estudiar <strong>premisa y construcción acumulativa</strong>: cómo una lista se convierte en un edificio.</li>
        <li><strong>Bill Hicks \u2014 Relentless (1992):</strong> la actitud como motor. Hicks mantiene una tensión moral constante (rabia, incomodidad, profecía) y la sala ríe desde el malestar. Míralo para estudiar <strong>actitud sostenida</strong> y el valor de no buscar la aprobación.</li>
        <li><strong>Hannah Gadsby \u2014 Nanette (2018):</strong> el giro de expectativas a escala de show entero. Gadsby construye chistes aparentemente convencionales y después desmonta el propio mecanismo. Míralo para estudiar <strong>expectativa del público</strong>: qué promete un setup, y qué pasa cuando decides no pagarlo.</li>
      </ul>
      <p>No son los únicos ni los «mejores»: son cuatro ventanas distintas sobre el mismo oficio. Añade luego los tuyos \u2014 los comediantes en tu idioma y tu escena cuentan doble.</p>` },
    { t: 'La ficha de análisis: estructura, persona, mecanismos, eco', h: `
      <p>La ficha de visionado tiene cuatro apartados, siempre en este orden:</p>
      <ol class="compact">
        <li><strong>Estructura:</strong> ¿cómo abre? ¿dónde sitúa el pico? ¿cómo cierra? ¿cuántos bloques temáticos tiene y cómo cosió las transiciones (módulo 18)?</li>
        <li><strong>Persona escénica:</strong> ¿cómo se define en los primeros dos minutos? ¿cuál es su contradicción central (módulo 07)? ¿qué actitud dominante sostiene?</li>
        <li><strong>Mecanismos:</strong> marca tres chistes concretos y clasifícalos con el eje de mecanismos (exageración, regla de tres, doble sentido, reverso, act-out, listas…). ¿Qué mecanismo domina el especial?</li>
        <li><strong>Eco:</strong> localiza dos callbacks. ¿Cuántos minutos separan el original del eco? ¿Qué hizo para que recordaras el original sin que pareciese importante?</li>
      </ol>
      <p>Un especial bien analizado con esta ficha rinde más que veinte vistos de corrido.</p>` },
    { t: 'Robar la estructura, no el chiste', h: `
      <p>Todo comediante aprende imitando \u2014 y el límite es nítido: <strong>la técnica es herencia común, el chiste es propiedad</strong>. Copiar la estructura de un gran chiste (la escalada, el reverso, el timing) y llenarla con tu verdad es homenaje y escuela; copiar la frase es robo, y en una sala pequeña se descubre en una noche.</p>
      <p>El test en dos preguntas antes de subir cualquier material nacido del análisis: 1) ¿el chiste cuenta <strong>tu</strong> experiencia o la suya? 2) si el comediante original escuchara tu versión, ¿reconocería la estructura pero no el chiste? Si las dos respuestas son sí, es aprendizaje.</p>` }
  ],
  ejercicios: [
    { id: 'm20-ficha', titulo: 'A · Ficha de visionado activo',
      objetivo: 'Analizar un especial clásico completo con la ficha de cuatro apartados.',
      duracion: '90 min (con visionado)',
      consigna: `<p>Elige un especial (o el fragmento de 15 minutos que conozcas mejor). Dos pasadas: una entera como espectador, otra por bloques con la ficha. Rellena los cuatro apartados con marcas de tiempo concretas.</p>`,
      fields: [
        { key: 'especial', label: 'Especial elegido y comediante', ph: '', tall: false },
        { key: 'estructura', label: 'Estructura: apertura, bloques, pico, cierre (con minutos)', ph: '', tall: true },
        { key: 'persona', label: 'Persona escénica: definición, contradicción central, actitud', ph: '', tall: true },
        { key: 'mecanismos', label: 'Tres chistes clasificados por mecanismo', ph: '', tall: true },
        { key: 'eco', label: 'Dos callbacks: separación en minutos y cómo plantó el original', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Especial clásico elegido.\nApertura 0:00–3:00: presenta su persona y el pacto de la noche.\nPico a los 22 minutos: callback del segundo bloque.\nPersona: pesimista alegre; contradicción: se rinde en casa pero no en el escenario.\nChistes: exageración en el minuto 6, literalidad en el 12, act-out en el 18.\nCallbacks plantados con 14 y 24 minutos de distancia.' }],
      consejos: ['Primera pasada sin bolígrafo: si analizas mientras te ríes, pierdes las dos cosas.', 'Si un apartado se resiste (los callbacks, casi siempre), bájalo a un fragmento de 15 minutos y vuelve a verlo.'],
      criterios: ['\u00bfHay marcas de tiempo concretas?', '\u00bfLa segunda pasada fue con una sola pregunta?'] },
    { id: 'm20-comparar', titulo: 'B · Dos maestros, un mismo mecanismo',
      objetivo: 'Comparar cómo dos comediantes distintos resuelven el mismo mecanismo.',
      duracion: '40 min',
      consigna: `<p>Elige un mecanismo (por ejemplo exageración o act-out) y dos maestros. Encuentra un chiste de cada uno que lo use y compara: qué hace el setup cada uno, dónde está la sorpresa, cuánto tarda. La conclusión debe ser aplicable a tu material.</p>`,
      fields: [
        { key: 'mecanismo', label: 'Mecanismo elegido', ph: '', tall: false },
        { key: 'a', label: 'Comediante A: el chiste y cómo lo construye', ph: '', tall: true },
        { key: 'b', label: 'Comediante B: el chiste y cómo lo construye', ph: '', tall: true },
        { key: 'conclusion', label: 'Qué copias (estructura) para tu material', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Mecanismo: exageración.\nEl maestro A lleva el remate a un objeto doméstico y corta en seco; el maestro B encadena tres escalones y remata hacia la sala.\nCopio de A el corte sin explicación y de B el último escalón dirigido al público: en mi bit del gimnasio, el tercer escalón se lo pregunto a la primera fila.' }],
      consejos: ['Elige un mecanismo que ya uses: comparar lo que no practicas no se traduce en nada.', 'Cierra siempre con la línea «qué copio»: si no la escribes, el ejercicio se queda en fan.'],
      criterios: ['\u00bfLos dos ejemplos son reales y citables (especial y minuto)?', '\u00bfLa conclusión es aplicable a un chiste tuyo concreto?'] },
    { id: 'm20-homenaje', titulo: 'C · Homenaje estructural',
      objetivo: 'Escribir un chiste propio usando la estructura exacta de un chiste clásico.',
      duracion: '25 min',
      consigna: `<p>Toma un chiste clásico que admires. Desmóntalo en esqueleto (premisa, setup, sorpresa, tag) \u2014 por escrito. Después escribe un chiste tuyo que respete el esqueleto pero hable de TU experiencia. Compara ambos en el editor de textos: si al leer tu versión te acuerdas del original, aún es copia; si te acuerdas de tu historia, es homenaje.</p>`,
      fields: [
        { key: 'original', label: 'Chiste clásico y su esqueleto desmontado', ph: 'Premisa: … / Setup: … / Sorpresa: … / Tag: …', tall: true },
        { key: 'tuyo', label: 'Tu chiste sobre el mismo esqueleto', ph: '', tall: true },
        { key: 'test', label: 'Test de las dos preguntas: ¿tu experiencia? ¿estructura sí, chiste no?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Clásico: un chiste célebre sobre la suegra.\nEsqueleto: premisa universal, tres pistas serias, giro al mundo pequeño.\nMi versión con el mismo esqueleto sobre la junta de vecinos de mi edificio.\nTest: habla de mi escalera (sí) y la estructura es suya pero el chiste no (cumple).' }],
      consejos: ['Desmonta el chiste por escrito, con frases, no de memoria: la memoria adorna.', 'Si tu versión te hace recordar el original al leerla, cambia de tema, no de estructura.'],
      criterios: ['\u00bfEl esqueleto está escrito aparte, no deducido de memoria?', '\u00bfTu versión pasa las dos preguntas del test?'] },
    { id: 'm20-ruta', titulo: 'D · Mi ruta de maestros',
      objetivo: 'Planificar qué tres comediantes estudiarás este mes y con qué pregunta cada uno.',
      duracion: '15 min',
      consigna: `<p>Elige tres comediantes (clásicos, actuales o de tu escena local). Para cada uno decide: qué especial o material verás, y la ÚNICA pregunta de análisis que te llevarás (persona, mecanismo, estructura, eco, actitud…). Reparte las visiones por semanas.</p>`,
      fields: [
        { key: 's1', label: 'Semana 1: quién, qué material, qué pregunta', ph: '', tall: true },
        { key: 's2', label: 'Semana 2: quién, qué material, qué pregunta', ph: '', tall: true },
        { key: 's3', label: 'Semana 3: quién, qué material, qué pregunta', ph: '', tall: true },
        { key: 'entrega', label: 'Cómo entregarás lo aprendido (ficha, chiste nuevo, reescritura…)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Semana 1: un clásico de los noventa, pregunta: ¿cómo cierra los bloques?\nSemana 2: una comediante actual, pregunta: ¿dónde planta los callbacks?\nSemana 3: alguien de mi escena local, 10 minutos en un open mic, pregunta: ¿cómo salva los silencios?\nEntrega: una ficha y un chiste nuevo por semana.' }],
      consejos: ['Una pregunta por visionado: con tres preguntas no verás ninguna.', 'Mejor tres veces seguidas el mismo maestro que tres maestros distintos: la segunda y la tercera escucha son las que enseñan.'],
      criterios: ['\u00bfCada visionado tiene UNA pregunta?', '\u00bfHay una entrega concreta al final del mes?'] }
  ],
  resultado: 'Un especial analizado con la ficha completa (estructura, persona, mecanismos y eco con marcas de tiempo), una comparación de dos maestros sobre el mismo mecanismo, un chiste propio construido como homenaje estructural que pasa el test de las dos preguntas, y una ruta de visionado para el próximo mes. Los maestros dejan de ser ídolos y se convierten en profesores.'
},
{
  id: 'm21',
  slug: 'tema-tesis-punto-vista',
  num: '21',
  titulo: 'Tema, tesis y punto de vista',
  sub: 'Un tema es de lo que hablas. Una tesis es lo que defiendes. Un monólogo sin tesis es una lista de chistes; con tesis, es un punto de vista con chistes dentro.',
  objetivo: 'Distinguir tema, tesis y punto de vista (la lección central del monólogo de stand-up), decidir en qué bando del tema estás dispuesto a quedar, y elegir conscientemente entre comedia costumbrista y comedia de actualidad según tu material. Refuerza los módulos 02 (ángulo) y 07 (estilo).',
  comoUsarlo: 'Trabájalo con un tema que ya tengas en desarrollo. El módulo es corto pero exige honestidad: la tesis no se inventa, se descubre escribiendo. Si al terminar no puedes decir tu tesis en una frase con verbo, todavía no la tienes.',

  secciones: [
    { t: 'Tema no es tesis: la diferencia que ordena el monólogo', h: `
      <p><strong>Tema</strong> es el área de la que hablas: «los cumpleaños familiares», «el trabajo de oficina», «mi madre y la tecnología». <strong>Tesis</strong> es lo que defiendes sobre ese tema, dicho como enunciado discutible: «en esta familia los cumpleaños son un trámite de lealtad, no una fiesta», «el trabajo de oficina entrena para nada: es el ensayo general de una obra que nunca se estrena», «mi madre no usa la tecnología, la negocia».</p>
      <p>La diferencia es operativa. El tema organiza los bloques; la tesis decide <strong>qué chistes entran</strong>: si un chiste no defiende (ni ataca) tu tesis, sobra aunque sea gracioso. En el monólogo clásico de tres actos (curso de Tomàs Fuentes, ver bibliografía), la tesis es lo que sostiene el segundo acto: cuando los chistes flaquean, es el punto de vista el que mantiene al público en tu bando.</p>
      <div class="inset"><strong>Prueba de la frase con verbo:</strong> «los cumpleaños de mi familia» es un tema. «En mi familia los cumpleaños son censos con tarta» es una tesis: tiene verbo, tiene juicio y alguien podría discutirla. Si tu frase no molestaría a nadie de tu familia, probablemente sigue siendo un tema.</div>` },
    { t: 'El punto de vista fuerte: el bando donde quedas', h: `
      <p>El punto de vista es la tesis dicha con tu carácter. Esther Gimeno lo plantea sin rodeos (ver bibliografía): escribe sobre ti, con tu opinión fuerte, y elige ser genuino antes que original. Un punto de vista fuerte tiene tres rasgos:</p>
      <ul class="compact">
        <li><strong>Está de parte de alguien</strong> (tú, casi siempre): no describe el conflicto, tiene un ganador.</li>
        <li><strong>Se puede discutir</strong>: si nadie del público pensaría lo contrario, no es fuerte, es ambiente.</li>
        <li><strong>Sobrevive a sus peores defensores</strong>: puedes decirlo mal, con prisa y con miedo, y la frase sigue sosteniendo el bit.</li>
      </ul>
      <p>Ojo con la trampa del impopular de adorno: la opinión fuerte no es la más polémica, es la más tuya. Una tesis moderada pero exacta gana a una polémica destruida por falsa.</p>` },
    { t: 'Costumbrismo y actualidad: dos calendarios distintos', h: `
      <p>La comedia <strong>costumbrista</strong> habla de costumbres que apenas cambian: la sobremesa, los grupos de WhatsApp, las compras de Navidad, el dentista. Ventajas: el material envejece bien, el público lo reconoce siempre y puedes reutilizarlo durante años. Inconvenientes: competirás contra mil versiones de la misma observación, y la tuya necesita un detalle propio que la distinga.</p>
      <p>La comedia de <strong>actualidad</strong> habla de lo que pasó esta semana. Ventajas: la urgencia multiplica la risa (el público ya viene predispuesto) y hay menos competencia directa. Inconvenientes: caduca rápido, exige reescritura constante y a veces el tema no es divertido por sí mismo — si la noticia no ha dejado rabia, miedo o absurdo en ti, no hay ángulo: hay crónica.</p>
      <p>La pregunta práctica no es «cuál es mejor» sino <strong>«¿qué calendario quiero para mi show?»</strong>: una hora costumbrista se puede girar años; una hora de actualidad obliga a un mantenimiento continuo. Muchos monologuistas mezclan: bloque costumbrista como columna vertebral, bloque de actualidad como apertura renovable.</p>` }
  ],

  ejercicios: [
    { id: 'm21-tesis', titulo: 'A · Del tema a la tesis (con verbo y bando)',
      objetivo: 'Convertir tres temas tuyos en tesis discutibles y elegir la que aguanta un bit completo.',
      duracion: '25–35 min',
      consigna: `<p>Toma tres temas de tu inventario (módulo 01). Para cada uno escribe: el tema en tres palabras, la tesis en una frase con verbo y bando (que alguien de tu vida podría discutir), tu punto de vista en una frase más (por qué tú, por qué ahora) y tres chistes o ideas que <strong>defiendan</strong> esa tesis — no que hablen del tema: que defiendan el enunciado. Después, el test: tacha cada idea que funcione igual con otra tesis; lo que sobrevive es tuyo.</p>`,
      fields: [
        { key: 't1', label: 'Tema 1: tema / tesis / punto de vista / tres chistes que la defienden', ph: 'Tema: …\nTesis: … (con verbo y bando)\nPunto de vista: …\nChistes: 1) 2) 3)', tall: true },
        { key: 't2', label: 'Tema 2', ph: '', tall: true },
        { key: 't3', label: 'Tema 3', ph: '', tall: true },
        { key: 'elegida', label: 'La tesis elegida y por qué (test del tachado incluido)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tema: los cumpleaños familiares.\nTesis: en mi familia los cumpleaños son censos con tarta: nadie celebra, todos registran.\nPunto de vista: yo soy el que apunta, así que soy cómplice y víctima a la vez.\nChistes: 1) «Mi tía pregunta por mi vida con formato de encuesta: trabajo, pareja, vivienda. Si contesto rápido me deja ir al baño.» 2) «La tarta aquí no se corta: se reparte por orden de mérito.» 3) «Mi abuela sopla las velas y dice "por si acaso": es la única del pueblo con seguro de vida ritual.»\nTest: la 3 funciona igual con cualquier familia de tesis distinta; la tacho. Sobreviven 1 y 2: la tesis aguanta.' }],
      consejos: ['Si tu tesis no molesta a nadie concreto, sigue siendo tema.', 'Los chistes de tesis discuten con la realidad, no decoran el tema.'],
      criterios: ['\u00bfCada tesis tiene verbo, bando y alguien real que la discutiría?', '\u00bfAl menos dos chistes sobreviven al test del tachado?'] },
    { id: 'm21-costumbre', titulo: 'B · Costumbre o actualidad: el calendario de mi material',
      objetivo: 'Clasificar tu material por calendario y decidir conscientemente tu mezcla.',
      duracion: '20–30 min',
      consigna: `<p>Lista diez piezas tuyas (chistes, bits, ideas). Clasifica cada una: costumbre (funcionará igual en cinco años), actualidad (caduca en meses) o mixta. Para las de actualidad anota su fecha de caducidad estimada y qué haría falta para renovarlas. Después decide tu calendario: ¿columna costumbrista con apertura renovable, hora de actualidad con mantenimiento continuo, o costumbrismo puro? Escribe la decisión y la regla de mantenimiento que se deriva (cuánto material nuevo por mes).</p>`,
      fields: [
        { key: 'clasificacion', label: 'Las diez piezas clasificadas (costumbre / actualidad / mixta + caducidad)', ph: '', tall: true },
        { key: 'decision', label: 'Mi calendario y su regla de mantenimiento', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Costumbre (7): sobremesa, grupos de WhatsApp, dentista, compras de Navidad, ascensores, el tío de los remates, la siesta del domingo.\nActualidad (2): la app del banco que me bloquea por seguridad (caduca cuando cambien la app; renovable cambiando el nombre del obstáculo), las llamadas de ofertas.\nMixta (1): los aniversarios en redes.\nDecisión: columna costumbrista; la actualidad solo como apertura renovable, 30 minutos el primer domingo de cada mes.' }],
      consejos: ['Una pieza de actualidad sin fecha de caducidad escrita es una pieza olvidada que volverá a morder.', 'El material mixto es oro: caduca a medias y se renueva con una frase.'],
      criterios: ['\u00bfLas diez piezas están clasificadas con caducidad realista?', '\u00bfLa decisión de calendario incluye una regla de mantenimiento concreta?'] }
  ],
  resultado: 'Tres temas convertidos en tesis discutibles con chistes que las defienden, una tesis elegida que sobrevive al test del tachado, y tu calendario decidido (costumbre, actualidad o mezcla) con una regla de mantenimiento por escrito. Tu monólogo pasa de lista de chistes a punto de vista con chistes dentro.'
},

{
  id: 'm22',
  slug: 'historia-standup',
  num: '22',
  titulo: 'Una pequeña historia del stand-up',
  sub: 'Del vodevil a la comedia 2.0: un siglo de gente haciendo reír de pie, contado para usarlo, no para memorizarlo.',
  objetivo: 'Recorrer las cinco etapas de la historia del stand-up (el programa de escritura de monólogos cómicos de Pepe Macías, Fundación SGAE, ver bibliografía) y entrenar con un ejercicio práctico por época: reír sin palabras, pasar del diálogo al monólogo, la comedia comprometida, el sinsentido y los límites de lo decible.',
  comoUsarlo: 'Este módulo se puede leer como contexto o trabajar como entrenamiento: cada época incluye su ejercicio práctico original. No es historia para citar en escena; es historia para entender de dónde viene cada herramienta que ya usas sin saberlo.',

  secciones: [
    { t: 'El principio: vodevil y contar sin palabras (Chaplin contra Keaton)', h: `
      <p>El stand-up no nace del micrófono: nace del vodevil, el teatro de variedades donde cada número tenía que ganarse a una sala ruidosa en pocos minutos. De ahí vienen dos tradiciones que aún conviven: el cómico que <strong>habla</strong> (la anécdota, el chiste de estructura) y el cómico que <strong>hace</strong> (el gag físico, la pantomima).</p>
      <p>El cine mudo llevó la segunda al extremo: Charles Chaplin construía la escena para que el público supiera lo que el personaje siente, mientras Buster Keaton mantenía la cara imperturbable dentro de un mundo que se derrumbaba — dos maneras opuestas y complementarias de gestionar la distancia entre el personaje y el desastre.</p>
      <p>Lo que queda para ti: la risa sin palabras existe y se entrena. El cuerpo narra antes de que la boca abra (módulo 16), y un gag físico bien construido se entiende en cualquier idioma y en cualquier década.</p>` },
    { t: 'Los clásicos: ritmo, screwball y sitcom (Plauto incluido)', h: `
      <p>La comedia clásica de Hollywood — el screwball de los años treinta y cuarenta, la esgrima verbal de Ernst Lubitsch, la construcción quirúrgica de Billy Wilder — fijó el modelo del diálogo como combate: dos personajes con intenciones opuestas intercambiando frases a velocidad de duelo. Y el modelo es más viejo de lo que parece: la comedia de situación desciende directamente de Plauto — personajes arquetípicos, equívocos acumulados y un final que lo ordena todo.</p>
      <p>Lo que queda para ti: el ritmo es estructural, no decorativo. Y la sitcom enseña la mecánica del personaje recurrente: un carácter fijo que reacciona siempre igual ante situaciones distintas. Esa fórmula (personaje fijo + situaciones cambiantes) es la misma de tu persona escénica (módulo 06).</p>` },
    { t: 'La nueva comedia: de Allen a Pryor pasando por Lenny y Carlin', h: `
      <p>En los años sesenta y setenta, el stand-up dejó de ser un número de variedades y se convirtió en un punto de vista. Lenny Bruce habló de lo que no se hablaba y pagó el precio legal; George Carlin convirtió la rabia en arquitectura verbal; Richard Pryor puso su vida entera — con sus heridas — sobre el escenario. En paralelo, Woody Allen demostró que el neurótico urbano también es material de primera. La fórmula del período la resume la ecuación clásica de los talleres: comedia es tragedia más tiempo — la pregunta es cuánto tiempo.</p>
      <p>Lo que queda para ti: los temas políticos, raciales y de humor sexual no son temas prohibidos; son temas donde el blanco correcto y la distancia (módulo 12) importan el doble. Y la ecuación «tragedia más tiempo» es literal: el mismo hecho, contado demasiado pronto, duele; contado con la distancia justa, ríe (el raye del módulo 01 es exactamente eso).</p>` },
    { t: 'El off comedy: el absurdo como crítica (Andy Kaufman y Gila)', h: `
      <p>Fuera del circuito comercial nació una comedia que no pedía risa inmediata: el absurdo como forma de crítica. Andy Kaufman defendía personajes que no sabías si eran reales y convertía la incomodidad del público en el espectáculo; Miguel Gila hacía lo propio desde la llamada de teléfono más famosa de España: ¿es el enemigo? La tradición del naturalismo surrealista — explicar lo imposible con todo el detalle de lo cotidiano — sigue viva en buena parte del alternative comedy inglés y en media escena actual.</p>
      <p>Lo que queda para ti: la risa no siempre llega en el momento exacto. Un bit sinsentido bien construido sostiene la tensión y paga tarde; el público que confía en ti te concede una lógica interna aunque todavía no la entienda.</p>` },
    { t: 'La nueva comedia 2.0: el humor inglés, USA contraataca y lo políticamente incorrecto', h: `
      <p>Los años 2000 reordenaron el mapa. El humor inglés (Ricky Gervais, Little Britain) trajo la vergüenza como motor y la incomodidad sostenida como forma; USA contraatacó con series de autor (Larry David y la conversación imposible, Louis C.K. y el monólogo como confesión incómoda). En paralelo, el debate sobre lo políticamente incorrecto — qué se puede decir, quién puede decirlo y qué pasa cuando el público cambia — se volvió parte del oficio, no un apéndice.</p>
      <p>Lo que queda para ti: el test del tiempo (curso de Denny Horror, ver bibliografía) — antes de defender un chiste incómodo, pregúntate si sobrevivirá al público de dentro de diez años. Y la regla del blanco correcto: poder, no vulnerabilidad (módulo 12).</p>` }
  ],

  ejercicios: [
    { id: 'm22-sinpalabras', titulo: 'A · Hacer reír sin palabras',
      objetivo: 'Construir un gag físico de treinta segundos legible sin una sola palabra (vodevil, Chaplin y Keaton).',
      duracion: '25–35 min',
      consigna: `<p>Elige una tarea doméstica concreta (abrir un paquete, hacer la cama, encontrar las llaves) y escribe su guion de acción: paso a paso, sin palabras, con un solo desastre lógico (algo va mal de forma progresiva y el personaje intenta resolverlo con más de lo mismo). Decide tu escuela: Chaplin (el público sabe lo que sientes) o Keaton (tú no sabes nada y el mundo se derrumba). Grábalo en vídeo sin sonido y pásalo a tres personas: si describen el desastre sin que se los digas, funciona.</p>`,
      fields: [
        { key: 'gag', label: 'El guion de acción del gag (paso a paso, sin palabras)', ph: '', tall: true },
        { key: 'escuela', label: 'Mi escuela y por qué: Chaplin o Keaton', ph: '', tall: true },
        { key: 'test', label: 'Resultado del test de las tres personas', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tarea: abrir un paquete con cuchillo de cocina.\nGag: corta la cinta (1), abre la caja (2), la espuma de dentro salta (3), pelea con la espuma (4), la espuma gana (5), usa un cuchillo más grande (6), la caja gana (7), se sienta sobre la caja (8), llamada al vendedor: «¿se abre solo?» (9).\nEscuela: Keaton — cara seria, el mundo incrementa.\nTest: dos de tres dijeron «la caja manda»; el tercero dijo «la espuma está viva». Aprobado.' }],
      consejos: ['Un desastre que escala es más gracioso que cinco desastres distintos.', 'El plano importa: grábalo de cuerpo entero o el gag no existe.'],
      criterios: ['\u00bfEl guion es ejecutable sin una palabra?', '\u00bfEl desastre escala en vez de repetirse?', '\u00bfDos de tres testigos describen el gag?'] },
    { id: 'm22-dialogo', titulo: 'B · Del diálogo al monólogo',
      objetivo: 'Convertir una escena de diálogo clásica (screwball o sitcom) en un monólogo en primera persona.',
      duracion: '30–40 min',
      consigna: `<p>Coge una escena de diálogo cómico que admires (una sitcom, una película clásica) y extrae su esqueleto: quién quiere qué, quién se opone, dónde está la escalada. Reescríbela como monólogo en primera persona: tú haces a los dos personajes (act-out, módulo 05), la escalada sobrevive y el remate cierra. Reglas: ningún diálogo narrado («y entonces él dijo» no vale salvo en act-out) y la escena debe acabar con una conclusión tuya — qué aprendiste de forma absurda.</p>`,
      fields: [
        { key: 'escena', label: 'La escena elegida y su esqueleto (quién quiere qué, oposición, escalada)', ph: '', tall: true },
        { key: 'monologo', label: 'Tu monólogo en primera persona', ph: '', tall: true },
        { key: 'cierre', label: 'La conclusión absurda (qué aprendí)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Escena elegida: discusión de pareja sobre quién dejó abierta la nevera (sitcom genérica). Esqueleto: ella quiere una confesión; él quiere sobrevivir; escalada por evidencias (las huellas en el bote de pepinillos).\nMonólogo: «Mi pareja y yo tenemos el sistema forense más avanzado del barrio…» — los dos personajes en act-out, la escalada de evidencias intacta.\nCierre: «Aprendí que en esta casa la verdad se sabe, pero el bote de pepinillos pesa más.»' }],
      consejos: ['La escalada del diálogo original es la parte que mejor sobrevive al trasplante: consérvala entera.', 'Si el monólogo necesita a los dos personajes en cada frase, es una obra de teatro: deja respirar tu versión.'],
      criterios: ['\u00bfEl esqueleto está escrito aparte, antes de la reescritura?', '\u00bfLa escalada original sobrevive y hay conclusión en primera persona?'] },
    { id: 'm22-comprometida', titulo: 'C · La comedia comprometida',
      objetivo: 'Escribir un mini bit con un tema serio y un blanco correcto (poder, no vulnerabilidad).',
      duracion: '30–40 min',
      consigna: `<p>Elige un tema que te importe de verdad (algo político, social o de tu vida que te enfada). Escribe un bit de un minuto con las reglas del período de la nueva comedia: tu punto de vista explícito (módulo 21), el blanco del chiste es el poder o el sistema — nunca el más vulnerable de la escena — y la distancia justa: «tragedia más tiempo», tu tiempo medido. Si el tema duele todavía, dilo dentro del bit: la honestidad también es estructura.</p>`,
      fields: [
        { key: 'tema', label: 'El tema serio y por qué te importa', ph: '', tall: true },
        { key: 'blanco', label: 'El blanco del bit (poder o sistema) y la distancia elegida', ph: '', tall: true },
        { key: 'bit', label: 'El bit de un minuto', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tema: los alquileres. Por qué: llevo tres mudanzas en dos años y ya mudo con método.\nBlanco: el mercado y sus fotos de «luminoso». Distancia: seis años (la primera no me ríe todavía; la última sí).\nBit: «Buscaba piso y "luminoso" significa que la luz entra: por el agujero del techo. El agente me dijo "se respira tranquilidad". Sí: nadie ha vivido nunca aquí.»' }],
      consejos: ['Si tu blanco es un colectivo y no un sistema, reescribe: el sistema siempre da más juego y menos daño.', 'La rabia sostiene el bit solo si la estructura la ordena: enfadarse no es un mecanismo.'],
      criterios: ['\u00bfEl blanco es poder o sistema, no vulnerabilidad?', '\u00bfLa distancia está medida y dicha dentro del bit?'] },
    { id: 'm22-sinsentido', titulo: 'D · El sinsentido de la risa',
      objetivo: 'Construir un bit absurdo con lógica interna completa (off comedy: Kaufman y Gila).',
      duracion: '25–35 min',
      consigna: `<p>Inventa una premisa imposible y trátala con naturalismo total: una llamada a un servicio imposible (la línea de atención al cliente del destino, el soporte técnico del tiempo), un trámite absurdo llevado con papeles serios, una queja formal por algo que no existe. Reglas del naturalismo surrealista: ningún guiño al público («esto es una locura, ¿verdad?» está prohibido), la lógica interna se respeta de principio a fin y los detalles son de lo cotidiano (horarios, tasas, música de espera).</p>`,
      fields: [
        { key: 'premisa', label: 'La premisa imposible', ph: '', tall: true },
        { key: 'bit', label: 'El bit con naturalismo total (sin guiños)', ph: '', tall: true },
        { key: 'logica', label: 'Las reglas de mi lógica interna (por qué todo funciona dentro del bit)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Premisa: la línea de atención al cliente del lunes.\nBit: «Llamé al lunes para reclamar. Me dijo que los lunes no atendemos llamadas de nadie sin cita previa. Pedí cita y me dijo que las citas de lunes se dan los martes, pero solo por la mañana, cuando el lunes no está.»\nLógica interna: el lunes es una persona con horario de oficina; nadie lo admite y todo funciona con papeles.' }],
      consejos: ['La música de espera y los horarios son el uniforme del absurdo: cuanta más burocracia, más naturalismo.', 'Si te ríes de tu propia premisa en escena, el bit muere: el uniforme del sinsentido es la cara seria.'],
      criterios: ['\u00bfNo hay ningún guiño al público?', '\u00bfLa lógica interna se respeta hasta el final?'] },
    { id: 'm22-limites', titulo: 'E · ¿De qué no nos podemos reír?',
      objetivo: 'Escribir tu criterio personal de límites y probarlo con tres casos reales.',
      duracion: '25–35 min',
      consigna: `<p>A partir de la etapa 2.0 (lo políticamente incorrecto como parte del oficio), escribe tu criterio: tres preguntas que le harías a cualquier chiste tuyo antes de defenderlo (por ejemplo: ¿quién paga el precio del chiste?, ¿seguiría siendo verdad en diez años?, ¿lo contaría igual delante de quien aparece en él?). Después pruébalo con tres chistes: uno tuyo que dudaste, uno ajeno que te incomodó y uno que hoy te parecería distinto que hace cinco años. Escribe el veredicto de cada uno con tu criterio — no con el de la moda ni el del miedo.</p>`,
      fields: [
        { key: 'criterio', label: 'Mis tres preguntas de límite', ph: '', tall: true },
        { key: 'casos', label: 'Los tres casos probados y sus veredictos', ph: '', tall: true },
        { key: 'decision', label: 'Qué haré con lo que no pasó el filtro (reescribir, retirar, reformular)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Criterio: 1) ¿quién paga el chiste (yo, un sistema o el más débil de la escena)? 2) ¿sigue siendo verdad con el público que no eligió venir? 3) ¿lo cuento igual si aparece la persona que aparece en él?\nCasos: mi chiste del gimnasio (pago yo: pasa); un chiste ajeno sobre despidos (paga el despedido: no pasa, pero el sistema sí puede); un chiste mío de 2021 sobre mascarillas (deja de ser verdad: reformular como época).\nDecisión: el de despidos lo reescribo con el sistema como blanco; el de mascarillas se jubila con honores.' }],
      consejos: ['Un criterio escrito sobrevive al nervio del mic; los reflejos de sala, no.', 'Lo que no pasa el filtro no siempre se retira: a veces solo necesita cambiar de blanco.'],
      criterios: ['\u00bfLas tres preguntas son tuyas (no copiadas del miedo ni de la moda)?', '\u00bfCada caso tiene veredicto y decisión concreta?'] }
  ],
  resultado: 'Un gag mudo que pasa el test de las tres personas, una escena clásica convertida en monólogo con su escalada intacta, un bit comprometido con blanco correcto y distancia medida, un bit de naturalismo surrealista sin guiños, y tu criterio escrito de límites probado con tres casos reales. La historia del stand-up deja de ser museo y pasa a ser caja de herramientas.'
}
);

