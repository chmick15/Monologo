/* Nanard: compañero de taller. Consejos contextuales por página, panel flotante
   y caja de consejo reutilizable (.nanard-tip) para insertar en páginas concretas.
   Personalidad: veterano del stand-up, directo y cálido, tutea. */
(function () {
  'use strict';

  function beretSVG(size) {
    return '<svg class="beret-svg" width="' + (size || 26) + '" height="' + Math.round((size || 26) * 0.72) + '" viewBox="0 0 64 46" aria-hidden="true">' +
      '<path d="M7 34 C3 20 15 8 32 8 C49 8 61 20 57 34 Z" fill="#6b7a4f"/>' +
      '<path d="M7 34 C3 20 15 8 32 8 C22 12 12 22 10 34 Z" fill="#7d8b5a"/>' +
      '<rect x="4" y="32" width="56" height="7" rx="3.5" fill="#57643f"/>' +
      '<circle cx="32" cy="7" r="3.2" fill="#4a5535"/>' +
      '</svg>';
  }

  var TIPS = {
    inicio: [
      'Regla de la casa: quince minutos al día valen más que tres horas el domingo. Empieza por "Escribe hoy" y no pienses demasiado.',
      'Si no sabes qué escribir, pulsa 🎤 Sorpréndeme. El músculo se entrena con temas incómodos, no con los que te quedan bien.',
      'Tu cuaderno no es un diario íntimo: es un taller. Escribir mal hoy es el precio del material bueno de dentro de un mes.',
      'Aquí abajo tienes «¿Cómo se organiza el taller?»: cuatro formas de trabajar (curso, caminos, ejercicios libres y buscador), la presentación completa en el botón «Presentación del taller», y cuándo usar cada una.'
    ],
    recorrido: [
      'Esta página es tu mapa: cada fila es un módulo o una sesión. La barra muestra las secciones leídas; el texto de la derecha, los ejercicios con respuesta guardada.',
      'No hace falta ir en orden, pero el orden está pensado: los módulos de las fases 1 y 2 alimentan los de las fases 3 y 4.',
      'Un módulo se marca como estudiado cuando has leído TODAS sus secciones. Los ejercicios son donde de verdad aprendes: los números de la derecha no mienten.'
    ],
    curso: [
      'El curso tiene 4 fases: primero tu material (quién eres), después la técnica, luego la escena y al final el show. Mira tu porcentaje de fase arriba de cada bloque.',
      'Los ejercicios se pueden repetir: cada respuesta se guarda con fecha y puedes volver a comparar. Nadie evalúa esto excepto tú.',
      'Cada lección (sección de teoría) lista sus ejercicios asociados con enlaces, y cada ejercicio indica su lección: lee una lección y practica sus ejercicios antes de pasar a la siguiente.'
    ],
    glosario: [
      'Busca cualquier palabra técnica aquí antes de asumir que la sabes: "premisa", "actitud", "remate"… el vocabulario exacto te ahorra meses de confusión.'
    ],
    sesiones: [
      'Las sesiones guiadas combinan teoría y ejercicios con temporizador. Perfectas para los días en que la motivación no da para más.'
    ],
    creatividad: [
      'El generador no busca que escribas algo gracioso: busca que escribas algo tuyo. Lo gracioso llega al reescribir.',
      'Un ejercicio de creatividad al día mantiene el músculo. Marca tus favoritos: son tus temas señal.'
    ],
    ideas: [
      'Registra la idea aunque te parezca tonta. Las ideas no se juzgan al entrar: se juzgan al reescribir.',
      'Usa etiquetas (familia, trabajo, transporte…). Cuando montes un bit, filtrar por etiqueta te ahorra media hora.'
    ],
    chistes: [
      'Escribe el remate primero y la preparación después: así sabes exactamente qué necesita el chiste y qué sobra.',
      'Si un chiste no funciona, suele ser la premisa, no el remate. Cambia el ángulo, no la gracia.'
    ],
    bits: [
      'Un bit es un chiste largo con estructura. Sepáralo en pasos (actitud → preparación → remates encadenados) y ensaya los puentes tanto como las gracias.'
    ],
    personaje: [
      'Tu persona escénica no es una máscara: es tu contradicción central amplificada. Puedes crear varias (yo de club, alter ego…) y compararlas.',
      'La columna "realidad interior" es oro. El público se ríe de la verdad, no del personaje.'
    ],
    textos: [
      'Cada guardado crea una versión. Compara versiones con el botón de comparar: verás palabra a palabra qué has cambiado.',
      'Lee tu texto en voz alta con el temporizador: 140 palabras son un minuto de escenario. Lo que se lee rápido pero se dice lento, sobra.'
    ],
    analisis: [
      'Analiza un pasaje real tuyo, no un ejemplo ideal: el analizador trabaja sobre tus palabras y te señala estructura, remates y ritmo.'
    ],
    jokeweb: [
      'La telaraña funciona en dos tiempos: primero asociaciones honestas (aburridas, verdaderas), después colisiones entre ramas. El chiste casi nunca vive en una rama: vive en el cruce.',
      'Ejemplo de colisión: "él llega tarde" × "yo pago las reparaciones" → "compartimos coche: él comparte el coche, yo comparto los gastos y la terapeuta". Cruza dos verdades secas y deja que chispee.'
    ],
    rutas: [
      'Los caminos son recorridos alternativos al curso: desde cero, primer micrófono, salvar un bloqueo… elige el que se parezca a tu semana, no a tu ego.',
      'Puedes seguir varios caminos a la vez con «+ Seguir este camino»: sus barras de progreso aparecen arriba y en Mi recorrido. El botón cambia a «Siguiendo» cuando ya lo sigues.'
    ],
    evolucion: [
      'La media de autoevaluación es tu percepción, no un veredicto. Mírala por tendencia: si sube 0,2 en un mes, vas bien de verdad.',
      'La cadena de práctica estilo Seinfeld es adictiva por diseño: no rompas la racha con excusas, rómpela solo con descanso elegido.'
    ],
    estadisticas: [
      'Los números no juzgan: diagnostican. Si las palabras escritas suben pero los ejercicios no, estás puliendo en vez de crear; al revés, estás empezando mucho y terminando poco.'
    ],
    bibliografia: [
      'Todo el curso está construido sobre fuentes verificadas. Si te engancha un libro de la lista, cómpralo: este taller es la antesala, no el sustituto.'
    ],
    ajustes: [
      'Exporta una copia .nrd cada semana. Si el navegador limpia los datos, el taller entero desaparece: la copia es tu seguro.',
      'El perfil .nrd sirve para llevarte el taller a otro navegador: exporta con frase contraseña, importa en el otro sitio, y sigues donde lo dejaste.'
    ],
    modulo: [
      'Marca las secciones como leídas a medida que avanzas: el porcentaje de fase y tu diploma se calculan con eso.'
    ],
    sesion: [
      'Haz los ejercicios con el temporizador y sin borrar. Lo que sales en quince minutos sucios es más tuyo que lo que pulirías en dos horas limpias.'
    ],
    texto: [
      'Usa los bloques del cuaderno para arrastrar chistes y bits al texto, y las etiquetas para reencontrarlos después.'
    ]
  };

  var GENERICOS = [
    'Escribe hoy aunque sea mal. Mañana tú, que estarás más descansado, reescribes mejor.',
    'La audiencia perdona una frase floja, no perdona que no digas nada. Que cada minuto tenga una idea.',
    'El humor negro, la comedia de situación, el one liner: son instrumentos distintos, no niveles. Prueba todos.',
    'Si te da vergüenza escribirlo, escríbelo. Ese escalofrío es el mapa del tesoro.',
    'Graba tus ensayos con el móvil. Tu oído detecta lo que tu ojo perdona.'
  ];

  var panel = null, tipIdx = 0, rutaActual = 'inicio', ocultoSesion = false;

  function textoTip(clave, texto) {
    try {
      var textos = window.GUIA_FR && window.GUIA_FR.textos;
      if (textos && textos[clave]) return textos[clave];
    } catch (e) {}
    return texto;
  }

  function tipsDeRuta() {
    var propios = TIPS[rutaActual] || [];
    var pool = propios.map(function (t, i) { return textoTip('nano.' + rutaActual + '.' + i, t); })
      .concat(GENERICOS.map(function (t, i) { return textoTip('nano.generico.' + i, t); }));
    return pool;
  }

  function tipHTML() {
    var pool = tipsDeRuta();
    var t = pool[tipIdx % pool.length];
    return '<p class="nanard-dicho">' + t + '</p>';
  }

  function visibleEnAjustes() {
    try { return (window.STORE.data.ajustes.nanard || 'on') !== 'off'; } catch (e) { return true; }
  }

  function montar() {
    if (document.getElementById('nanard-root')) return;
    var root = document.createElement('div');
    root.id = 'nanard-root';
    root.className = 'nanard-root no-print';
    root.innerHTML =
      '<button type="button" class="nanard-bubble" id="nanard-bubble" aria-label="Consejo de Nanard" title="Consejo de Nanard">' +
      beretSVG(30) + '</button>' +
      '<div class="nanard-panel" id="nanard-panel" hidden role="status">' +
      '<header class="nanard-head">' + beretSVG(24) +
      '<div class="nanard-quien"><strong>Nanard</strong><span>tu compañero de taller</span></div>' +
      '<button type="button" class="nanard-x" id="nanard-x" aria-label="Cerrar consejo">✕</button></header>' +
      '<div id="nanard-cuerpo">' + tipHTML() + '</div>' +
      '<footer class="nanard-foot">' +
      '<button type="button" class="btn btn-sm btn-ghost" id="nanard-otro">Otro consejo</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" id="nanard-silencio">Silenciar hoy</button>' +
      '</footer></div>';
    document.body.appendChild(root);
    panel = root;
    root.querySelector('#nanard-bubble').addEventListener('click', function () {
      var p = root.querySelector('#nanard-panel');
      p.hidden = !p.hidden;
      if (!p.hidden) pintar();
    });
    root.querySelector('#nanard-x').addEventListener('click', function () {
      root.querySelector('#nanard-panel').hidden = true;
    });
    root.querySelector('#nanard-otro').addEventListener('click', function () {
      tipIdx++;
      pintar();
    });
    root.querySelector('#nanard-silencio').addEventListener('click', function () {
      ocultoSesion = true;
      root.querySelector('#nanard-panel').hidden = true;
      root.querySelector('#nanard-bubble').hidden = true;
      try {
        window.STORE.data.ajustes.nanard = 'off';
        window.STORE.scheduleSave();
      } catch (e) { /* sin store no pasa nada */ }
      if (window.UTIL) window.UTIL.toast('Nanard se calla. Puedes reactivarlo en Ajustes.');
    });
    window.addEventListener('hashchange', function () {
      var r = window.location.hash.replace(/^#\//, '').split('/')[0] || 'inicio';
      setRuta(r);
    });
    setRuta(window.location.hash.replace(/^#\//, '').split('/')[0] || 'inicio');
  }

  function pintar() {
    if (!panel) return;
    panel.querySelector('#nanard-cuerpo').innerHTML = tipHTML();
  }

  function setRuta(r) {
    rutaActual = TIPS[r] ? r : 'inicio';
    tipIdx = 0;
    if (panel && visibleEnAjustes() && !ocultoSesion) pintar();
  }

  function sugerencias() {
    var out = [];
    try {
      var d = window.STORE && window.STORE.data;
      if (!d) return out;
      var ajE = d.ajustes || {};
      var diasCop = ajE.ultimoExportNrd ? Math.floor((Date.now() - new Date(ajE.ultimoExportNrd).getTime()) / 86400000) : -1;
      var hayMaterial = ((d.ideas || []).length + (d.chistes || []).length + (d.bits || []).length + (d.textos || []).length) > 0;
      if (hayMaterial && diasCop < 0) {
        out.push('Nunca has exportado una copia .nrd: en Ajustes, descarga tu perfil para que nada se pierda si limpian el navegador.');
      } else if (hayMaterial && diasCop >= 30) {
        out.push('Tu \u00faltima copia .nrd data de hace ' + diasCop + ' d\u00edas: exporta una copia fresca desde Ajustes.');
      }
      var ideasLibres = (d.ideas || []).filter(function (i) { return window.STORE.usoDe('idea', i.id).enChistes === 0 && window.STORE.usoDe('idea', i.id).enTextos === 0; });
      if ((d.ideas || []).length && ideasLibres.length) {
        out.push('Tienes ' + ideasLibres.length + ' idea(s) sin usar. Coge una del banco y conviértela en chiste: en «Mis chistes» elige «Nacido de la idea».');
      }
      var chistesSueltos = (d.chistes || []).filter(function (c) {
        var u = window.STORE.usoDe('chiste', c.id);
        return u.enBits === 0 && u.enTextos === 0;
      });
      if ((d.chistes || []).length && chistesSueltos.length) {
        out.push(chistesSueltos.length + ' chiste(s) todavía no alimentan nada: conviértelos en bit para que no se pierdan.');
      }
      var bitsSueltos = (d.bits || []).filter(function (b) {
        var u = window.STORE.usoDe('bit', b.id);
        return u.enTextos === 0;
      });
      if ((d.bits || []).length && bitsSueltos.length) {
        out.push(bitsSueltos.length + ' bit(s) todavía sin texto: un bit que no se escribe no se ensaya. Conviértelo en texto en Mis textos.');
      }
      var sinEstructura = (d.textos || []).filter(function (t) { return !(t.estructura || []).filter(Boolean).length && t.contenido; });
      if (sinEstructura.length) {
        out.push(sinEstructura.length + ' texto(s) sin estructura marcada: en el editor, marca Preparación / Remate / Acting y mira la versión final con los remates en negrita.');
      }
      var personas = window.STORE.getPersonas ? window.STORE.getPersonas() : [];
      var usadas = {};
      (d.chistes || []).concat(d.bits || [], d.textos || []).forEach(function (x) { if (x.personaId) usadas[x.personaId] = true; });
      var sinMaterial = personas.filter(function (p) { return !usadas[p.id]; });
      if (personas.length > 1 && sinMaterial.length) {
        out.push('La persona escénica «' + sinMaterial[0].nombre + '» aún no dice nada tuyo: asigna chistes o bits a una persona para darle voz.');
      }
      if (!out.length) out.push('Tu material está bien encadenado (ideas → chistes → bits → textos). Ahora, ensaya: lee un texto en voz alta con el temporizador.');
    } catch (e) { /* sin sugerencias si algo falla */ }
    return out;
  }

  window.NANARD = {
    beretSVG: beretSVG,
    box: function (texto) {
      return '<div class="nanard-tip nanard-box">' + beretSVG(20) + '<div><strong>Nanard:</strong> ' + texto + '</div></div>';
    },
    sugerencias: sugerencias,
    setRuta: setRuta,
    init: function () {
      if (!visibleEnAjustes() || ocultoSesion) return;
      montar();
    }
  };
})();
