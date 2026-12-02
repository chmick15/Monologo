/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 11 a 14 (extensión)
   Improvisación, humor negro, comedia de situación y circuito
   en vivo (open mics). Contenido original inspirado en los
   enfoques de Judy Carter, Greg Dean, Gene Perret, Steve Kaplan
   y la práctica de los open mics (ver bibliografía).
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm11',
  slug: 'improvisacion',
  num: '11',
  titulo: 'Improvisación para monologuistas',
  sub: 'El texto es el mapa; la improvisación es saber conducir cuando el mapa no sirve.',
  objetivo: 'Desarrollar la espontaneidad entrenable: responder a lo inesperado, jugar con el público, generar tags y act-outs en el momento y convertir errores en material.',
  comoUsarlo: 'Haz los ejercicios en voz alta siempre que puedas: la improvisación es un músculo oral, no escritorio. Grábate (móvil, sin más) y escucha después: el material espontáneo bueno se congela por escrito en el cuaderno.',
  secciones: [
    { t: 'Por qué la improvisación importa (también con texto escrito)', h: `
      <p>El stand-up con texto escrito y la improvisación no son enemigos: son dos capas del mismo músculo. El texto escrito te da estructura y seguridad; la improvisación te da <strong>presencia</strong>. Cuando algo inesperado ocurre —un teléfono suena, alguien te interrumpe, se cae un vaso—, el público no evalúa lo que pasa: evalúa <em>tu reacción</em>.</p>
      <p>Los monologuistas con texto cerrado que improvisan mal tienen dos opciones feas: ignorar el incidente (el público siente que el aire se corta) o pelearse con él. El que improvisa bien lo convierte en un momento único: <em>esa noche no se podrá repetir</em>, y el público lo sabe.</p>
      <div class="inset"><strong>Principio:</strong> cada incidente en la sala es un regalo que solo tú puedes abrir. Nadie más del público puede hacer un chiste sobre lo que acaba de pasar <em>desde el micrófono</em>.</div>` },
    { t: '«Sí, y…»: aceptar y construir', h: `
      <p>La regla base de la improvisación moderna (formalizada por el teatro de improvisación de Chicago) es <strong>aceptar la oferta del otro y añadir algo</strong>. Si alguien dice «hace frío aquí», negarlo («no, está bien») mata la escena; decir «sí, y el camarero nos cobra el aire acondicionado aparte» la construye.</p>
      <p>En stand-up esto tiene dos aplicaciones inmediatas:</p>
      <ol class="compact">
        <li><strong>Con el público:</strong> cualquier frase de una persona de la sala es una oferta. Aceptas (la reconoces) y añades (una consecuencia absurda, una etiqueta, un giro).</li>
        <li><strong>Contigo mismo al escribir:</strong> en vez de rechazar tus primeras ideas «porque no son graciosas», acepta cada una y <em>añade</em>: «sí, y si además…». Generas mucho y filtras después (módulo 08).</li>
      </ol>
      <p>El bloqueo de escritura es casi siempre un «sí, pero…» constante: juzgas antes de construir. Diez minutos de «sí, y…» sin filtro producen más materia que una hora de perfeccionismo.</p>` },
    { t: 'Improvisar con el público: apuestas seguras y juego', h: `
      <p>Hablar con el público es la forma de improvisación más temida y la más rentable. La clave es distinguir entre <strong>apuestas seguras</strong> (preguntas genéricas de bajo riesgo) y <strong>juego</strong> (el desarrollo cómico a partir de la respuesta).</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Apuesta segura</th><th>Por qué funciona</th></tr></thead>
        <tbody>
          <tr><td>«¿A qué te dedicas?»</td><td>Cualquier respuesta sirve: hay un cliché profesional para cada oficio.</td></tr>
          <tr><td>«¿De dónde eres / desde cuándo estás con esta persona?»</td><td>Activa relaciones reconocibles (parejas, amigos, cuñados).</td></tr>
          <tr><td>«¿Tú qué opinas de [tema del chiste que acabas de hacer]?»</td><td>Te devuelve al material que ya sabes manejar.</td></tr>
        </tbody>
      </table></div>
      <p>Después de la respuesta llega el juego, con tres direcciones universales: <strong>exagerar</strong> lo que dijo, <strong>comparar</strong> con tu propia vida («yo soy peor: yo…») y <strong>generalizar</strong> («eso pasa en todos lados, mi madre hace exactamente eso pero con…»). Si la respuesta es difícil («trabajo en algo aburrido»), la propia dificultad es material: «perfecto, eres el público ideal para mi chiste sobre…».</p>
      <p>Regla de oro: <strong>nunca uses al público como blanco de ataque</strong>. El juego con una persona de la sala debe hacerla ver como anfitrión del chiste, no como víctima (profundizamos los blancos legítimos en el módulo 12).</p>` },
    { t: 'Tags y act-outs improvisados', h: `
      <p>Un <strong>tag</strong> es un remate adicional sobre el mismo chiste; un <strong>act-out</strong> es interpretar brevemente a uno de los personajes del relato. La improvisación alimenta ambos: después de un remate funcionando, el momento de risa es el margen de seguridad perfecto para probar una improvisación.</p>
      <p>Protocolo de tag improvisado: mantén el contacto con la premisa (no cambies de tema), pregunta en silencio «¿qué más es verdad aquí que sea absurdo?» y suelta la primera respuesta en una frase corta. Si funciona, hay margen para otro. Si falla, el chiste original ya cumplió: retomas el texto sin drama.</p>
      <p>El act-out improvisado funciona al revés: <em>menos</em> es más. Tres frases en voz de personaje valen más que un minuto de imitación. Steve Kaplan insiste en que la comicidad del personaje nace de su carencia (ver bibliografía): improvisa el act-out desde <em>lo que le falta</em> al personaje, no desde su voz.</p>` },
    { t: 'Del error al regalo', h: `
      <p>Olvidarte del texto, caerse el micrófono, equivocarse de chiste: los errores de escena son la improvisación más fácil de todas, porque el contexto ya está dado. La fórmula mínima: <strong>reconocer + exagerar + devolver al material</strong>.</p>
      <ol class="compact">
        <li>Reconocer en voz alta («me acabo de olvidar el chiste que tenía preparado para esto»).</li>
        <li>Exagerar la consecuencia («que conste que lo ensayé en la ducha esta mañana, con público»).</li>
        <li>Devolver al material («justo eso me pasa cuando mi madre me pide que le explique el móvil: sé qué hacer y no me sale»).</li>
      </ol>
      <p>Lo que jamás se hace: pedir disculpas en largo, explicar que estás nervioso o repetir el chiste fallido. El silencio post-error se corta con la primera frase nueva, no con la revisión del error.</p>` }
  ],
  ejercicios: [
    {
      id: 'm11-siy',
      titulo: 'La cadena de «Sí, y…»',
      objetivo: 'Entrenar la aceptación y construcción inmediata de ideas sin filtro interno.',
      duracion: '10 min',
      consigna: '<p>Escribe una frase inicial cualquiera (un hecho cotidiano). Debajo, encadena diez respuestas que empiecen literalmente por «Sí, y…», cada una construyendo sobre la anterior. Prohibido negar, corregir o juzgar: solo aceptar y añadir. La cadena puede volverse absurda: cuanto antes, mejor.</p>',
      fields: [
        { key: 'inicio', label: 'Frase inicial', ph: 'Un hecho cotidiano…' },
        { key: 'cadena', label: 'Diez eslabones «Sí, y…»', ph: '1. Sí, y…\n2. Sí, y…', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Inicio: «El ascensor de mi edificio vuelve a estar roto.»\n1. Sí, y el cartel de aviso tiene ya tres capas de celo.\n2. Sí, y el vecino del tercero ha empezado a cobrar por subir maletas.\n3. Sí, y el administrador responde a los emails en plural majestático.\n4. Sí, y hemos formado una cola con jerarquía propia…' }],
      consejos: ['Si te bloqueas, repite la frase anterior en voz alta y pregúntate «¿y qué es lo peor/absurdo/siguiente?».', 'Hazlo contrarreloj: un eslabón cada 30 segundos.', 'Guarda los dos o tres eslabones con más futuro en el banco de ideas.'],
      criterios: ['¿Diez eslabones sin negaciones?', '¿Al menos tres serían utilizables en un texto?', '¿La cadena escaló (cada eslabón es más que el anterior)?']
    },
    {
      id: 'm11-publico',
      titulo: 'El juego con el público, en seco',
      objetivo: 'Practicar las tres direcciones del juego (exagerar, comparar, generalizar) sobre respuestas imaginarias.',
      duracion: '15 min',
      consigna: '<p>Inventa tres respuestas plausibles de público a «¿A qué te dedicas?» (una aburrida, una rara, una difícil). Para cada una escribe las tres direcciones del juego: exageración, comparación contigo y generalización. Nueve frases en total: tendrás una mini-nevera de juego con el público.</p>',
      fields: [
        { key: 'r1', label: 'Respuesta aburrida → tus tres direcciones', ph: 'Exagerar: … / Comparar: … / Generalizar: …', tall: true },
        { key: 'r2', label: 'Respuesta rara → tus tres direcciones', ph: 'Exagerar: … / Comparar: … / Generalizar: …', tall: true },
        { key: 'r3', label: 'Respuesta difícil → tus tres direcciones', ph: 'Exagerar: … / Comparar: … / Generalizar: …', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Respuesta: «Soy notario.»\nExagerar: «Ah, ¿firmas sin leer contratos? ¿Qué se siente siendo la persona final de todo papeleo?»\nComparar: «Yo también tengo un trabajo así: mi familia me hace firmar el grupo de WhatsApp de las cenas.»\nGeneralizar: «En el fondo todos somos notarios: damos fe de cosas que nadie lee.»' }],
      consejos: ['Escribe las respuestas del público sin gracia a propósito: el juego sale mejor desde respuestas normales.', 'Lleva una de las nueve frases a tu próximo mic y pruébala de verdad.'],
      criterios: ['¿Nueve frases, tres por respuesta?', '¿Ninguna ataca a la persona que responde?', '¿Alguna te apetece probar en vivo?']
    },
    {
      id: 'm11-tags',
      titulo: 'Fábrica de tags improvisados',
      objetivo: 'Generar tres remates adicionales sobre un mismo chiste sin salir de su premisa.',
      duracion: '10 min',
      consigna: '<p>Elige un chiste tuyo que ya funcione (del cuaderno). Pregunta en silencio «¿qué más es verdad aquí y es absurdo?» y escribe tres tags: frases cortas, mismo tema, sin introducciones. Cada tag debe poder decirse justo después de la risa.</p>',
      fields: [
        { key: 'chiste', label: 'El chiste base', ph: 'Pega aquí el chiste…', tall: true },
        { key: 'tags', label: 'Tres tags', ph: '1. …\n2. …\n3. …', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Chiste: «Mi reloj inteligente me avisa de que llevo sentado una hora. Yo también le aviso a él de que le pago cuarenta euros al mes.»\nTag 1: «Es el único que se preocupa por mi postura. Ni mi madre.»\nTag 2: «Y le hago caso: me levanto y voy a otra silla.»\nTag 3: «Le he puesto nombre. Se disculpa menos que mi médico.»' }],
      consejos: ['Los tags que empiezan por «y» o por «también» encadenan mejor con la risa.', 'Si un tag necesita explicación, no es un tag: es otro chiste sin hacer.'],
      criterios: ['¿Los tres tags viven en la misma premisa?', '¿Cada uno cabe en una frase?', '¿Funcionarían inmediatamente después de la risa?']
    },
    {
      id: 'm11-error',
      titulo: 'El ensayo del desastre',
      objetivo: 'Preparar la fórmula reconocer + exagerar + devolver para tres incidentes típicos.',
      duracion: '15 min',
      consigna: '<p>Elige tres incidentes plausibles (olvidar el texto, un teléfono que suena, una gracia fuera de tiempo del público). Para cada uno, escribe tu fórmula completa: reconocimiento en voz alta, exageración de la consecuencia y frase de retorno a tu material. Después recítalos: deben sonar espontáneos, que es la paradoja del oficio.</p>',
      fields: [
        { key: 'i1', label: 'Incidente 1 → tu fórmula', ph: 'Reconozco: … / Exagero: … / Devuelvo: …', tall: true },
        { key: 'i2', label: 'Incidente 2 → tu fórmula', ph: 'Reconozco: … / Exagero: … / Devuelvo: …', tall: true },
        { key: 'i3', label: 'Incidente 3 → tu fórmula', ph: 'Reconozco: … / Exagero: … / Devuelvo: …', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Incidente: suena un teléfono.\nReconozco: «Tranquilo, contesta, que yo también huyo de este chiste.»\nExagero: «Dile que estamos tratando temas importantes: mi madre y el grupo de la familia.»\nDevuelvo: «Además ahora tengo a alguien del público más pendiente de su móvil que yo de mis remates, así que la presión baja.»' }],
      consejos: ['Grábate recitando las fórmulas y busca el tono relajado, no el de emergencia.', 'Cambia los detalles de tu material para que la devolución valga para varios textos.'],
      criterios: ['¿Las tres fórmulas siguen reconocer + exagerar + devolver?', '¿Las devoluciones conectan con TU material real?', '¿Ninguna fórmula culpa al público?']
    }
  ],
  resultado: 'Una cadena de «sí, y…» de diez eslabones, nueve frases de juego con el público listas para usar, tres tags sobre un chiste real y tres protocolos de desastre ensayados en voz alta. Más un hábito: todo material espontáneo que funcione en vivo se congela por escrito el mismo día.'
},

{
  id: 'm12',
  slug: 'humor-negro',
  num: '12',
  titulo: 'Humor negro: técnica, ética y dosificación',
  sub: 'El territorio difícil no está prohibido: está sin firmar. Este módulo es el topógrafo.',
  objetivo: 'Aprender a trabajar temas oscuros o tabúes con control técnico y responsabilidad: elegir el blanco correcto, construir la distancia cómica, dosificar y recuperarse cuando un chiste cae.',
  comoUsarlo: 'Este módulo pide madurez más que técnica. Lee las secciones en orden: la ética aquí no es un freno decorativo, es parte de la mecánica del chiste. Los ejercicios son de escritura privada: puedes ser tan honesto como quieras contigo mismo.',
  secciones: [
    { t: 'Qué es (y qué no es) el humor negro', h: `
      <p>El humor negro no es «decir algo prohibido»: es <strong>mirar de frente aquello que la mirada normal esquiva</strong> —la muerte, la enfermedad, la desgracia, el miedo— y encontrar en esa mirada una verdad reconocible. La risa que produce es una risa de descarga: el público ríe porque reconoce algo que también piensa y no sabía que se podía decir.</p>
      <p>Lo que NO es humor negro: insultar, humillar a alguien concreto que no pidió estar en escena, o provocar por provocar. Eso genera tensión sin descarga: la sala se ríe de nerviosismo o se calla, y el monologuista confunde ambas cosas con éxito.</p>
      <div class="inset"><strong>Test rápido:</strong> tras tu chiste, ¿la sala ríe y luego reflexiona («es cierto, qué oscuro y qué verdad»), o ríe y mira a ver si alguien se ofende? En el segundo caso, aún no es humor: es una prueba de límites sin contenido.</div>` },
    { t: 'El blanco correcto: poder, no vulnerabilidad', h: `
      <p>La regla más consistente de la comedia en todos los contextos: <strong>el blanco del chiste debe tener más poder que la víctima real del tema</strong>. El humor negro sobre la muerte funciona cuando la muerte es el blanco (esa burocracia absurda, ese destino arbitrario); no funciona cuando el blanco es la persona que sufre.</p>
      <p>Preguntas operativas antes de contar un chiste oscuro:</p>
      <ol class="compact">
        <li>¿De quién me río exactamente? (Sé capaz de nombrarlo en una frase.)</li>
        <li>¿Ese alguien tiene menos voz que yo en esta sala? Si sí, cambio de blanco.</li>
        <li>¿Mi chiste acompaña a quien vive ese tema o le da la espalda?</li>
      </ol>
      <p>Esto no es censura: es puntería. El chiste con blanco equivocado falla <em>técnicamente</em>, no solo éticamente: la sala no descarga, se pone a la defensiva. El blanco correcto es también el chiste que funciona.</p>` },
    { t: 'La distancia cómica: cómo acercarse sin quemarse', h: `
      <p>En los temas duros, la gracia vive en una distancia concreta: demasiado lejos, el chiste es frío y cruel; demasiado cerca, es insoportable. La distancia se construye con herramientas técnicas:</p>
      <ul class="compact">
        <li><strong>El yo implicado:</strong> si el tema te toca (una pérdida, una enfermedad), di que te toca. El «esto me pasó a mí» legitima el chiste más oscuro: no te ríes de ellos, ríes contigo.</li>
        <li><strong>El detalle absurdo, no el dolor:</strong> busca la incongruencia dentro del drama (la papeleta del funeral, el mensajito de ánimo con faltas de ortografía), nunca el dolor en sí.</li>
        <li><strong>El lenguaje:</strong> eufemismos, burocracia y formalidad son aliados del humor negro: el registro solemne aplicado al tema tabú crea distancia instantánea.</li>
        <li><strong>El tono:</strong> cuanto más oscuro el tema, más tranquila la voz. Gritar un chiste negro es pedir permiso a gritos.</li>
      </ul>` },
    { t: 'Dosificación y contexto', h: `
      <p>Un chiste negro en un set es un plato fuerte: funciona tras una entrada de confianza. Tres seguidos sin aire entre medio ya no son un set oscuro, son un examen a la sala. La dosificación depende de:</p>
      <ol class="compact">
        <li><strong>La sala:</strong> un open mic de martes no es una sala vendida de sábado. Tu material más oscuro estrena en salas donde ya te conocen o donde el público viene a descubrir.</li>
        <li><strong>El orden:</strong> el chiste negro necesita que la sala ya haya reído contigo. Primero la confianza, luego la descarga.</li>
        <li><strong>El aire:</strong> después de un remate oscuro que funciona, deja la risa terminar completa y da una frase neutra antes del siguiente bloque. La sala necesita reasentarse.</li>
      </ol>
      <p>Gene Perret decía que la comedia es generosidad: en el humor negro esto significa que el chiste debe dejar a la sala mejor de lo que estaba —con la tensión descargada—, no a ti solo aliviado de haberla provocado.</p>` },
    { t: 'Cuando el chiste cae: silencio y recuperación', h: `
      <p>Todo monologuista de humor negro tiene un chiste que un día no salió. El silencio tras un chiste oscuro no significa necesariamente rechazo: a veces significa <em>procesamiento</em>. Protocolo:</p>
      <ul class="compact">
        <li><strong>Espera dos segundos reales</strong> antes de darlo por fallido: los temas duros tienen tiempo de comprensión más largo (ver módulo 09, la risa diferida).</li>
        <li><strong>No lo expliques.</strong> Explicar un chiste oscuro lo convierte en una tesis. Si necesita explicación, estaba mal construido: vuelve al taller.</li>
        <li><strong>Frase puente preparada:</strong> ten una transición neutra ensayada para ese chiste concreto («Bueno, esa era mi parte optimista…»). Romper tu propio silencio con humor sobrio devuelve el control.</li>
        <li><strong>Diagnóstico honesto en el diario de mic:</strong> ¿falló el blanco, la distancia, el momento del set o la sala? Cuatro causas distintas, cuatro soluciones distintas.</li>
      </ul>` },
    { t: 'El roast y la broma de ataque: se ataca a quien se quiere', h: `
      <p>El roast es la forma disciplinada del humor de ataque: bromas dirigidas a una persona concreta, con su consentimiento, en un contexto pactado. La regla de oro de la cultura del roast battle la resume Standup France: <strong>«solo se hace roast a quien se quiere»</strong> — el ataque es un juego que solo funciona entre personas (o con instituciones) que pueden responder y saben que es un juego.</p>
      <p>Las cinco cualidades de una buena broma de roast (según la ficha de Standup France, adaptada aquí):</p>
      <ol class="compact">
        <li><strong>Concreta:</strong> ataca un rasgo exacto y reconocible, no una categoría. «Eres tacaño» es una acusación; «pediste dividir el postre del café» es un roast.</li>
        <li><strong>Verdadera:</strong> la broma debe ser reconocible como verdad por quien la recibe. El roast miente mal: si el atacado no se siente descrito, la sala siente crueldad.</li>
        <li><strong>Sin ventaja real:</strong> atacas desde el mismo nivel. Si tienes poder real sobre la persona (jefe, mayor, famoso en la sala), el roast se convierte en acoso con risa de fondo.</li>
        <li><strong>Con cariño estructural:</strong> la broma dice «te conozco y te quiero igual». El detalle revela atención: se roastea a quien se mira de cerca.</li>
        <li><strong>Sostenible:</strong> el roast vive del intercambio: la otra persona puede devolverte el golpe. Si no puede responder, no es roast: es tiro al blanco.</li>
      </ol>
      <div class="inset"><strong>El autoroast como entrenamiento:</strong> el blanco más seguro de toda la comedia (módulo 06) es también el mejor gimnasio del roast: si puedes escribir cinco bromas filosas sobre ti mismo, tienes el ojo del detalle que el roast exige — y ningún blanco que se marche herido.</div>` }
  ],
  ejercicios: [
    {
      id: 'm12-distancia',
      titulo: 'Tres distancias de un mismo tema',
      objetivo: 'Encontrar el punto exacto de distancia cómica en un tema oscuro personal.',
      duracion: '20 min',
      consigna: '<p>Elige un tema oscuro que te toque de cerca (puedes tomarlo del inventario del módulo 01). Escribe tres versiones del mismo chiste: demasiado lejos (frío, cruel, sin yo), demasiado cerca (el dolor sin incongruencia) y a distancia cómica (con el yo implicado, el detalle absurdo y el registro solemne). Compara las tres y quédate la tercera: ahora sabes construir la distancia, no solo encontrarla.</p>',
      fields: [
        { key: 'tema', label: 'Tema y por qué te toca', ph: 'El tema y su relación contigo…', tall: true },
        { key: 'lejos', label: 'Versión demasiado lejos', ph: 'El chiste sin yo, con blanco equivocado…', tall: true },
        { key: 'cerca', label: 'Versión demasiado cerca', ph: 'El dolor tal cual, sin incongruencia…', tall: true },
        { key: 'punto', label: 'Versión a distancia cómica', ph: 'Yo implicado + detalle absurdo + registro…', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Tema: la pérdida de un familiar y sus trámites.\nDemasiado lejos: un chiste sobre «los viejos se mueren y dejan deudas» — cruel y sin yo.\nDemasiado cerca: contar el dolor directo sin ningún detalle absurdo — descarga cero.\nDistancia cómica: «Cuando mi abuelo murió descubrí que dejar un funeral organizado es el último acto de amor: mi abuela se lo ganó a pulso gestionando tres funerarias a la vez como si fuera una subasta. A mi familia nos salvó; al dinero, no.»' }],
      consejos: ['Escribe las dos versiones fallidas de verdad, no de adorno: necesitas verlas para reconocerlas en vivo.', 'El detalle absurdo casi siempre está en la logística o la burocracia del drama, nunca en el drama.'],
      criterios: ['¿Las tres versiones existen y son distintas de verdad?', '¿La tercera tiene yo implicado + detalle absurdo + registro controlado?', '¿El blanco final es el tema/burocracia/absurdo y no la persona que sufre?']
    },
    {
      id: 'm12-blanco',
      titulo: 'El interrogatorio del blanco',
      objetivo: 'Verificar el blanco de cada chiste oscuro antes de llevarlo a escena.',
      duracion: '10 min',
      consigna: '<p>Toma tres de tus chistes más oscuros y pasa cada uno por las tres preguntas del módulo: ¿de quién me río (nombrado en una frase)?, ¿tiene menos voz que yo en esta sala?, ¿mi chiste acompaña o da la espalda? Si un chiste no supera el examen, no lo borres: reescríbelo con el blanco corregido y escribe la nueva versión debajo.</p>',
      fields: [
        { key: 'c1', label: 'Chiste 1 → examen y (si procede) reescritura', ph: '¿De quién me río: … / ¿Menos voz: … / ¿Acompaña: … / Reescritura: …', tall: 'huge' },
        { key: 'c2', label: 'Chiste 2 → examen y (si procede) reescritura', ph: '…', tall: 'huge' },
        { key: 'c3', label: 'Chiste 3 → examen y (si procede) reescritura', ph: '…', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Chiste: «Los becarios de mi empresa ganan menos que la máquina de café: es normal, la máquina no pide morro.»\nExamen: me río del becario, que tiene menos voz que yo en la sala → blanco equivocado.\nReescritura: «Mi empresa compra máquinas de café más caras que los becarios. No es malicia: es que la máquina trae factura y el becario trae esperanza, y la esperanza no se puede amortizar.» → el blanco es la empresa.' }],
      consejos: ['El examen se hace con la versión escrita delante, nunca de memoria en el escenario.', 'Un chiste puede tener blanco doble (crítico y víctima): asegúrate de que la sala ve al correcto.'],
      criterios: ['¿Los tres chistes pasaron por las tres preguntas por escrito?', '¿Las reescrituras cambian el blanco, no solo el maquillaje?', '¿Alguna reescritura es mejor chiste además de mejor blanco?']
    },
    {
      id: 'm12-linea',
      titulo: 'Mi línea personal',
      objetivo: 'Escribir tu manifiesto de límites: qué humor negro haces, cuál no y por qué.',
      duracion: '15 min',
      consigna: '<p>Define por escrito tu línea: dos temas sobre los que sí haces humor negro (y por qué: qué verdad sacas), dos que no tocarás nunca (y por qué), y tu regla de contexto (en qué salas sí, en cuáles no). No es un documento moral: es tu criterio profesional, y te evitará improvisar límites bajo presión con la sala mirando.</p>',
      fields: [
        { key: 'si', label: 'Dos temas que SÍ trato (y la verdad que saco de cada uno)', ph: 'Tema 1: … / Tema 2: …', tall: true },
        { key: 'no', label: 'Dos temas que NO trato (y por qué)', ph: '…', tall: true },
        { key: 'regla', label: 'Mi regla de contexto', ph: 'En qué salas y momentos sí, cuáles no…', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'SÍ: la enfermedad de mi padre (me toca, yo implicado, la verdad es la burocracia del cuidado). SÍ: la muerte vista desde su logística absurda.\nNO: desgracias ajenas actuales (no tengo nada que añadir salvo morbo). NO: el cuerpo de otras personas (el blanco cae siempre en quien no está en escena).\nRegla: material negro solo tras dos chistes de confianza; nunca de apertura; en un open mic nuevo, máximo uno.' }],
      consejos: ['Relee tu línea cada vez que estrenes material oscuro: se actualiza con la experiencia y está bien.', 'Tu línea es tuya: no copies la de tu monologuista favorito, la sala ya tiene uno.'],
      criterios: ['¿Los cuatro temas están justificados en una frase cada uno?', '¿La regla de contexto es operativa (aplicable en un vestuario)?', '¿El documento suena a ti y no a un manual?']
    },
        { id: 'm12-roast', titulo: 'Tu primer roast amable',
      objetivo: 'Escribir cinco bromas de roast sobre un blanco consentido y verificarlas contra las cinco cualidades.',
      duracion: '20–30 min',
      consigna: `<p>Elige un blanco seguro: un amigo con humor, tu hermano, o tú mismo (la opción recomendada). Escribe cinco bromas de roast. Después, la verificación: para cada una marca las cinco cualidades (concreta, verdadera, sin ventaja real, con cariño estructural, sostenible) y tacha las que fallen alguna. Las supervivientes se leen en voz alta: la prueba final es si tú te reirías recibiéndolas.</p>`,
      fields: [
        { key: 'blanco', label: 'El blanco (y por qué está en juego)', ph: '' },
        { key: 'bromas', label: 'Las cinco bromas', ph: '1) …', tall: true },
        { key: 'verificacion', label: 'Verificación por cualidad (qué sobrevive)', ph: '', tall: true },
        { key: 'respuesta', label: 'La réplica que te devolvería el blanco', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Blanco: mi hermano (autoproclamado experto en vino).\n1) «Te llamas experto en vino con la misma facilidad con la que llamas taxi a tu suegra.» Concreta ✓ Verdadera ✓\n2) «Tus maridajes son tan precisos que el queso pidió cambio de mesa.» Concreta ✓ Con cariño ✓ (el detalle es doméstico, no cruel)\n3) «Pediste el vino más caro para luego decir "no está mal" — tu única coherencia.» ✓\nVerificación final: la 1 y la 3 sobreviven; la 2 tachada (exagerada, no verdadera).\nRéplica esperada: «Y tú pides agua del grifo en un restaurante.» Sostenible ✓' }],
      consejos: ['Si dudas entre dos versiones, la más concreta gana: la vaguedad es la crueldad del roast.', 'El blanco que no pueda responderte hoy no es blanco: es una agenda pendiente.'],
      criterios: ['¿Las cinco bromas atacan un rasgo exacto y reconocible?', '¿La verificación tacha al menos una por romper alguna cualidad?', '¿La réplica esperada demuestra que el blanco puede devolver el juego?'] }
  ],
  resultado: 'Un tema oscuro trabajado en tres distancias con su versión final, tres chistes con el blanco verificado por escrito y un manifiesto personal de límites con regla de contexto. Más una destreza: reconocer en vivo si un silencio es procesamiento o rechazo, y qué hacer en cada caso.'
},

{
  id: 'm13',
  slug: 'comedia-situacion',
  num: '13',
  titulo: 'Comedia de situación: sketch y personajes',
  sub: 'Cuando la gracia no está en el remate sino en el mundo que se descontrola.',
  objetivo: 'Construir situaciones cómicas completas: premisa de situación, estructura de sketch en cuatro tiempos, personajes recurrentes y diálogo con subtexto. Y saber integrar esas herramientas dentro de un monólogo.',
  comoUsarlo: 'Este módulo alterna escritura de género (sketch) y escritura de monólogo. Los ejercicios producen piezas cortas; la sección final explica cómo reciclarlas en tus sets. Necesitas los módulos 02 (ángulos) y 04 (chistes) trabajados: una situación cómica es una premisa con consecuencias.',
  secciones: [
    { t: 'De la premisa a la situación', h: `
      <p>Un chiste es una sorpresa en una frase; una <strong>situación cómica</strong> es un mundo donde la sorpresa se puede repetir, escalar y habitar. La transformación es simple de enunciar y exigente de ejecutar: toma tu premisa («en mi familia el afecto se mide en megas», módulo 01) y pregúntate <em>¿dónde se juega esa premisa hasta el final?</em> Un grupo de WhatsApp familiar como institución, con sus normas, su jerarquía y sus rituales: eso ya es una situación.</p>
      <p>Tres preguntas convierten cualquier premisa en situación viable:</p>
      <ol class="compact">
        <li><strong>¿Quién tiene interés en mantener el absurdo?</strong> (Una situación cómica necesita alguien que defienda el mundo roto como si fuera normal.)</li>
        <li><strong>¿Qué norma no escrita lo gobierna?</strong> (Las situaciones cómicas tienen constituciones ridículas pero respetadas.)</li>
        <li><strong>¿Cómo escala?</strong> (Si funciona una vez, ¿qué versión mayor existe? La escalada es el motor del módulo 05 aplicado a un mundo entero.)</li>
      </ol>` },
    { t: 'Estructura del sketch: normalidad, ruptura, escalada, remate', h: `
      <p>Casi todo sketch que funciona recorre cuatro tiempos:</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Tiempo</th><th>Función</th><th>Señal de que funciona</th></tr></thead>
        <tbody>
          <tr><td><strong>1. Normalidad</strong></td><td>Un mundo reconocible se establece rápido (una escena, una regla, un deseo).</td><td>El público sabe dónde está en quince segundos.</td></tr>
          <tr><td><strong>2. Ruptura</strong></td><td>Un detalle rompe la normalidad: la primera señal de que este mundo tiene una grieta.</td><td>Primera risa o primer «espera, ¿qué?».</td></tr>
          <tr><td><strong>3. Escalada</strong></td><td>La grieta se lleva el mundo por delante, siempre <em>por la lógica interna</em>, nunca por azar.</td><td>Cada beat es más grande que el anterior y todos son «lógicos».</td></tr>
          <tr><td><strong>4. Remate</strong></td><td>El golpe final: la versión máxima del absurdo, dicha con total normalidad.</td><td>Risa fuerte + sensación de que no podía ser otra frase.</td></tr>
        </tbody>
      </table></div>
      <p>El error clásico: romper la normalidad demasiado pronto (el público no sabe qué se rompió) o escalar por azar («y de repente llega un alien»), que apaga la risa porque el público deja de anticipar. La escalada cómica es <em>consecuencia</em>, no sorpresa.</p>` },
    { t: 'Personajes recurrentes: el motor de la comedia de situación', h: `
      <p>La comedia de situación profesional vive de personajes cuya <strong>carencia genera situaciones sin fin</strong>. Steve Kaplan lo llama la paradójica ocultación del personaje: el personaje no ve en sí el defecto que todos ven, y de esa ceguera nace cada escena (ver bibliografía).</p>
      <p>Para construir un personaje recurrente necesitas cuatro piezas:</p>
      <ul class="compact">
        <li><strong>La carencia:</strong> lo que le falta y no ve (vanidad, miedo, necesidad de aprobación…).</li>
        <li><strong>La estrategia:</strong> cómo intenta tapar la carencia (siempre falla igual: por eso es recurrente).</li>
        <li><strong>La voz:</strong> 2–3 tics de lenguaje que lo hacen reconocible en una frase.</li>
        <li><strong>El contrapeso:</strong> el otro personaje (o el mundo) que reacciona a él. Un personaje sin contrapeso no genera conflicto, y sin conflicto no hay comedia.</li>
      </ul>
      <p>Un buen test: si le planteas diez situaciones distintas, ¿el personaje cae en su carencia de diez formas distintas? Si solo tiene un chiste, es un chiste disfrazado de personaje.</p>` },
    { t: 'Diálogo cómico: el subtexto hace el trabajo', h: `
      <p>En comedia de situación, los personajes casi nunca dicen lo que quieren. La gracia vive en la distancia entre <strong>lo que se dice</strong> (educado, ridículo, protocolario) y <strong>lo que se quiere</strong> (el subtexto). El espectador descodifica la distancia y esa descodificación es la risa.</p>
      <p>Técnicas inmediatas de diálogo cómico:</p>
      <ul class="compact">
        <li><strong>Pregunta por el subtexto:</strong> antes de escribir cada réplica, anota qué quiere el personaje con ella. Si lo dice directamente, cámbiala por la versión indirecta.</li>
        <li><strong>La respuesta equivocada por encima:</strong> el personaje responde a lo que le conviene, no a lo que le dijeron. Tres rondas de esto son una escena entera.</li>
        <li><strong>El lenguaje inadecuado al contexto:</strong> jerga legal para una cena, ternura para una factura, lenguaje de crisis para lo nimio (el contraste de registros del módulo 03).</li>
      </ul>` },
    { t: 'Del sketch al monólogo (y vuelta)', h: `
      <p>Nada de esto es un género cerrado: las herramientas de la situación enriquecen el stand-up directo. Tres puentes prácticos:</p>
      <ol class="compact">
        <li><strong>El mini-mundo en el monólogo:</strong> dentro de un relato tuyo, deduce una regla absurda del mundo y hazla constitución («en mi oficina hay una ley no escrita: el último en usar la cafetera hereda el filtro sucio»). Estás haciendo comedia de situación en 20 segundos.</li>
        <li><strong>El personaje como act-out:</strong> el personaje recurrente del módulo puede vivir en tu monólogo como act-out que reaparece en varios bits (y genera callbacks gratis, módulo 10).</li>
        <li><strong>El sketch como banco de premisas:</strong> cada sketch fallido deja premisas y escaladas reutilizables. Archiva los beats que funcionaron aunque el conjunto no funcionara (biblioteca de bits, cuaderno).</li>
      </ol>` }
  ],
  ejercicios: [
    {
      id: 'm13-situacion',
      titulo: 'De premisa a situación en tres preguntas',
      objetivo: 'Convertir una premisa propia en una situación cómica viable con normas y escalada.',
      duracion: '15 min',
      consigna: '<p>Elige una premisa tuya (del banco de ideas o del módulo 04). Responde las tres preguntas: ¿quién defiende el absurdo?, ¿qué norma no escrita lo gobierna?, ¿cómo escala? Después escribe la definición de tu situación en dos frases, como si fueras el argumento de venta de la serie.</p>',
      fields: [
        { key: 'premisa', label: 'La premisa de partida', ph: 'Pega tu premisa…', tall: true },
        { key: 'quien', label: '¿Quién defiende el absurdo?', ph: 'El personaje y su interés…' },
        { key: 'norma', label: 'La norma no escrita', ph: 'La constitución ridícula del mundo…' },
        { key: 'escala', label: 'Cómo escala', ph: 'Tres versiones crecientes del absurdo…', tall: true },
        { key: 'def', label: 'La situación en dos frases', ph: 'Argumento de venta…', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Premisa: «En mi familia el afecto se mide en megas.»\nQuién defiende: la abuela, presidente vitalicia del grupo de WhatsApp.\nNorma: nadie puede salir del grupo ni silenciarlo; el silencio es traición.\nEscala: 1) reenvíos matutinos de rosas, 2) auditoría de quién no dio like al cumpleaños, 3) juicio familiar por dejar el grupo en silencio una semana.\nDefinición: «Una familia donde el cariño se audita por actividad digital, presidida por una abuela con tiempo infinito y estatus de tribunal supremo.»' }],
      consejos: ['Si tu situación no escala en tres niveles, todavía es un chiste: vuelve a la premisa.', 'El que defiende el absurdo debe tener un interés legítimo (cariño, orden, tradición): los villanos puros no escalan.'],
      criterios: ['¿Las tres preguntas respondidas y conectadas entre sí?', '¿La definición de dos frases hace entender el mundo sin más contexto?', '¿La escalada tiene tres niveles crecientes y lógicos?']
    },
    {
      id: 'm13-sketch',
      titulo: 'Mini-sketch en cuatro tiempos',
      objetivo: 'Escribir un sketch completo y corto respetando normalidad → ruptura → escalada → remate.',
      duracion: '25 min',
      consigna: '<p>Toma la situación del ejercicio anterior (u otra) y escribe un sketch en cuatro bloques etiquetados: normalidad (máximo 3 líneas), ruptura (1–2 líneas), escalada (3 beats crecientes) y remate (1 frase dicha con total normalidad). Sé seco: un sketch corto que funciona vale por diez largos que prometen.</p>',
      fields: [
        { key: 'normalidad', label: '1 · Normalidad (≤ 3 líneas)', ph: 'El mundo y su regla…', tall: true },
        { key: 'ruptura', label: '2 · Ruptura (1–2 líneas)', ph: 'La primera grieta…', tall: true },
        { key: 'escalada', label: '3 · Escalada (3 beats)', ph: 'Beat 1 → Beat 2 → Beat 3, cada uno mayor…', tall: 'huge' },
        { key: 'remate', label: '4 · Remate (1 frase)', ph: 'La versión máxima, dicha con calma…', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Normalidad: cena familiar de domingo; la abuela preside el grupo de WhatsApp desde la cabecera.\nRuptura: el tío anuncia que ha silenciado el grupo «solo por esta semana».\nEscalada: la abuela convoca lectura pública de los mensajes no leídos; el tío se disculpa con un poema; la familia exige compensación en likes; se abre expediente al primo que reacciona con un emoji equivocado.\nRemate: la abuela, serena: «Con esta familia, quien necesite silencio que se mude a otro planeta. Aquí hasta los muertos reciben cadenas de buenos días.»' }],
      consejos: ['Cronometra: si lees el sketch en voz alta y pasa de dos minutos, recorta la escalada (módulo 08).', 'El remate debe ser dicho por el personaje más serio del sketch: la calma multiplica el absurdo.'],
      criterios: ['¿Los cuatro tiempos existen y están etiquetados?', '¿La escalada crece por lógica interna y no por azar?', '¿El remate es la frase máxima posible del absurdo?']
    },
    {
      id: 'm13-personaje',
      titulo: 'Ficha de personaje recurrente',
      objetivo: 'Construir un personaje con carencia, estrategia, voz y contrapeso, capaz de sostener muchas situaciones.',
      duracion: '20 min',
      consigna: '<p>Rellena la ficha completa de un personaje: carencia (lo que le falta y no ve), estrategia para taparla (siempre falla igual), tres tics de voz, contrapeso (quién reacciona a él) y la prueba de los diez a mitad: cinco situaciones donde cae en su carencia. Si las cinco caídas son la misma broma, el personaje todavía no existe.</p>',
      fields: [
        { key: 'carencia', label: 'La carencia (lo que no ve de sí)', ph: '…', tall: true },
        { key: 'estrategia', label: 'Su estrategia para taparla (y por qué falla igual)', ph: '…', tall: true },
        { key: 'voz', label: 'Tres tics de voz', ph: '1. …\n2. …\n3. …', tall: true },
        { key: 'contrapeso', label: 'El contrapeso', ph: 'Quién reacciona y cómo…', tall: true },
        { key: 'prueba', label: 'Cinco caídas (la prueba de los diez, a mitad)', ph: '1. En una reunión… 2. En una cita… 3. En un hospital… 4. … 5. …', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Carencia: cree ser el amigo práctico y desinteresado del grupo; en realidad necesita ser imprescindible.\nEstrategia: resolver problemas que nadie le pidió, con facturas atrasadas de favores.\nVoz: «yo lo arreglo», habla de sí mismo en tercera persona cuando presume, convierte cualquier tema en su currículum.\nContrapeso: la amiga que le cobra los favores en actos de cariño público.\nCaídas: 1) organiza una mudanza que nadie había pedido, 2) se presenta a responsable del grupo de vecinos, 3) comenta la boda ajena con un PowerPoint, 4) se ofrece a enseñar a conducir a la novia de otro, 5) cuando alguien realmente necesita ayuda, no aparece.' }],
      consejos: ['El contrapeso no debe ser un malvado: basta con que sea alguien que ya conoce la carencia y la nombra con fatiga.', 'Escribe las caídas en dominios distintos (trabajo, amor, familia, salud, ocio) para forzar variedad.'],
      criterios: ['¿Las cuatro piezas completas y coherentes entre sí?', '¿Las cinco caídas son cinco bromas distintas?', '¿Con la ficha leída, podrías improvisar una réplica suya?']
    },
    {
      id: 'm13-dialogo',
      titulo: 'Diálogo con subtexto',
      objetivo: 'Escribir una escena corta donde ningún personaje dice lo que quiere, y la gracia vive en la distancia.',
      duracion: '15 min',
      consigna: '<p>Situación: un personaje quiere pedir algo incómodo (dinero, un favor, un cambio de plan) al otro. Escribe 6–8 réplicas donde la petición directa nunca se pronuncia: el que pide da vueltas, el otro se hace el tonto o cobra el favor por adelantado. Antes de cada réplica, anota entre paréntesis el subtexto (lo que de verdad quiere). Después, prueba a leerlo sin los paréntesis: si funciona sin ellos, está hecho.</p>',
      fields: [
        { key: 'quieren', label: 'Lo que cada uno quiere de verdad', ph: 'A quiere: … / B quiere: …', tall: true },
        { key: 'dialogo', label: 'La escena (6–8 réplicas con subtexto anotado)', ph: 'A (subtexto): réplica…\nB (subtexto): réplica…', tall: 'huge' },
        { key: 'lectura', label: 'Notas de la lectura en voz alta', ph: '¿Qué réplicas sonaron directas de más? ¿Dónde se perdió el subtexto?', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'A (quiere 50 €): «Qué bien huele tu casa. ¿Nuevo ambientador? Caro, seguro.»\nB (sabe lo que viene): «Es el de siempre. Oye, ¿sabes que mi banco ahora devuelve el doble en cajeros?»\nA (aprieta): «Qué buen banco. Los míos me cobran hasta por la tarjeta de fidelidad. Bueno… fidelidad hay poca por doce euros al mes.»\nB (cobra por adelantado): «Doce… ¿Y qué haría un hombre sin ti?»' }],
      consejos: ['Si una réplica suena a petición directa, aléjala un registro: metáfora, protocolo, halago.', 'El personaje B es el contrapeso: su manera de no abrir la puerta es igual de cómica que la petición.'],
      criterios: ['¿La petición directa nunca se pronuncia?', '¿Cada réplica tiene subtexto anotado y coherente?', '¿La lectura en voz alta funciona sin los paréntesis?']
    }
  ],
  resultado: 'Una premisa convertida en situación con normas y escalada, un mini-sketch de cuatro tiempos, una ficha de personaje recurrente con la prueba de los diez superada y una escena de diálogo con subtexto. Más tres puentes al monólogo: mini-mundos, act-outs recurrentes y un banco de premisas de sketches caídos.'
},

{
  id: 'm14',
  slug: 'open-mics',
  num: '14',
  titulo: 'Open mics y vida en el circuito',
  sub: 'El texto se escribe solo; el monologuista se escribe en la sala.',
  objetivo: 'Preparar tu entrada en el circuito en vivo: elegir el primer open mic, preparar los primeros cinco minutos, sobrevivir al fracaso con método, crecer de micrófono en micrófono y moverte con etiqueta en la escena.',
  comoUsarlo: 'Este módulo es operativo: los ejercicios producen documentos reales (plan de mic, diario de set, página de cinco minutos). Complétalo cuando ya tengas material de los módulos 01–05 y al menos un texto de dos minutos del módulo 10. El resto del curso se reescribe mejor después de los primeros mics.',
  secciones: [
    { t: 'Qué es un open mic y cómo elegir el primero', h: `
      <p>Un open mic («micrófono abierto») es una sala que cede el escenario a cualquiera que quiera probar material, normalmente en turnos de 3–7 minutos. Es la universidad real del stand-up: barata, despiadada y perfecta. Tres criterios para elegir el primero:</p>
      <ol class="compact">
        <li><strong>Sala de principiantes de verdad:</strong> busca mics donde suba gente probando cosas nuevas, no noches de galas. Si el cartel anuncia «profesionales de la comedia», ese no es tu primer mic.</li>
        <li><strong>Turnos cortos y sala pequeña:</strong> 3–5 minutos ante veinte personas es el mejor laboratorio posible. Veinte minutos ante cien es un examen que aún no toca.</li>
        <li><strong>Frecuencia:</strong> mejor un mic semanal pequeño que una gran noche mensual: la progresión necesita repetición, no espectáculo (módulo 09: el escenario es entrenamiento).</li>
      </ol>
      <div class="inset"><strong>Honestidad de contexto:</strong> los circuitos cambian por ciudad y por época. Los detalles operativos (dónde se anuncian los mics, cómo se pide turno, cuánto se paga si acaso) se averiguan en la propia escena local: grupos y redes de comediantes de tu ciudad, carteles en bares de comedia, preguntando tras cualquier espectáculo. Lo que este módulo te da es el método, que no caduca.</div>` },
    { t: 'Preparar el primer mic: los cinco minutos que deciden', h: `
      <p>El primer mic no se prepara para triunfar: se prepara para <strong>completar los minutos</strong> y salir con datos. Estructura recomendada de un primer turno:</p>
      <ul class="compact">
        <li><strong>Primer minuto (entrada):</strong> presentación mínima y el chiste más fiable que tengas. Nada de «hola, es mi primera vez» como apertura: la sala ya lo sabe y no pagó la entrada por eso. Si quieres decirlo, dilo <em>después</em> de la primera risa.</li>
        <li><strong>Minutos centrales (cuerpo):</strong> dos o tres bloques breves con transiciones ensayadas (módulo 05). Ordenados por fiabilidad, no por cronología de escritura: el chiste más probado primero.</li>
        <li><strong>Último minuto (cierre):</strong> un remate preparado aunque el resto haya fallado. El cierre es lo que la sala recuerda y lo que tú te llevas a casa.</li>
        <li><strong>Plan B (30 segundos):</strong> una transición de emergencia para cualquier silencio: «bueno, esa era la versión noble, vamos con la que me enseñó mi tío…». Nunca improvises bajo pánico lo que puedes escribir en calma hoy.</li>
      </ul>
      <p>Y la regla de oro del primer mic: <strong>menos material del que cabe en tu tiempo</strong>. Un turno de cinco minutos con cuatro minutos de texto deja hueco para respirar; cinco minutos exactos apretados dejan cero margen y más nervios.</p>` },
    { t: 'Sobrevivir al fracaso: el método del diario de mic', h: `
      <p>En los primeros mics habrá noches malas: es estadística, no veredicto. Lo que separa a quien crece de quien abandona no es el talento del primer mes, es <strong>qué hace con las noches malas</strong>. El método:</p>
      <ol class="compact">
        <li><strong>Durante el turno:</strong> nada de negociar contigo mismo en escena. Termina el turno como esté, saluda y baja. El escenario no es el lugar del análisis.</li>
        <li><strong>Justo después (5 minutos):</strong> anota en frío, antes de la primera consumición social de la consolación: qué chistes funcionaron, cuáles cayeron, qué pasaba en la sala en cada momento. Sin adjetivos sobre ti («soy malísimo»): solo hechos.</li>
        <li><strong>Al día siguiente:</strong> diagnostica con el diario: ¿falló el material, el orden, el tiempo de risa (módulo 09), la sala o la dosis? Cuatro causas, cuatro remedios distintos.</li>
        <li><strong>La semana siguiente:</strong> reescribe solo lo diagnosticado y vuelve. La constancia es la única variable que controlas.</li>
      </ol>` },
    { t: 'Progresión en el circuito: de 5 a 15 minutos', h: `
      <p>La progresión clásica del circuito (los nombres exactos cambian por país; la lógica no): open mics → noches de acto nuevo → páginas de 5 minutos → 10 → 15 → medias horas. Cada nivel tiene su requisito real:</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Nivel</th><th>Requisito</th><th>Señal de que estás listo</th></tr></thead>
        <tbody>
          <tr><td>Open mic</td><td>Un texto fiable de 3–5 min</td><td>Completas el turno aunque caigan chistes sueltos</td></tr>
          <tr><td>Página de 5</td><td>Set estructurado con apertura y cierre</td><td>La sala ríe en el primer minuto y en el último</td></tr>
          <tr><td>Página de 10</td><td>3–4 bloques con callbacks (módulo 10)</td><td>Sostienes la atención sin depender de un solo chiste estrella</td></tr>
          <tr><td>Página de 15</td><td>Arco con variedad de registros</td><td>Sabes qué material va tras qué y por qué (módulo 10)</td></tr>
        </tbody>
      </table></div>
      <p>Regla de honestidad: no te subas a un nivel pagando el hueco de otro. El circuito es pequeño y la memoria de las salas es larga; pedir 10 minutos con 4 fiables se cobra en reputación, que es la única moneda estable del oficio.</p>` },
    { t: 'Etiqueta del circuito: lo que abre puertas', h: `
      <p>El circuito es una comunidad pequeña con memoria generosa si te comportas bien. Normas no escritas que todos agradecen:</p>
      <ul class="compact">
        <li><strong>Ve a otros mics y ríe del resto:</strong> el público más valioso de un open mic son los otros comediantes. Además, se aprende más analizando en vivo que en vídeo.</li>
        <li><strong>Respeta el tiempo:</strong> pasarte del turno asignado es robarle minutos al siguiente. El productor lo nota siempre, la primera vez.</li>
        <li><strong>No robes material:</strong> chiste ajeno contado como propio es la falta capital del circuito. Inspirarte en una mecánica es legítimo (módulo 03); copiar el remate, no.</li>
        <li><strong>Agradece al productor y al técnico,</strong> y pregunta cómo funciona la sala antes de asumir. Los novatos que preguntan antes de escena rara vez estrenan desastres logísticos.</li>
        <li><strong>Cuida a quien viene contigo:</strong> la gente que llevas a la sala es tu primer público real; en los mics duros, son la diferencia entre probar y dejarlo.</li>
      </ul>
      <p>Judy Carter insiste en que la carrera de comedia se construye sobre relaciones repetidas: los mismos productores, las mismas salas, los mismos compañeros. La etiqueta no es moral: es estrategia a cinco años vista (ver bibliografía).</p>` },
    { t: 'La historia primero y el hábito de los dos minutos', h: `
      <p>Dos ideas de Nihill que transforman la relación con el circuito:</p>
      <p><strong>La historia primero.</strong> Nihill cuenta que su mejor material no nació buscando ser gracioso, sino al convertir su vida real (su tartamudez, sus viajes, sus vergüenzas) en materia narrativa y dejar que la comedia apareciera encima. En el circuito esto se traduce en una regla de selección: antes de aceptar un turno, pregúntate «¿tengo una historia que contar o solo chistes que soltar?». Las salas perdonan a quien cuenta algo; castigan a quien recita.</p>
      <p><strong>El hábito de los dos minutos.</strong> Nihill atribuye su progreso acelerado a un compromiso mínimo e innegociable: dos minutos al día trabajando la comedia, sea escribiendo, ensayando, viendo un set analíticamente o editando un chiste. Dos minutos suenan inofensivos, y esa es la trampa generosa del hábito: casi nunca son solo dos, pero nunca son cero. El calendario del mapa de circuito de este módulo se alimenta de ese hábito: un mic cada dos semanas solo es realista si los días intermedios tienen sus dos minutos.</p>
      <p>Cómo instalarlo: misma hora, mismo sitio, y una regla de inicio ridículamente fácil (abrir la app y escribir una frase). La cadena de días es el marcador, no la calidad de la sesión: una sesión floja protege la cadena; un día en blanco la rompe.</p>` },
    { t: 'Incidentes de sala: hecklers, público que habla y noches imposibles', h: `
      <p>El incidente no es un fracaso de tu material: es parte del formato. Tres familias y su protocolo:</p>
      <ul class="compact">
        <li><strong>El heckler</strong> (alguien te interrumpe para superarte o molestar): la regla del circuito es responder una vez, corto, sin crueldad y volver a tu texto. Si repite, el problema es de la sala y del local, no tuyo: pide ayuda al organizador con normalidad. Nunca entres a un duelo de second: el heckler ensaya cada semana y tú esa noche no.</li>
        <li><strong>El público que habla</strong> (conversaciones cruzadas, barra activa): no es contra ti hasta que lo demuestras. Baja el volumen de tu pelea: acércate al ruido, baja la intensidad, usa una frase directa ("esto es mejor si se escucha") y sigue. Nombrar el problema gasta menos material que combatirlo.</li>
        <li><strong>La noche imposible</strong> (nada funciona, sala fría, formato roto): acuérdate del objetivo real de un mic (módulo 14: probar material). Cierra el set por el texto (tu cierre ensayado), agradece y apunta las causas en el diario. Bajarse del escenario es un derecho extremo: se usa cuando la sala es hostil o insegura, no cuando el material no rinde.</li>
      </ul>
      <div class="inset"><strong>Regla general:</strong> el incidente se gestiona con menos palabras que tu chiste medio. Quien habla mucho en un incidente, pierde el set entero: el público recuerda la pelea, no el material.</div>` }
  ],

  ejercicios: [
    {
      id: 'm14-plan',
      titulo: 'Plan de mi primer (o próximo) mic',
      objetivo: 'Convertir la intención de subirse a un escenario en un plan concreto con fecha, material y plan B.',
      duracion: '20 min',
      consigna: '<p>Elige un mic real de tu ciudad (o el primero que encuentres con los tres criterios de la sección 1). Escribe tu plan completo: sala y por qué, fecha objetivo, turno esperado, estructura minuto a minuto de tu set (qué entra y por qué), tu frase de entrada, tu cierre preparado y tu plan B de 30 segundos. El plan debe caber en una página: si no cabe, aún no tienes un set, tienes una carpeta.</p>',
      fields: [
        { key: 'sala', label: 'El mic elegido (lugar, día, cómo pedir turno) y por qué este', ph: '…', tall: true },
        { key: 'fecha', label: 'Fecha objetivo y material que debo tener listo para entonces', ph: '…', tall: true },
        { key: 'estructura', label: 'Estructura minuto a minuto (entrada, cuerpo, cierre)', ph: 'Min 0–1: … / Min 1–3: … / Min 3–4: … / Cierre: …', tall: 'huge' },
        { key: 'planb', label: 'Plan B (30 segundos de transición de emergencia)', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Mic: noche abierta de los martes en [sala]; turno por lista en la puerta a las 20:00.\nFecha: martes que viene; para entonces, cerrar el texto del risotto (módulo 01) y las tres versiones del chiste del ascensor.\nEstructura: min 0–1 presentación + chiste del reloj inteligente (el más fiable); min 1–3 bloque del grupo de WhatsApp con transición ensayada; min 3–4 chiste del aeropuerto + tag probado; cierre: frase preparada «y si alguien quiere más, estoy los martes… aquí mismo, sin permiso».\nPlan B: «Bueno, esa era la versión con final feliz; la versión real acaba peor y dura menos…»' }],
      consejos: ['Si tu ciudad no tiene mics, búscalos en la ciudad más cercana: el primer mic merece un tren.', 'Reserva el turno ya, no cuando el material «esté listo»: el material se cierra con fecha, no con miedo.'],
      criterios: ['¿El plan cabe en una página y tiene fecha real?', '¿La estructura respeta menos material que minutos?', '¿Existe plan B escrito, no imaginado?']
    },
    {
      id: 'm14-diario',
      titulo: 'El diario de mic (plantilla de debrief)',
      objetivo: 'Instalar el hábito del análisis en frío tras cada set: hechos, diagnóstico y una corrección.',
      duracion: '10 min por mic',
      consigna: '<p>Crea tu plantilla de diario de mic y rellénala con el último set que hayas visto o hecho (en vivo o en vídeo). Campos: risas por bloque (alto/medio/caída), el mejor momento y por qué, el peor y por qué, diagnóstico entre las cuatro causas (material, orden, tiempo de risa, sala/dosis) y UNA corrección para el próximo mic. Una sola: la reescritura dispersa no existe.</p>',
      fields: [
        { key: 'risas', label: 'Mapa de risas por bloque', ph: 'Bloque 1: alto/caída… Bloque 2: …', tall: true },
        { key: 'mejor', label: 'El mejor momento y por qué funcionó', ph: '…', tall: true },
        { key: 'peor', label: 'El peor momento y por qué falló', ph: 'Solo hechos, sin adjetivos sobre ti…', tall: true },
        { key: 'diag', label: 'Diagnóstico (material / orden / tiempo de risa / sala-dosis)', ph: '…' },
        { key: 'fix', label: 'UNA corrección para el próximo mic', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Mapa: apertura alta, bloque central medio (dos chistes seguidos de la misma familia), cierre alto.\nMejor: el tag del reloj — venía tras una risa completa, el público estaba reasentado.\nPeor: el chiste del aeropuerto cayó entero — venía en medio de la escalada del WhatsApp, cambio de mundo sin transición.\nDiagnóstico: orden (el material no falló, el empalme sí).\nCorrección: separar el aeropuerto del WhatsApp con una transición de mundo ensayada (módulo 05) o sacarlo del set de cinco.' }],
      consejos: ['Rellénalo en los 5 minutos tras el set, nunca en casa: la memoria escénica se evapora rápido.', 'Los adjetivos sobre ti («fatal», «brillante») están prohibidos en este diario: piden hechos.'],
      criterios: ['¿Los hechos están separados de los adjetivos?', '¿El diagnóstico nombra una de las cuatro causas?', '¿La corrección es única, concreta y aplicable al próximo mic?']
    },
    {
      id: 'm14-set5',
      titulo: 'Mi página de cinco minutos para el circuito',
      objetivo: 'Montar tu primera página de 5 minutos con estructura de circuito: apertura fiable, cuerpo, cierre, callbacks.',
      duracion: '40 min',
      consigna: '<p>Usa el organizador de sets del módulo 10 para montar tu página de 5: apertura con tu chiste más fiable, dos bloques de cuerpo con transiciones escritas, un callback y cierre preparado. Después, la prueba del papel: léela entera en voz alta cronometrada. Anota el tiempo real y el material que sobra. La página debe quedar en 4 minutos de texto: las risas pagarán el resto.</p>',
      fields: [
        { key: 'apertura', label: 'Apertura (el chiste más fiable) y frase de entrada', ph: '…', tall: true },
        { key: 'cuerpo', label: 'Dos bloques de cuerpo con transiciones escritas', ph: 'Bloque A → transición: … / Bloque B → …', tall: 'huge' },
        { key: 'callback', label: 'El callback y a qué chiste remite', ph: '…', tall: true },
        { key: 'cierre', label: 'El cierre preparado', ph: '…', tall: true },
        { key: 'crono', label: 'Resultado de la prueba del papel (tiempo real y qué sobra)', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Apertura: reloj inteligente (fiabilidad probada en 3 mics) con entrada «no me presento, mi reloj ya lo ha hecho: dice que llevo sentado demasiado tiempo y él todo el día en mi muñeca».\nCuerpo: bloque WhatsApp (con la norma del silencio como transición de mundo) → bloque ascensor del edificio (los vecinos como segunda familia).\nCallback: el reloj reaparece en el cierre: «mi reloj dice que me sentaré a esperar a que la abuela me perdone; será un rato».\nCrono: 4:10 de texto; sobra el chiste de las escaleras, que pasa a reserva.' }],
      consejos: ['El callback debe remitir al chiste que la sala recordó (el mejor), no al que tú quieres.', 'Si el papel marca más de 4:30, estás escribiendo una página de 7 con prisa: recorta ya (módulo 08).'],
      criterios: ['¿Estructura completa: apertura, cuerpo con transiciones, callback, cierre?', '¿El texto cronometrado queda en ~4 minutos?', '¿El callback remite al material más memorable?']
    },
    {
      id: 'm14-red',
      titulo: 'Mi mapa del circuito',
      objetivo: 'Documentar la escena local: mics disponibles, contactos, normas de cada sala y tu calendario real.',
      duracion: '15 min',
      consigna: '<p>Haz el mapa honesto de tu circuito: qué mics conoces o has encontrado (sala, día, cómo se entra, qué turnos da), a quién has visto o conocido (productores, comediantes, técnicos) y qué ha funcionado contigo al pedir turno. Termina con tu calendario: qué mic cada cuántas semanas, y qué material estrenas en cada uno. El mapa se actualiza tras cada mic: es un documento vivo, no una lista.</p>',
      fields: [
        { key: 'mics', label: 'Los mics de mi zona (sala, día, cómo se entra, turnos)', ph: '1. …\n2. …\n3. …', tall: 'huge' },
        { key: 'gente', label: 'Personas del circuito (quién es y en qué contexto)', ph: '…', tall: true },
        { key: 'reglas', label: 'Normas y trucos de cada sala que he aprendido o me han contado', ph: '…', tall: true },
        { key: 'calendario', label: 'Mi calendario real (frecuencia y qué estreno en cada mic)', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Mics: mic de los martes (lista en puerta, turnos de 5), mic de los domingos (inscripción online el lunes, turnos de 7), mic nuevo de los jueves (turnos de 3, ideal para estrenar sueltos).\nGente: el productor de los martes agradece que avises por mensaje si cancelas; dos comediantes del domingo comparten feedback tras el set.\nReglas: en la sala de los martes el micrófono cuelga bajo; en la de los domingos hay ruido de cocina tras las 22:00 (no poner material susurrado ahí).\nCalendario: semanal los martes; un estreno de material nuevo cada dos semanas; cuando la página de 5 aguante tres semanas, pedir 7 minutos.' }],
      consejos: ['La información de sala se pide con educación y se agradece dos veces: la primera, al preguntar; la segunda, tras el set.', 'Revisa el mapa antes de cada mic, no después: los trucos sirven antes de subir.'],
      criterios: ['¿Al menos tres mics documentados con su forma de entrada?', '¿El calendario tiene frecuencia concreta y material asignado?', '¿El mapa incluye reglas de sala aprendidas, no supuestas?']
    },
    {
      id: 'm14-habito',
      titulo: 'Historia primero y hábito de los dos minutos',
      objetivo: 'Aplicar Nihill: elegir el material por su historia antes que por sus chistes, e instalar el hábito diario mínimo de dos minutos.',
      duracion: '15 min + seguimiento',
      consigna: '<p>Dos partes. Primera, la prueba de historia: revisa tus tres mejores piezas actuales y para cada una responde ¿qué historia estoy contando (no qué chistes estoy soltando)? Si una pieza no tiene historia, anota qué le falta (objetivo, obstáculo, cambio). Segunda parte, el diseño del hábito: define tus dos minutos diarios (qué harás exactamente, a qué hora, con qué regla de inicio ridículamente fácil) y fija cómo marcarás la cadena de días. Comprométete a una semana completa antes de evaluar.</p>',
      fields: [
        { key: 'historia1', label: 'Pieza 1: ¿qué historia cuenta? (si no tiene, ¿qué le falta?)', ph: 'Historia: … / Le falta: …', tall: true },
        { key: 'historia2', label: 'Pieza 2: ¿qué historia cuenta?', ph: '…', tall: true },
        { key: 'historia3', label: 'Pieza 3: ¿qué historia cuenta?', ph: '…', tall: true },
        { key: 'habito', label: 'Mi hábito de dos minutos (qué, cuándo, regla de inicio fácil)', ph: 'Qué: … / Cuándo: … / Inicio fácil: abrir la app y…', tall: true },
        { key: 'cadena', label: 'Cómo marcaré la cadena de días', ph: '…' }
      ],
      ejemplo: [{ label: 'Ejemplo desarrollado', text: 'Historia 1 (reloj inteligente): cuento cómo mi propio cuerpo dejó de ser de fiar y un aparato tomó el mando; tiene objetivo (recuperar autonomía) y obstáculo (el aparato tiene razón). Completa.\nHistoria 2 (ascensor del edificio): ahora mismo son tres chistes sueltos sobre vecinos; falta el objetivo (ser aceptado en la comunidad) y un cambio. Anotado para el módulo 05.\nHistoria 3 (cena de Navidad): la historia existe pero la cuento desde el final; falta el contexto mínimo.\nHábito: dos minutos al cerrar el ordenador del trabajo, con la cena aún en la mesa; inicio fácil: abrir la app y escribir una frase de cualquier campo.\nCadena: X en el calendario de la pared, junto al café; la semana vale si tiene cinco X, no siete.' }],
      consejos: ['El hábito se diseña para el peor día, no para el mejor: si tu plan necesita cuarenta minutos de paz, no es un hábito, es un deseo.', 'Una pieza sin historia no se tira: se anota lo que le falta, porque suele ser una sesión de dos minutos, no un problema de talento.'],
      criterios: ['¿Las tres piezas tienen historia identificable o el déficit documentado?', '¿El hábito define qué, cuándo y regla de inicio fácil?', '¿El marcado de la cadena es visible y con tolerancia realista?']
    },

    { id: 'm14-incidentes', titulo: 'E · Mi protocolo de incidentes',
      objetivo: 'Escribir por adelantado tu respuesta a los tres incidentes de sala, con frases propias ensayadas.',
      duracion: '20–30 min',
      consigna: `<p>Para cada incidente (heckler, público que habla, noche imposible) escribe: tu frase de respuesta preparada (una sola, corta, en tu registro), la señal de escalada (cuándo dejas de gestionarlo tú) y la regla de vuelta (qué haces justo después para volver a tu texto). Después ensáyalo en voz alta: las tres frases dichas en voz alta, con calma, dos veces cada una. Un protocolo no ensayado es una idea, no un protocolo.</p>`,
      fields: [
        { key: 'heckler', label: 'Heckler: frase, señal de escalada y vuelta al texto', ph: '', tall: true },
        { key: 'ruido', label: 'Público que habla: frase, señal y vuelta', ph: '', tall: true },
        { key: 'noche', label: 'Noche imposible: mi regla de cierre y qué apunto en el diario', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Heckler: frase «gracias por el ensayo, yo también ensayo, pero gratis». Escalada: segunda intervención del mismo → organizador. Vuelta: retomar la última frase de mi texto antes de la interrupción.\nPúblico que habla: frase «esto es mejor si se escucha: lo repito una vez». Escalada: si sigue tras dos frases → acercarme al ruido y bajar intensidad. Vuelta: el siguiente chiste más fuerte del set.\nNoche imposible: regla de cierre «termino con el cierre ensayado, agradezco, apunto causas». En el diario: causa (formato / sala / material), una cosa aprendida, fecha del siguiente mic.' }],
      consejos: ['La frase de respuesta debe sonar a ti, no a un manual: si no la dirías, no la ensayes.', 'El protocolo se revisa después de cada mic real: cada incidente enseña una frase mejor.'],
      criterios: ['¿Cada incidente tiene frase propia, señal de escalada y vuelta?', '¿Las frases están ensayadas en voz alta?'] }
  ],

  resultado: 'Un plan de mic con fecha real, la plantilla de diario instalada como hábito, una página de 5 minutos cronometrada y un mapa vivo de tu circuito con calendario. Más el cambio de régimen: el material se escribe en casa, pero se termina en la sala — y cada mic devuelve al cuaderno más material del que se llevó.'
}
);
