(function () {
  window.DATA = window.DATA || {};
  window.DATA.biblio = {
    libros: [
      {
        autor: 'Judy Carter',
        titulo: 'The New Comedy Bible: The Ultimate Guide to Writing and Performing Stand-Up Comedy (2020)',
        enlace: 'https://www.judycarter.com/shop-books',
        etiquetaEnlace: 'Página oficial de Judy Carter',
        aportacion: 'Enfoque centrado en la vida personal del autor de comedia: transformar problemas, frustraciones y contradicciones propias en material cómico; identificar una perspectiva auténtica; construir una persona escénica (persona) creíble. En este curso, sus ideas se reflejan sobre todo en el Módulo 01 (materia prima autobiográfica) y en el Módulo 06 (persona escénica).'
      },
      {
        autor: 'Greg Dean',
        titulo: 'Step by Step to Stand-Up Comedy',
        enlace: 'https://stand-upcomedy.com/',
        etiquetaEnlace: 'Sitio oficial de Greg Dean',
        aportacion: 'Enfoque técnico y sistemático de la mecánica del chiste: premisa, preparación (setup), suposiciones del público, interpretaciones alternativas, remate (punchline), tags y act-outs. En este curso, su influencia está en el Módulo 03 (mecanismos), el Módulo 04 (construcción de chistes) y el Módulo 09 (interpretación).'
      },
      {
        autor: 'Gene Perret',
        titulo: 'The New Comedy Writing Step by Step (edición revisada, Linden Publishing)',
        enlace: 'https://books.google.com/books/about/The_New_Comedy_Writing_Step_by_Step.html?id=h8S7b_Il7SIC',
        etiquetaEnlace: 'Ficha en Google Books',
        aportacion: 'Disciplina y oficio del escritor de comedia profesional: generar ideas en cantidad, organizar el material, escribir monólogos, construir secuencias y reescribir sin piedad. En este curso, su influencia está en el Módulo 05 (bits y secuencias) y en el Módulo 08 (reescritura y edición).'
      },
      {
        autor: 'Steve Kaplan',
        titulo: 'The Hidden Tools of Comedy: The Serious Business of Being Funny (Michael Wiese Productions)',
        enlace: 'https://www.kaplancomedy.com/product/book/',
        etiquetaEnlace: 'Página oficial de Steve Kaplan',
        aportacion: 'Comedia basada en el personaje: contradicciones entre la imagen que uno quiere proyectar y la realidad interior, objetivos, comportamientos y conflicto como motores del humor. En este curso, su influencia está en el Módulo 06 (contradicción central, defecto como superpoder) y en el Módulo 07 (estilo personal).'
      }
    ],
    standupFrance: {
      intro: 'Standup France (FR) publica fichas de ejercicios de stand-up en francés. Este proyecto las usa únicamente como fuente de inspiración pedagógica: cada ejercicio de este curso es una redacción original en español, ampliada y adaptada al programa (objetivos propios, teoría propia, ejemplos ficticios propios, campos de escritura y evaluación). No se ha copiado ningún texto, consigna ni ejemplo de esas páginas.',
      fuentes: [
        { titulo: 'Biblioteca de ejercicios (índice general)', url: 'https://standupfrance.fr/exercices-de-stand-up/' },
        { titulo: 'Atelier Sujet — 5 sujets de sketchs tirés de ta propre vie', url: 'https://standupfrance.fr/2025/10/atelier-sujet-5-sujets-de-sketchs-tires-de-ta-propre-vie/', inspira: ['m01-temas', 's01-c'] },
        { titulo: 'Exercice : Hyperbole — L\'exagération sous contrôle', url: 'https://standupfrance.fr/2025/08/exercice-hyperbole-lexageration-sous-controle/', inspira: ['m04-hiperbole'] },
        { titulo: 'Exercice : Maîtriser l\'art du retournement', url: 'https://standupfrance.fr/2025/08/exercice-maitriser-lart-du-retournement/', inspira: ['m04-retournement'] },
        { titulo: 'Exercice pratique : La machine à rire', url: 'https://standupfrance.fr/2025/07/exercice-pratique-la-machine-a-rire/', inspira: ['m04-maquina'] },
        { titulo: 'Exercice pratique : Chute libre', url: 'https://standupfrance.fr/2025/07/exercice-pratique-chute-libre/', inspira: ['m04-chute'] },
        { titulo: 'Exercice pratique : Twiste ton angle', url: 'https://standupfrance.fr/2025/07/exercice-pratique-twiste-ton-angle/', inspira: ['m02-twiste'] },
        { titulo: 'Exercice : travailler tes transitions comme un fil logique', url: 'https://standupfrance.fr/2026/01/exercice-travailler-tes-transitions-comme-un-fil-logique/', inspira: ['m05-transiciones'] },
        { titulo: 'Exercice : travailler la chute émotionnelle', url: 'https://standupfrance.fr/2025/12/exercice-travailler-la-chute-emotionnelle/', inspira: ['m09-emocional'] },
        { titulo: 'Exercice : l\'attitude avant le texte', url: 'https://standupfrance.fr/2025/12/exercice-lattitude-avant-le-texte/', inspira: ['m09-actitud'] },
        { titulo: 'Exercice : le rire différé — créer la seconde de silence', url: 'https://standupfrance.fr/2025/12/exercice-le-rire-differe-creer-la-seconde-de-silence/', inspira: ['m09-diferida'] },
        { titulo: 'Exercice : la survanne — faire durer le rire', url: 'https://standupfrance.fr/2025/12/exercice-la-survanne-faire-durer-le-rire/', inspira: ['m05-survanne'] },
        { titulo: 'Exercice : jouer les silences comme des répliques', url: 'https://standupfrance.fr/2025/12/exercice-jouer-les-silences-comme-des-repliques/', inspira: ['m09-silencios'] }
      ],
      otros: [
        { tema: 'Trabajar la voz → ejercicio m09-voz', nota: 'Inspirado en el ejercicio «travailler la voix» listado en la biblioteca de ejercicios de Standup France.' },
        { tema: 'El movimiento escénico → ejercicio m09-movimiento', nota: 'Inspirado en el ejercicio «le mouvement scénique au service du texte» listado en la biblioteca de ejercicios de Standup France.' },
        { tema: 'Mejorar un sketch establecido → ejercicio m08-sketch', nota: 'Inspirado en el ejercicio «améliorer un sketch déjà bien établi» listado en la biblioteca de ejercicios de Standup France.' },
        { tema: 'Mi mundo en una frase → ejercicio m02-mundo', nota: 'Inspirado en el ejercicio «Ton monde en une phrase» listado en la biblioteca de ejercicios de Standup France.' },
        { tema: 'Preparar un set largo → m10-set10 / m10-set15', nota: 'Inspirado en el ejercicio «Préparez et testez votre première demi-heure» listado en la biblioteca de ejercicios de Standup France.' },
        { tema: 'Sinceridad en escena → ejercicios m06-autorretrato y m07-manifiesto', nota: 'Inspirado en el ejercicio «Testez votre sincérité» listado en la biblioteca de ejercicios de Standup France.' }
      ]
    },
    comoEstaConstruido: {
      intro: 'Este taller no es un curso oficial de ninguno de los autores o sitios citados. Es una herramienta pedagógica original, construida a partir de conceptos ampliamente difundidos en la enseñanza del stand-up y de una didáctica propia. Esta sección explica, con transparencia, de dónde sale cada capa de contenido.',
      capas: [
        {
          t: '1. Principios documentados de los autores',
          h: 'Los conceptos generales (premisa, preparación (setup), suposiciones, remate (punchline), persona escénica, contradicción, reescritura) son el fondo común de la enseñanza del stand-up, y los cuatro libros citados son su referencia más conocida. Aquí se presentan explicados con nuestras propias palabras. No se citan frases literales de los libros y no se reproducen capítulos.'
        },
        {
          t: '2. Interpretaciones pedagógicas propias',
          h: 'La organización en 10 módulos, la progresión OBSERVAR → ... → PROBAR EN ESCENA, los criterios de autoevaluación de 1 a 5 y las definiciones simplificadas (por ejemplo, presentar 20 "mecanismos del humor" como herramientas de escritura y no como teorías psicológicas) son decisiones de diseño didáctico de este taller.'
        },
        {
          t: '3. Ejercicios originales y adaptaciones',
          h: 'Los ejercicios de los módulos, de las 8 sesiones y de los 32 del laboratorio de creatividad son redacciones originales en español. Cuando un ejercicio parte de una idea ya existente (por ejemplo, el "retournement" o la "survanne"), se indica en la sección de fuentes de Standup France qué ejercicio lo inspiró. Las consignas, los pasos, las variantes y los consejos son propios.'
        },
        {
          t: '4. Ejemplos ficticios',
          h: 'Todos los ejemplos de chistes, premisas, bits y textos incluidos en el curso son ficticios, escritos para este proyecto y no corresponden a material de ningún cómic real ni de los libros citados. Puedes usarlos como modelos de construcción, no como material para interpretar.'
        },
        {
          t: '5. Consejos de práctica escénica',
          h: 'Las recomendaciones sobre voz, pausas, ritmo, actitud y sets proceden de la práctica habitual de los talleres de stand-up y del sentido común escénico, no de una fuente concreta. Trátalas como hipótesis de trabajo: comprueba en micrófonos abiertos (open mics) qué funciona con tu material y tu público.'
        }
      ],
      advertencia: 'Aviso importante: los derechos de los libros citados pertenecen a sus autores y editoriales. Este taller no los sustituye; si un enfoque te resulta útil, compra el libro original. Enlaces externos: enlaces verificables hacia sitios oficiales o catálogos públicos; el contenido de esos sitios es responsabilidad de sus propietarios.'
    }
  };
})();
