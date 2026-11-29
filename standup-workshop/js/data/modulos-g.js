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
      <p>Micholt recomienda escribir las transiciones completas, igual que los chistes: son las frases que más veces dices en una noche y las que se memorizan peor. En el mapa del show, cada costura se escribe: una transición improvisada se nota.</p>` }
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
      criterios: ['¿Los porcentajes vienen del diario de mics (no de la memoria)?', '¿El cierre elegido es el de mejor porcentaje entre los que aún te gustan?', '¿El elemento de cierre está marcado en el set list?'] }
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
      criterios: ['\u00bfCada visionado tiene UNA pregunta?', '\u00bfHay una entrega concreta al final del mes?'] }
  ],
  resultado: 'Un especial analizado con la ficha completa (estructura, persona, mecanismos y eco con marcas de tiempo), una comparación de dos maestros sobre el mismo mecanismo, un chiste propio construido como homenaje estructural que pasa el test de las dos preguntas, y una ruta de visionado para el próximo mes. Los maestros dejan de ser ídolos y se convierten en profesores.'
}
);
