/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 01 y 02
   Contenido original inspirado en los enfoques de Judy Carter,
   Greg Dean, Gene Perret y Steve Kaplan (ver bibliografía).
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm01',
  slug: 'materia-prima',
  num: '01',
  titulo: 'Materia prima: encontrar temas',
  sub: 'La comedia no nace en el escenario: nace en tu vida cotidiana.',
  objetivo: 'Aprender a encontrar material cómico en tu propia vida y a construir una biblioteca inicial de ideas con potencial de desarrollo.',
  comoUsarlo: 'Lee las secciones en orden y haz los ejercicios al llegar a ellos. No intentes escribir chistes todavía: este módulo va de acumular materia, no de pulirla. Un buen chiste futuro empieza casi siempre como una nota fea escrita hoy.',

  secciones: [
    { t: 'Qué constituye una materia cómica', h: `
      <p>Una materia cómica no es «algo gracioso que me pasó». Es cualquier área de tu experiencia sobre la que <strong>tienes una reacción personal</strong>: te saca de quicio, te da vergüenza, te obsesiona, te da miedo, te parece injusto o absurdo. La gracia no está en el hecho en sí, sino en <em>tu relación</em> con el hecho.</p>
      <p>Un malentendido en el aeropuerto no es material cómico. Un malentendido en el aeropuerto <strong>sobre lo que significa para ti viajar con alguien que se cree experto en aeropuertos</strong>: eso ya es materia prima.</p>
      <div class="inset"><strong>Regla práctica:</strong> si puedes contarlo sin pasión («me pasó X y ya está»), probablemente no es material. Si al contarlo te alteras, te ríes, te defiendes o te justificas, ahí hay algo. La emoción es el detector.</div>` },
    { t: 'Tema, observación, opinión, premisa y chiste', h: `
      <p>Son cinco niveles distintos y conviene no mezclarlos:</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Nivel</th><th>Qué es</th><th>Ejemplo</th></tr></thead>
        <tbody>
          <tr><td><strong>Tema</strong></td><td>El área general de la que hablas.</td><td>«Los grupos de WhatsApp familiares»</td></tr>
          <tr><td><strong>Observación</strong></td><td>Un hecho concreto que has notado.</td><td>«Mi tía reenvía cadenas de buenos días con rosas animadas»</td></tr>
          <tr><td><strong>Opinión</strong></td><td>Lo que tú piensas de ese hecho.</td><td>«Un reenvío de rosas es un cáchate emocional: no implica cariño, implica zero esfuerzo»</td></tr>
          <tr><td><strong>Premisa</strong></td><td>La opinión dicha como enunciado con tensión: algo que el público puede discutir.</td><td>«En mi familia el afecto se mide en megas»</td></tr>
          <tr><td><strong>Chiste</strong></td><td>La construcción técnica que convierte la premisa en sorpresa: preparación + remate (y etiquetas).</td><td>«Mi abuela me manda un corazón animado cada mañana. Es su manera de decir “sigues soltero”.»</td></tr>
        </tbody>
      </table></div>
      <p>Mucha gente intenta escribir chistes directamente desde el tema. El salto de calidad está en pasar por la opinión y la premisa: sin un punto de vista, solo tienes un reportaje de tu semana.</p>` },
    { t: 'Lo personal que se vuelve universal', h: `
      <p>Un error de principiante es creer que las experiencias personales son «poco interesantes porque solo me pasan a mí». Al revés: cuanto más específico es el detalle, más reconocible resulta para los demás. Nadie se casa con tu cuñado exacto, pero todo el mundo tiene un cuñado.</p>
      <p>El mecanismo es: <strong>tú cuentas lo concreto; el público rellena con lo suyo</strong>. Si dices «mi madre», cada persona del público tiene una madre y tus frases activan la suya. Si dices «las madres en general», nadie ve a nadie.</p>
      <p>Esto conecta con el principio que Judy Carter desarrolla en su trabajo sobre encontrar material en la propia vida: tus mayores frustraciones y obsesiones suelen contener tu mejor material, precisamente porque te importan de verdad. (Ver <a href="#/bibliografia">bibliografía</a>.)</p>` },
    { t: 'De la frustración a la idea', h: `
      <p>Las frustraciones son minas de oro porque incluyen, gratis, tres cosas: un enemigo (la situación), una emoción (el cabreo) y un objetivo (lo que quieres que pase y no pasa).</p>
      <ol class="compact">
        <li>Nombra la frustración de forma concreta («el cacharro de la cocina que pita cuando acaba, no cuando quema»).</li>
        <li>Formula qué esperabas («pitar = avisar, no celebrar»).</li>
        <li>Pregúntate: ¿quién diseña estas cosas? ¿quién más vive esto? ¿qué haría yo si fuera el dueño del mundo?</li>
        <li>Busca la pregunta que hace reír: «¿qué clase de persona…?» y «¿qué clase de mundo es este en el que…?».</li>
      </ol>
      <p class="help">Nota: no busques todavía el remate. Busca la tensión. Los remates llegan solos cuando la tensión está bien plantada (módulo 04).</p>` },
    { t: 'Las contradicciones personales', h: `
      <p>Una contradicción es la distancia entre lo que proyectas y lo que haces. Es material cómico de primer nivel porque el humor vive de la tensión entre dos verdades incompatibles.</p>
      <div class="example"><span class="ex-label">Ejemplo desarrollado (original de este curso)</span>Imagen: me presento como una persona minimalista, sin apegos.
Realidad: tengo una caja de cables «por si acaso» que me he mudado a tres pisos.

Ángulo: la austeridad como religión que practico con fanatismo... excepto cuando toca practicarla.</div>
      <p>El ejercicio «A. Inventario de experiencias» de abajo incluye la búsqueda de contradicciones; el módulo 06 (persona escénica) las explotará a fondo.</p>` },
    { t: 'El detalle específico', h: `
      <p>«Fui a un restaurante malo» no es nada. «Pedí un risotto que llegó en el mismo plato hondo que el anterior cliente había usado para la sopa, y el camarero lo sabía» empieza a ser algo. El detalle específico hace tres trabajos: crea imagen, da autoridad (parece verdad porque nadie inventa eso) y entrega al público el material visual del que se ríe.</p>
      <p>Gene Perret insiste en la idea generativa: la escritura de comedia es, ante todo, una producción masiva de material. Escribe mucho, ordena después. (Ver bibliografía.)</p>` },
    { t: 'Dónde buscar: recuerdos, vergüenzas, miedos y obsesiones', h: `
      <ul class="compact">
        <li><strong>Vergüenzas:</strong> los momentos que jamás cuentas son, estadísticamente, los que más generan risa cuando por fin los cuentas. El público se identifica con el que cae, no con el que gana.</li>
        <li><strong>Miedos:</strong> un miedo confesado con honestidad crea complicidad instantánea. Además los miedos vienen con lógica absurda propia: material garantizado.</li>
        <li><strong>Obsesiones:</strong> aquello en lo que piensas más de lo razonable. Si tú te obsesionas con algo, puedes llevar al público a obsesionarse contigo.</li>
        <li><strong>Recuerdos de infancia y adolescencia:</strong> funcionan porque todos los del público pasaron por aquello, pero tú tienes los detalles exactos.</li>
        <li><strong>Gente que conoces:</strong> el payaso de la oficina, el familiar que siempre dice lo mismo. Ojo: cambia nombres, mezcla rasgos y protégete. El objetivo no es ajusticiar a nadie, es retratar patrones.</li>
      </ul>` },
    { t: 'El raye: la herida que se convierte en material', h: `
      <p>El monologuista colombiano Gonzalo Valderrama, en <em>Del Raye a la Rutina</em>, pone nombre a la materia prima más honesta del stand-up: <strong>el raye</strong>. Un raye es la fisura que dejan en la cabeza los dolores cotidianos —la rabia, el desamor, el olvido, la frustración que no se resolvió— esa cosa que te sigue rondando meses después y que ya no puedes contar en una cena porque «sigue vivo» (ver bibliografía).</p>
      <p>La tesis de Valderrama invierte el orden habitual del taller: no buscas material en tu vida y ya; <strong>empiezas por lo que te duele</strong>, porque el raye reúne las tres condiciones del mejor material: te obsesiona (tendrás versiones nuevas durante años), te importa de verdad (la sala lo nota) y tiene punto de vista natural (nadie es neutro con su propio raye). La rutina, en este marco, no es «contar un chiste sobre algo»: es <strong>convertir el raye en algo que puedes sostener, mirar y rematar</strong> — la comedia como forma de hablar a través de los demonios interiores en vez de hablar de ellos.</p>
      <div class="inset"><strong>Diferencia con la queja:</strong> el raye contado como queja pide permiso a la sala («no soy yo, es él»); el raye convertido en rutina se hace cargo («esto me pasa, así reacciono, así de absurdo es»). La queja busca aliados; la rutina, complicidad. El mismo contenido, dos relaciones distintas con el público.</div>` },
    { t: 'Tu rutina diaria: el plan de 5, 10 y 15 minutos', h: `
      <p>La materia prima no se encuentra: se <strong>visita</strong>. Un plan diario breve hace por tu inventario más que una tarde de inspiración al mes, porque el humor es un músculo de mirada, no de talento. El esquema clásico de los cuadernos de humor (ver bibliografía: ejercicios diarios para desarrollar el humor) se adapta así:</p>
      <ul class="compact">
        <li><strong>5 minutos (nivel mínimo, para días imposibles):</strong> anota una sola cosa que te haya llamado la atención hoy. Una frase, sin pulir. La cadena importa más que el contenido.</li>
        <li><strong>10 minutos (nivel por defecto):</strong> tres notas + una con su ángulo: qué opinas tú. Esto ya es materia del módulo 02.</li>
        <li><strong>15 minutos (nivel de avance):</strong> las tres notas + una convertida en observación cómica completa (hecho, opinión, premisa) y reutilizable como ejercicio del laboratorio de creatividad.</li>
      </ul>
      <p>La regla de supervivencia: el mínimo es 5 minutos y los 5 minutos cuentan. Una racha rota se reanuda sin castigo; una cuaderno diario se convierte en cantera (módulo 04) y en radar de rayes (módulo 01).</p>` }
  ],

  ejercicios: [
    { id: 'm01-inv', titulo: 'A · Inventario de experiencias',
      objetivo: 'Producir 50 notas personales clasificadas: la cantera de todo lo que viene después.',
      duracion: '30–45 min',
      consigna: `<p>Escribe listas rápidas, sin autocensura y sin intentar que sean graciosas. Escribe <strong>hechos concretos</strong>, no categorías. Mal: «discusiones con mi hermano». Bien: «la discusión con mi hermano por quién pagó el último taxi, que lleva 4 años abierta».</p>`,
      fields: [
        { key: 'vergonzosos', label: '10 recuerdos vergonzosos', ph: 'Uno por línea…', tall: true },
        { key: 'absurdas', label: '10 situaciones absurdas que te han pasado', ph: 'Uno por línea…', tall: true },
        { key: 'frustraciones', label: '10 frustraciones actuales', ph: 'Uno por línea…', tall: true },
        { key: 'habitos', label: '10 hábitos tuyos', ph: 'Uno por línea…', tall: true },
        { key: 'contradicciones', label: '10 contradicciones tuyas', ph: 'Uno por línea…', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Contradicciones:\n1. Digo que odio las cadenas de WhatsApp y las reenvío.\n2. Me presento espontáneo y llevo el finde planificado en notas.\n3. Predico desconexión digital y sueño con que alguien vea mis historias.' }],
      consejos: ['Escribe primero, piensa después. Este ejercicio se puntúa por cantidad.', 'Si te atascas, cambia de década: ¿qué te avergonzaba a los 12 años?', 'Guarda la lista entera, incluso lo que hoy te parece flojo: dentro de un mes lo verás distinto.'],
      criterios: ['¿Llegaste a la cifra pedida?', '¿Son hechos concretos y no categorías?', '¿Hay al menos 5 que te den un poco de vergüenza releer?'] },

    { id: 'm01-temas', titulo: 'B · Cinco temas de sketches',
      objetivo: 'Convertir cinco elementos de tu inventario en temas con potencial de desarrollo.',
      duracion: '20–30 min',
      consigna: `<p>Elige cinco notas del ejercicio anterior y, para cada una, completa: qué pasa (hecho), qué opinas tú (punto de vista), a quién más le pasa (dimensión universal) y cuánto podrías contar (potencial).</p>`,
      fields: [
        { key: 't1', label: 'Tema 1 — hecho / mi opinión / a quién más le pasa / ¿puedo hablar 2 minutos de esto?', ph: '', tall: true },
        { key: 't2', label: 'Tema 2', ph: '', tall: true },
        { key: 't3', label: 'Tema 3', ph: '', tall: true },
        { key: 't4', label: 'Tema 4', ph: '', tall: true },
        { key: 't5', label: 'Tema 5', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Hecho: mi gimnasio me escribe para felicitarme por "tu racha de 3 visitas".\nOpinión: el marketing del gimnasio mide éxito por culpas evitadas.\nUniversal: todo el mundo ha pagado por un gimnasio a distancia.\nPotencial: alto — hay personaje (el gimnasio como pareja tóxica), escalada y cierre.' }],
      consejos: ['Prioriza temas sobre los que tengas una emoción real, no solo temas "raros".', 'Un tema con potencial suele venir con personaje y obstáculo incluidos.'],
      criterios: ['¿Cada tema tiene opinión tuya, no solo descripción?', '¿Al menos uno te apetece contarlo en voz alta ya?'] },

    { id: 'm01-detalle', titulo: 'C · El detalle que me obsesiona',
      objetivo: 'Transformar pequeñas irritaciones en observaciones cómicas con lógica propia.',
      duracion: '15–20 min',
      consigna: `<p>Elige 3 cosas pequeñas que te provocan una reacción desproporcionada. Para cada una escribe: qué es, qué reacción te provoca, por qué crees que te molesta, y una observación cómica que empiece por «Lo que me vuelve loco de… no es X, es…».</p>`,
      fields: [
        { key: 'd1', label: 'Obsesión 1', ph: 'Qué / reacción / por qué / observación cómica…', tall: true },
        { key: 'd2', label: 'Obsesión 2', ph: '', tall: true },
        { key: 'd3', label: 'Obsesión 3', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Obsesión: la gente que se pone los auriculares para decir "perdón, tienes un momento".\nObservación: ponerte un auricular para hablar es el equivalente adulto de taparte la cara creyendo que así desapareces.' }],
      consejos: ['Cuanto más pequeña la obsesión, mejor: el despropósito está en la proporción, no en el tema.', 'No expliques demasiado: una observación cómica da por supuesta la lógica.'],
      criterios: ['¿Se entiende la obsesión en una frase?', '¿La observación tiene un punto de vista, no solo una queja?'] },

    { id: 'm01-mina', titulo: 'D · La mina autobiográfica',
      objetivo: 'Explorar por etapas vitales y detectar 3 historias con potencial real de bit.',
      duracion: '25–35 min',
      consigna: `<p>Recorre tu vida por etapas (infancia, instituto, primera casa, familia, trabajo, viajes, relaciones) y anota en cada una las historias que <em>siempre acaban contando en las cenas</em>. Luego marca las tres que te apetezca trabajar: por qué funcionan, qué detalle es el mejor y cuál es el conflicto.</p>`,
      fields: [
        { key: 'etapas', label: 'Exploración por etapas', ph: 'Infancia: …\nInstituto: …\nFamilia: …\nTrabajo: …', tall: true },
        { key: 'top3', label: 'Las 3 historias con más potencial (conflicto y mejor detalle)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Instituto: estuve a punto de representar "Hamlet" con un cómic de lectura rápida porque nadie había leído la obra, incluido yo.\nConflicto: impostar cultura frente a reconocer la ignorancia en público.\nMejor detalle: el momento en que el profesor me pregunta qué significa "ser o no ser" y digo "es un dilema de transporte".' }],
      consejos: ['Las historias que ya funciona en cenas son las que el público de un bar aceptará antes.', 'Anota siempre el mejor detalle: la escena vive ahí.'],
      criterios: ['¿Hay conflicto (algo que querer y algo que lo impide)?', '¿Puedes señalar un detalle que solo tú sabes?'] },
        { id: 'm01-raye', titulo: 'E · Inventario de rayes',
      objetivo: 'Identificar los dolores no resueltos que ya tienes encima y elegir el primero a convertir en material.',
      duracion: '20–30 min',
      consigna: `<p>Sin buscarles la gracia todavía, lista hasta diez rayes tuyos: cosas que te siguen rondando, frustraciones vivas, desamores, rabias pequeñas que ya deberías haber soltado. Para cada uno anota su edad (cuándo empezó) y si sigue activo. Después elige el más activo y escribe: qué pasó (hechos), cómo reaccionas tú cuando vuelve a pasar (tu patrón), y una primera frase que lo diga en voz alta como lo dirías en un escenario — no como queja, haciéndote cargo.</p>`,
      fields: [
        { key: 'rayes', label: 'Los rayes (con su edad)', ph: '1) … (empezó en 20XX, sigue activo)', tall: true },
        { key: 'elegido', label: 'El raye elegido: hechos y tu patrón', ph: '', tall: true },
        { key: 'frase', label: 'La primera frase (haciéndote cargo, no quejándote)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Raye elegido: mi grupo de amigos del barrio organiza planes y los cancela. Edad: 7 años, activísimo.\nPatrón: sigo proponiendo planes y preparándome como si fuera el primero.\nPrimera frase: «Mi plan de sábado lleva siete años en producción. Es el proyecto más ambicioso de mi grupo de amigos y el único que nunca sale.»' }],
      consejos: ['Un raye con más de dos años de antigüedad es mejor material que uno reciente: tiene capas y tiene obsesión.', 'Si un raye duele demasiado para contarlo hoy, anótalo igual: está en la lista y la lista espera.'],
      criterios: ['¿Hay al menos seis rayes con edad y estado?', '¿El raye elegido tiene hechos y patrón (no solo emoción)?', '¿La primera frase te hace cargo del problema en vez de pedir permiso?'] },

    { id: 'm01-rutina', titulo: 'F · Mi plan diario de materia prima',
      objetivo: 'Diseñar y arrancar tu rutina diaria de notas: 5, 10 o 15 minutos según el día.',
      duracion: '15–20 min',
      consigna: `<p>Elige tu nivel por defecto (5, 10 o 15 minutos) y a qué hora lo encaja tu día real, no tu día ideal. Escribe la regla de inicio fácil (qué haces exactamente en los primeros 30 segundos: abrir la nota del móvil, el cuaderno, la app) y la regla de racha (qué cuenta como día hecho y qué pasa si lo rompes). Después, hazlo hoy: escribe tus primeras notas de nivel mínimo en el último campo.</p>`,
      fields: [
        { key: 'nivel', label: 'Mi nivel por defecto y mi hora real', ph: '', tall: false },
        { key: 'reglas', label: 'Regla de inicio fácil y regla de racha', ph: '', tall: true },
        { key: 'hoy', label: 'Las notas de hoy (nivel mínimo ya cumplido)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Nivel: 10 minutos, con el café de las 8:40, en la nota del móvil titulada "mina".\nInicio fácil: abrir la nota y escribir la primera palabra que me vino hoy. Sin borrar.\nRacha: día hecho = nota abierta, aunque sea una línea. Rota = se reanuda mañana sin letra pequeña.\nNotas de hoy: 1) El ascensor del gimnasio huele a logro. 2) Mi barrio tiene tres panaderías y ninguna abre cuando trabajo. 3) La caja del super pregunta si todo bien y nadie responde de verdad.' }],
      consejos: ['La nota se escribe, no se juzga: juzgar es del módulo 02.', 'Si un día no sale nada, escribe por qué no salió: también es dato de materia prima.'],
      criterios: ['¿El nivel elegido encaja con tu día real (no el ideal)?', '¿La regla de racha tolera un día malo?', '¿Hay notas escritas hoy mismo?'] }
  ],

  resultado: 'Una biblioteca inicial con al menos 20–50 ideas personales clasificadas (vergonzosos, absurdos, frustraciones, hábitos, contradicciones, obsesiones y tres historias candidatas a bit). Guarda todo: lo usarás en los módulos 02, 04, 05 y 06.'
},

{
  id: 'm02',
  slug: 'mirada-comica',
  num: '02',
  titulo: 'Mirada cómica: encontrar ángulos',
  sub: 'Cualquier tema está gastado. Ningún ángulo lo está.',
  objetivo: 'Desarrollar una perspectiva propia: pasar de describir la realidad a juzgarla desde un sitio concreto y reconocible.',
  comoUsarlo: 'Recupera tus temas del módulo 01. Cada ejercicio te pedirá girarlos. No busques "el ángulo correcto": un tema fuerte aguanta cinco, diez, veinte ángulos, y cada uno es un chiste distinto.',

  secciones: [
    { t: 'Qué es un ángulo cómico', h: `
      <p>Un ángulo es <strong>la posición concreta desde la que hablas de un tema</strong>: quién eres tú cuando hablas, qué quieres, a quién acusas y qué te propone el tema. Dos cómicos con el mismo tema pero distinto ángulo hacen dos shows distintos.</p>
      <p>La diferencia clave: <em>hablar de un tema</em> es informativo; <em>tener una opinión sobre él</em> es cómico. La opinión crea tensión (alguien podría estar en desacuerdo), y la tensión es el terreno donde crecen las risas.</p>
      <div class="example"><span class="ex-label">Mismo tema, dos ángulos (ejemplos originales)</span>Tema: los traductores automáticos.

Ángulo 1 (víctima): "Traduje con el móvil "estoy constipado" y pedí una pizza con anchoas. Hice las dos cosas a la vez y el teléfono solo entendió una."

Ángulo 2 (acusador): "El traductor automático no te traduce: te hace interpretar. Da igual lo que digas: él decide quién eres hoy."</div>` },
    { t: 'Observación frente a juicio', h: `
      <p>Una observación dice: «así es el mundo». Un juicio dice: «así <em>debería</em> ser y no lo es». Los chistes con más fuerza combinan los dos: describen algo que todos han visto (empatía) y lo juzgan desde un extremo (sorpresa).</p>
      <p>Consejo de taller: después de cada observación, escríbele detrás un «y lo que me molesta es…» o «y me parece perfecto, porque…». La segunda mitad es la que te da el ángulo.</p>` },
    { t: 'El repertorio de actitudes', h: `
      <p>Estas actitudes son ángulos a los que puedes recurrir cuando un tema se queda plano. Ninguna es "la buena": son colores de una paleta.</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Actitud</th><th>Pregunta que la activa</th><th>Microejemplo (original)</th></tr></thead>
        <tbody>
          <tr><td>Exageración</td><td>¿Y si lo llevara al límite?</td><td>«Mi plan de ahorro es ambicioso: dejar de pagar cosas.»</td></tr>
          <tr><td>Ironía</td><td>¿Puedo felicitar lo que odio?</td><td>«Adoro que la aerolínea me felicite por llegar a tiempo. Con tres horas de retraso: puntuales al día siguiente.»</td></tr>
          <tr><td>Sarcasmo</td><td>¿Cómo lo alabo fingiendo entusiasmo?</td><td>«Genial, el grupo de vecinos discute el ascensor desde marzo. Casi un hábito religioso.»</td></tr>
          <tr><td>Absurdo</td><td>¿Y si la lógica fuera otra?</td><td>«Los recambios del aspirador cuestan más que el aspirador. Se venden por piezas para que el aparato muera con dignidad.»</td></tr>
          <tr><td>Autodesprecio</td><td>¿En qué salgo perdiendo yo?</td><td>«Hice una lista de metas del año. Está en la cartera, como un talismán de decepciones.»</td></tr>
          <tr><td>Mala fe</td><td>¿Puedo argumentar lo indefendible con total seriedad?</td><td>«No es que llegue tarde: es que respeto el tiempo de los demás lo justo.»</td></tr>
          <tr><td>Perspectiva inesperada</td><td>¿Qué pensaría el otro implicado?</td><td>«Desde el punto de vista del sofá, yo soy un huésped que lleva doce años sin irse.»</td></tr>
        </tbody>
      </table></div>
      <p>Este catálogo es una herramienta de escritura práctica: si te atascas, recorre la tabla y pruébalas todas. Cinco minutos por actitud.</p>` },
    { t: 'La regla del extremo honesto', h: `
      <p>El ángulo más potente casi siempre está en el extremo donde <strong>tú sales mal parado o donde tu opinión es impopular</strong>. Elogiar lo obvio no arriesga nada. Decir «yo soy el problema» o «todos están equivocados y soy yo quien lo ve» compromete al autor, y el público se ríe de quien se compromete.</p>
      <p>Esto se vincula con el principio que Steve Kaplan describe en torno al personaje cómico: el humor surge de personajes que, persiguiendo lo que quieren, se comportan de forma mal adaptada (ver <a href="#/bibliografia">bibliografía</a>). En la escritura personal, tu "mal adaptación" es tu mina.</p>` },
    { t: 'La cadena tópico → actitud → premisa', h: `
      <p>La escuela argentina (el método que enseñan Martín Pugliese y Flor D'Agostino en su curso, y que Kristof Micholt recoge en su manual) insiste en una cadena de tres eslabones que este módulo recorre en orden inverso:</p>
      <ul class="compact">
        <li><strong>Tópico</strong> (el tema que eliges): la materia. Lo más genérico posible al principio: el supermercado, la familia, el trabajo.</li>
        <li><strong>Actitud</strong> (lo que sientes tú sobre ese tópico): la energía y la dirección. No hay stand-up sin actitud: el mismo tópico con odio, con vergüenza o con miedo produce tres shows distintos.</li>
        <li><strong>Premisa</strong> (el tópico + la actitud en una frase): el punto de partida de cada chiste. Siempre vuelven las mismas ocho actitudes básicas: <em>odio, me parece raro, me molesta, me da miedo, es difícil, es estúpido, me da vergüenza, me incomoda</em>.</li>
      </ul>
      <p>Dos reglas de la escuela sobre la premisa: debe <strong>generar interés</strong> (algo discutible, no una constatación) y la actitud debe <strong>verse al decirla</strong> — la vergüenza que solo está en el papel no existe. Y un consejo de proceso: en la primera frase de un chiste (tópico y actitud) no se busca ser gracioso; se busca ser sincero. La gracia llega después, en la preparación y el remate (módulo 04).</p>` }
  ],

  ejercicios: [
    { id: 'm02-cinco', titulo: 'A · Cinco ángulos para un mismo tema',
      objetivo: 'Comprobar que un tema aguanta muchas posturas y elegir la tuya.',
      duracion: '15–20 min',
      consigna: `<p>Elige un tema de tu inventario. Escríbelo en cinco versiones, cada una respondiendo a una actitud distinta (usa la tabla de actitudes de la teoría). Marca con asterisco la que más se parece a cómo hablas en la vida real.</p>`,
      fields: [{ key: 'angulos', label: 'Tema + cinco ángulos', ph: 'Tema: …\n1. Exageración: …\n2. Ironía: …\n3. Absurdo: …\n4. Autodesprecio: …\n5. Mala fe: …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tema: comprar muebles de montaje.\n1. Exageración: "Los muebles de montaje son el trabajo de fin de carrera de una relación".\n2. Ironía: "Adoro que las instrucciones empiecen con una sonrisa: es el último momento agradable".\n3. Absurdo: "El tornillo sobrante no es un error: es una ofrenda a los dioses del hogar".\n4. Autodesprecio: "Yo termino los muebles con cinco tornillos fuera y mucha dignidad".\n5. Mala fe: "No es que monte mal los muebles: es que el diseño incorpora piezas simbólicas".' }],
      consejos: ['No corrijas los primeros intentos: el objetivo es ver el abanico.', 'El ángulo con asterisco te está diciendo algo sobre tu voz (módulo 07).'],
      criterios: ['¿Las cinco versiones suenan a cinco personas distintas?', '¿Al menos una te hace sonreír al releerla?'] },

    { id: 'm02-twiste', titulo: 'B · Twiste ton angle (gira el enfoque)',
      objetivo: 'Adaptación ampliada del ejercicio publicado por Standup France (ver bibliografía): partir de una premisa y derivar 3–5 enfoques con lógicas distintas.',
      duracion: '15–20 min',
      consigna: `<p>Escribe una premisa breve. Gírala cambiando el elemento responsable: 1) yo soy el problema, 2) el otro es el problema, 3) el sistema es el problema, 4) nadie es el problema pero el mundo es absurdo, 5) el objeto habla. Cada giro debe poder desarrollarse como chiste distinto.</p>`,
      fields: [{ key: 'premisa', label: 'Premisa inicial', ph: 'Una frase con tensión…' }, { key: 'giros', label: 'Los cinco giros', ph: '1) Yo: …\n2) El otro: …\n3) El sistema: …\n4) El mundo: …\n5) El objeto: …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Premisa: "Compré un robot aspirador para ahorrar tiempo".\n1) Yo: "Compré un robot aspirador para no aspirar. Ahora muevo los muebles para el robot: trabajo para mi empleado".\n2) El otro: "Mi compañera de piso le da nombre, le habla y lo defiende en las discusiones domésticas".\n3) El sistema: "El robot mapea tu casa. Lo que no dice es qué hace con el mapa".\n4) El mundo: "Vivimos en la época en que la aspiración es una tarea delegable y el afecto, no".\n5) El objeto: "Desde su punto de vista, la casa es un continente hostil y los cables, depredadores".' }],
      consejos: ['Cada giro cambia quién tiene el poder en la escena: esa es la palanca.', 'Si dos giros suenan iguales, uno de los dos no giró de verdad.'],
      criterios: ['¿Cada enfoque podría sostener un chiste por sí solo?', '¿Hay alguno que no habías considerado antes?'] },

    { id: 'm02-perspectiva', titulo: 'C · El cambio de perspectiva',
      objetivo: 'Contar una situación desde el punto de vista de personajes implicados distintos.',
      duracion: '15–20 min',
      consigna: `<p>Elige una situación real tuya. Cúbrela tres veces: desde tu punto de vista, desde el del otro implicado y desde el de un testigo absurdo (un objeto de la escena, un animal, un vecino). Mantén los hechos, cambia el discurso.</p>`,
      fields: [{ key: 'situacion', label: 'La situación en dos líneas', ph: '' }, { key: 'tres', label: 'Las tres perspectivas', ph: 'Yo: …\nEl otro: …\nEl testigo: …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Situación: me quedó atrapada la camiseta en el probador.\nYo: "Peleé dos minutos con la camiseta como si fuera un pulso legal".\nEl otro (empleado): "Escuché una discusión monólogo-dentro-de-una-prenda y decidí no entrar".\nEl testigo (el probador): "Aquí he visto cosas. Esa camiseta ganó".' }],
      consejos: ['El personaje del objeto casi siempre es el más gracioso porque no tiene nada que perder.', 'Cambia también el vocabulario: cada personaje habla distinto.'],
      criterios: ['¿Cada versión tiene su propio tono?', '¿La de testigo absurdo aporta algo que la tuya no ve?'] },

    { id: 'm02-mundo', titulo: 'D · Mi mundo en una frase',
      objetivo: 'Adaptación del ejercicio "Ton monde en une phrase" (Standup France, ver bibliografía): condensar tu visión del mundo en una frase humorística que funcione como carta de presentación.',
      duracion: '10–15 min',
      consigna: `<p>Completa: «En mi mundo, …». Busca una frase que, si un desconocido la oyera, ya supiera cómo escribes y de qué te ríes. Haz cinco intentos y quédate con el que defenderías en una fiesta.</p>`,
      fields: [{ key: 'frases', label: 'Cinco frases "En mi mundo…"', ph: '1. …\n2. …\n3. …\n4. …\n5. …', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: '1. En mi mundo, "lo gestiono mañana" es un sistema de gestión con trayectoria.\n2. En mi mundo, los planes sociales se cancelan por interno: agotamiento espiritual.\n3. En mi mundo, contestar un mensaje a las 48 horas es un acto de pudor.' }],
      consejos: ['La frase debe tener un punto de vista discutible, no solo describirte.', 'Si suena a biografía seria, exagérale un grado.'],
      criterios: ['¿Podrías abrir un show con ella?', '¿Te define mejor que tu currículum?'] },

    { id: 'm02-desproporcion', titulo: 'E · La opinión desproporcionada',
      objetivo: 'Defender una opinión absurda con la seriedad de un asunto de estado.',
      duracion: '15 min',
      consigna: `<p>Elige algo trivial (el tamaño de las aceitunas, la música de espera, el orden del equipaje de mano) y escribe un alegato de 6–8 frases defendiéndolo como si fuera una reforma constitucional. Usa lenguaje solemne para un asunto nimio: ese contraste es el motor.</p>`,
      fields: [{ key: 'alegato', label: 'El alegato', ph: '', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Asunto: la primera rebanada del pan de molde.\n"Honorable público: durante años, alguien ha cogido la primera rebanada —la que no tiene una cara, la rebanada técnica— y la ha dejado al fondo. Esa persona está entre nosotros. Exijo un registro. La rebanada técnica no es desechable: es la portada del libro. Quien la salta, no respeta el orden ni la asignación del destino".' }],
      consejos: ['Cuanto más nimio el tema y más alto el registro, mejor funciona.', 'Incluye al menos una "medida" concreta (multa, censo, tribunal).'],
      criterios: ['¿El registro se mantiene solemne de principio a fin?', '¿Hay una propuesta concreta y ridícula?'] },

    { id: 'm02-abogado', titulo: 'F · El abogado del diablo',
      objetivo: 'Defender una postura contraria a la tuya real: entrenar la mala fe argumental.',
      duracion: '15–20 min',
      consigna: `<p>Piensa algo que realmente detestas o criticas. Ahora escribe su defensa más entusiasta: haz de abogado del diablo con tal convicción que el público dude un segundo de si lo dices en serio. La comicidad nace de la precisión de los argumentos malvados.</p>`,
      fields: [{ key: 'defensa', label: 'La defensa entusiasta', ph: '', tall: true }],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tesis defendida: la rueda de reconocimientos del supermercado (la de la ficha).\n"Si tu ficha dice "disponible" y llega el tercero, no es un error: es una carrera. El que la deja fuera porque se llena de moho lleva años comiendo gratis en mi casa".' }],
      consejos: ['Los mejores argumentos en contra son los que citan datos reales con interpretación torticera.', 'Cuida el final: remata con la consecuencia más ilegal dicha con naturalidad.'],
      criterios: ['¿Sostienes la postura contraria sin romperla?', '¿Hay algún argumento que sorprenda por su lógica?'] },

    { id: 'm02-actitudes', titulo: 'Premisas desde las ocho actitudes',
      objetivo: 'Aplicar la cadena tópico → actitud → premisa del método argentino: un mismo tópico recorrido por las ocho actitudes básicas.',
      duracion: '15–20 min',
      consigna: `<p>Elige UN tópico genérico (el supermercado, las bodas, el trabajo, tu barrio). Escribe ocho premisas, una por cada actitud básica (odio, me parece raro, me molesta, me da miedo, es difícil, es estúpido, me da vergüenza, me incomoda), cada una en una frase con formato «[actitud] + [lo que me pasa con el tópico]». Después: marca las dos que son más TUYAS (las que podrías decir en una cena sin actuar) y desarrolla una de ellas en un chiste completo (premisa + preparación + remate).</p>`,
      fields: [
        { key: 'topico', label: 'El tópico', ph: '' },
        { key: 'ocho', label: 'Las ocho premisas (una por actitud)', ph: 'Odio: …\nMe parece raro: …\nMe molesta: …\nMe da miedo: …\nEs difícil: …\nEs estúpido: …\nMe da vergüenza: …\nMe incomoda: …', tall: true },
        { key: 'mias', label: 'Las dos más tuyas (y por qué)', ph: '', tall: true },
        { key: 'chiste', label: 'El chiste desarrollado desde una de ellas', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Muestra (inventada para este curso)', text: 'Tópico: el supermercado.\nOdio: «Odio las cintas rápidas: son un examen de reflejos que nadie estudió para».\nMe parece raro: «Me parece raro que el pan esté junto al detergente: alguien decidió que el olor a lavavajillas abre el apetito».\nMe molesta: «Me molesta el que deja el carrito a medio pasillo: su mapa mental tiene un solo corredor».\nMe da miedo: «Me da miedo el pescadero: sabe mi nombre y yo no sé si es amistad o control».\nEs difícil: «Es difícil salir del súper con tres cosas: la tercera siempre trae amigos».\nEs estúpido: «Es estúpido pedir baldas ordenadas: el desorden es el diseño real».\nMe da vergüenza: «Me da vergüenza pagarlo todo con monedas: soy el retraso oficial de la fila».\nMe incomoda: «Me incomoda el eco en la zona de congelados: se oyen mis decisiones».\nMarcadas: miedo (el pescadero tiene potencial de personaje) y vergüenza (monedas).\nChiste: «Pagar con monedas convierte la cola en tribunal: doce personas calculando si yo soy el problema o la valuta».' }],
      consejos: ['La actitud se escribe desde el cuerpo: si la premisa de vergüenza no te da vergüenza releerla, aún no es la tuya.', 'No corrijas las ocho al escribirlas: primero el abanico completo, luego la selección.'],
      criterios: ['¿Las ocho actitudes están presentes y distinguibles entre sí?', '¿Cada premisa es discutible (alguien podría llevarle la contraria)?', '¿Las dos marcadas suenan a ti, no a un cómico genérico?'] }
  ],

  resultado: 'Un catálogo personal de ángulos: cinco por cada tema trabajado, tu "mundo en una frase", las ocho premisas de actitud sobre un tópico y al menos dos textos argumentales (opinión desproporcionada y abogado del diablo) que ya se pueden empezar a recortar en chistes.'
}
);
