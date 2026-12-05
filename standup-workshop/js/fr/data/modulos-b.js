/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 03, 04 y 05
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm03',
  slug: 'mecanismos-humor',
  num: '03',
  titulo: 'Mécanismes de l’humour',
  sub: 'Pourquoi une situation peut provoquer le rire : le catalogue d’outils.',
  objetivo: 'Comprendre et manipuler 31 mécanismes pratiques de génération d’humour, en distinguant clairement les théories psychologiques (contexte) et les techniques d’écriture (outils de travail).',
  comoUsarlo: 'N’essaie pas d’apprendre les 31 mécanismes d’un seul coup. Travaille-les comme un catalogue : chaque semaine, choisis-en deux et essaie-les sur des sujets de ton inventaire. À la fin du module il y a un laboratoire d’associations pour entraîner le moteur générateur.',

  secciones: [
    { t: 'Théories de l’humour et techniques d’écriture : ce n’est pas la même chose', h: `
      <p>Il existe des théories psychologiques et philosophiques de l’humour (la théorie de l’incongruité, la théorie de la supériorité, la théorie de la libération de la tension). Ce sont des cadres descriptifs : ils expliquent <em>pourquoi</em> nous, humains, rions. Ce ne sont pas des formules : aucune ne garantit le rire.</p>
      <p>Ce module travaille l’autre niveau : <strong>les techniques d’écriture</strong>, c’est-à-dire des procédures concrètes que tu peux appliquer délibérément. Les techniques ne garantissent pas les rires, mais elles augmentent beaucoup la probabilité de produire du matériau évaluable, réinscriptible et améliorable. C’est la différence entre attendre l’inspiration et avoir un métier.</p>
      <div class="inset"><strong>Avertissement honnête :</strong> aucun mécanisme n’est universel. La même chute peut faire rire une salle et tomber mort dans une autre. Ces outils servent à <em>générer et réviser</em>, pas à pronostiquer. La vraie preuve reste toujours le public (modules 09 et 10).</div>` },
    { t: 'Les trois grands groupes', h: `
      <p>Pour ne pas te perdre dans le catalogue, pense en trois familles :</p>
      <ul class="compact">
        <li><strong>La surprise</strong> (incongruité, attente brisée, contradiction, exagération, sous-estimation) : elles changent la taille ou le cadre de l’attendu.</li>
        <li><strong>Les retournements de sens</strong> (inversion, ironie, double sens, littéralité, fausse logique, analogie, association, autodérision, misdirection, pullback and reveal, reverso) : ils changent le sens sans changer la taille.</li>
        <li><strong>Le rythme et la structure</strong> (répétition, règle de trois, escalade, absurde, spécificité, contraste, observation sociale, extrapolation, listes et nombres, « qu’est-ce qui va suivre ») : ils organisent le matériau dans le temps.</li>
        <li><strong>Les figures de langage</strong> (antonomase, calembour, paronomase, euphémisme, dysphémisme, oxymore, paradoxe) : elles travaillent avec le mot même comme matériau.</li>
      </ul>
      <p>Les blagues complètes combinent souvent deux ou trois mécanismes à la fois. Décomposer des blagues d’autrui (et les tiennes) en mécanismes est l’un des entraînements les plus rentables qui existent.</p>` },
    { t: 'Le catalogue : 31 mécanismes', h: `
      <p>Déploie chaque mécanisme. Chacun inclut : explication, exemple original, décomposition de l’exemple, variations, un exercice rapide et l’erreur la plus fréquente. Les mécanismes 25 à 31 couvrent le misdirection et ses deux types (contexte et action), le pullback and reveal, l’antonomase, le calembour et la paronomase, l’euphémisme et le dysphémisme, l’oxymore et le paradoxe, et la ressource du « qu’est-ce qui va suivre ».</p>
      <div id="mech-list"></div>` }
  ],

  ejercicios: [
    { id: 'm03-lab', titulo: 'Laboratoire d’associations d’idées',
      objetivo: 'Entraîner le moteur générateur avec six protocoles d’association forcée.',
      duracion: '20–30 min',
      consigna: `<p>Complète les six blocs. Ne cherche pas le rire : cherche des <em>connexions</em>. Le rire apparaît à la relecture.</p>
      <p><strong>1. Mots aléatoires :</strong> choisis deux mots au hasard (utilise le bouton de mots de l’exercice) et écris trois phrases qui les relient.</p>
      <p><strong>2. Univers incompatibles :</strong> décris ta semaine de travail avec le vocabulaire d’un documentaire animalier.</p>
      <p><strong>3. Objets personnifiés :</strong> donne la parole à trois objets de ta maison.</p>
      <p><strong>4. Comparaisons improbables :</strong> « X est comme Y parce que… » avec X domestique et Y institutionnel.</p>
      <p><strong>5. Tragédies minuscules :</strong> raconte un problème insignifiant comme une catastrophe historique.</p>
      <p><strong>6. Analogies exagérées :</strong> explique quelque chose de simple avec le vocabulaire d’un domaine technique complexe.</p>`,
      fields: [
        { key: 'aleatorias', label: '1 · Mots aléatoires', ph: 'Mots : … et …\nPhrases : …', tall: true },
        { key: 'universos', label: '2 · Ma semaine comme documentaire animalier', ph: '', tall: true },
        { key: 'objetos', label: '3 · Les objets parlent', ph: 'L’aspirateur : …\nLe congélateur : …\nLe t-shirt de collège : …', tall: true },
        { key: 'comparaciones', label: '4 · Comparaisons improbables', ph: '', tall: true },
        { key: 'tragedias', label: '5 · Tragédies minuscules', ph: '', tall: true },
        { key: 'analogias', label: '6 · Analogies exagérées', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemples (inventés pour ce cours)', text: '2) « Le mâle adulte s’approche du réfrigérateur à 23 h 40. La lumière s’allume. C’est son moment. Il chassera la première chose qu’il verra et l’appellera dîner ».\n\n3) Le congélateur : « Ça fait trois ans que je garde une demi-baguette. Personne ne me dit si on l’attend ou non ».' }],
      consejos: ['Chronomètre chaque bloc : 3 minutes, sans raturer.', 'Garde les meilleures trouvailles dans la Banque d’idées avec l’étiquette “laboratoire”.'],
      criterios: ['As-tu complété les six blocs ?', 'Y a-t-il au moins deux phrases que tu réutiliserais dans un texte réel ?'] }
  ],

  resultado: 'Un catalogue de 31 mécanismes compris et essayés, plus un lot de matériau du laboratoire d’associations. Garde les meilleures connexions : ce sont des briques pour les blagues du module 04.'
},

{
  id: 'm04',
  slug: 'construccion-chistes',
  num: '04',
  titulo: 'Construction de blagues',
  sub: 'De la premisse à la chute : l’ingénierie de la blague.',
  objetivo: 'Apprendre à construire des blagues complètes en comprenant chaque pièce (premisse, préparation, attente, supposition, chute, étiquette) et en maîtrisant cinq exercices d’atelier avec processus guidé.',
  comoUsarlo: 'Ce module est technique. Commence par la théorie des pièces, puis fais les cinq exercices dans l’ordre. Utilise des blagues de ton inventaire du module 01 : travailler avec du matériau personnel multiplie l’apprentissage.',

  secciones: [
    { t: 'Les pièces de la blague', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Pièce</th><th>Fonction</th><th>Exemple</th></tr></thead>
        <tbody>
          <tr><td><strong>Premisse (premise)</strong></td><td>L’énoncé à tension d’où tout part. Avis + sujet.</td><td>« Dans ma famille, l’affection se mesure en mégas. »</td></tr>
          <tr><td><strong>Préparation (setup)</strong></td><td>Les phrases qui construisent la scène et activent l’attente.</td><td>« Ma grand-mère m’envoie un cœur animé chaque matin. »</td></tr>
          <tr><td><strong>Attente</strong></td><td>Ce que le public commence à supposer qu’il va se passer.</td><td>« Il va dire quelque chose de tendre sur sa grand-mère. »</td></tr>
          <tr><td><strong>Supposition (assumption)</strong></td><td>La lecture concrète que provoque la préparation ; la chute va l’attaquer.</td><td>« Le cœur est un message d’affection. »</td></tr>
          <tr><td><strong>Chute (punchline)</strong></td><td>La révélation qui réinterprète la préparation.</td><td>« C’est sa façon de dire “tu es toujours célibataire”. »</td></tr>
          <tr><td><strong>Étiquette (tag)</strong></td><td>Chutes brèves supplémentaires sur la même chute, sans nouvelle préparation.</td><td>« Et si je ne réponds pas, elle me le renvoie. Avec le cœur en négatif. »</td></tr>
          <tr><td><strong>Callback</strong></td><td>Référence à une blague antérieure, plus loin dans le set.</td><td>—</td></tr>
        </tbody>
      </table></div>
      <p>Distingue bien les fonctions : la <em>premisse</em> est du contenu (ce que tu en penses), la <em>préparation</em> est de la structure (comment tu la montes) et la <em>chute</em> est l’événement (où la supposition se rompt). Une blague faible a presque toujours le problème dans la supposition : le public n’est pas tombé dans le piège, donc la chute ne casse rien.</p>` },
    { t: 'Concepts reliés : ce qui est quoi', h: `
      <ul class="compact">
        <li><strong>Misdirection (détournement) :</strong> la technique qui dirige l’attention vers une lecture A pour révéler B. C’est le mécanisme de toute chute classique. Ne pas confondre avec la blague entière : le misdirection est l’astuce, la blague est la pièce complète.</li>
        <li><strong>Réinterprétation :</strong> le cœur du misdirection : donner un second sens à ce qui est déjà dit. Greg Dean le formalise comme « réinterpréter la cible » (target) : tu choisis un élément concret de la préparation et tu le relis.</li>
        <li><strong>Run :</strong> une série de chutes enchaînées sur la même préparation (sans re-préparer). Différent du tag : la run change souvent de famille de rire à chaque coup.</li>
        <li><strong>Act-out :</strong> jouer le personnage à l’intérieur de la scène (changer de voix, de posture) au lieu de le narrer. C’est de l’interprétation appliquée à la blague : ça économise des mots et ajoute du théâtre.</li>
        <li><strong>Économie de langage :</strong> tout ce qui ne construit ni la supposition ni la chute gêne. Chaque mot doit avoir un travail.</li>
      </ul>` },
    { t: 'Le diagnostic de la blague faible', h: `
      <p>Quand une blague ne fonctionne pas, presque toujours l’une de ces cinq choses échoue. Examine-les dans l’ordre :</p>
      <ol class="compact">
        <li><strong>Il n’y a pas d’avis :</strong> la préparation décrit mais n’opine pas. Solution : ajoute ta position à la premisse.</li>
        <li><strong>La supposition ne s’active pas :</strong> le public ne tombe pas dans la lecture A. Solution : renforce les signaux de la préparation (dernière phrase avant la chute).</li>
        <li><strong>La chute arrive trop tard :</strong> trop de mots entre la supposition et la révélation. Solution : rapproche la chute de la fin de la phrase, jamais avant le dernier mot.</li>
        <li><strong>La chute explique :</strong> tu expliques la blague après l’avoir racontée. Solution : efface l’explication. S’il faut une explication, il faut réécrire la préparation.</li>
        <li><strong>La chute est générique :</strong> elle aurait servi à dix blagues différentes. Solution : l’ancrer à un détail spécifique de <em>cette</em> scène.</li>
      </ol>` }
  ],

  ejercicios: [
    { id: 'm04-maquina', titulo: 'La machine à blagues',
      objetivo: 'Processus guidé en 8 pas pour fabriquer une blague complète depuis la premisse.',
      duracion: '25–35 min',
      consigna: `<p>Suis les pas dans l’ordre. Dans chaque champ, écris et ne reviens pas en arrière : la machine fonctionne dans une seule direction.</p>`,
      pasos: ['Choisir une premisse.', 'Écrire la situation de départ.', 'Identifier l’attente du public.', 'Trouver une interprétation alternative.', 'Créer une punchline.', 'Écrire trois alternatives de punchline.', 'Les lire à voix haute.', 'Comparer leur clarté et leur surprise et choisir.'],
      fields: [
        { key: 'premisa', label: '1 · Premisse', ph: 'Un avis avec de la tension…' },
        { key: 'situacion', label: '2 · Situation de départ', ph: 'La scène concrète : qui, où, quand…', tall: true },
        { key: 'expectativa', label: '3 · Attente du public', ph: 'Que supposera le public que tu vas dire ?', tall: true },
        { key: 'alternativa', label: '4 · Interprétation alternative', ph: 'Quelle autre lecture existe du même fait ?', tall: true },
        { key: 'punchline', label: '5 · Punchline', ph: '', tall: true },
        { key: 'alternativas', label: '6 · Trois alternatives de punchline', ph: 'A) …\nB) …\nC) …', tall: true },
        { key: 'comparacion', label: '8 · Comparaison et choix', ph: 'Laquelle est plus claire, laquelle plus surprenante, laquelle tu choisis et pourquoi…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple complet (inventé pour ce cours)', text: '1. Premisse : « Le télétravail a transformé la maison en bureau et le bureau en vague souvenir ».\n2. Situation : visioconférence de 9 h avec la caméra allumée.\n3. Attente : je vais raconter combien il est gênant de voir tout le monde en pyjama.\n4. Interprétation alternative : le problème n’est pas l’image, c’est que le canapé a un avis.\n5. Chute : « J’ai mis un fond virtuel de bureau. Le canapé s’est vexé ».\n6. A) « Mon lit apparaît dans la réunion. Personne ne dit rien : nous sommes déjà trois ».\n   B) « La caméra me voit depuis le canapé. Techniquement, je suis allongé à mon poste de travail ».\n   C) « Le fond virtuel de bureau est une confession : je sais où je suis ».\n8. La plus claire est C, la plus surprenante la 5. Je garde la 5 ; C me sert de tag.' }],
      consejos: ['Pas 3 : si l’attente est faible, renforce-la avec la dernière phrase avant la chute.', 'Pas 6 : force des familles différentes (une absurde, une sarcastique, une d’autodérision), pas trois variantes de la même.'],
      criterios: ['Le pas 3 est-il écrit avec précision (pas “quelque chose de drôle”) ?', 'La punchline choisie est-elle la plus courte qui fonctionne ?'] },

    { id: 'm04-chute', titulo: 'Chute libre',
      objetivo: 'Adaptation de l’exercice “Chute libre” (Standup France, voir la bibliographie) : produire cinq familles de chute pour une même premisse et les comparer.',
      duracion: '15–20 min',
      consigna: `<p>Écris une premisse et produis une chute de chaque famille : simple, absurde, sarcastique, d’autodérision et d’exagération. Ensuite note laquelle tu garderais et pourquoi.</p>`,
      fields: [
        { key: 'premisa', label: 'Premisa', ph: '' },
        { key: 'remates', label: 'Cinq chutes', ph: 'Simple : …\nAbsurde : …\nSarcastique : …\nAutodérision : …\nExagération : …', tall: true },
        { key: 'comparacion', label: 'Laquelle survit et pourquoi ?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Premisse : « Les apps de méditation te facturent pour te calmer ».\nSimple : « Payer pour respirer : nous sommes déjà sur la liste de la salle de sport et sur celle de l’air ».\nAbsurde : « Mon app de méditation a des publicités. En pleine inspiration : assurances vie ».\nSarcastique : « Magnifique : l’anxiété avec plan d’abonnement ».\nAutodérision : « J’ai payé l’année complète. J’en suis à trois jours d’essai mental »\nExagération : « Viendra le jour où respirer aura deux formules : gratuit avec publicités ou premium sans pop-ups ».' }],
      consejos: ['Chronomètre : deux minutes par chute, sans corriger.', 'Les quatre familles que tu ne choisis pas ne se jettent pas : ce sont des matériaux à tags.'],
      criterios: ['Chaque chute appartient-elle vraiment à sa famille ?', 'Remarques laquelle te sort le plus naturellement ? Cette donnée vaut pour le module 07.'] },

    { id: 'm04-hiperbole', titulo: 'L’hyperbole contrôlée',
      objetivo: 'Exagérer un trait jusqu’à la limite absurde en maintenant la logique interne.',
      duracion: '15–20 min',
      consigna: `<p>Cinq pas, sans en sauter aucun : décris la situation normale, monte-la d’un degré, trouve la limite absurde, vérifie que la logique interne tient et construis une chute visuelle (quelque chose qu’on puisse voir).</p>`,
      fields: [
        { key: 'normal', label: '1 · La situation normale', ph: '' },
        { key: 'intensidad', label: '2 · Un degré plus intense', ph: '' },
        { key: 'limite', label: '3 · La limite absurde', ph: '' },
        { key: 'logica', label: '4 · Vérification de la logique interne', ph: 'Chaque pas se déduit-il du précédent ?', tall: true },
        { key: 'remate', label: '5 · Chute visuelle', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '1. Normal : je chauffe de l’eau pour le thé et je me distrais.\n2. Intense : la théière siffle, je cours depuis le couloir, je la sauve à temps.\n3. Limite absurde : j’installe une caméra avec détecteur de théières et je reçois des notifications d’urgence.\n4. Logique : chaque pas est la solution à la défaillance du pas précédent ; l’obsession croît de façon cohérente.\n5. Chute visuelle : « Maintenant il y a une capsule anti-incendie au-dessus de la théière. Les voisins croient que j’ai un baptême permanent ».' }],
      consejos: ['La chute visuelle est supérieure parce qu’elle n’exige pas d’explication : elle se voit.', 'Si en exagérant tu perds le sujet original, tu as exagéré autre chose : reviens au pas 1.'],
      criterios: ['Le sujet se maintient-il du début à la fin ?', 'La chute se voit-elle, ne s’explique-t-elle pas ?'] },

    { id: 'm04-retournement', titulo: 'Le retournement (le retournement)',
      objetivo: 'Adaptation de l’exercice “Maîtriser l’art du retournement” (Standup France, voir la bibliographie) : construire un retournement qui recadre toute l’histoire dans la dernière phrase.',
      duracion: '20–25 min',
      consigna: `<p>Crée une premisse sérieuse (quelque chose qui t’importe vraiment). Identifie la lecture que le public attendra, trouve une interprétation inattendue des mêmes faits et construis le retournement comme dernière phrase. Ensuite révise : le retournement doit sonner naturel, pas forcé.</p>`,
      fields: [
        { key: 'premisa', label: '1 · Premisse sérieuse', ph: '' },
        { key: 'expectativa', label: '2 · L’attente du public', ph: '' },
        { key: 'inesperada', label: '3 · La lecture inattendue', ph: '', tall: true },
        { key: 'giro', label: '4 · Le retournement (dernière phrase)', ph: '', tall: true },
        { key: 'revision', label: '5 · Le retournement sonne-t-il naturel ?', ph: 'Réécris-le jusqu’à ce qu’il sonne comme une conversation, pas comme une astuce…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '1. Premisse sérieuse : j’ai soigné ma grand-mère ses derniers mois.\n2. Attente : une histoire émouvante de gratitude.\n3. Lecture inattendue : elle dirigeait cela comme une production ; j’étais l’équipe technique.\n4. Retournement : « Tous disaient que je la soignais. La vérité : j’étais le seul de la maison à savoir où étaient les choses, donc techniquement j’étais le mobilier avec des jambes ».' }],
      consejos: ['Le retournement est plus fort s’il a rétroactivement du sens : des données que tu avais déjà lâchées prennent un autre sens.', 'Soigne le ton : sur des sujets sérieux, le retournement doit honorer le sujet, pas s’en moquer.'],
      criterios: ['Le retournement recadre-t-il TOUTE l’histoire ?', 'Ça sonne comme une personne qui parle ?'] },

    { id: 'm04-regla3', titulo: 'La règle de trois',
      objetivo: 'Maîtriser la structure A, A, B avec dix exemples d’étude et de production personnelle.',
      duracion: '15–20 min',
      consigna: `<p>Étudie les dix exemples plus bas (remarque que le troisième élément change de famille mais maintient le rythme). Ensuite écris cinq règles de trois à toi sur des sujets de ton inventaire.</p>`,
      fields: [{ key: 'mias', label: 'Cinq règles de trois à toi', ph: '1. …\n2. …\n3. …\n4. …\n5. …', tall: true }],
      ejemplo: [{ label: 'Dix exemples originaux d’étude', text: '1. « Pour organiser un dîner il faut : de la nourriture, une table et l’aveu que tu n’as pas de table. »\n2. « Ma routine du matin : café, actualités et une petite crise existentielle avec vue. »\n3. « À la salle de sport il y a trois types de gens : ceux qui s’entraînent, ceux qui regardent et moi ».\n4. « Pour voyager léger prends : une valise, une alternative et l’espoir ».\n5. « Le paperasse de la location demande trois choses : fiche de paie, garant et foi ».\n6. « Mon plan de retraite : pension, loterie et une indifférence élégante ».\n7. « Pour réparer le robinet il me faut : une clé à molette, un tutoriel et des excuses au robinet ».\n8. « Les transports en commun ont trois états : retard, retard annoncé et retard avec excuses chantées ».\n9. « Pour bien dormir : obscurité, silence et que demain n’existe pas ».\n10. « Mon budget mensuel a trois chapitres : loyer, nourriture et surprises qui sont du loyer ».' }],
      consejos: ['Le troisième élément doit avoir la même taille rythmique que les deux premiers.', 'Essaie l’ordre : parfois le retournement s’améliore si tu le mets en deuxième.'],
      criterios: ['Le troisième élément rompt-il la famille, pas seulement le sens ?', 'Pourrais-tu le dire sans respirer au milieu ?'] }
  ],

  resultado: 'Une blague complète construite avec la machine, cinq familles de chute en chute libre, une hyperbole avec chute visuelle, un retournement de retournement et cinq règles de trois à toi. Toutes gardées avec date et évaluation.'
},

{
  id: 'm05',
  slug: 'storytelling-bits',
  num: '05',
  titulo: 'Storytelling et construction de bits',
  sub: 'De la phrase isolée à la séquence qui soutient deux minutes.',
  objetivo: 'Apprendre à convertir des anecdotes en bits avec structure (contexte, objectif, obstacle, escalade, climax, chute), à relier des idées avec des transitions et à prolonger les rires avec la survanne.',
  comoUsarlo: 'Il te faut du matériau du module 01 et au moins une blague du module 04. Un bit n’est pas « plusieurs blagues de suite » : c’est une histoire avec une tension soutenue, même si elle a peu de chutes. Entraîne-toi à penser en minutes, pas en phrases.',

  secciones: [
    { t: 'Qu’est-ce qu’un bit (et ce qui ne l’est pas)', h: `
      <p>Un <strong>bit</strong> est une unité comique développée : un sujet avec premisse, structure narrative et plusieurs moments de rire, qui dure normalement entre 1 et 5 minutes. La différence avec une punchline est la différence entre une chanson et un refrain : la punchline est un instant, le bit est la pièce complète qui la contient.</p>
      <p>Un <strong>sketch</strong>, en revanche, est une scène dramatisée avec des personnages différents de l’humoriste (interaction, dialogue). En stand-up presque tout est bit : toi tu narres ; l’act-out (jouer les personnages) est le point de contact avec le sketch.</p>
      <p>Règle d’atelier : si tu peux raconter ton matériau en 20 secondes, c’est une blague. S’il a besoin de contexte, d’un objectif, d’un obstacle et d’une escalade, c’est un bit.</p>` },
    { t: 'L’anatomie du bit', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Pièce</th><th>Fonction</th><th>Question à laquelle elle répond</th></tr></thead>
        <tbody>
          <tr><td>Premisse centrale</td><td>L’avis qui unifie tout le bit.</td><td>Qu’est-ce que moi j’en pense ?</td></tr>
          <tr><td>Contexte</td><td>Les données minimum pour que la scène existe.</td><td>Où, quand, qui ?</td></tr>
          <tr><td>Objectif</td><td>Ce que veut le protagoniste.</td><td>Qu’est-ce que je veux obtenir ?</td></tr>
          <tr><td>Obstacle</td><td>Ce qui l’en empêche (une personne, une norme, mon propre caractère).</td><td>Qu’est-ce qui s’interpose ?</td></tr>
          <tr><td>Escalade</td><td>Les tentatives de plus en plus désespérées ou absurdes.</td><td>Qu’est-ce que je fais et qu’est-ce qui m’arrive ?</td></tr>
          <tr><td>Révélation / climax</td><td>Le moment où la situation part complètement de travers.</td><td>Quand tout se casse ?</td></tr>
          <tr><td>Chute</td><td>La conclusion comique qui recadre tout.</td><td>Comment je termine ?</td></tr>
        </tbody>
      </table></div>
      <p>Le storytelling comique a une règle d’or : <strong>l’objectif doit être petit et l’effort, disproportionné</strong>. Plus l’enjeu est trivial et l’effort épique, plus la comédie est grande (principe de disproportion que Steve Kaplan place au centre du comportement comique du personnage).</p>` },
    { t: 'Transitions : le fil logique', h: `
      <p>Une transition est le pont entre deux unités de matériau. Toutes les transitions n’ont pas besoin d’une blague : parfois un mot suffit, un changement de ton ou une pause. Types principaux :</p>
      <ul class="compact">
        <li><strong>Par mot :</strong> un mot de la chute précédente réapparaît dans la nouvelle histoire.</li>
        <li><strong>Par association :</strong> « Ça me rappelle… » (à utiliser avec modération : c’est le plus visible).</li>
        <li><strong>Par émotion :</strong> l’état d’esprit se maintient même si le sujet change.</li>
        <li><strong>Par conséquence :</strong> « Et cela a eu une conséquence… » (le plus naturel dans les bits narratifs).</li>
        <li><strong>Par souvenir :</strong> tu actives un flash-back avec un détail concret.</li>
        <li><strong>Par détail :</strong> un objet de la scène précédente réapparaît dans la suivante.</li>
      </ul>
      <p>Un set bien parcouru ressemble à une conversation, pas à un récital de sujets numérotés. Les callbacks (reprendre une blague antérieure) sont la transition la plus puissante, mais ils exigent que le matériau antérieur ait fonctionné.</p>` },
    { t: 'Callbacks : le deuxième paiement', h: `
      <p>David Nihill (Do You Talk Funny ?) propose de traiter les callbacks non pas comme un coup de chance, mais comme un <strong>système</strong> : chaque fois qu’une blague fonctionne en direct, on la note dans la bibliothèque de matériau avec une étiquette « réutilisable ». Le callback est, selon Nihill, le rire le moins cher du métier : le public connaît déjà le personnage ou la phrase, donc le travail de préparation est fait et il suffit d’un écho de deux ou trois mots pour réactiver le rire.</p>
      <p>Les trois formes canoniques de récupérer une blague antérieure :</p>
      <ul class="compact">
        <li><strong>L’écho direct :</strong> répéter le mot ou la phrase vedette telle quelle, dans un contexte nouveau (la forme la plus facile et la plus vue).</li>
        <li><strong>La variation :</strong> reprendre le mécanisme de la blague, pas la phrase littérale : la même logique appliquée à une situation nouvelle (plus élégant, exige de savoir pourquoi l’original a fonctionné).</li>
        <li><strong>La clôture-souvenir :</strong> réserver le callback pour la chute finale du set : le public récompense l’ordre parce qu’il perçoit du dessein, pas de la chance. C’est le deuxième paiement du matériau : le premier a été fait à la création, le deuxième arrive gratuitement.</li>
      </ul>
      <p>Règle d’atelier : ne fais jamais de callback d’une blague qui n’a pas obtenu de rire la première fois. Le callback amplifie la mémoire ; il n’en crée pas une nouvelle.</p>` }
  ],

  ejercicios: [
    { id: 'm05-cinco', titulo: 'Une anecdote en cinq étapes',
      objetivo: 'Structurer une histoire réelle avec contexte, objectif, obstacle, escalade et conclusion.',
      duracion: '25–35 min',
      consigna: `<p>Choisis une anecdote de ton inventaire du module 01. Remplis les cinq étapes séparément, sans encore te préoccuper de faire rire. Ensuite lis l’ensemble à voix haute et chronomètre.</p>`,
      fields: [
        { key: 'contexto', label: '1 · Contexte (minimum indispensable)', ph: '' },
        { key: 'objetivo', label: '2 · Objectif (ce que je voulais obtenir)', ph: '' },
        { key: 'obstaculo', label: '3 · Obstacle', ph: '' },
        { key: 'escalada', label: '4 · Escalade (les tentatives)', ph: '', tall: true },
        { key: 'conclusion', label: '5 · Conclusion (ce qui s’est passé à la fin / ce que j’ai appris à mes dépens)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '1. Contexte : dîner d’entreprise, discours volontaires, moi avec deux verres de courage.\n2. Objectif : dire quelque chose de mémorable sans passer pour le bizarroïde du bureau.\n3. Obstacle : le micro, qui avait ses propres opinions.\n4. Escalade : première tentative (incompréhensible), deuxième (le volume se couple et on entend ma respiration), troisième (je l’abandonne et j’applaudis le premier).\n5. Conclusion : le souvenir du dîner, c’est mon applaudissement en solo. Trois ans plus tard, mon patron l’imite en réunion.' }],
      consejos: ['Le contexte doit tenir en deux phrases : ce qui ne sert pas la scène, dehors.', 'L’escalade a besoin d’au moins trois tentatives : une seule n’est pas une escalade, c’est une blague.'],
      criterios: ['Se comprend-on : ce que tu voulais et ce qui l’empêchait ?', 'L’escalade aggrave-t-elle vraiment, ou répète-t-elle ?'] },

    { id: 'm05-escalada', titulo: 'L’escalade',
      objetivo: 'Développer des conséquences progressivement plus absurdes à partir d’un fait banal.',
      duracion: '15–20 min',
      consigna: `<p>Pars d’un fait minuscule (« je suis arrivé cinq minutes en retard ») et écris une chaîne de 6 à 8 conséquences, chacune déduite de la précédente mais plus grave, absurde ou grandiose. Ne saute pas d’étapes : le charme est dans le raisonnement.</p>`,
      fields: [{ key: 'cadena', label: 'La chaîne d’escalade', ph: 'Pas 1 : …\nPas 2 : …\n…', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Je suis arrivé cinq minutes en retard → j’ai raté la photo de groupe → maintenant je n’existe pas dans l’histoire de l’entreprise → le nouveau collègue croit que je suis une légende urbaine → les RH m’ont embauché pour vérifier que j’existe → maintenant je suis payé pour apparaître.' }],
      consejos: ['Chaque pas doit être inévitable vu le précédent, même si l’ensemble est une folie.', 'Le dernier pas est là où l’absurde s’installe : conclus-le avec naturel.'],
      criterios: ['Chaque pas se déduit-il du précédent ?', 'Y a-t-il un point clair où la réalité se rompt ?'] },

    { id: 'm05-survanne', titulo: 'La survanne (prolonger le rire)',
      objetivo: 'Adaptation de l’exercice “La survanne” (Standup France, voir la bibliographie) : extraire plus de rire d’une chute qui fonctionne déjà.',
      duracion: '15–20 min',
      consigna: `<p>Prends une chute qui fonctionne (à toi ou de tes exercices du module 04) et écris quatre prolongations : par exagération, par association, par réponse du personnage lui-même et par détournement qui conserve le sujet.</p>`,
      fields: [
        { key: 'remate', label: 'La chute originale', ph: '' },
        { key: 'exageracion', label: 'Prolongation par exagération', ph: '', tall: true },
        { key: 'asociacion', label: 'Prolongation par association', ph: '', tall: true },
        { key: 'respuesta', label: 'Prolongation par réponse du personnage', ph: '', tall: true },
        { key: 'desviacion', label: 'Détournement qui conserve le sujet', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Chute : « Mon réfrigérateur fait un bruit de marguerite industrielle à 3 h 47 ».\nExagération : « Et ce n’est pas un bruit : c’est un horaire. J’ai un réfrigérateur avec journée de travail ».\nAssociation : « J’ai pensé appeler un technicien, mais qu’est-ce que je lui dis ? Que mon réfrigérateur chante ? ».\nRéponse du personnage : « Je lui ai demandé ce qu’il voulait de moi. Silence. Classique ».\nDétournement : « Mon four, en revanche, est discret. Il travaille en silence. Un professionnel ».' }],
      consejos: ['La survanne ne fonctionne que si la chute originale a fonctionné : ne prolonge pas une blague faible.', 'Trois ou quatre coups et dehors : prolonger trop tue la blague.'],
      criterios: ['Chaque prolongation conserve-t-elle le sujet original ?', 'Pourrais-tu les dire les quatre de suite sans perdre le rythme ?'] },

    { id: 'm05-transiciones', titulo: 'Les transitions',
      objetivo: 'Relier deux idées différentes par six types de pont.',
      duracion: '15–20 min',
      consigna: `<p>Choisis deux de tes sujets sans relation apparente. Écris-les reliés de six manières : par mot, par association, par émotion, par conséquence, par souvenir et par détail. Marque les deux qui sonnent le plus naturel dans ta voix.</p>`,
      fields: [{ key: 'temas', label: 'Les deux sujets', ph: '' }, { key: 'seis', label: 'Les six connexions', ph: 'Par mot : …\nPar association : …\nPar émotion : …\nPar conséquence : …\nPar souvenir : …\nPar détail : …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Sujets : les meubles à monter / la banque en ligne.\nPar mot : « …et ça m’a laissé sans table. Comme la banque, qui m’a laissé sans compte ».\nPar conséquence : « À la fin du déménagement je suis resté sans meubles et avec un compte bloqué : un mois entier d’autosuffisance spirituelle ».' }],
      consejos: ['« Ça me rappelle » est une béquille visible : utilise-la au brouillon, remplace-la en réécrivant.', 'Parfois il suffit de changer le ton de la voix : tout pont n’a pas besoin de mots.'],
      criterios: ['Les transitions semblent-elles inévitables, pas forcées ?', 'Au moins deux fonctionneraient-elles à voix haute ?'] },

    { id: 'm05-callbacks', titulo: 'Callbacks systématiques',
      objetivo: 'Convertir ton matériau déjà créé en second rire : planifier trois callbacks avec les formes de Nihill et auditer tes candidats.',
      duracion: '20–25 min',
      consigna: `<p>Sur le matériau qui a déjà fonctionné pour toi (minimum trois blagues ou bits créés), construis trois callbacks planifiés : un par écho direct, un par variation (le mécanisme, pas la phrase) et un réservé comme clôture-souvenir. Ensuite audite : quelle phrase ou quel mot vedette a chaque blague à toi qui ait fait rire la salle ? Cette phrase est ta monnaie à callback. Note-la dans <a href="#/bits">Mes bits</a> et dans <a href="#/biblioteca">la bibliothèque de matériau</a> : un callback qui n’est pas écrit dans la bibliothèque s’oublie, et un callback oublié est une minute de rire perdue.</p>`,
      fields: [
        { key: 'eco', label: 'Callback 1 : écho direct (mot vedette tel quel)', ph: 'Blague originale d’où il sort : …\nPhrase vedette : …\nNouveau contexte où il réapparaît : …', tall: true },
        { key: 'variacion', label: 'Callback 2 : variation (le mécanisme, pas la phrase)', ph: 'Mécanisme original (p. ex. la norme absurde du WhatsApp) : …\nNouvelle application du mécanisme : …', tall: true },
        { key: 'cierre', label: 'Callback 3 : clôture-souvenir (réservé pour la chute finale)', ph: 'À quelle blague il renvoie : …\nPhrase de clôture planifiée : …', tall: true },
        { key: 'moneda', label: 'Audit des phrases vedettes (une par blague créée)', ph: 'Blague → phrase vedette\n…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Écho direct : la blague de la montre connectée finissait en « ça fait trop longtemps que je suis assis ». Dans le bloc du mariage elle réapparaît : « je me suis levé seulement deux fois : pour le discours et pour ramasser ma montre, qui aussi restait assise depuis trop longtemps ».\nVariation : le mécanisme du WhatsApp (une norme domestique absurde et souveraine) se transporte aux toilettes du bureau : « dans mon bureau, le papier hygiénique a sa propre politique d’horaires ».\nClôture-souvenir : chute finale du set de cinq : « ma montre dit que je m’asseoie pour attendre que la grand-mère me pardonne ; ça va prendre un moment » (récupère la montre de l’écho ET le sujet de la grand-mère du premier bit : double callback).\nAudit : montre → « assise depuis trop longtemps » ; WhatsApp → « la norme était une loi » ; grand-mère → « production avec vue » ; grille-pain → « année 2007 ».' }],
      consejos: ['Écris la phrase vedette exacte, pas l’idée : sur scène il n’y a pas le temps de traduire.', 'Le callback de clôture est celui qui rapporte le plus : si tu ne peux en construire qu’un, construis celui-là.'],
      criterios: ['Les trois callbacks utilisent-ils les trois formes différentes (écho, variation, clôture) ?', 'Chaque callback renvoie-t-il à du matériau qui a déjà obtenu un vrai rire ?', 'Les phrases vedettes ont-elles été notées dans la bibliothèque de matériau ?'] }
  ],

  resultado: 'Une anecdote structurée en cinq étapes, une chaîne d’escalade, une survanne complète et une paire de sujets reliés par six transitions. Tu as les briques de ton premier set de 5 minutes.'
}
);
