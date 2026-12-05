/* Glosario técnico del taller: términos de stand-up con definición breve,
   agrupados por categoría. Fuente de las definiciones: Judy Carter (The New
   Comedy Bible), Greg Dean (Step by Step to Stand-Up Comedy), Sally Holloway
   (The Serious Guide to Joke Writing), Kristof Micholt (Manual de Stand Up),
   David Nihill (Do You Talk Funny) y el curso Referentes del Stand Up
   (Pugliese/D'Agostino). Redacción original en español. */
(function () {
  'use strict';

  var G = [];
  window.GLOSARIO = [
    { cat: 'Materia prima', t: 'Materia prima', def: 'Tu vida real como cantera de material: recuerdos, frustraciones, miedos, opiniones. Todo lo que es específicamente tuyo antes de convertirlo en comedia (Carter).' },
    { cat: 'Materia prima', t: 'Observación', def: 'Nota sobre un comportamiento real que todos repiten y nadie nombra. Base del humor observacional: primero se fija el hecho, después se le busca el ángulo.' },
    { cat: 'Materia prima', t: 'Raye', def: 'Tu tema personal recurrente: la obsesión que atraviesa tu comedia y hace que el público te reconozca (Valderrama). Se alimenta de tu inventario de materia prima.' },
    { cat: 'Materia prima', t: 'Ángulo', def: 'El punto de vista específico e inesperado que tomas sobre un tema. Mismo tema, ángulos distintos: la queja, la defensa, la alabanza absurda, el futuro.' },
    { cat: 'Materia prima', t: 'Opinión', def: 'La postura personal sobre el tema. Sin opinión no hay comedia: solo información. Carter: "deja de contar lo que pasó y di lo que tú piensas".' },
    { cat: 'Escritura', t: 'Premisa', def: 'La frase seria que arranca un chiste: un hecho más una opinión con tensión. Si la premisa no genera desacuerdo o curiosidad, el chiste no despega (Dean).' },
    { cat: 'Escritura', t: 'Setup', def: 'Preparación: la parte del chiste que crea una expectativa en el público. Debe contener solo lo necesario: cada palabra extra debilita el remate (Dean).' },
    { cat: 'Escritura', t: 'Target', def: 'En el método de Dean, lo que el público asume al oír el setup: la interpretación "obvia" que el remate romperá. Escribir el target explícito es la clave para arreglar chistes flojos.' },
    { cat: 'Escritura', t: 'Remate', def: 'Punchline: la sorpresa que rompe la expectativa del setup en la última palabra posible. Si hay que explicarlo, no funciona.' },
    { cat: 'Escritura', t: 'Tag', def: 'Remate extra sobre la misma sorpresa: segunda, tercera aportación sobre el mismo chiste sin nuevo setup. Risa gratuita: ya pagaste el setup.' },
    { cat: 'Escritura', t: 'Topper', def: 'Último remate de una cadena de tags, el más fuerte o el más absurdo. Cerrar en el pico, no después.' },
    { cat: 'Escritura', t: 'Actitud', def: 'Emoción que atraviesa la premisa (enojado, asustado, enamorado, extrañado...). El curso de Pugliese: tópico → actitud → premisa. La actitud se ve antes que el chiste.' },
    { cat: 'Escritura', t: 'Mecanismo', def: 'La operación que produce la sorpresa: exageración, ironía, absurdo, autodesprecio, misdirection, analogía... La lista de 31 del módulo 03 es tu caja de herramientas.' },
    { cat: 'Escritura', t: 'Regla de tres', def: 'Dos elementos normales y el tercero roto con el mecanismo. El cerebro espera el patrón; la risa vive en la ruptura.' },
    { cat: 'Escritura', t: 'Doble sentido', def: 'Palabra o frase con dos interpretaciones: el setup activa una, el remate revela la otra. Escribir el chiste evitando la palabra del segundo sentido en el setup.' },
    { cat: 'Escritura', t: 'Reverso', def: 'Cambio de eje: el chiste parece ir hacia A y aterriza en B por una relectura legítima de lo ya dicho (mecanismo del one liner).' },
    { cat: 'Escritura', t: 'One liner', def: 'Chiste de una sola frase: setup y remate comprimidos. Su escritura entrena la economía: cada palabra sobra o suma.' },
    { cat: 'Escritura', t: 'Extrapolación', def: 'Llevar una premisa hasta su consecuencia lógica extrema: "si esto sigue así, llegarás a..." El humor está en la lógica impecable del disparate.' },
    { cat: 'Escritura', t: 'Listas', def: 'Mecanismo en cadena: enumerar elementos que escalan de lo normal a lo absurdo, guardando el mejor para el final.' },
    { cat: 'Escritura', t: 'Callback', def: 'Referencia a un chiste anterior dentro del mismo set: el público premia la memoria compartida. Se cazan, no se improvisan (Nihill): anota las frases que funcionaron.' },
    { cat: 'Escena', t: 'Bit', def: 'Bloque de material de 1 a 5 minutos con un tema y varios chistes encadenados. La unidad intermedia entre el chiste suelto y el show.' },
    { cat: 'Escena', t: 'Set', def: 'Conjunto de bits ordenado para una actuación concreta, con apertura, cuerpo y cierre. Su longitud se mide en minutos reales, no en páginas.' },
    { cat: 'Escena', t: 'Set list', def: 'El orden de show escrito: qué bit entra después de cuál y por qué (energía, tema, callbacks). Se trabaja reordenando los bits en Mis textos.' },
    { cat: 'Escena', t: 'Apertura', def: 'Primer minuto del set: presenta quién eres y gana la confianza del público. Memorizada, ensayada, inamovible hasta que funcione el 90 % de las veces.' },
    { cat: 'Escena', t: 'Cierre', def: 'Último elemento del set: el material con mejor porcentaje de risa. Se elige por datos del diario de mics, no por simpatía.' },
    { cat: 'Escena', t: 'Transición', def: 'Frase puente entre dos bits: conecta temas o contrasta energías. Un set sin transiciones es una lista de chistes; con ellas, es un show.' },
    { cat: 'Escena', t: 'Persona escénica', def: 'La versión de ti que el público ve: coherente, amplificada, con su lógica. No es un personaje falso: eres tú con el volumen subido (Carter, módulo 06).' },
    { cat: 'Escena', t: 'Act-out', def: 'Interpretar (no narrar) a un personaje del chiste: cambiar de voz y cuerpo un instante. Dean: mostrar la escena en vez de describirla.' },
    { cat: 'Escena', t: 'Pausa', def: 'Silencio medido antes del remate: crea la expectativa y da al público tiempo para reír después. El ritmo del chiste es música del habla (módulo 15).' },
    { cat: 'Escena', t: 'Timing', def: 'La colocación exacta de palabras, pausas y respiración. No es rapidez: es precisión.' },
    { cat: 'Escena', t: 'Crowd work', def: 'Interacción improvisada con el público. Se entrena (módulo 11) y se protege: nunca a costa de humillar a nadie.' },
    { cat: 'Escena', t: 'Heckler', def: 'Persona del público que interrumpe. Protocolo básico: ignorar la primera, responder corto la segunda, cerrar la tercera. Nunca más de tres frases.' },
    { cat: 'Carrera', t: 'Open mic', def: 'Micrófono abierto: la escuela del circuito. Sets cortos, público variado, cero exigencia de calidad: el lugar donde el material se prueba (módulo 14).' },
    { cat: 'Carrera', t: 'MC', def: 'Maestro de ceremonias: presenta a los otros cómicos, calienta al público y sostiene el show entre actuaciones. El primer trabajo pagado del circuito.' },
    { cat: 'Carrera', t: 'Showcase', def: 'Formato de 5 a 10 minutos ante programadores o salas: vitrina para conseguir fechas. Material de máxima densidad, sin relleno.' },
    { cat: 'Carrera', t: 'Headliner', def: 'Cabeza de cartel: 45 a 60 minutos de material propio. El objetivo de largo plazo del recorrido de la app (nivel Headliner).' },
    { cat: 'Carrera', t: 'Diario de mics', def: 'Registro por actuación: qué chistes funcionaron (porcentaje de risa), qué se dijo distinto, qué se repite. La brújula del material (módulo 14).' },
    { cat: 'Carrera', t: 'Racha', def: 'Días consecutivos de práctica registrada. Nihill: la consistencia diaria supera al talento esporádico; el hábito se protege bajando el listón, no rompiendo la cadena.' },
    { cat: 'Carrera', t: 'Reescritura', def: 'La escritura real: un chiste se mejora en la cuarta versión, no en la primera. El cuaderno de textos guarda versiones para comparar y restaurar (módulo 08).' },
    { cat: 'Carrera', t: 'Chuta emocional', def: 'Momento del set donde dejas caer la máscara: una frase honesta sobre por qué te importa ese tema. Eleva la comedia a algo memorable (módulo 12, dosificación).' },
    { cat: 'Carrera', t: 'Densidad de risa', def: 'Risas por minuto del material. Métrica honesta para decidir qué entra en un showcase: mejor 5 minutos densos que 10 con baches.' },
    { cat: 'Materia prima', t: 'Tema', def: 'El área general de la que hablas (los cumpleaños, el trabajo, la tecnología). El tema organiza los bloques; no defiende nada por sí solo.' },
    { cat: 'Materia prima', t: 'Punto de vista', def: 'La tesis dicha con tu carácter: de parte de quién estás y por qué tú. Gimeno: escribe sobre ti y elige ser genuino antes que original.' },
    { cat: 'Materia prima', t: 'Costumbrismo', def: 'Comedia de costumbres que apenas cambian (sobremesa, grupos de WhatsApp, dentista). Envejece bien y compite con mil versiones: gana el detalle propio.' },
    { cat: 'Escritura', t: 'Tesis', def: 'Lo que defiendes sobre tu tema, enunciado con verbo y bando: alguien podría discutirla. Sin tesis, el monólogo es una lista de chistes (módulo 21).' },
    { cat: 'Escritura', t: 'Misdirection', def: 'Desviar la atención del público durante el setup para que el remate golpee donde nadie miraba. Dos tipos: de contexto y de acción. Escuela Jeselnik: el tono serio es parte del desvío.' },
    { cat: 'Escritura', t: 'Pullback and reveal', def: 'Empezar por el plano inocente y abrir el encuadre al final: aparece el detalle que estaba al lado. El reencuadre completa, nunca desmiente.' },
    { cat: 'Escritura', t: 'Antonomasia', def: 'Sustituir el nombre por el rasgo que define ("el que responde a todos") o usar un nombre propio como categoría. El epíteto no describe: sentencia.' },
    { cat: 'Escritura', t: 'Calambur', def: 'Reunir o separar sílabas para que una frase suene como otra. Funciona al inicio, en el remate o como cierre; en medio, estorba.' },
    { cat: 'Escritura', t: 'Paranomasia', def: 'Acerca dos palabras distintas por el sonido y deja que la mínima diferencia haga el chiste. Prima hermana del calambur.' },
    { cat: 'Escritura', t: 'Eufemismo', def: 'Suavizar lo duro con lenguaje elegante ("separación de caminos"). El chiste lo demuestra tomando el velo al pie de la letra.' },
    { cat: 'Escritura', t: 'Disfemismo', def: 'Lo contrario del eufemismo: elegir la palabra más bruta disponible para un hecho pequeño. La distancia entre hecho y palabra hace la risa.' },
    { cat: 'Escritura', t: 'Oxímoron', def: 'Dos contrarios casados en la misma frase ("soledad compartida"). Funciona solo si la contradicción es verdad reconocible, no solo verbal.' },
    { cat: 'Escritura', t: 'Paradoja', def: 'Una lógica impecable con conclusión imposible, desarrollada en una frase o más. Versión extendida del oxímoron.' },
    { cat: 'Escena', t: 'Autoficción', def: 'El stand-up no representa un personaje: exhibe una versión acentuada de ti, ordenada con criterio dramático. Se actúa la actitud, no la emoción (módulo 16).' },
    { cat: 'Escena', t: 'Cuarta pared', def: 'La pared imaginaria entre escena y público. Romperla (mirar de frente, comentar la sala) funciona deliberada y escasa: un guiño por bit.' },
    { cat: 'Escena', t: 'Running gag', def: 'Un chiste que vuelve varias veces durante el show con variaciones. Pariente del callback: el primero repite el tema, el segundo revive un original puntual.' },
    { cat: 'Escena', t: 'Silencio gag', def: 'Una pausa sin texto usada como chiste (dos segundos mirando al público). Una por bit, máximo dos: la escasez es el efecto.' }
  ];

  var V = {};

  V.render = function (view, actions) {
    var terms = window.GLOSARIO || [];
    var cats = [];
    terms.forEach(function (x) { if (cats.indexOf(x.cat) < 0) cats.push(x.cat); });
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'glosario', titulo: 'Glosario del stand-up' });

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Aprender</p><h2>Glosario del stand-up</h2>' +
      '<p class="page-sub">' + terms.length + ' términos con definición breve y fuente. Vuelve aquí cada vez que un módulo use una palabra nueva: el vocabulario compartido es la mitad de la conversación.</p></header>' +
      '<section class="section"><div class="section-body"><input id="gl-buscar" class="in" type="search" placeholder="Filtra términos (ej.: remate, callback, premisa…)" autocomplete="off"></div></section>' +
      cats.map(function (c) {
        return '<section class="section" data-gl-cat="' + c + '"><h3>' + c + '</h3><div class="section-body"><dl class="gl-lista">' +
          terms.filter(function (x) { return x.cat === c; }).map(function (x, i) {
            return '<div class="gl-term" id="gl-' + c.toLowerCase() + '-' + i + '"><dt>' + UTIL.esc(x.t) + '</dt><dd>' + UTIL.esc(x.def) + '</dd></div>';
          }).join('') + '</dl></div></section>';
      }).join('');

    function resaltar(texto, q) {
      if (!q) return UTIL.esc(texto);
      var e = UTIL.esc(texto);
      var qe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try {
        return e.replace(new RegExp('(' + qe + ')', 'gi'), '<mark class="gl-hl">$1</mark>');
      } catch (err) { return e; }
    }

    var input = view.querySelector('#gl-buscar');
    input.addEventListener('input', UTIL.debounce(function () {
      var q = input.value.trim().toLowerCase();
      var secciones = view.querySelectorAll('[data-gl-cat]');
      secciones.forEach(function (sec) {
        var visibles = 0;
        sec.querySelectorAll('.gl-term').forEach(function (el, i) {
          var cat = sec.getAttribute('data-gl-cat');
          var idx = terms.map(function (x) { return x.cat; }).indexOf(cat);
          var x = terms.filter(function (t2) { return t2.cat === cat; })[i];
          var hit = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
          el.hidden = !hit;
          if (hit) {
            visibles++;
            if (q) el.innerHTML = '<dt>' + resaltar(x.t, q) + '</dt><dd>' + resaltar(x.def, q) + '</dd>';
          }
        });
        sec.hidden = visibles === 0;
      });
    }, 150));
  };

  window.GLOSARIOVIEW = V;
})();
