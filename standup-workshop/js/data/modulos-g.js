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
