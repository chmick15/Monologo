/* ============================================================
   LABORATORIO DE CREATIVIDAD DIARIA
   32 ejercicios originales · 16 categorías · 3 niveles
   ============================================================ */
window.DATA = window.DATA || {};

window.DATA.creatividad = [
// --- Observación cotidiana ---
{ id:'c01', titulo:'La cola que nadie mira', cat:'Observación cotidiana', nivel:'Principiante', duracion:'5 min',
  explicacion:'El humor observacional empieza por fijar un comportamiento que todos repiten y nadie nombra. Entrena tu ojo: cinco minutos observando una cola, un semáforo, un grupo de amigos.',
  consigna:'Describe en 6–8 frases un comportamiento colectivo que hayas visto hoy (cola, ascensor, cinta del supermercado). Termínalo con una frase que lo nombre como si fuera una institución o un ritual.',
  ejemplo:'"La cinta rápida del supermercado es un examen de reflejos que nadie estudia. Hay una élite que coloca la compra por familias y yo, que apilo el pan encima del jabón."',
  variantes:['Hazlo con un ritual de oficina.','Hazlo con una fila del transporte público.','Hazlo con la familia en una celebración.'],
  consejos:['Nombra con precisión: "la tercera persona de la cola" es mejor que "la gente".','Evita explicarlo: confía en que el público ya lo vivió.'],
  fields:[{key:'texto',label:'Tu observación',ph:'',tall:true}] },

{ id:'c02', titulo:'El contrato no escrito', cat:'Observación cotidiana', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Muchas normas sociales no están escritas pero se cumplen con rigor. Nombrarlas con lenguaje legal revela su absurdo.',
  consigna:'Escribe el "contrato no escrito" de un lugar que freqüentes (gimnasio, oficina, grupo de vecinos): tres artículos con su sanción correspondiente.',
  ejemplo:'"Artículo 2: quien cuelgue la toalla plegada estará limpiando algo. Nadie sabe qué. La sanción es la sospecha eterna."',
  variantes:['Contrato de un chat de grupo.','Contrato de la cocina compartida.','Contrato del asiento del metro.'],
  consejos:['El lenguaje debe ser serio: la gracia está en el contraste.','Cada artículo debe poder cumplirse literalmente.'],
  fields:[{key:'contrato',label:'El contrato no escrito',ph:'Artículo 1: …',tall:true}] },

// --- Asociaciones improbables ---
{ id:'c03', titulo:'Dos palabras, un puente', cat:'Asociaciones improbables', nivel:'Principiante', duracion:'5 min',
  explicacion:'La asociación forzada rompe los caminos mentales habituales. Es el entrenamiento básico del generador de ideas.',
  consigna:'Elige dos palabras al azar (cierra los ojos y abre el diccionario, o usa dos cosas que veas ahora mismo) y escribe tres frases que las conecten con lógica.',
  ejemplo:'"Tijeras y hospital": "La sala de espera es un lugar donde el tiempo se corta con tijeras: nadie sabe cuándo le toca."',
  variantes:['Conecta un objeto y una emoción.','Conecta dos olores.','Conecta una canción y un trámite.'],
  consejos:['La tercera frase suele ser la mejor: las dos primeras son calentamiento.','La conexión debe ser lógica a posteriori.'],
  fields:[{key:'puente',label:'Las palabras y las tres frases',ph:'Palabras: … y …',tall:true}] },

{ id:'c04', titulo:'La reunión de los objetos', cat:'Asociaciones improbables', nivel:'Avanzado', duracion:'10 min',
  explicacion:'La personificación da voz a lo inanimado y revela relaciones domésticas escondidas.',
  consigna:'Convoca una "reunión" de cinco objetos de tu casa. Cada uno expone una queja. Dos párrafos de diálogo.',
  ejemplo:'"El cargador del móvil: «Yo duermo en el suelo y él me necesita tres veces al día. Esto no es una relación, es un turno de trabajo»."',
  variantes:['Reunión de los muebles contra ti.','Reunión de las aplicaciones de tu móvil.','Reunión de las prendas que no usas.'],
  consejos:['Cada objeto debe tener un carácter distinto y coherente.','La mejor queja es la que se parece a una relación humana real.'],
  fields:[{key:'reunion',label:'La reunión',ph:'',tall:true}] },

// --- Exageración ---
{ id:'c05', titulo:'El parte meteorológico interior', cat:'Exageración', nivel:'Principiante', duracion:'5 min',
  explicacion:'La hipérbole funciona mejor con unidades de medida prestadas de otro campo.',
  consigna:'Describe tu estado de ánimo de hoy con un parte meteorológico completo: temperaturas, avisos, vientos, probabilidades.',
  ejemplo:'"Aviso amarillo por niebla mental desde las 15:00. Rachas de paciencia de hasta 40 minutos. Probabilidad de tormenta en la tarde: alta si alguien dice ‘un momento’."',
  variantes:['Hazlo como informe médico.','Hazlo como parte de tráfico.','Hazlo como informe bursátil.'],
  consejos:['Sé riguroso con el formato: la comicidad vive en el detalle técnico.','El aviso final debe escalar.'],
  fields:[{key:'parte',label:'Tu parte meteorológico',ph:'',tall:true}] },

{ id:'c06', titulo:'La escalera de la exageración', cat:'Exageración', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Exagerar en escalones controlados evita el salto que rompe la lógica.',
  consigna:'Elige un hecho banal ("se me quedó la lavadora abierta") y escribe cinco versiones, cada una un grado más exagerada que la anterior. La quinta debe ser absurda pero seguir teniendo sentido.',
  ejemplo:'"Se me quedó la lavadora abierta" → "…y llovía dentro de casa" → "…y mi casa se convirtió en un humedal protegido" → "…y llegaron pájaros migratorios" → "…y ahora hay un observatorio ornitológico donde estaba mi pasillo".',
  variantes:['Exagera un retraso.','Exagera una deuda pequeña.','Exagera un ruido vecinal.'],
  consejos:['Cada peldaño debe deducirse del anterior.','La última versión debe poder contarse con cara seria.'],
  fields:[{key:'escalera',label:'Los cinco peldaños',ph:'1. …',tall:true}] },

// --- Autodérision ---
{ id:'c07', titulo:'El informe de rendimiento propio', cat:'Autodérision', nivel:'Principiante', duracion:'5 min',
  explicacion:'El autodesprecio funciona cuando es concreto y técnico, nunca cuando es lástima.',
  consigna:'Escribe tu evaluación de desempeño del último mes como si fueras tu propio jefe: dos fortalezas ridículas, un área de mejora devastadora y una conclusión burocrática.',
  ejemplo:'"Fortalezas: puntualidad en las comidas, constancia en las excusas. Área de mejora: la constancia en todo lo demás. Conclusión: renovación del contrato, con seguimiento."',
  variantes:['Hazlo como ficha de scouting deportivo.','Hazlo como informe de un detective privado.','Hazlo como revisión del seguro.'],
  consejos:['Usa el vocabulario corporativo al pie de la letra.','La conclusión debe ser injusta pero formalmente impecable.'],
  fields:[{key:'informe',label:'Tu informe',ph:'',tall:true}] },

{ id:'c08', titulo:'Mi biografía sin méritos', cat:'Autodérision', nivel:'Intermedio', duracion:'8 min',
  explicacion:'El formato biografía pone el acento en logros; llenarlo de minucias crea el contraste.',
  consigna:'Escribe tu biografía en cuatro frases con tono enciclopédico, donde los "logros" sean totalmente menores.',
  ejemplo:'"Nació en una década que aún no ha vuelto a estar de moda. Destacó en primaria por la puntualidad. Su mayor logro adulto fue armar un mueble sin sobrar tornillos. Vive con una planta que le sobrevive por inercia."',
  variantes:['Hazlo como necrológica prematura (de tu yo de 30 años).','Hazlo como presentación de charla TED.'],
  consejos:['El tono enciclopédico debe ser riguroso hasta el final.'],
  fields:[{key:'bio',label:'Tu biografía',ph:'',tall:true}] },

// --- Juegos de palabras ---
{ id:'c09', titulo:'El diccionario mentiroso', cat:'Juegos de palabras', nivel:'Principiante', duracion:'5 min',
  explicacion:'Redefinir una palabra común con precisión falsa es el juego de palabras más rentable.',
  consigna:'Redefine cinco palabras cotidianas (descanso, adulto, dieta, puntualidad, ahorro) con definiciones de diccionario.',
  ejemplo:'"Ahorro, m. Acto de guardar dinero para un futuro que normalmente cuesta más que el pasado."',
  variantes:['Redefine gestos (saludar, despedirse).','Redefine profesiones.'],
  consejos:['La definición debe sonar a diccionario: categoría gramatical, precisión, ninguna risa autocomplaciente.'],
  fields:[{key:'diccionario',label:'Cinco definiciones',ph:'1. …',tall:true}] },

{ id:'c10', titulo:'La frase hecha, literal', cat:'Juegos de palabras', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Las frases hechas son metáforas gastadas; tomarlas al pie de la letra las reactiva.',
  consigna:'Toma cinco frases hechas ("llueve a cántaros", "estar en el seventh heaven"… usa las españolas que oigas hoy) y escribe la escena que ocurriría si fueran literales.',
  ejemplo:'"Llueve a cántaros: el cielo se abrió y empezaron a caer recipientes de plástico. Los meteorólogos hablan de una inversión del packaging."',
  variantes:['Literaliza avisos públicos.','Literaliza eslóganes publicitarios.'],
  consejos:['La escena debe tener consecuencias: ¿qué pasaría en el mundo si la frase fuera verdad?'],
  fields:[{key:'literales',label:'Cinco frases literales',ph:'1. …',tall:true}] },

// --- Interpretación literal ---
{ id:'c11', titulo:'El manual de lo evidente', cat:'Interpretación literal', nivel:'Principiante', duracion:'5 min',
  explicacion:'Escribir instrucciones de algo obvio saca a la luz lo absurdo de los manuales reales.',
  consigna:'Escribe el manual de uso de un objeto cotidiano (un paraguas, una silla) en tres pasos, con advertencias de seguridad ridículas.',
  ejemplo:'"Paso 3: guardar el paraguas. Advertencia: el paraguas mojado no debe cerrarse dentro de casa, a menos que disfrute de la humedad y de las miradas."',
  variantes:['Manual de un gesto social (dar la mano).','Manual de una costumbre familiar.'],
  consejos:['Las advertencias deben tener lógica propia.'],
  fields:[{key:'manual',label:'El manual',ph:'Paso 1: …',tall:true}] },

{ id:'c12', titulo:'La traducción honesta', cat:'Interpretación literal', nivel:'Avanzado', duracion:'8 min',
  explicacion:'Traducir lenguaje diplomático a su significado real es humor de observación social pura.',
  consigna:'Traduce cinco frases de cortesía o diplomáticas a su significado real ("un momento" del camarero, "te llamamos" del casting, "estamos en contacto").',
  ejemplo:'"«Vamos a valorarlo» significa: la respuesta llegará cuando la memoria de esta conversación ya haya muerto."',
  variantes:['Traduce el lenguaje de los anuncios.','Traduce los mensajes de excusa.'],
  consejos:['La "traducción" debe ser exacta: el reconocimiento es la risa.'],
  fields:[{key:'traducciones',label:'Cinco traducciones',ph:'1. «…» = …',tall:true}] },

// --- Personificación ---
{ id:'c13', titulo:'La entrevista a mi nevera', cat:'Personificación', nivel:'Principiante', duracion:'5 min',
  explicacion:'El formato entrevista obliga a construir un personaje con opiniones.',
  consigna:'Entrevista a un electrodoméstico tuyo: tres preguntas y sus respuestas. El aparato debe tener carácter y agravios.',
  ejemplo:'"—¿Se siente valorada? —Me abren cuarenta veces al día. ¿Me miran una? Es un trabajo de soporte vital sin reconocimiento."',
  variantes:['Entrevista a tu teléfono.','Entrevista a una planta.','Entrevista a la puerta de tu casa.'],
  consejos:['Las respuestas deben tener personalidad constante: si cambia de humor, se cae el personaje.'],
  fields:[{key:'entrevista',label:'La entrevista',ph:'—Pregunta…\n—Respuesta…',tall:true}] },

{ id:'c14', titulo:'El objeto descontento', cat:'Personificación', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Una queja del objeto que revele una verdad humana sobre ti es el nivel siguiente.',
  consigna:'Elige un objeto y escribe su monólogo de 6–8 frases donde, al final, la queja del objeto se revele como algo sobre ti (tu desorden, tu indecisión, tu avaricia).',
  ejemplo:'"Soy el cajón de los cargadores. Me_guardan cables de teléfonos que ya no existen. Mi dueño no guarda cosas: guarda posibilidades. Y las posibilidades pesan."',
  variantes:['El monólogo del cinturón que ya no cierra.','El monólogo de la bicicleta en el balcón.'],
  consejos:['El giro final debe ser una confesión, no un chiste sobre el objeto.'],
  fields:[{key:'monologo',label:'El monólogo',ph:'',tall:true}] },

// --- Contradicciones ---
{ id:'c15', titulo:'El manifiesto contradictorio', cat:'Contradicciones', nivel:'Principiante', duracion:'5 min',
  explicacion:'Sostener dos posiciones opuestas al mismo tiempo con convicción es el motor del humor de contradicción.',
  consigna:'Escribe cinco declaraciones donde defiendas algo y su contrario en la misma frase, con total seriedad.',
  ejemplo:'"Soy una persona muy flexible con los horarios: exactamente a las 22:00 me voy a dormir."',
  variantes:['Hazlo como lema de marca.','Hazlo como biografía de redes.'],
  consejos:['Ambas partes deben ser creíbles por separado.'],
  fields:[{key:'declaraciones',label:'Cinco declaraciones',ph:'1. …',tall:true}] },

{ id:'c16', titulo:'El diario de dos personalidades', cat:'Contradicciones', nivel:'Avanzado', duracion:'10 min',
  explicacion:'El conflicto interior como diálogo entre tus dos versiones es material de bit directo.',
  consigna:'Escribe la entrada de un diario donde tus dos versiones (la que quiere y la que no) discuten un plan para mañana. Mínimo dos intercambios.',
  ejemplo:'"Versión A: mañana madrugo y corro. Versión B: mañana madrugamos y desayunamos bien. A: no es lo mismo. B: para mí sí."',
  variantes:['Aplica el diálogo a la compra online.','Aplica el diálogo a una fiesta a la que no quieres ir.'],
  consejos:['Las dos voces deben ser reconocibles desde la primera frase.'],
  fields:[{key:'diario',label:'La entrada del diario',ph:'',tall:true}] },

// --- Historias absurdas ---
{ id:'c17', titulo:'La noticia imposible', cat:'Historias absurdas', nivel:'Principiante', duracion:'5 min',
  explicacion:'El absurdo con formato periodístico funciona porque el formato impone seriedad.',
  consigna:'Escribe una noticia local imposible en formato titulares: titular, entrada y una cita de un "experto".',
  ejemplo:'"La cripta municipal prohíbe los ascensores a los que no saludan. Un portavoz: ‘Es cuestión de normas básicas de convivencia’."',
  variantes:['Noticia deportiva imposible.','Noticia científica imposible.'],
  consejos:['La cita del experto debe ser la más seria de todas.'],
  fields:[{key:'noticia',label:'La noticia',ph:'',tall:true}] },

{ id:'c18', titulo:'La historia al revés', cat:'Historias absurdas', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Narrar un acontecimiento desde su final hacia el principio revela causalidades cómicas.',
  consigna:'Elige un hecho tuyo del día y cuéntalo empezando por la conclusión y retrocediendo en cuatro frases ("Y eso es por lo que hoy compro pan de molde. Antes de eso, había tirado la masa. Antes…").',
  ejemplo:'"Y por eso hoy uso dos alarmas. Antes de eso, llegué tarde a una entrevista. Antes de eso, confié en un solo despertador. Antes de eso, tenía 22 años y esperanza."',
  variantes:['Aplica el formato a una compra.','Aplica el formato a una discusión.'],
  consejos:['Cada retroceso debe aportar información nueva, no repetir.'],
  fields:[{key:'historia',label:'La historia al revés',ph:'',tall:true}] },

// --- Opiniones impopulares ---
{ id:'c19', titulo:'La defensa imposible', cat:'Opiniones impopulares', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Defender con seriedad algo indefendible entrena la falsa lógica.',
  consigna:'Elige algo universalmente detestado (las colas, la burocracia, el semáforo en rojo) y escribe su defensa entusiasta en 5–6 frases con argumentos "sólidos".',
  ejemplo:'"La cola es la única institución donde la justicia funciona: el orden es matemático, las quejas son opcionales y al final todos llegamos al mismo mostrador."',
  variantes:['Defiende la espera del médico.','Defiende los trámites con cita previa.'],
  consejos:['Cada argumento debe ser defendible en su forma aunque absurdo en su fondo.'],
  fields:[{key:'defensa',label:'La defensa',ph:'',tall:true}] },

{ id:'c20', titulo:'El referéndum doméstico', cat:'Opiniones impopulares', nivel:'Avanzado', duracion:'10 min',
  explicacion:'Aplicar peso político a decisiones mínimas saca a la luz su gravedad real.',
  consigna:'Redacta una consulta ciudadana sobre un asunto doméstico trivial (¿se pliega o se arruga la ropa de casa?) con las dos campañas resumidas en una frase cada una.',
  ejemplo:'"SÍ al plegado: el cajón es un territorio. NO al plegado: la ropa es libre. Participación: 2 votos, uno de ellos de la gata."',
  variantes:['Hazlo con el termostato.','Hazlo con la última rebanada.'],
  consejos:['La participación y el recuento son parte del chiste.'],
  fields:[{key:'referendum',label:'El referéndum',ph:'',tall:true}] },

// --- Comparaciones ---
{ id:'c21', titulo:'La comparación de sueldo', cat:'Comparaciones', nivel:'Principiante', duracion:'5 min',
  explicacion:'Comparar con una escala errónea es una técnica de exageración disfrazada.',
  consigna:'Compara tres cosas de tu vida con unidades de medida absurdas pero precisas.',
  ejemplo:'"Mi paciencia con el tráfico público se mide en canciones: hoy, tres. La de ayer, un álbum entero y parte de un bis."',
  variantes:['Compara en euros por minuto.','Compara en pasos caminados.'],
  consejos:['La unidad debe ser de tu mundo real: cuanta más precisión falsa, mejor.'],
  fields:[{key:'comparaciones',label:'Tres comparaciones',ph:'1. …',tall:true}] },

{ id:'c22', titulo:'El equivalente familiar', cat:'Comparaciones', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Explicar conceptos modernos con equivalentes de otra época revela generaciones enteras.',
  consigna:'Explica cinco conceptos actuales (story, streaming, entrevista por videollamada) a alguien de 1985 con equivalentes de su época.',
  ejemplo:'"Un ‘story’ es como mostrar a todo el barrio el contents de tu nevera, pero solo durante 24 horas, y el barrio también tiene nevera."',
  variantes:['Explícaselo a un familiar concreto.','Explícalo con vocabulario religioso.'],
  consejos:['El equivalente debe ser de la época, no una explicación correcta.'],
  fields:[{key:'equivalentes',label:'Cinco equivalentes',ph:'1. …',tall:true}] },

// --- Punchlines ---
{ id:'c23', titulo:'Diez remates sobre una situación', cat:'Punchlines', nivel:'Intermedio', duracion:'10 min',
  explicacion:'El chute libre (Standup France) adaptado a dosis diaria: volumen antes que calidad.',
  consigna:'Elige una situación del día (una llamada, una compra) y escribe diez remates distintos. No repitas mecanismo: cambia de familia cada dos.',
  ejemplo:'Familias sugeridas: literal, absurda, sarcástica, autodérision, exageración, doble sentido.',
  variantes:['Diez remates sobre un objeto.','Diez remates sobre una persona pública (sin insultar).'],
  consejos:['El séptimo o el octavo suelen ser los mejores: la resistencia inicial se agota.'],
  fields:[{key:'remates',label:'Diez remates',ph:'1. …',tall:true}] },

{ id:'c24', titulo:'El remate de la última palabra', cat:'Punchlines', nivel:'Avanzado', duracion:'8 min',
  explicacion:'La técnica de poner la palabra fuerte al final de la frase cambia el ritmo de un chiste completo.',
  consigna:'Escribe cinco frases donde la palabra con más peso sea siempre la última. Reescríbelas si la palabra clave cae en medio.',
  ejemplo:'"En mi casa, el que cocina es el que manda… y el que pide comida a domicilio, el que obedece."',
  variantes:['Prueba con la misma frase en dos órdenes y compara.'],
  consejos:['Lee cada frase en voz alta: si el acento natural no cae en la última palabra, reescríbela.'],
  fields:[{key:'frases',label:'Cinco frases',ph:'1. …',tall:true}] },

// --- Regla de tres ---
{ id:'c25', titulo:'Tres pasos para…', cat:'Regla de tres', nivel:'Principiante', duracion:'5 min',
  explicacion:'La estructura A-A-B en formato "manual": dos pasos lógicos y un tercero roto.',
  consigna:'Escribe cinco "manuales de tres pasos" para tareas imposibles de resumir (ser feliz, mudarse, dormir bien).',
  ejemplo:'"Cómo dormir bien: oscurecer la habitación, respirar hondo y aceptar que mañana existirá."',
  variantes:['Aplica el formato a trámites administrativos.'],
  consejos:['El tercer paso debe ser existencial o absurdo, nunca práctico.'],
  fields:[{key:'manuales',label:'Cinco manuales',ph:'1. …',tall:true}] },

{ id:'c26', titulo:'La lista del supermercado cósmico', cat:'Regla de tres', nivel:'Intermedio', duracion:'8 min',
  explicacion:'La regla de tres dentro de una lista que crece: las primeras parecen normales, la última desborda.',
  consigna:'Escribe tres listas de compras donde los primeros tres elementos sean normales y el cuarto sea existencial o absurdo.',
  ejemplo:'"Leche, pan, huevos y la constatación de que nadie me esperaba con ninguna de las tres."',
  variantes:['Hazlo con la lista de objetivos del año.'],
  consejos:['El elemento roto debe poder estar en la lista sin explicación previa.'],
  fields:[{key:'listas',label:'Tres listas',ph:'1. …',tall:true}] },

// --- Cambios de perspectiva ---
{ id:'c27', titulo:'El parte del enemigo', cat:'Cambios de perspectiva', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Contar un conflicto cotidiano desde el punto de vista del "adversario" revela su comicidad.',
  consigna:'Elige una molestia tuya (vecino ruidoso, ojo con la basura, la nevera vacía) y escríbela desde el punto de vista de la otra parte, con sus razones "legítimas".',
  ejemplo:'"Desde el punto de vista del vecino: no toca la batería los domingos a las 8:00. Ensayista su paciencia, que también es un arte."',
  variantes:['Hazlo desde el punto de vista de un objeto.','Hazlo desde el punto de vista de una norma.'],
  consejos:['Las razones del enemigo deben ser defendibles: si son tontas, el chiste se cae.'],
  fields:[{key:'perspectiva',label:'La versión del enemigo',ph:'',tall:true}] },

{ id:'c28', titulo:'El informe del futuro', cat:'Cambios de perspectiva', nivel:'Avanzado', duracion:'10 min',
  explicacion:'Contar el presente desde dentro de 30 años convierte lo cotidiano en historia antigua.',
  consigna:'Escribe un informe "histórico" del año 2055 sobre una costumbre tuya actual (el móvil, las compras online), con el tono de un arqueólogo.',
  ejemplo:'"Los análisis del siglo XXI confirman que los ciudadanos guardaban bolsas de plástico dentro de otras bolsas de plástico. Se desconoce el ritual completo."',
  variantes:['Escríbelo como documental de naturaleza.','Escríbelo como excavación arqueológica de tu casa.'],
  consejos:['La solemnidad académica es la clave del contraste.'],
  fields:[{key:'informe',label:'El informe del futuro',ph:'',tall:true}] },

// --- Improvisación escrita ---
{ id:'c29', titulo:'El monólogo del titular', cat:'Improvisación escrita', nivel:'Intermedio', duracion:'8 min',
  explicacion:'Improvisar sobre un tema ajeno obliga a generar material sin autobiografía.',
  consigna:'Abre un periódico (o las noticias de hoy) y elige un titular al azar. Escribe un monólogo de 6–8 frases sobre él SIN repetir la información: solo tu reacción.',
  ejemplo:'"Me enteré de que la bubbled del sector inmobiliario se ha estabilizado. Perfecto: llevaba meses preocupado por su inestabilidad emocional."',
  variantes:['Usa un titular deportivo.','Usa una noticia meteorológica.'],
  consejos:['Prohibido informar: solo reaccionar. El público ya sabe la noticia.'],
  fields:[{key:'monologo',label:'El monólogo',ph:'',tall:true}] },

{ id:'c30', titulo:'La escena en dos minutos', cat:'Improvisación escrita', nivel:'Avanzado', duracion:'10 min',
  explicacion:'La improvisación escrita con restricciones entrenan el músculo del bit rápido.',
  consigna:'Cronometra 2 minutos y escribe sin parar una escena donde un personaje pida algo imposible a otro (en una ventanilla, por teléfono). No corrijas nada hasta el final.',
  ejemplo:'"—Buenas, vengo a devolver este paraguas. —¿Tiene defecto? —Sí: no protege de la lluvia. —Eso es como devolver una silla porque no flota. —Precisamente la compre pensando en eso."',
  variantes:['La escena en el mostrador de un ayuntamiento.','La escena en el servicio técnico.'],
  consejos:['La estructura "petición imposible + lógica propia" es la columna: no la pierdas.'],
  fields:[{key:'escena',label:'La escena',ph:'',tall:true}] },

// --- Escritura autobiográfica ---
{ id:'c31', titulo:'La primera vez (que salió mal)', cat:'Escritura autobiográfica', nivel:'Principiante', duracion:'8 min',
  explicacion:'Las primeras veces son minas de material porque incluyen desconocimiento y expectativas rotas.',
  consigna:'Elige una "primera vez" tuya (trabajo, viaje, vivienda) y escríbela en 6–8 frases: qué esperabas, qué pasó y qué detalle lo delata.',
  ejemplo:'"Mi primera mudanza llevé una caja etiquetada ‘frágil’ con… nada. La etiqueta era de una mudanza anterior. La caja viajó vacía por nostalgia."',
  variantes:['La primera cena cocinada para alguien.','El primer día de trabajo.'],
  consejos:['El detalle delator ("la caja vacía") es el centro del chiste: protégelo.'],
  fields:[{key:'primera',label:'Tu historia',ph:'',tall:true}] },

{ id:'c32', titulo:'La carta a mi hábito', cat:'Escritura autobiográfica', nivel:'Avanzado', duracion:'10 min',
  explicacion:'El formato carta (de amor, de despedida, de reclamo) eleva un hábito cotidiano a relación sentimental.',
  consigna:'Escribe una carta de despedida a un hábito tuyo (mirar el teléfono antes de dormir, comprar cosa de la cocina sin necesidad) con tono de ruptura sentimental.',
  ejemplo:'"Querido grupo de WhatsApp: te escribo a las 2:14 de la madrugada, otra vez. No sé cómo llegamos aquí. Bueno, sí: tú empezaste con las fotos de atardeceres."',
  variantes:['Carta de amor a una aplicación.','Carta de reclamo a tu espalda (a los 25 años te escribes…).'],
  consejos:['Los detalles cronológicos y materiales ("a las 2:14") son lo que hace real la relación.'],
  fields:[{key:'carta',label:'La carta',ph:'',tall:true}] }
];
