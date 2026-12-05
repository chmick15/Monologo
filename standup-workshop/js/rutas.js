/* ============================================================
   RUTAS DE APRENDIZAJE — parcours alternativos con progresión
   Inspirado en los recorridos por módulo / por orden / por color
   del curso "El Libro del Stand Up — Nivel 1" de Martín Pugliese
   y Flor D'Agostino (Referentes del Stand Up), adaptados al mapa
   de módulos y herramientas de este taller.
   ============================================================ */
window.RUTAS = window.RUTAS || [];

window.RUTAS.push(
  {
    id: 'desde-cero',
    emoji: '🧭',
    titulo: 'Camino desde cero',
    duracion: '16 semanas · 3–5 h/semana',
    sub: 'El recorrido del curso en 16 semanas, de la materia prima a la historia del stand-up, con hito semanal.',
    paraQuien: 'Para quien empieza sin prisa y quiere una base sólida: cada semana cierra con algo escrito y revisado.',
    pasos: [
      { k: 's1', tipo: 'Módulo', ref: 'm01', titulo: 'Semana 1 · Materia prima: tu vida y tu raye', accion: 'Lee las secciones y haz los ejercicios m01-temas y m01-raye.', hito: 'Inventario de 10–15 temas con su raye identificado.' },
      { k: 's2', tipo: 'Módulo', ref: 'm02', titulo: 'Semana 2 · Tu mirada y tu actitud', accion: 'Haz m02-mundo y m02-actitudes: premisas desde las ocho actitudes básicas.', hito: 'Cinco premisas discutibles con actitud visible.' },
      { k: 's3', tipo: 'Módulo', ref: 'm03', titulo: 'Semana 3 · El catálogo de mecanismos', accion: 'Dos mecanismos por día sobre tus temas. Cierra con el laboratorio de asociaciones.', hito: 'Conexiones guardadas en la biblioteca de material.' },
      { k: 's4', tipo: 'Módulo', ref: 'm04', titulo: 'Semana 4 · La máquina de chistes', accion: 'm04-maquina, m04-chute y m04-regla3. Analiza dos de tus chistes con el Analizador.', hito: 'Tres chistes completos con setup, remate y tags.' },
      { k: 's5', tipo: 'Módulo', ref: 'm05', titulo: 'Semana 5 · Bits y transiciones', accion: 'm05-cinco, m05-transiciones y m05-callbacks.', hito: 'Un bit de 2 minutos con transiciones escritas.' },
      { k: 's6', tipo: 'Módulo', ref: 'm06', titulo: 'Semana 6 · Persona escénica', accion: 'm06-autorretrato y m06-nosoy (quién no eres).', hito: 'Tu persona escénica descrita por dentro y por fuera.' },
      { k: 's7', tipo: 'Módulo', ref: 'm08', titulo: 'Semana 7 · Reescritura', accion: 'm08-tres, m08-recorte y m08-peor. Ensaya deliberado (m08-ensayo).', hito: 'Un texto pasado por tres versiones documentadas.' },
      { k: 's8', tipo: 'Módulo', ref: 'm09', titulo: 'Semana 8 · Interpretación', accion: 'm09-actitud, m09-silencios y m09-movimiento. Grábate.', hito: 'Un video de tu bit y una lista de correcciones.' },
      { k: 's9', tipo: 'Módulo', ref: 'm10', titulo: 'Semana 9 · Tu primer set', accion: 'm10-set5: monta el set ordenando tus bits y textos y cronométralo en voz alta.', hito: 'Set de 5 minutos montado y cronometrado.' },
      { k: 's10', tipo: 'Módulo', ref: 'm15', titulo: 'Semana 10 · Ritmo y voz', accion: 'm15-beat y m15-dieta; m16-grabacion para comparar tomas.', hito: 'El mismo bit, una versión más rápida y más limpia.' },
      { k: 's11', tipo: 'Módulo', ref: 'm11', titulo: 'Semana 11 · Improvisación y desastres', accion: 'm11-siy, m11-tags y m11-desastres.', hito: 'Protocolos de rescate ensayados en voz alta.' },
      { k: 's12', tipo: 'Módulo', ref: 'm14', titulo: 'Semana 12 · El circuito', accion: 'm14-plan, m14-set5 y m14-habito. Marca tu mic en el calendario.', hito: 'Primer mic agendado y hábito de los dos minutos instalado.' },
      { k: 's13', tipo: 'Módulo', ref: 'm19', titulo: 'Semana 13 · Grabación y autoevaluación', accion: 'm19-protocolo y m19-escucha: graba tu próximo set y haz las tres escuchas con método.', hito: 'Archivo grabado y diagnosticado con las tres escuchas.' },
      { k: 's14', tipo: 'Módulo', ref: 'm20', titulo: 'Semana 14 · Aprender de los maestros', accion: 'm20-ficha: visionado activo de un especial clásico con ficha, lápiz y preguntas.', hito: 'Una ficha de análisis completa de un especial.' },
      { k: 's15', tipo: 'Módulo', ref: 'm21', titulo: 'Semana 15 · Tema, tesis y punto de vista', accion: 'm21-tesis y m21-costumbre: convierte tus temas en tesis con bando y elige el calendario de tu material.', hito: 'Tres tesis discutibles con tu punto de vista explicitado.' },
      { k: 's16', tipo: 'Módulo', ref: 'm22', titulo: 'Semana 16 · La historia del stand-up', accion: 'Lee las cinco épocas de m22 y haz m22-sinpalabras y m22-dialogo: prueba los ejercicios de los orígenes.', hito: 'Dos ejercicios históricos hechos y tu genealogía cómica anotada.' }
    ]
  },
  {
    id: 'primer-mic',
    emoji: '🎤',
    titulo: 'Camino: primer mic en 30 días',
    duracion: '4 semanas · 20 min/día',
    sub: 'El mínimo viable para subirse a un open mic con material propio (método Nihill: historia primero, hábito de dos minutos).',
    paraQuien: 'Para quien ya tiene una fecha (o la quiere tener) y necesita priorizar sin abandonar el rigor.',
    pasos: [
      { k: 'd1', tipo: 'Módulo', ref: 'm01', titulo: 'Días 1–3 · Temas con raye', accion: 'm01-temas y m01-raye. Elige un solo tema protagonista.', hito: 'Un tema con historia (módulo 14: la historia primero).' },
      { k: 'd2', tipo: 'Módulo', ref: 'm02', titulo: 'Días 4–6 · Actitud y premisa', accion: 'm02-actitudes: elige LA actitud que define tu mirada sobre el tema.', hito: 'Premisa de una frase con actitud.' },
      { k: 'd3', tipo: 'Módulo', ref: 'm03', titulo: 'Días 7–10 · Mecanismos de emergencia', accion: 'Solo cuatro: expectativa y sorpresa, exageración, especificidad, regla de tres. Aplica cada uno al tema.', hito: 'Cuatro chistes candidatos.' },
      { k: 'd4', tipo: 'Herramienta', ref: 'analisis', titulo: 'Día 11 · Chequeo con el Analizador', accion: 'Pega los chistes, etiqueta setup/remate y revisa el diagnóstico.', hito: 'Chistes con ratio y ritmo medidos, no sensaciones.' },
      { k: 'd5', tipo: 'Módulo', ref: 'm05', titulo: 'Días 12–16 · El bit de dos minutos', accion: 'm05-cinco sobre tu tema. Un callback planeado (m05-callbacks).', hito: 'Bit estructurado de 2 minutos.' },
      { k: 'd6', tipo: 'Módulo', ref: 'm08', titulo: 'Días 17–20 · Recorte y ensayo', accion: 'm08-recorte y m08-ensayo (grabado).', hito: 'Bit en 1:45 de texto, ensayado de pie.' },
      { k: 'd7', tipo: 'Herramienta', ref: 'bits', titulo: 'Días 21–23 · Monta el show', accion: 'En Mis bits: monta el conjunto con apertura fiable + tu bit + cierre preparado, y escribe los puentes entre chistes.', hito: 'Bit de show completo con cierre marcado.' },
      { k: 'd8', tipo: 'Módulo', ref: 'm14', titulo: 'Días 24–30 · El mic', accion: 'm14-plan (elige el mic y pide turno), m14-diario para después, m14-habito para seguir.', hito: 'Mic hecho y diario de mic rellenado el mismo día.' }
    ]
  },
  {
    id: 'hilos',
    emoji: '🎨',
    titulo: 'Camino por hilos temáticos (colores)',
    duracion: ' Flexible · un hilo por vez',
    sub: 'Los recorridos por color del método Pugliese/D\'Agostino aplicados a este taller: cada hilo desarrolla UN eje de punta a punta, sin mezclar conceptos.',
    paraQuien: 'Para quien ya recorrió el curso una vez y quiere profundizar por eje, o para quien siente que un solo eje le freina.',
    pasos: [
      { k: 'h1', tipo: 'Hilo verde · Actitud', ref: 'm02', titulo: 'Hilo verde 1/4 · La actitud', accion: 'm02-actitudes: las ocho actitudes básicas sobre tus temas.', hito: 'Tu actitud dominante identificada.' },
      { k: 'h2', tipo: 'Hilo verde · Actitud', ref: 'm06', titulo: 'Hilo verde 2/4 · Persona escénica', accion: 'm06-autorretrato y m06-nosoy.', hito: 'Persona escénica coherente con tu actitud.' },
      { k: 'h3', tipo: 'Hilo verde · Actitud', ref: 'm12', titulo: 'Hilo verde 3/4 · Actitud y límites', accion: 'm12-distancia: la actitud frente al tema oscuro.', hito: 'Manifiesto personal de límites.' },
      { k: 'h3b', tipo: 'Hilo verde · Actitud', ref: 'm21', titulo: 'Hilo verde 4/4 · Tema, tesis y punto de vista', accion: 'm21-tesis y m21-costumbre: convierte tus temas en tesis con bando y elige el calendario de tu material.', hito: 'Tres tesis discutibles con tu punto de vista explicitado.' },
      { k: 'h4', tipo: 'Hilo azul · El chiste', ref: 'm03', titulo: 'Hilo azul 1/4 · Mecanismos', accion: 'Catálogo completo (31 mecanismos) probado sobre tus temas.', hito: 'Tus cuatro mecanismos naturales identificados.' },
      { k: 'h5', tipo: 'Hilo azul · El chiste', ref: 'm04', titulo: 'Hilo azul 2/4 · La máquina de chistes', accion: 'm04-maquina y m04-retournement.', hito: 'Chistes completos con las dos direcciones de escritura.' },
      { k: 'h6', tipo: 'Hilo azul · El chiste', ref: 'm15', titulo: 'Hilo azul 3/4 · Ritmo', accion: 'm15-beat, m15-tres y m15-dieta.', hito: 'Chistes con ritmo medido (~92 bpm de referencia).' },
      { k: 'h7', tipo: 'Hilo azul · El chiste', ref: 'm08', titulo: 'Hilo azul 4/4 · Reescritura', accion: 'm08-tres y m08-peor.', hito: 'Tres versiones comparadas de tu mejor chiste.' },
      { k: 'h8', tipo: 'Hilo violeta · La escena', ref: 'm09', titulo: 'Hilo violeta 1/3 · Interpretación', accion: 'm09-actitud, m09-silencios, m09-movimiento.', hito: 'Tu bit interpretado, no recitado.' },
      { k: 'h9', tipo: 'Hilo violeta · La escena', ref: 'm16', titulo: 'Hilo violeta 2/3 · Voz y cuerpo', accion: 'm16-cuerpo y m16-grabacion.', hito: 'Correcciones de voz/cuerpo documentadas en vídeo.' },
      { k: 'h10', tipo: 'Hilo violeta · La escena', ref: 'm11', titulo: 'Hilo violeta 3/3 · Improvisación', accion: 'm11-siy y m11-publico.', hito: 'Juego con el público ensayado.' },
      { k: 'h11', tipo: 'Hilo naranja · La carrera', ref: 'm14', titulo: 'Hilo naranja 1/3 · El circuito', accion: 'm14-red y m14-habito.', hito: 'Mapa vivo de mics y hábito diario.' },
      { k: 'h12', tipo: 'Hilo naranja · La carrera', ref: 'm17', titulo: 'Hilo naranja 2/3 · Profesionalización', accion: 'm17-pitch, m17-mc y m17-evento.', hito: 'Pitch de tu humor en tres formatos.' },
      { k: 'h13', tipo: 'Hilo naranja · La carrera', ref: 'm18', titulo: 'Hilo naranja 3/3 · Estructura del show', accion: 'm18-arco, m18-opener, m18-bloques, m18-cierre.', hito: 'Arco completo de tu primer show de 15 minutos.' },
      { k: 'h14', tipo: 'Hilo dorado · Raíces', ref: 'm22', titulo: 'Hilo dorado 1/1 · Raíces del stand-up', accion: 'Lee las cinco épocas de m22 y haz uno de sus ejercicios: elige la época que más te alimenta.', hito: 'Tu genealogía cómica escrita y un ejercicio histórico hecho.' }
    ]
  },
  {
    id: 'rescate',
    emoji: '🛠️',
    titulo: 'Camino de rescate: material estancado',
    duracion: '1 semana · para cuando nada funciona',
    sub: 'Diagnóstico antes que talento: usa las herramientas para encontrar POR QUÉ un material no ríe, y reparalo con método.',
    paraQuien: 'Para quien tiene material probado que cae, o un set que ya no crece.',
    pasos: [
      { k: 'r1', tipo: 'Herramienta', ref: 'analisis', titulo: 'Día 1 · Radiografía', accion: 'Pega el material en el Analizador. Etiqueta cada frase y lee el diagnóstico: densidad de remates, ratio, callback ausente.', hito: 'Mapa de pastillas del material completo.' },
      { k: 'r2', tipo: 'Módulo', ref: 'm14', titulo: 'Día 2 · El diario de mic', accion: 'm14-diario sobre el último set: hechos, no adjetivos. Diagnóstico entre las cuatro causas (material, orden, tiempo de risa, sala).', hito: 'UNA causa identificada.' },
      { k: 'r3', tipo: 'Módulo', ref: 'm08', titulo: 'Días 3–4 · Reescritura quirúrgica', accion: 'm08-sketch (mejorar lo establecido) y m08-recorte. Si la causa es la preparación, m08-peor para desbloquear.', hito: 'Versión nueva con historial conservado.' },
      { k: 'r4', tipo: 'Módulo', ref: 'm15', titulo: 'Día 5 · Ritmo', accion: 'm15-beat y m15-dieta sobre los remates débiles detectados en el día 1.', hito: 'Remates antes de la última palabra.' },
      { k: 'r5', tipo: 'Módulo', ref: 'm16', titulo: 'Día 6 · Entrega', accion: 'm16-grabacion: la misma toma, dos actitudes distintas. Compara silencios (m16-silencios).', hito: 'Una grabación con la entrega corregida.' },
      { k: 'r6', tipo: 'Herramienta', ref: 'analisis', titulo: 'Día 7 · Reordenar y volver', accion: 'Reanaliza el material reparado en el Analizador y compara las métricas con el día 1. Marca el próximo mic en m14-plan.', hito: 'Material reparado y fecha de prueba.' }
    ]
  }
);

(function () {
  'use strict';

  var V = {};

  /* Un paso esta hecho si lo marcaste a mano O si su modulo ya esta validado
     (todas las lecciones estudiadas): asi el % del camino y del menu crecen
     con el trabajo real de las lecciones. */
  function pasoHecho(rutaId, p) {
    var done = (STORE.data.rutas && STORE.data.rutas[rutaId]) || [];
    if (done.indexOf(p.k) >= 0) return true;
    if (p.tipo !== 'Herramienta' && p.ref && STORE.isModuloDone(p.ref)) return true;
    return false;
  }
  function progreso(rutaId, pasos) {
    var r = (window.RUTAS || []).filter(function (x) { return x.id === rutaId; })[0];
    var lista = pasos || (r && r.pasos) || [];
    var n = lista.filter(function (p) { return pasoHecho(rutaId, p); }).length;
    return { done: n, total: lista.length, pct: lista.length ? Math.round((n / lista.length) * 100) : 0 };
  }

  function linkDe(p) {
    return '#/' + (p.tipo === 'Herramienta' ? p.ref : 'modulo/' + p.ref);
  }

  function esActiva(id) {
    return STORE.rutasActivas().indexOf(id) >= 0;
  }

  function btnSeguir(r) {
    var on = esActiva(r.id);
    return '<button type="button" class="btn btn-sm' + (on ? '' : ' btn-ghost') + ' rt-seguir" data-seguir-ruta="' + r.id + '">' +
      (on ? '\u2713 Siguiendo (dejar de seguir)' : '+ Seguir este camino') + '</button>';
  }

  function estadoModuloHTML(p) {
    if (p.tipo === 'Herramienta') return '';
    var m = (window.DATA.modulos || []).filter(function (x) { return x.id === p.ref; })[0];
    if (!m) return '';
    var leidas = m.secciones.filter(function (sx, i2) { return STORE.isLeido(m.id + '-sec' + i2); }).length;
    var ejs = m.ejercicios.filter(function (e) { return (STORE.getEx(e.id).respuestas || []).length; }).length;
    return '<p class="rt-mod-estado"><span class="chip' + (STORE.isModuloDone(m.id) ? ' chip-mod-ok' : '') + '">Lecciones ' + leidas + '/' + m.secciones.length + '</span> ' +
      '<span class="chip">Ejercicios ' + ejs + '/' + m.ejercicios.length + '</span>' +
      (STORE.isModuloDone(m.id) ? ' <span class="chip chip-mod-ok">\u2713 m\u00f3dulo validado</span>' : '') + '</p>';
  }

  function siguientePaso(r) {
    return r.pasos.filter(function (x) { return !pasoHecho(r.id, x); })[0] || null;
  }

  function tarjetaActiva(r) {
    var pr = progreso(r.id, r.pasos);
    var np = siguientePaso(r);
    return '<div class="rt-activa">' +
      '<div class="rt-activa-head"><a href="#/ruta/' + r.id + '"><strong>' + r.emoji + ' ' + r.titulo + '</strong></a>' +
      '<span class="chip">' + pr.pct + ' %</span>' + btnSeguir(r) + '</div>' +
      '<div class="rt-bar" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="rt-bar-in" style="width:' + pr.pct + '%"></div></div>' +
      (np ? '<p class="muted">Siguiente paso: <a href="' + linkDe(np) + '">' + UTIL.esc(np.titulo) + '</a></p>' : '<p class="muted">\u00a1Camino completo!</p>') +
      '</div>';
  }

  function rutasDeModulo(mid) {
    return (window.RUTAS || []).filter(function (r) {
      return r.pasos.some(function (p) { return p.tipo !== 'Herramienta' && p.ref === mid; });
    });
  }

  V.render = function (view, actions) {
    var activas = STORE.rutasActivas().map(function (id) {
      return window.RUTAS.find(function (r) { return r.id === id; });
    }).filter(Boolean);
    var idsActivas = activas.map(function (r) { return r.id; });
    function cardDe(r) {
      var pr = progreso(r.id, r.pasos);
      return '<div class="card rt-card">' +
        '<a class="rt-card-link" href="#/ruta/' + r.id + '">' +
        '<div class="rt-card-head"><span class="rt-emoji">' + r.emoji + '</span>' +
        '<div><h3>' + r.titulo + '</h3><p class="muted">' + r.duracion + '</p></div></div>' +
        '<p>' + r.sub + '</p>' +
        '<div class="rt-bar" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="rt-bar-in" style="width:' + pr.pct + '%"></div></div>' +
        '<p class="muted">' + pr.done + ' de ' + pr.total + ' pasos completados' + (pr.pct === 100 ? ' \u00b7 \u00a1camino completo!' : '') + '</p>' +
        '</a>' + btnSeguir(r) + '</div>';
    }
    var resto = window.RUTAS.filter(function (r) { return idsActivas.indexOf(r.id) < 0; });
    var terminados = resto.filter(function (r) { return progreso(r.id, r.pasos).pct === 100; });
    var empezados = resto.filter(function (r) { var pr = progreso(r.id, r.pasos); return pr.pct > 0 && pr.pct < 100; });
    var nuevos = resto.filter(function (r) { return progreso(r.id, r.pasos).pct === 0; });
    function grupo(titulo, lista, desc) {
      if (!lista.length) return '';
      return '<section class="section rt-grupo"><h3>' + titulo + '</h3><p class="muted">' + desc + '</p>' +
        '<div class="grid-cards">' + lista.map(cardDe).join('') + '</div></section>';
    }
    var misCaminos = activas.length
      ? '<section class="section rt-activas"><h3>Mis caminos activos (' + activas.length + ')</h3><div class="section-body">' +
        '<p class="muted">Puedes seguir varias a la vez: el progreso se actualiza aquí y cada camino tiene su propia sección en el menú lateral.</p>' +
        activas.map(tarjetaActiva).join('') + '</div></section>'
      : '';
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Aprender</p><h2>Caminos de aprendizaje</h2>' +
      '<p class="page-sub">El mismo taller, cuatro maneras de recorrerlo: por módulo, por objetivo, por hilo temático (los "colores" del método de Pugliese y D\'Agostino) o por necesidad. Cada camino marca hitos verificables: al cerrar un paso, ya tienes algo hecho.</p></header>' +
      misCaminos +
      grupo('Empezados (a medias)', empezados, 'Ya les diste pasos: retómalos donde los dejaste.') +
      grupo('Terminados', terminados, 'Camino completo: puedes repetirlos como repaso o dejar de seguirlos.') +
      grupo('Para empezar', nuevos, 'Sin ningún paso hecho: elige uno y sigue su primera semana.') +
      '<div class="grid-cards" id="rt-resto" hidden></div>' +
      '<section class="section"><h3>La cadena de práctica</h3><div class="section-body">' +
      '<p>Cualquier ruta se sostiene sobre lo mismo: no romper la cadena. Marca tus días de práctica (aunque sean los dos minutos de Nihill) en <a href="#/evolucion">Mi evolución</a>; la cadena se dibuja sola.</p>' +
      '</div></section>';

    view.querySelectorAll('[data-seguir-ruta]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = this.getAttribute('data-seguir-ruta');
        var on = STORE.rutasActivas().indexOf(id) < 0;
        STORE.seguirRuta(id, on);
        if (on) {
          var primera = window.RUTAS.filter(function (x) { return x.id === id; })[0];
          var p0 = primera && primera.pasos && primera.pasos[0];
          UTIL.toast('\uD83E\uDDBE Nanard: camino añadido. Ya tienes su sección en el menú con todos sus pasos.' + (p0 ? ' Primera parada: ' + p0.titulo + '.' : ''));
        } else {
          UTIL.toast('Camino quitado de tus caminos activos.');
        }
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
        V.render(view, actions);
      });
    });
  };

  V.renderRuta = function (arg, view, actions) {
    var r = window.RUTAS.find(function (x) { return x.id === arg; });
    if (!r) {
      view.innerHTML = '<header class="page-head"><h2>Camino no encontrado</h2><p class="page-sub"><a href="#/rutas">Volver a los caminos</a></p></header>';
      return;
    }
    if (window.EXPORTER && actions) window.EXPORTER.mount(actions, { type: 'camino', id: r.id, titulo: r.titulo });
    var pr = progreso(r.id, r.pasos);
    var filas = r.pasos.map(function (p) {
      var done = pasoHecho(r.id, p);
      return '<div class="rt-paso' + (done ? ' done' : '') + '" id="paso-' + r.id + '-' + p.k + '">' +
        '<button type="button" class="rt-check' + (done ? ' on' : '') + '" data-rpaso="' + r.id + '|' + p.k + '" aria-pressed="' + (done ? 'true' : 'false') + '" title="' + (done ? 'Paso completado' : 'Marcar paso completado') + '">' + (done ? '\u2705' : '\u25CB') + '</button>' +
        '<div class="rt-paso-body">' +
        '<p class="rt-paso-kicker">' + p.tipo + '</p>' +
        '<h4><a href="' + linkDe(p) + '">' + p.titulo + '</a></h4>' +
        '<p>' + p.accion + '</p>' +
        '<p class="rt-hito"><strong>Hito:</strong> ' + p.hito + '</p>' +
        estadoModuloHTML(p) +
        (function () {
          var nx = r.pasos[r.pasos.indexOf(p) + 1];
          return nx ? '<p class="rt-next"><button type="button" class="btn btn-sm btn-ghost" data-ir-paso="' + nx.k + '">Continuar con el siguiente paso: ' + UTIL.esc(nx.titulo) + ' \u2192</button></p>' : '';
        })() +
        '</div></div>';
    }).join('');
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker"><a href="#/rutas">← Caminos</a></p>' +
      '<h2>' + r.emoji + ' ' + r.titulo + '</h2>' +
      '<p class="page-sub">' + r.sub + ' <em>' + r.duracion + '</em>. ' + r.paraQuien + '</p></header>' +
'<section class="section"><h3>Resumen del camino <span class="chip">' + pr.done + ' de ' + pr.total + ' pasos · ' + pr.pct + ' %</span></h3><div class="section-body">' +
      '<div class="rt-bar big" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="rt-bar-in" style="width:' + pr.pct + '%"></div></div>' +
      '<div class="nb-actions rt-head-actions">' + btnSeguir(r) + (siguientePaso(r) ? '<span class="muted">Dónde estás, siguiente paso: ' + UTIL.esc(siguientePaso(r).titulo) + '</span>' : '<span class="muted">\u00a1Camino completo, bravo!</span>') + '</div>' +
      '<p class="muted rt-sum-tit">Sommaire del camino (clic para saltar al paso):</p>' +
      '<div class="rt-sumario">' + r.pasos.map(function (p2, i2) {
        var d2 = pasoHecho(r.id, p2);
        return '<a class="rt-sum-chip' + (d2 ? ' done' : '') + '" href="#paso-' + r.id + '-' + p2.k + '" title="' + UTIL.esc(p2.titulo) + '">' + (d2 ? '\u2705' : (i2 + 1)) + '</a>';
      }).join('') + '</div>' +
      (esActiva(r.id) ? '' : '<p class="muted">Este camino no está en tus caminos activos: puedes consultarlo igualmente, o seguirlo para verlo en el men\u00fa.</p>') +
      '</div></section>' +
      '<div class="rt-lista">' + filas + '</div>' +
      '<section class="section"><h3>Cómo usar esta ruta</h3><div class="section-body">' +
      '<ul class="compact">' +
      '<li>Un paso se cierra cuando su <strong>hito es verificable</strong> (un documento, una grabación, una fecha), no cuando "te lo sientes".</li>' +
      '<li>Los pasos enlazan a módulos y herramientas: puedes saltar dentro del paso sin perder el hilo.</li>' +
      '<li>Marca días de práctica en la cadena de <a href="#/evolucion">Mi evolución</a>: la ruta dice hacia dónde; la cadena, cuánto.</li>' +
      '</ul></div></section>';

    view.querySelectorAll('[data-ir-paso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dst = document.getElementById('paso-' + r.id + '-' + b.getAttribute('data-ir-paso'));
        if (dst) dst.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    view.querySelectorAll('[data-rpaso]').forEach(function (box) {
      box.addEventListener('click', function () {
        var parts = this.getAttribute('data-rpaso').split('|');
        var arr = (STORE.data.rutas && STORE.data.rutas[parts[0]]) || [];
        var y = window.scrollY || 0;
        var marcando = arr.indexOf(parts[1]) < 0;
        STORE.rutaPaso(parts[0], parts[1], marcando);
        if (marcando) {
          var paso = r.pasos.filter(function (x) { return x.k === parts[1]; })[0];
          var otros = paso && paso.tipo !== 'Herramienta' && paso.ref ? (window.RUTAS || []).filter(function (o) {
            if (o.id === r.id) return false;
            return o.pasos.some(function (q) { return q.tipo !== 'Herramienta' && q.ref === paso.ref && pasoHecho(o.id, q); });
          }) : [];
          if (otros.length) UTIL.toast('\uD83E\uDDBE Nanard: este paso ya está validado en «' + otros[0].titulo + '». Puedes revalidarlo aquí: cada camino guarda su propio progreso para seguir su cronología.');
        }
        V.renderRuta(arg, view, actions);
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
        window.scrollTo(0, y);
      });
    });

    view.querySelectorAll('[data-seguir-ruta]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = this.getAttribute('data-seguir-ruta');
        var on = STORE.rutasActivas().indexOf(id) < 0;
        STORE.seguirRuta(id, on);
        if (on) {
          var primera = window.RUTAS.filter(function (x) { return x.id === id; })[0];
          var p0 = primera && primera.pasos && primera.pasos[0];
          UTIL.toast('\uD83E\uDDBE Nanard: camino añadido. Ya tienes su sección en el menú con todos sus pasos.' + (p0 ? ' Primera parada: ' + p0.titulo + '.' : ''));
        } else {
          UTIL.toast('Camino quitado de tus caminos activos.');
        }
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
        V.renderRuta(arg, view, actions);
      });
    });
  };

  V.rutasDeModulo = rutasDeModulo;

  window.RUTAVIEW = V;
})();
