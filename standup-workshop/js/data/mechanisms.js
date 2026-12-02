/* ============================================================
   MÓDULO 03 — Mecanismos del humor
   24 técnicas prácticas de escritura. Ejemplos originales de
   este curso. No son "teorías del humor": son herramientas.
   ============================================================ */
window.MECHANISMS = window.MECHANISMS || [];

function mech(n, nombre, resumen, explicacion, ejemplo, descomposicion, variaciones, ejercicio, error) {
  window.MECHANISMS.push({ n, nombre, resumen, explicacion, ejemplo, descomposicion, variaciones, ejercicio, error });
}

/* ---------- Grupo 1: la sorpresa ---------- */

mech(1, 'Incongruencia',
  'Dos realidades que no deberían convivir aparecen juntas.',
  'La incongruencia coloca lado a lado dos elementos de universos distintos (un registro solemne con un tema nimio, un objeto cotidiano con un comportamiento humano). El público detecta el choque y ríe para resolverlo. Es la base de casi todos los demás mecanismos: casi cualquier técnica es una forma dirigida de provocar incongruencia.',
  '«Mi abuela tiene 91 años y una colonia de WhatsApp: la administran tres tíos suyos que solo coinciden en bodas.»',
  'Universo A: la tercera edad, con su ritmo lento y sus rituales. Universo B: la gestión frenética de grupos de mensajería. La mezcla funciona porque ambos mundos son reconocibles y ninguno "pertenecería" al otro.',
  'Aplícala mezclando: profesiones antiguas con tecnología moderna; lenguaje legal con comidas; jerga adolescente con gente mayor; ritmo religioso con trámites administrativos.',
  'Toma un titular de periódico y cuenta la misma noticia como si ocurriera en un pueblo pequeño donde todos se conocen.',
  'Forzar la incongruencia sin que ninguno de los dos mundos sea reconocible: si el público no conoce los dos universos, no puede medir la distancia entre ellos. Elegir dos cosas raras en lugar de dos cosas conocidas y opuestas.');

mech(2, 'Expectativa y sorpresa (ruptura de expectativas)',
  'El texto construye una predicción; el remate la rompe por la tangente.',
  'El motor del chiste clásico: la preparación hace que el público complete mentalmente un patrón (principio de cierre), y el remate entrega algo distinto pero con sentido. La risa llega cuando el cerebro reencuadra todo lo anterior en un instante. Greg Dean modela este proceso con las "suposiciones" que el público hace al escuchar la preparación.',
  '«Mi médico me dijo que para dormir mejor contara ovejas. Me quedó claro: era la última vez que le contaba mis problemas a un vecino ganadero.»',
  'La preparación activa la suposición "contar ovejas = truco de dormir". El remate revela un segundo significado de "contar ovejas" (personas reales, propietarias de ovejas) que convierte el consejo médico en un drama rural.',
  'Cambia el lugar donde escondes la sorpresa: al final de una frase larga, al final de una lista, después de una pausa. Mide si la expectativa es fuerte: si nadie "cae" en la suposición, no hay chiste.',
  'Escribe tres frases que empiecen igual y acaben distinto de lo que dicta el patrón ("Cuando llego a casa, lo primero que hago es… / …ver que nadie más ha hecho la colada").',
  'Romper la expectativa con algo que no encaja en absoluto: la sorpresa debe tener lógica a posteriori. Lo aleatorio no hace reír dos veces.');

mech(3, 'Contradicción',
  'Dos afirmaciones o comportamientos incompatibles en el mismo sujeto.',
  'A diferencia de la incongruencia (entre mundos), la contradicción ocurre dentro de una misma persona o sistema: dice una cosa y hace otra, se cree X y demuestra Y. Funciona porque el personaje queda atrapado en su propia trampa. Es el mecanismo favorito para retratar familiares, instituciones y a uno mismo.',
  '«Predico desconexión digital desde una cuenta que gestiono para predicar desconexión digital.»',
  'El mensaje (desconexión) contradice el canal (conexión constante). Además hay una contradicción de segundo nivel: ser influencer de la antigüedad digital requiere ser influencer.',
  'Contradice intenciones con resultados, palabras con hechos, teoría con práctica, discurso público con mensaje privado.',
  'Escribe tres retratos de una sola frase: persona + creencia + comportamiento opuesto.',
  'Contradecir sin que ninguna de las dos partes sea creíble: la gracia necesita que ambas verdades sean plausibles por separado.');

mech(4, 'Exageración (hipérbole)',
  'Ampliar un rasgo real hasta que la desproporción sea visible.',
  'La hipérbole no miente: destroza la escala. Tomas algo verdadero y pequeño y lo multiplicas hasta que la lógica interna se mantiene pero el tamaño no. La clave es la <strong>coherencia interna</strong>: dentro del mundo exagerado, todo debe funcionar. Steve Kaplan lo describe como el territorio donde el personaje cómico persigue su objetivo con desmesura.',
  '«En mi casa el invierno se mide en mantas. Hoy hacía una temperatura de "tres mantas y el gato con permiso para quedarse".»',
  'La unidad de medida real (grados) se sustituye por una absurda pero precisa (mantas + un gato negociador). La exageración funciona porque todos han vivido ese frío: solo se ha cambiado el instrumento de medición.',
  'Exagera cantidad, tiempo, tamaño, emoción, protocolo, castigo. Comprueba siempre: ¿qué se rompería si siguiera exagerando? Ese límite absurdo es tu remate.',
  'Toma un problema cotidiano y describe su solución como un plan militar o una misión espacial.',
  'Exagerar el tema entero en lugar de un rasgo: si todo es enorme, nada lo es. Elige un solo atributo y estíralo.');

mech(5, 'Subestimación (litote)',
  'Describir algo enorme con una calma o precisión ridículamente pequeñas.',
  'El inverso de la hipérbole. Frente a una catástrofe o una emoción gigante, el narrador responde con lenguaje de nota de la compra. El contraste entre el tamaño del hecho y la frialdad del relato genera la risa, y además retrata un personaje (imperturbable, negado o cínicamente pragmático).',
  '«La reunión duró tres horas. Se tomaron cero decisiones. Uno de los asistentes aprendió a silenciar su micro y ya lo cuenta como un logro personal.»',
  'Tres horas y ninguna decisión: la proporción está rota a la baja. El "logro personal" añade una segunda capa: convertir una derrota colectiva en un pequeño éxito individual.',
  'Resume un acontecimiento dramático como un trámite; celebra un detalle nimio de un desastre; mide lo importante con unidades de nada.',
  'Describe el peor día de trabajo de tu vida con tono de recibo.',
  'Confundir subestimación con indiferencia: el público debe percibir que debajo hay emoción contenida, no ausencia de tema.');

/* ---------- Grupo 2: los giros de sentido ---------- */

mech(6, 'Inversión',
  'Cambiar quién tiene el poder, el papel o la dirección de la acción.',
  'En lugar de cambiar el contenido, cambias la estructura: el alumno castiga al profesor, el perro pasea al dueño, el cliente entrevista a la empresa. Basta invertir una relación para que todos los detalles del mundo real se relean de forma nueva.',
  '«Fui a quejarme al gimnasio. El gimnasio me dio la bienvenida, me felicitó por seguir pagando y me propuso un plan de mantenimiento de la cuota.»',
  'La relación esperada (yo exijo, ellos responden) se invierte: el gimnasio actúa como una relación tóxica que solo valora los pagos, no la asistencia.',
  'Invierte el punto de vista (víctima↔responsable), la dirección del tiempo (empezar por el final), el rol (quien enseña, aprende) o la consecuencia (premiar el error).',
  'Toma un servicio que uses a diario y escribe cómo sería si él te cobrara a ti por usarlo.',
  'Invertir solo el vocabulario sin invertir la estructura: si el poder real no cambia, no hay inversión, hay cambio de palabras.');

mech(7, 'Ironía',
  'Decir lo contrario de lo que se piensa, confiando en que se note.',
  'La ironía exige un pacto con el público: ambos saben que lo dicho no es literal. Su fuerza está en la precisión: cuanto mejor se finge el entusiasmo, más afilada es la crítica. Es un mecanismo de tono, no de contenido: la misma frase puede ser literal o irónica según el contexto que la rodea.',
  '«Me encanta el correo corporativo. Ayer alguien respondió "¡gracias a todos!" a una cadena de 47 mensajes. Gracias a todos, sí: al spam también.»',
  'La primera frase finge admiración. El ejemplo posterior revela la realidad (ruido, cadena infinita) y el remate extiende la "gratitud" hasta el absurdo lógico.',
  'Elogia formalmente lo que irrita; agradece lo que molesta como si fuera un privilegio; describe un desastre como una mejora del servicio.',
  'Escribe tres "elogios" a cosas de tu vida diaria que te desesperan.',
  'Ir demasiado lejos en la imitación del entusiasmo: si el público no detecta la capa irónica, lees como si te lo creyeras de verdad.');

mech(8, 'Doble sentido',
  'Una palabra o frase con dos significados válidos; el remate activa el inesperado.',
  'Trabajas con palabras polisémicas, homófonas o frases hechas que se pueden tomar literalmente. La preparación activa el significado obvio y el remate activa el segundo. Es un mecanismo compacto y portátil, ideal para etiquetas (tags).',
  '«Mi padre dice que su generación no necesitaba apps para descansar. Tenía el sofá. Y una esposa que no lo dejaba usarlo.»',
  '"Descansar" tiene dos vías: descansar de trabajar y descansar de convivir. El remate activa la segunda y desmonta la nostalgia del padre.',
  'Busca palabras con doble vida (banco, punta, gato, plantilla, soporte, baja, copia) y frases hechas que se puedan tomar al pie de la letra.',
  'Haz una lista de 10 frases hechas y escribe para cada una su versión literal.',
  'Forzar el doble sentido con una palabra que no lo tiene de verdad: si hay que explicarlo, no existe.');

mech(9, 'Literalidad',
  'Tomar al pie de la letra lo que todo el mundo entiende por metáfora o cortesía.',
  'Prima hermana del doble sentido: aquí el personaje (tú u otro) trata una expresión figurada como si fuera un manual de instrucciones. Funciona especialmente con lenguaje burocrático, publicitario y de cortesía social, que está lleno de frases que literalmente no significan nada.',
  '«En el aviso ponía "se ruega puntualidad". Se ruega. Nadie ruega. Yo llegaría puntual a una boda si me lo suplicaran de rodillas.»',
  'La expresión ritual ("se ruega") se interpreta como una petición literal y emotiva, y se compara con un escenario donde sí funcionaría la súplica.',
  'Literaliza frases de cortesía, avisos legales, eslóganes, horarios comerciales y promesas políticas.',
  'Toma cinco avisos públicos ("gracias por su comprensión", "llamada grabada por calidad") y complétalos literalmente.',
  'Elegir expresiones tan gastadas que el público ya no las percibe: primero hay que reactivar que exista una frase, para luego romperla.');

mech(10, 'Falsa lógica',
  'Un razonamiento impecable en su forma y desastroso en su contenido.',
  'Construyes un silogismo o una cadena de causas donde cada paso parece sólido pero el punto de partida o el enlace son ilegales. La comicidad viene de la coherencia: el personaje no es tonto, es demasiado lógico con premisas equivocadas. Es el mecanismo central de la "opinión desproporcionada" y del "abogado del diablo".',
  '«No uso listas de la compra porque la espontaneidad es la única defensa real contra el supermercado.»',
  'El razonamiento tiene forma de principio filosófico (la espontaneidad como estrategia) pero se aplica a un campo absurdo (la compra semanal como campo de batalla).',
  'Aplica la lógica de un campo a otro; defiende la conveniencia de lo perjudicial; deduce conclusiones enormes de datos mínimos.',
  'Escribe un "reglamento doméstico" de cinco artículos donde cada norma se justifique con una lógica impecable y disparatada.',
  'Romper la lógica en medio del razonamiento: cada paso debe ser defendible por sí solo, aunque el conjunto sea una locura.');

mech(11, 'Analogía',
  'Comparar dos áreas distintas usando la estructura de una como mapa de la otra.',
  'Tomas el vocabulario y las reglas de un mundo (el deporte, el derecho, la biología) y los aplicas literalmente a otro (una relación, un trabajo, el uso del móvil). La analogía revela verdades ocultas del tema porque obliga a describirlo con otras palabras.',
  '«Mi grupo de amigos funciona como una asociación de vecinos: hay junta directiva, hay cuotas morosas y hay un señor que quiere cambiar el nombre de la terraza común.»',
  'La estructura de la comunidad de vecinos (cargos, deuda, debates frívolos) se traslada a la amistad adulta, y cada término iluminado ("cuotas morosas" = respuestas tardías) genera una risa reconocible.',
  'Mapea: parejas↔contratos, oficinas↔documentales de naturaleza, familias↔dictaduras benevolentes, apps↔religiones.',
  'Explica tu trabajo con la metáfora de un ecosistema animal: qué eres tú, qué son los demás.',
  'Usar analogías que el público no puede completar: ambos mundos deben ser de dominio común o el mapa no se lee.');

mech(12, 'Asociación de ideas',
  'Un salto lateral: de un elemento pasas a otro por sonido, imagen o circunstancia.',
  'Es el mecanismo generador por excelencia (el "laboratorio" de este módulo lo entrena): parte de una palabra o imagen y permite que la mente encadene conexiones libres. En el texto final, la asociación aparece disimulada: parece un desvío espontáneo del pensamiento, pero está calibrada.',
  '«Me compré una planta para el salón por decoro. Ahora es un dependiente: la riego, la giro hacia el sol y me culpo cuando se pone triste.»',
  'La asociación salta de "planta de salón" a "compañero de piso exigente": una relación doméstica que comparte rutinas y culpa con la planta.',
  'Asocia por forma (dos objetos parecidos), por nombre (dos palabras que suenan igual), por hábito (dos rutinas gemelas) o por emoción (dos miedos hermanos).',
  'Escribe diez líneas que empiecen con "me compré X por Y. Ahora es Z".',
  'Encadenar asociaciones sin regreso al tema: cada desvío debe volver cargado de material, no perderse.');

/* ---------- Grupo 3: ritmo y estructura ---------- */

mech(13, 'Repetición',
  'Volver a una frase, gesto o idea con un contexto nuevo.',
  'La repetición funciona por reconocimiento: la primera vez establece el patrón, las siguientes lo pagan. Cuanto más pases de moda la frase, más fuerte vuelve. Es también la base del callback (módulo 04) y de la "run" (serie de remates sobre lo mismo).',
  '«Mi vecino toca la batería los domingos a las ocho. El primer domingo me levanté. El segundo, puse plantas en la ventana. Hoy, domingo cuatro, toco yo: le di un plástico y ya tenemos un dúo.»',
  'La estructura de tres repeticiones con escalada de respuesta: queja, negociación, rendición (y colaboración). La repetición marca el paso del tiempo y convierte una molestia en un bit.',
  'Repite una frase de cortesía, un error propio, una promesa incumplida o un detalle físico; cambia solo el contexto.',
  'Escribe un texto de seis frases donde la misma frase aparezca tres veces con significados distintos.',
  'Repetir sin variación: cada retorno debe traer información nueva o un giro, si no es pura redundancia.');

mech(14, 'Regla de tres',
  'Dos elementos que crean el patrón, un tercero que lo rompe.',
  'El cerebro espera la secuencia tras dos ejemplos (A, A, → A). La regla de tres entrega A, A, B: el tercero debe ser de otra familia pero del mismo tamaño rítmico. Es la estructura de chiste más compacta y enseña mucho sobre economía del lenguaje. Ver el ejercicio completo en el módulo 04.',
  '«Para preparar una mudanza necesitas tres cosas: cajas, cinta y la revelación de que posees demasiado.»',
  'Los dos primeros elementos pertenecen a la lista material esperada; el tercero es existencial. La sorpresa funciona porque el tamaño rítmico se mantiene (una frase corta) pero la familia cambia.',
  'Tres adjetivos, tres pasos, tres quejas, tres candidatos: rompe siempre el último.',
  'Escribe diez "listas de tres" sobre temas distintos de tu inventario.',
  'Hacer el tercer elemento demasiado largo: rompe el ritmo y el público pierde el patrón antes del golpe.');

mech(15, 'Escalada',
  'Cada paso agrava o agranda el anterior de forma lógica pero desmedida.',
  'A partir de un hecho banal, cada frase añade una consecuencia mayor. La lógica interna sigue funcionando (cada paso se deduce del anterior) pero la magnitud se dispara. Es el motor de los bits narrativos y del ejercicio "La escalada" del módulo 05.',
  '«Empecé silenciando un chat. Luego silencié la conversación de la oficina. Después silencié la palabra "reunión". Hoy silencio personas al pasar por la calle.»',
  'Cada eslabón agrava el aislamiento digital con lógica impecable, hasta cruzar al mundo físico donde ya no tiene sentido: ahí está el remate.',
  'Escalona por cantidad, por gravedad, por estupidez o por solemnidad; mantén siempre la deducción paso a paso.',
  'Toma un hábito pequeño tuyo y escribe su versión extrema en cinco pasos.',
  'Saltar dos pasos de golpe: el público debe poder seguir el razonamiento en cada eslabón.');

mech(16, 'Absurdo',
  'Aceptar una premisa imposible y desarrollarla con total seriedad.',
  'El absurdo no es el caos: es un mundo con reglas distintas aplicadas con rigor. Se establece una premisa imposible ("las paredes escuchan", "el transporte público cobra por pensar") y se deducen todas sus consecuencias con lógica seria. El contraste entre el rigor del método y la locura del punto de partida genera la risa.',
  '«Si el mobiliario urbano cobrara por uso, los bancos de parque serían un negocio: pagarías por sentarte y te cobrarían extra por el descanso extendido.»',
  'La premisa imposible (mobiliario con tarifas) se desarrolla con vocabulario de negocio ("negocio", "extra", "servicio extendido") que le da consistencia.',
  'Declara la regla absurda y deduce tres consecuencias serias; aplica lógica empresarial a lo doméstico o física de laboratorio a lo emocional.',
  'Escribe el "manual de usuario" de un objeto de tu casa como si tuviera conciencia y opiniones.',
  'Romper las reglas del propio mundo absurdo: dentro del universo inventado, todo debe ser coherente, o se cae el efecto.');

mech(17, 'Especificidad',
  'Sustituir las categorías genéricas por nombres, números y marcas concretas.',
  'No es un "mecanismo" de sorpresa, sino un multiplicador de todos los demás: los detalles concretos ("el aspirador Roomba 606", "las 3:47 de la madrugada") dan autoridad, generan imagen y activan recuerdos del público. La genericidad ("un aparato", "una noche") mata el chiste por falta de carne.',
  '«A las 3:47 de la madrugada, mi nevera hizo un ruido de margarita industrial. No la revisé: hay cosas que uno prefiere no oficializar.»',
  'La hora exacta y el sonido descrito ("margarita industrial") crean una escena visual precisa; el verbo "oficializar" convierte la evasión en un acto administrativo.',
  'Sustituye: "mucho tiempo"→ número exacto; "un amigo" → nombre y oficio; "un sitio" → lugar concreto; "algo raro" → descripción sensorial.',
  'Toma tres frases tuyas y reemplaza cada palabra genérica por un detalle concreto.',
  'Acumular detalles sin función: cada especificación debe trabajar para el chiste, no decorarlo.');

mech(18, 'Contraste',
  'Colocar dos extremos juntos para que se midan.',
  'A diferencia de la incongruencia (dos universos), el contraste opera sobre la misma línea: grande/pequeño, antes/después, lo que prometen/lo que llega, yo a los 20/yo hoy. El público ríe de la distancia medida en un solo golpe.',
  '«De adolescente quería cambiar el mundo. Ahora cambio las pilas del mando y lo celebro con una pausa.»',
  'El contraste escala la ambición (cambiar el mundo) contra la gestión doméstica mínima (pilas del mando) y añade un detalle de rito (la pausa) que subraya la pequeña victoria.',
  'Contrasta: promesas y resultados, planes y realidad, versiones tuyas en distintos momentos, fotos y espejos.',
  'Escribe tres pares "yo ideal / yo real" sobre temas distintos de tu inventario.',
  'Contrastar cosas que no se parecen en nada: los dos polos deben compartir estructura para que la distancia se mida.');

mech(19, 'Observación social',
  'Señalar un comportamiento colectivo que todos viven y nadie nombra.',
  'Es el mecanismo del humor "de costumbres": no inventas nada, solo dices en voz alta algo que el público hacía callado. Su fuerza está en el "¡cómo no lo había pensado!": la sorpresa no viene de la ficción, sino de la nominación. Requiere precisión quirúrgica: si generalizas de más, deja de ser reconocible.',
  '«Nadie sabe cerrar un grupo de WhatsApp de una fiesta. Existe, funciona, nadie sabe quién lo creó y en dos semanas se convierte en un museo de vídeos que nadie mira.»',
  'El comportamiento universal (grupos que no mueren) se describe con precisión de museólogo: nadie lo creó, nadie lo mira, todos lo alimentan. La nominación exacta genera el reconocimiento.',
  'Observa rituales no escritos: colas, ascensores, saludos, fotos de comida, disculpas por llegar tarde, disculpas por pedir.',
  'Escribe tres observaciones sociales que empiecen por "Nadie admite que…" o "Todos hacemos…".',
  'Describir el comportamiento sin la postura: sin tu juicio o tu vínculo personal, es un reportaje, no comedia.');

mech(20, 'Autodesprecio',
  'Señalar tus propios defectos antes de que lo haga el público.',
  'Es la forma más directa de complicidad: confesar una debilidad con precisión técnica. Funciona porque desarma al público y te autoriza a juzgar todo lo demás. Es también un mecanismo delicado: debe ser exacto y digno, nunca una humillación ni una simple pelea de agravios.',
  '«Tengo un talento raro: sé exactamente cuánto dinero tengo, pero nunca en el momento útil.»',
  'La confesión es concreta (una habilidad inútil y muy reconocible) y se remata con la consecuencia práctica (el saber llega tarde). No hay autocompasión: hay precisión.',
  'Confiesa habilidades inútiles, miedos pequeños, hábitos ridículos, contradicciones domésticas. Evita los agravios genéricos ("soy un desastre").',
  'Escribe tres frases "Tengo el talento raro de…" y remata cada una con su consecuencia práctica.',
  'Caer en la lástima o en el autoboicot: el autodesprecio cómico exige autoestima; ríete de ti, no te lastimes.');

mech(21, 'One liner',
  'Un chiste completo comprimido en una sola frase.',
  'El one liner es la forma más densa del stand-up: premisa, tensión y remate caben en una respiración. No es un chiste corto: es un chiste donde cada palabra trabaja y ninguna negocia. Su fuerza es la velocidad del golpe; su riesgo, que no hay segunda oportunidad ni contexto que lo sostenga. Stewart Francis, Milton Jones y el one liner anglosajón son la escuela: pilares de la frase, silencio justo, y un remate que reordena todo lo anterior en el último posible segundo.',
  '\u00abDe pequeño soñaba con ser arqueólogo. Hoy excavo en mi bolso buscando las llaves mientras la gente me mira: los sueños se cumplen, solo cambia el público.\u00bb',
  'La frase abre con el sueño (premisa seria), introduce la escena minúscula (el bolso, las llaves) y remata reordenando: el arqueólogo existe, solo cambió el yacimiento y los espectadores. Tres actos en una respiración.',
  'Convierte cualquier chiste tuyo en one liner: quédate con el remate y la premisa, corta el camino. Escribe frases que empiecen por una declaración seria y terminen con una evidencia doméstica.',
  'Escribe cinco one liners sobre tu inventario: máximo quince palabras cada uno.',
  'Poner el remate en medio: en el one liner, la última palabra es sagrada; si la frase sigue sonando después del golpe, hay una palabra de sobra.');

mech(22, 'Extrapolación',
  'Llevar una lógica verdadera hasta su consecuencia extrema.',
  'En lugar de inventar un absurdo desde cero, tomas una regla real (un lema publicitario, una norma, un consejo de tu madre) y la aplicas con más rigor del que nadie se atreve. El público ríe porque la lógica es impecable: la única trampa es la dosis. Es el mecanismo de los análisis de costumbres y de buena parte del humor negro bien construido: la conclusión no la inventas tú, la firma el sistema.',
  '\u00abEn el gimnasio dicen que no hay excusas. Ahora entreno los días que estoy enfermo, los días que estoy de viaje y los días que el gimnasio está cerrado: la constancia ya no es un músculo, es una fe.\u00bb',
  'La regla real (no hay excusas) se aplica donde suenan sus límites (enfermo, cerrado) y el remate renombra la consecuencia con una palabra que no le correspondía (fe en vez de músculo).',
  'Extrapola: lemas que te repitieron de niño, términos y condiciones, consejos de productividad, normas de convivencia. Pregúntate «¿y si alguien lo cumpliera de verdad?».',
  'Elige dos normas reales de tu vida y escribe el párrafo del día en que alguien las cumplió al pie de la letra.',
  'Extrapolación sin regla previa: si la lógica de partida no es reconocible para el público, el absurdo parece tuyo y deja de ser cómico.');

mech(23, 'Listas y números',
  'Usar precisión numérica y el último puesto de la lista para rematar.',
  'Dos herramientas gemelas. La lista funciona por el ritmo: los primeros elementos crean el patrón, el último lo rompe, y el orden de las palabras manda (nunca pongas el mejor remate en medio). El número funciona por autoridad: «mucho tiempo» no es nada, «seis años y cuatro meses» ya es un informe; la precisión inventada es más creíble que la vaguedad real.',
  '\u00abLlevo seis años y cuatro meses pagando un gimnasio al que he ido nueve veces. Sí: nueve. Las cuento como alguien que cuenta porque si no lo hace, habrá sido en vano.\u00bb',
  'La lista aquí es implícita (los días no idos) y el número doble (seis años y cuatro meses / nueve) carga la autoridad; el remate nombra el verdadero motor: contar para que no haya sido en vano.',
  'Convierte vaguedades en cifras absurdas pero plausibles. Construye listas de tres a cinco elementos y prueba todos los órdenes: el remate siempre al final.',
  'Escribe tres listas sobre tus temas con el elemento más fuerte movido a la última posición, y tres frases donde un número exacto sustituya a una cantidad vaga.',
  'El número tan absurdo que nadie lo cree: la precisión debe ser inventada, no imposible; y la lista con remate en penúltima posición, que es donde se muere.');

mech(24, 'Reverso (cambio de eje)',
  'Contar el chiste desde el punto de vista que nadie eligió.',
  'Toda situación tiene dos (o más) puntos de vista y el chiste oficial suele estar en el más obvio. El reverso cambia el eje: el ladrón que se queja del cliente torpe, el examen que evalúa al profesor, el regalo que opina de quien lo recibe. También funciona dentro de la misma frase: negar la expectativa que acabas de crear. Es un mecanismo hermano del giro y de la paradoja: comparten el principio de que el público necesita creer primero en la versión obvia.',
  '\u00abFui a reclamar mi paquete perdido. El paquete había reclamado primero: llevaba tres días en la oficina pidiendo que alguien me viniera a buscar a este señor.\u00bb',
  'El eje cambia de sujeto a mitad de frase: el reclamante es el paquete y el objeto reclamado es el narrador. La escena es la misma, el reparto de papeles está invertido, y el remate se apoya en ese intercambio.',
  'Reescribe una escena tuya desde el punto de vista del objeto, del otro, del testigo silencioso. Prueba el reverso intrafrase: declara algo y niega su premisa en la misma línea.',
  'Toma tres anécdotas tuyas y cuenta cada una desde el punto de vista del elemento que no tenía voz.',
  'El reverso sin inversión real: si el punto de vista nuevo acaba pensando igual que el original, no hay reverso, hay una frase más larga.');

/* ---------- Grupo añadido (Turno 65): mecanismos del misdirection y de las figuras retóricas ----------
   Redacciones originales; inspiración documentada en la bibliografía:
   Las fórmulas del chiste, con David Martos (La Llama School), lecciones 2, 3, 5, 6 y 8. */

mech(25, 'Misdirection',
  'Desviar la atención durante el setup para que el remate golpee donde nadie miraba.',
  'El misdirection es el truco de cámara del prestidigitador aplicado a la frase: quien habla dirige la mirada del público hacia un detalle inocente mientras prepara, fuera de campo, el remate de verdad. No es la sorpresa genérica del mecanismo 02: aquí el desvío es el oficio. Hay dos tipos clásicos: el de contexto (la situación que describes induce una suposición equivocada) y el de acción (es el verbo o el gesto quien lleva la mirada a otro lado). En la escuela de Anthony Jeselnik el desvío se apoya en el tono: cuanto más grave suena la voz, más lejos mira el público.',
  '«En el funeral de mi tío, mi prima me abrazó y me dijo: "está en un lugar mejor". Le pregunté cuál. "En el testamento", contestó: por lo visto dejó la casa a los sobrinos que no preguntan.»',
  'La frase "está en un lugar mejor" activa la suposición religiosa (el cielo). El remate reubica el "lugar" en un documento legal y añade una segunda sorpresa gratis: los herederos premiados son los que no preguntan. El desvío es de contexto: el funeral induce el marco equivocado.',
  'Practica los dos tipos: de contexto (cambia la situación que induce la suposición) y de acción (cambia el verbo que lleva la mirada). Estudia el valor del tono serio: la calma del narrador es parte del desvío.',
  'Escribe tres frases donde la primera mitad induzca una suposición obvia y el remate la reubique en otro ámbito (dinero, burocracia, familia). Subraya la palabra exacta que hace el desvío.',
  'Telegrafiar el desvío: si el setup sonríe antes de tiempo o el remate tarda más de una respiración en llegar, el público ya está en otro sitio y el golpe no encuentra a nadie.');

mech(26, 'Pullback and reveal',
  'Contar primero el plano inocente y abrir el encuadre al final para revelar lo que estaba al lado.',
  'Recurso traído del cine (la Llama School lo estudia también en la comedia): la cámara empieza pegada a un detalle inofensivo y, al alejarse, descubre que la escena era otra. En stand-up, la frase describe primero una imagen tranquila y la última parte cambia de escala: aparece el detalle absurdo, escabroso o incómodo que llevaba todo el tiempo en el mismo plano. La risa viene del reencuadre: nada de lo dicho era falso, solo faltaba ver el conjunto.',
  '«Mi abuela nos leía cuentos cada noche con una voz preciosa. Años después entendí por qué las historias acababan tan rápido: leía la primera página y la última. El argumento corría de nuestra cuenta.»',
  'El plano inicial (la voz preciosa, el ritual nocturno) es verdadero y nunca se contradice: el reencuadre solo añade información (primera y última página). El remate traduce el ahorro a un idioma doméstico: el argumento como gasto.',
  'Ejercítalo en dos tiempos: tres detalles inocentes reales primero y el cuarto guardado para el final. El mismo reencuadre sirve hacia lo emotivo (la chuta emocional del módulo 16): abre la risa y cierra en silencio.',
  'Escribe dos escenas con estructura de plano y reencuadre: tres frases serias de descripción y una última que cambie la escala de todo lo anterior.',
  'Revelar algo que contradice lo anterior en vez de completarlo: el pullback no desmiente el plano inocente, lo agranda. Si el público siente que le mintieron, el reencuadre se convierte en trampa.');

mech(27, 'Antonomasia',
  'Sustituir un nombre por su rasgo más famoso (o un nombre propio por categoría) para bautizar con juicio.',
  'Figura retórica clásica convertida en etiqueta cómica: llamar a alguien por lo que lo define ("el que responde a todos", "la LeBron de la oficina") o usar un nombre propio como categoría universal ("no seas el Alberto de la reunión"). La fuerza está en el juicio escondido dentro del apodo: la antonomasia no describe, sentencia. Es la herramienta natural para los personajes recurrentes de tu material: un buen epíteto ahorra diez frases de presentación y garantiza que el público lleve la cuenta.',
  '«En mi familia no se dan nombres: están "el del examen repetido", "la que apaga las velas ajenas" y yo, "el que vuelve a las diez". Ningún cargo público tiene tanta estabilidad: esos títulos no se eligen, se heredan.»',
  'Cada epíteto esconde una sentencia: "el del examen repetido" cuenta un historial, "la que apaga las velas ajenas" delata una conducta, "el que vuelve a las diez" firma un veredicto. El remate sube la escala (cargos públicos) para medir el peso de los títulos.',
  'Bautiza a los personajes de tus anécdotas con su antonomasia y reescríbelas usándola desde la primera aparición. Prueba la versión inversa: nombres propios empleados como categoría general.',
  'Escribe cinco antonomasias de gente de tu entorno (sin nombres reales), elige la que más juicio condensa y escribe una escena de tres líneas donde el apodo haga el trabajo de la presentación.',
  'El apodo sin juicio: si el epíteto solo describe ("el de las gafas") no hay antonomasia cómica, hay registro de datos. El epíteto tiene que opinar.');

mech(28, 'Calambur y paranomasia',
  'Jugar con la frontera de las sílabas o con palabras casi gemelas para que el oído escuche otra frase.',
  'Dos hermanas con mala fama. El calambur reúne o separa sílabas para que una frase suene como otra: la palabra se rompe donde no debía y aparece un segundo sentido. La paranomasia acerca dos palabras distintas por el sonido y deja que la mínima diferencia haga el chiste. Tienen fama de juego fácil porque suelen usarse sueltas; bien colocadas (al inicio, en el remate o como cierre de bloque) funcionan como un truco de magia verbal: el público ve la costura y aplaude la audacia.',
  '«Mi abuela remataba las discusiones con un "en fin" seco. Yo de niño oía "en Fen" y creía que Fen era el sitio adonde iban las conversaciones a morir. De adulto entiendo que no iba mal encaminado: mi familia tiene un Fen particular y se llama grupo de WhatsApp.»',
  'El calambur divide "en fin" en "en Fen" y convierte la muletilla en lugar geográfico ficticio. El remate sostiene la bautizada con un mundo propio: el grupo de WhatsApp como provincia de destino final.',
  'Caza paranomasias en titulares y publicidad (donde ya las usan a diario). Prueba el calambur para bautizar personajes, la tradición del albur. Y recuerda la regla de colocación: al inicio gana atención, en el remate cierra, en medio estorba.',
  'Escribe tres pares de frases que solo se distingan por la frontera de una sílaba o por una letra, y convierte el mejor par en un chiste de dos líneas.',
  'El juego de palabras por el juego de palabras: si el chiste se agota en el hallazgo sonoro y no dice nada sobre el mundo, es un acertijo. La segunda frase tiene que opinar.');

mech(29, 'Eufemismo y disfemismo',
  'Suavizar lo duro hasta el ridículo (eufemismo) o agravarlo hasta lo cómico (disfemismo).',
  'Dos direcciones contrarias sobre el mismo hecho. El eufemismo tiende un velo elegante sobre lo incómodo; el disfemismo elige la palabra más bruta disponible. La comedia vive en la distancia entre el hecho y la palabra elegida: si el lenguaje oficial maquilla demasiado, nombra el hecho entero; si ya es brutal, vístelo de terciopelo. El eufemismo lleva al absurdo declarado es una de las escuelas más rentables: citar el velo con respeto burocrático y luego tomarlo al pie de la letra.',
  '«En mi empresa ya no despiden: "se produce una separación de caminos". Mi separación llegó con caja y escolta. Caminos distintos, horario idéntico de salida, y por lo visto la puerta también era un camino.»',
  'El eufemismo oficial ("separación de caminos") se cita con respeto burocrático y después se toma literalmente: la caja, la escolta y la puerta. La literalidad desmonta el velo y exhibe el maquillaje.',
  'Traduce el lenguaje institucional a su versión franca (anuncios, manuales, partes médicos). Y al revés: coge un hecho doméstico insignificante y dale tratamiento disfemista de catástrofe nacional.',
  'Escribe dos versiones de la misma mala noticia: una en lenguaje institucional máximo y otra en lenguaje franco máximo. Remata la escena con la reacción del público que escucha cada versión.',
  'Confundir eufemismo con mentira: el público sabe lo que pasó; el chiste no consiste en disimular el hecho, sino en exhibir el maquillaje que pusieron encima.');

mech(30, 'Oxímoron y paradoja',
  'Unir dos contrarios en una frase (oxímoron) o seguir una lógica que se muerde la cola (paradoja).',
  'La contradicción comprimida. El oxímoron junta dos palabras que no pueden convivir ("silencio ensordecedor", "soledad compartida") y deja que el choque resuma un mundo entero. La paradoja desarrolla esa contradicción en una frase completa con lógica impecable y conclusión imposible. Es un recurso casi infalible cuando la contradicción es real y no solo verbal: el público reconoce su propia vida dentro de la frase. Es hermana del mecanismo 18 (contraste): allí los opuestos se comparan a distancia; aquí se casan dentro de la misma palabra.',
  '«Soy una persona muy constante en mi inconstancia: llevo ocho años abandonando aficiones con puntualidad suiza. Enero es mi mes de gimnasio, febrero mi mes de nostalgia del sofá y marzo, el archivo histórico.»',
  'La fórmula oxímoron ("constante en mi inconstancia") abre el contrato. La paradoja lo desarrolla con un calendario que cumple escrupulosamente la única regla: abandonar a tiempo. El remate burocrático (archivo histórico) mantiene el registro formal hasta el final.',
  'Extrae oxímorons de tu vida real (rutinas contradictorias, creencias en disputa) en vez de buscarlos en el diccionario. Prueba la paradoja de tres pasos: regla, cumplimiento exacto, consecuencia imposible.',
  'Escribe tres oxímorons autobiográficos ("mi X compartida", "mi Y organizada") y desarrolla el mejor en una paradoja de dos frases.',
  'La contradicción solo verbal: "el silencio más ruidoso" suena a chiste pero no cuenta nada. Los contrarios deben describir una verdad reconocible.');

mech(31, 'El «qué será lo próximo»',
  'Contar el futuro de una tendencia como si ya estuviera firmado y entregar el paso siguiente.',
  'Recurso de entrevista y de monólogo (la Llama School lo recoge entre las estructuras útiles): tomas algo que acaba de pasar, aceptas su lógica con total seriedad y anuncias el paso siguiente con la seguridad de un jefe de producto. El público ríe porque la predicción es absurda y, a la vez, perfectamente razonable: nadie puede demostrar que no ocurrirá. Es primo del mecanismo 22 (extrapolación): allí la consecuencia es extrema; aquí es inminente.',
  '«Mi frigorífico ya manda la lista de la compra al móvil. El siguiente paso es evidente: la nevera vendrá a las bodas, dará su discurso y llorará en el brindis. Sé lo que digo: mi nevera ya me tacha del plan de semana.»',
  'El hecho presente (la lista al móvil) se acepta sin discusión. El futuro anunciado (la nevera social) exagera una sola dimensión: la intimidad doméstica. El remate aporta "pruebas" que confirman la predicción en presente.',
  'Aplícalo a tecnología, normativa y costumbres de oficina o de colegio: cualquier cosa que cambie cada año. Prueba la cadena de tres futuros: el previsible, el absurdo y el que a tu familia ya le pasó.',
  'Elige tres novedades de tu vida cotidiana y escribe para cada una su "próximo paso" anunciado con seguridad total. El mejor se convierte en remate de un mini bit de treinta segundos.',
  'Predecir lo que ya existe: si el paso siguiente es real, es una noticia, no un chiste. La predicción debe seguir siendo imposible (por ahora).');
