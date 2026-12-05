/* ============================================================
   PROGRAMA GUIADO — 8 sesiones
   La sesión 1 está desarrollada a fondo (90–105 min).
   Las demás son compactas pero completas y remiten a los módulos.
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.sesiones = [
{
  id: 's01',
  titulo: 'Conservent-elles le sujet de la blague originale ?',
  duracion: '90–105 min',
  objetivos: [
    'Produire ton premier inventaire de matériel personnel (contradictions, obsessions, injustices, histoires).',
    'Production massive sans filtre, 15 minutes chronométrées.',
    'Préfère les histoires où TOI tu t’en sors mal : plus de complicité.',
    'Le plan B tient-il dans le trou sans casser le rythme ?'
  ],
  teoria: [
    { t: 'Comment fonctionne cette séance', h: `
      <p>Cette séance est pensée pour se faire <strong>d’un trait ou en deux blocs</strong>, avec minuteur. La règle de la maison : <em>tu écris d’abord, tu juges ensuite</em>. Aucun exercice de cette séance ne se corrige pendant qu’on le fait ; la relecture et l’édition arrivent à la Séance 02, où l’on édite vraiment.</p>
      <p>Tu as besoin de : papier ou cette application, 90–105 minutes sans interruptions, et de l’honnêteté. La comédie récompense celui qui risque de paraître ridicule en privé.</p>` },
    { t: 'Méthode : du fait à la phrase', h: `
      <p>Toute la séquence suit une même chaîne, qui est le squelette de tout le cours :</p>
      <p class="lead"><strong>fait → émotion → opinion → angle → prémisse → blague → tag → personnage → bit → texte</strong></p>
      <p>Chaque pas des séances 1 et 2 travaille un maillon de cette chaîne : la Séance 01 arrive jusqu’au bit, la Séance 02 teste des styles, édite et clôture le texte. Si à la fin tu as un bit imparfait mais TIEN, la séance a fonctionné. La perfection n’est pas l’objectif de la séance 1 ; c’est l’objectif de la séance 7.</p>` }
  ],
  ejercicios: [
    { id: 's01-a', titulo: 'Séance 04 · Créer un personnage scénique',
      objetivo: 'Détecter la distance entre ton image et ta conduite : la pépinière principale.',
      duracion: '10 min (chronométré)',
      consigna: `<p>Mets un minuteur de 10 minutes et écris <strong>10 contradictions tiennes</strong> avec le format « Je veux paraître X / En réalité je fais Y ». Ne t’arrête pas pour réfléchir : si tu t’arrêtes, c’est que tu es en train d’éditer. Les contradictions petites et domestiques valent plus que les grandes et philosophiques.</p>`,
      fields: [{ key: 'contradicciones', label: '10 contradictions', ph: 'B · La contradiction centrale définitive', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: '1. Je veux paraître spontané / En réalité le « plan improvisé » je l’ai rédigé jeudi.\n2. Je veux paraître minimaliste / En réalité je conserve des chargeurs de téléphones qui n’existent plus.\n3. Je veux paraître bon causeur / En réalité j’écoute avec l’esprit sur ma prochaine phrase.\n4. Je veux paraître détendu avec l’argent / En réalité je tiens le compte de la cuisine partagée avec des décimales.\n5. Je veux paraître bon cuisinier / En réalité mon plat vedette c’est « pâtes avec ce qu’il y avait ».' }],
      consejos: ['Si une contradiction te donne un peu de honte, elle est bonne : laisse-la.', 'Ne répète pas le même sujet dix fois : change de domaine (maison, travail, amis, argent).'],
      criterios: ['Mon bit a une histoire reconnaissable.', 'L’attente que brise chaque chute est-elle compréhensible ?'] },

    { id: 's01-b', titulo: 'Y a-t-il une chute de conclusion qui recadre ?',
      objetivo: 'Lister ce qui te fait sortir de tes gonds : l’essence émotionnelle du matériel.',
      duracion: '10 min (chronométré)',
      consigna: `<p>Encore 10 minutes, deux listes de 5 : les <strong>obsessions</strong> (choses auxquelles tu penses plus que de raisonnable) et les <strong>injustices personnelles</strong> (petites ou grandes choses qui te semblent mal et que personne ne semble dénoncer). Format recommandé : « Ce qui me rend fou dans X, ce n’est pas X, c’est Y ».</p>`,
      fields: [{ key: 'listas', label: '5 obsessions + 5 injustices', ph: 'Deux passes d’édition sur ton bit.', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Obsessions :\n1. Les gens qui entrent dans l’ascenseur avant qu’on soit sortis.\n2. Le « je t’appelle » qui est une forme d’adieu, pas un projet.\nInjustices :\n1. L’emballage de la mozzarella : quatre couches de plastique pour une boule.\n2. Que la place « prioritaire » soit la plus inconfortable du transport.' }],
      consejos: ['La structure « ce n’est pas X, c’est Y » est déjà une demi-blague : elle oblige à la précision.', 'Première passe d’édition sur ton matériel du jour.'],
      criterios: ['As-tu écrit les 10 ?', 'Garde les prémisses avec leurs angles dans la Banque d’idées.'] },

    { id: 's01-c', titulo: 'Séance 03 · Construire des blagues et des punchlines',
      objetivo: 'Extraire trois histoires réelles avec conflit et détail précis.',
      duracion: '15 min',
      consigna: `<p>Relis ta vie par étapes (enfance, lycée, première maison, famille, travail, voyages). Pour chaque étape, une histoire que tu racontes TOUJOURS aux dîners. Choisis-en trois et écris chacune en 5 lignes : ce qui s’est passé, ce que tu voulais, ce qui l’a empêché et le meilleur détail (un objet, une phrase dite, une odeur).</p>`,
      fields: [{ key: 'historias', label: 'Ajuster l’attitude et le plan de mouvement.', ph: 'Sortir avec le set prêt pour un premier public.', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Histoire : mon premier entretien d’embauche.\nCe qui s’est passé : je suis arrivé 40 minutes en avance et j’ai attendu sur un banc que ce soit « l’heure ».\nCe que je voulais : paraître calme et professionnel.\nCe qui l’a empêché : je me suis endormi sur le banc et on est venu me chercher deux fois.\nMeilleur détail : la réceptionniste m’a appelé trois fois de la main avant de me toucher l’épaule, comme on réveille une statue.' }],
      consejos: ['Le « meilleur détail » est le joyau de l’histoire : sans lui, c’est un résumé ; avec lui, c’est une scène.', 'Séance 06 : regarder tout ce qui est écrit et trouver ton style.'],
      criterios: ['A · Refaire l’autoportrait avec du recul', 'L’ensemble dure-t-il 40–60 secondes d’affilée ?'] },

    { id: 's01-d', titulo: 'Pas D · Identifier les angles',
      objetivo: 'Trouver au moins quatre angles distincts pour tes meilleurs sujets.',
      duracion: '10 min',
      consigna: `<p>Choisis les deux sujets les plus puissants des pas A-C. Pour chacun, écris quatre angles avec la formule d’attitude : exagération, ironie, autodérision et mauvaise foi. Une phrase par angle.</p>`,
      fields: [{ key: 'angulos', label: 'Deux sujets × quatre angles', ph: 'Sujet 1 :\n- Exagération : …\n- Ironie : …\n- Autodérision : …\n- Mauvaise foi : …\nSujet 2 :\n…', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Sujet : m’endormir pendant l’entretien.\n- Exagération : « J’ai été tellement ponctuel que je suis arrivé au jour d’avant. Littéralement : je m’y suis endormi ».\n- Ironie : « J’adore donner une première impression. La mienne a été sonore ».\n- Autodérision : « Je suis la seule personne qui a raté un entretien en se reposant ».\n- Mauvaise foi : « Je ne me suis pas endormi : je pratiquais l’écoute active les yeux fermés ».' }],
      consejos: ['Les quatre angles doivent sonner comme quatre personnes différentes.', 'Marque l’angle qui ressemble le plus à ta façon de parler : piste de ton personnage (pas H).'],
      criterios: ['Huit angles au total ?', 'As-tu identifié tes deux attitudes dominantes ?'] },

    { id: 's01-e', titulo: 'Vérifier la cohérence entre personnage et matériel.',
      objetivo: 'Convertir tes observations en énoncés avec opinion et tension.',
      duracion: '10 min',
      consigna: `<p>Prends cinq observations des pas précédents et convertis-les en prémisses avec la formule : <strong>[sujet précis] + [ton opinion extrême mais défendable]</strong>. Une prémisse n’est pas une donnée : c’est une affirmation avec laquelle quelqu’un pourrait être en désaccord.</p>`,
      fields: [{ key: 'premisas', label: 'Cinq prémisses', ph: '1. …\n2. …', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Observation : les groupes de famille envoient des chaînes de bons jours.\nPrémisse : « Dans ma famille, l’affection se mesure en mégas de transfert ».\nObservation : je me suis endormi pendant l’entretien.\nPrémisse : « Je suis la preuve que la ponctualité est un piège conçu pour les gens qui se lèvent tôt ».' }],
      consejos: ['Si ta prémisse pourrait être dans un titre de presse sans déranger personne, ce n’est pas une prémisse : c’est une information.', 'Test de discutabilité : pourrais-tu imaginer quelqu’un répondant « et pourquoi tu dis ça ? » ?'],
      criterios: ['Les cinq ont-elles un point de vue ?', 'Tester le personnage en réécrivant une de tes blagues avec lui.'] },

    { id: 's01-f', titulo: 'Pas F · Construire des punchlines',
      objetivo: 'Produire tes deux premières chutes complètes de ta carrière.',
      duracion: '15 min',
      consigna: `<p>Choisis tes deux meilleures prémisses. Pour chacune, écris : la préparation (2–3 phrases qui activent une attente) et la chute (la phrase qui la brise). Ensuite écris une alternative de chute pour chaque blague et choisis.</p>`,
      fields: [{ key: 'chistes', label: 'Deux blagues complètes', ph: 'Blague 1 :\nPréparation : …\nChute : …\nAlternative : …\nBlague 2 :\n…', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Prémisse : l’affection se mesure en mégas.\nPréparation : « Ma grand-mère m’envoie un cœur animé chaque matin à 8:00. Ponctuel. Avec une musique de fond d’un mariage qui n’existe pas. »\nChute : « C’est sa manière de me dire : tu es toujours célibataire. Et elle sourit : elle a des données ».\nAlternative : « Si je ne réponds pas avant midi, elle me le renvoie avec le cœur en négatif ».' }],
      consejos: ['La chute va à la fin de la dernière phrase, toujours : jamais avant le dernier mot.', 'Si la chute a besoin d’une explication, ce n’est pas la chute : c’est le problème.'],
      criterios: ['Ne le prends ni pour mauvais ni pour bon : c’est la version 1.', 'Histoire 1 :\n…\nHistoire 2 :\n…\nHistoire 3 :\n…'] },

    { id: 's01-g', titulo: 'Pas G · Créer des tags',
      objetivo: 'Ajouter des prolongements à tes chutes pour multiplier le rire.',
      duracion: '10 min',
      consigna: `<p>Pour chaque blague du pas F, écris deux tags : des phrases brèves qui prolongent la même chute sans nouvelle préparation. Change l’angle (exagère, donne la voix au personnage, tire une conséquence).</p>`,
      fields: [{ key: 'tags', label: 'Deux tags par blague', ph: 'Pas F · Le filtre : sélectionner trois prémisses', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Chute : « C’est sa manière de me dire : tu es toujours célibataire ».\nTag 1 (exagération) : « Et les anniversaires : deux cœurs. C’est son 11-Septembre émotionnel ».\nTag 2 (voix du personnage) : « Je lui ai demandé pourquoi. Elle a répondu avec un autre cœur. Tactique ».' }],
      consejos: ['Y en a-t-il au moins deux qui te font sourire à la relecture ?', 'Si un tag est meilleur que la chute, tu as un problème agréable : échange-les de place.'],
      criterios: ['Quatre tags au total, brefs ?', 'As-tu atteint 10 sans arrêter le chronomètre ?'] },

    { id: 's01-h', titulo: 'Pas H · Premier personnage scénique',
      objetivo: 'Rédiger le premier brouillon de ta fiche de personnage scénique.',
      duracion: '10 min',
      consigna: `<p>Avec tout ce qui précède sous les yeux, réponds à la première personne : comment je veux qu’on me voie ?, comment je suis en réalité ?, quelle est ma contradiction centrale ?, qu’est-ce que je défends ?, comment je réagis quand quelque chose tourne mal ? Écris la fiche en 8–10 phrases. Tu la trouveras éditable dans la section « Mes personnages ».</p>`,
      fields: [{ key: 'ficha', label: 'La fiche (brouillon 1)', ph: '', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Je veux paraître quelqu’un de calme qui mène tout avec aisance.\nEn réalité je gère ma vie avec des rappels que j’ignore avec style.\nMa contradiction centrale : je prêche le calme et j’administre la panique avec une feuille de calcul.\nJe défends : que la majorité des problèmes sérieux sont des problèmes d’horaire.\nQuand quelque chose tourne mal : je le documente. Pour de futurs arguments.' }],
      consejos: ['N’imite aucun comique : utilise les réponses des pas A-D.', 'Cette fiche est un brouillon : elle s’éditera avec chaque mois de pratique.'],
      criterios: ['Séance 02 · Clôturer le premier texte et développer des prémisses', 'Y a-t-il une contradiction claire ?'] },

    { id: 's01-i', titulo: 'Le texte est-il au moins 20 % plus court ?',
      objetivo: 'Convertir une de tes histoires du pas C en une séquence comique d’1 minute.',
      duracion: '15 min',
      consigna: `<p>Choisis la meilleure histoire du pas C et écris-la en cinq étapes : contexte (2 phrases), objectif (1), obstacle (1–2), escalade (3 tentatives), conclusion avec chute. Insère au moins une de tes blagues ou tags des pas F-G si ça s’y prête.</p>`,
      fields: [{ key: 'bit', label: 'Le bit de 1 minute', ph: 'Contexte : …\nObjectif : …\nObstacle : …\nEscalade : …\nConclusion : …', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Contexte : premier entretien d’embauche. Costume neuf, cravate empruntée.\nObjectif : paraître professionnel, calme, avec l’avenir sous contrôle.\nObstacle : je suis arrivé 40 minutes en avance.\nEscalade : 1) j’ai décidé d’attendre sur un banc ; 2) le banc était au soleil et j’avais des yeux ; 3) je me suis endormi. Une réceptionniste m’a réveillé de trois touches cérémoniales.\nConclusion : « À l’entretien on m’a demandé si j’étais à l’aise. J’ai dit oui. Techniquement : endormi dans la rue ».' }],
      consejos: ['Tout lire à voix haute et choisir des versions.', 'Le contexte doit tenir en deux phrases : le reste est escalade.'],
      criterios: ['Les cinq étapes sont-elles présentes ?', 'Avant / après (inventé pour ce cours)'] },

  ],
  resultado: 'Un inventaire complet de matériel personnel (contradictions, obsessions, histoires), quatre angles, deux blagues avec tags et un bit d’1 minute prêt pour la Séance 02.',
  autoeval: [
    'J’ai trouvé assez de matériel (contradictions et histoires).',
    'Protéger les rires et connecter les blocs.',
    'Séance 06 · Trouver le style et la voix propre',
    'Je sais quelle prémisse je vais construire à la séance 03.',
    'J’ai fini avec un bit que je pourrais dire à voix haute sans le lire tout le temps.'
  ],
  siguiente: 'Quand le matériel aura reposé (idéalement 1–2 jours), passe à la Séance 02 : là on édite vraiment — styles, réécriture et premier texte — et ensuite on développe des prémisses nouvelles. Avant cela, n’édite pas : repose les yeux et reviens avec des yeux de public.'
},

{
  id: 's02',
  titulo: 'Y en a-t-il une qui est tellement tienne que personne d’autre aurait pu l’écrire ?',
  duracion: '75–90 min',
  objetivos: [
    'Clôturer le premier texte avec une passe de styles et d’édition.',
    'Convertir des observations en prémisses avec un point de vue.',
    'Amplifier ton matériel de la séance 01 avec de nouveaux angles.',
    'Produire 10 prémisses nouvelles de qualité variable (le filtre arrive ensuite).',
    'Les plus absurdes sont parfois celles qui donnent le plus ensuite.'
  ],
  teoria: [
    { t: 'Rappel rapide', h: `
      <p>Relis les sections <a href="#/modulo/m02">Module 02 · Regard comique</a> : ce qu’est un angle, le catalogue d’attitudes et la règle de l’extrême honnête. Les pas A-C clôturent le matériel de la Séance 01 (styles, édition et premier texte gardé) ; les pas D-F génèrent des angles, des prémisses et leurs variantes.</p>` }
  ],
  ejercicios: [
    { id: 's01-j', titulo: 'Pas A · Essayer différents styles',
      objetivo: 'Réécrire ton bit en deux styles distincts pour connaître ta voix.',
      duracion: '10 min',
      consigna: `<p>Prends ton bit du Pas I (Séance 01) et écris deux versions abrégées : une en registre observationnel (moins de « je », plus de « tout le monde ») et une en registre sarcastique (plus de fil, moins d’histoire). Compare les trois versions : laquelle sonne le plus comme toi ?</p>`,
      fields: [{ key: 'versiones', label: 'Deux versions + choix', ph: 'Garde les deux listes : les pas suivants les utilisent.', tall: true }],
      ejemplo: [{ label: 'Les tags doivent être plus courts que la chute.', text: 'Observationnel : « Arriver 40 minutes en avance à un entretien est une façon élégante de dire que tu as peur. On l’a tous fait ».\nSarcastique : « Oui, je me suis endormi dans la rue avant mon entretien. Élégant jusqu’au bout ».' }],
      consejos: ['Ne cherche pas la « meilleure » : cherche la plus tienne. Cette donnée alimente le personnage scénique.', 'Appliquer des critères de sélection au lieu des goûts.'],
      criterios: ['Détecter techniques et sujets récurrents.', 'As-tu pris une décision consciente ?'] },

    { id: 's01-k', titulo: 'Pas B · Réécrire',
      objetivo: 'Garde les trois versions dans Mes textos si tu veux.',
      duracion: '10 min',
      consigna: `<p>Ton bit choisi et ta meilleure blague, à l’épreuve de trois filtres : 1) élimine tout mot qui ne travaille pas ; 2) rapproche chaque chute de la fin de sa phrase ; 3) lis à voix haute et corrige là où tu butes. N’ajoute rien de nouveau : coupe et affine seulement.</p>`,
      fields: [{ key: 'editado', label: 'Les versions éditées', ph: 'Trois histoires avec conflit et détail', tall: true }, { key: 'cambios', label: 'Ce qui a changé', ph: '', tall: true }],
      ejemplo: [{ label: 'Si tu doutes entre deux versions, la plus courte.', text: 'AVANT : « Bon, alors en fait ce jour-là je suis arrivé quarante minutes avant l’heure de l’entretien parce que je voulais être tranquille, et je me suis assis sur un banc ».\nAPRÈS : « Je suis arrivé quarante minutes en avance. Je voulais être tranquille. Je me suis assis sur un banc. » (12 mots de moins, même sens, plus de rythme).' }],
      consejos: ['Mon matériel existant sonne comme ce personnage.', 'Lis-le à voix haute deux fois : la seconde, à un auditeur imaginaire.'],
      criterios: ['1. Je veux paraître… / En réalité…\n2. …', 'Peut-on le dire sans trébucher ?'] },

    { id: 's01-l', titulo: 'Pas C · Créer un premier texte',
      objetivo: 'Clôturer la séance avec un texte d’1 minute gardé, versionné et évalué.',
      duracion: '10 min',
      consigna: `<p>Assemble ton bit édité + ta blague + un tag dans un texte d’1 minute avec un début (« Bonsoir, je suis… et aujourd’hui je viens parler de… ») et une clôture. Garde-le dans <a href=`,
      fields: [{ key: 'texto', label: 'Le texte de 1 minute', ph: '', tall: true }, { key: 'sensacion', label: 'Comment s’est passée cette première séance d’écriture, en une phrase ?', ph: '', tall: true }],
      ejemplo: [{ label: 'Structure du texte', text: '1. Début : présentation et sujet (10 s).\n2. La blague principale (20 s).\n3. Le bit (40 s).\n4. Tag et clôture (10 s).' }],
      consejos: ['Garde le texte avec la date : dans un mois, le comparer sera la meilleure métrique de ton progrès.', 'Je peux lire les blagues à voix haute sans buter.'],
      criterios: ['Est-il gardé dans Mes textos ?', 'Peux-tu le dire en 60–75 secondes ?'] },

    { id: 's02-a', titulo: 'Préparer le matériel pour le test en public.',
      objetivo: 'J’ai au moins une blague que je répéterais devant des gens réels.',
      duracion: '15 min',
      consigna: `<p>Dix prémisses en 15 minutes avec la formule [sujet précis] + [opinion défendable]. Interdiction d’effacer. La qualité moyenne n’importe pas ; le volume oui.</p>`,
      fields: [{ key: 'premisas', label: 'Dix prémisses', ph: '1. …', tall: true }],
      ejemplo: [{ label: 'Rythme cible', text: '90 secondes par prémisse. Si tu te bloques, change de domaine : maison, transport, argent, famille, technologie.' }],
      consejos: ['Y a-t-il au moins trois réponses coïncidentes ?', 'Analyser le matériel accumulé des séances 1–5.'],
      criterios: ['Dix en 15 minutes ?', 'Au moins cinq sont-elles discutables ?'] },
    { id: 's02-b', titulo: 'Pas E · Cinq angles par prémisse',
      objetivo: 'Appliquer le catalogue d’attitudes à tes trois meilleures prémisses.',
      duracion: '20 min',
      consigna: `<p>Choisis trois prémisses de l’exercice A. Pour chacune, cinq angles avec les attitudes du module 02. Ensuite fais l’exercice « Twiste ton angle » du module 02 sur la meilleure.</p>`,
      fields: [{ key: 'angulos', label: 'Trois prémisses × cinq angles', ph: '', tall: true }],
      ejemplo: [{ label: 'Guide', text: 'Utilise le tableau d’attitudes du Module 02 comme menu : exagération, ironie, sarcasme, absurde, autodérision, mauvaise foi, perspective inattendue.' }],
      consejos: ['Marque l’angle qui te semble le plus naturel : c’est ta signature encore.', 'Séance 07 : réécriture sérieuse et construction du set de 5.'],
      criterios: ['Quinze angles ?', 'Ne juge aucune avant d’avoir fini les dix.'] },
    { id: 's02-c', titulo: 'Séance 05 · Storytelling et développement de bits',
      objetivo: 'Y en a-t-il au moins trois que tu pourrais raconter à voix haute ?',
      duracion: '15 min',
      consigna: `<p>De tout ce qui a été généré, choisis TROIS prémisses pour la séance 03 avec ces critères : 1) ça t’importe vraiment ; 2) le public la reconnaîtrait ; 3) elle supporte le développement (il y a un personnage et un obstacle). Écris pourquoi tu les choisis.</p>`,
      fields: [{ key: 'seleccion', label: 'Les trois retenues et pourquoi', ph: '', tall: true }],
      ejemplo: [{ label: 'Test de sélection', text: 'Question décisive : si tu ne pouvais parler que d’UNE seule chose pendant deux minutes, laquelle ? Celle-là va en premier.' }],
      consejos: ['Les prémisses qui sont restées dehors ne se perdent pas : garde-les avec l’étiquette « réserve ».'],
      criterios: ['Les trois passent-elles les trois critères ?', 'Pourrais-tu défendre le choix ?'] }
  ],
  resultado: 'Un premier texte clôturé (styles testés, passe d’édition et texte gardé dans Mes textos), dix prémisses nouvelles, quinze angles et trois prémisses sélectionnées pour la construction de blagues.',
  autoeval: [
    'J’ai clôturé le texte de la Séance 01 : il est gardé dans Mes textos, comme le reste du matériel.',
    'J’ai généré des prémisses sans me bloquer.',
    'Entourer tes blagues de matériel de soutien.',
    'J’ai choisi avec des critères, pas par goût.',
    'Les chutes sont-elles courtes (moins de 20 mots) ?'
  ],
  siguiente: 'Séance 03 : convertir ces trois prémisses en blagues complètes avec la machine à blagues et le chute libre.'
},

{
  id: 's03',
  titulo: 'Chaque histoire a-t-elle objectif + obstacle ?',
  duracion: '60–90 min',
  objetivos: [
    'Construire trois blagues complètes à partir des prémisses de la séance 02.',
    'Séance 08 · Interprétation et préparation scénique',
    'La fiche est mise à jour dans Mes personnages.',
    'Mes chutes brisent une attente claire.'
  ],
  teoria: [
    { t: 'Rappel rapide', h: `
      <p>Relis <a href="#/modulo/m04">Module 04 · Construction de blagues</a> : pièces de la blague, diagnostic de la blague molle. Garde à portée de main tes prémisses choisies.</p>` }
  ],
  ejercicios: [
    { id: 's03-a', titulo: 'A · La machine à blagues ×3',
      objetivo: 'Rédiger un premier brouillon de personnage scénique.',
      duracion: '30 min',
      consigna: `<p>Exécute la « machine à blagues » du module 04 trois fois, une par prémisse. Ne t’arrête pas pour perfectionner la première : termine les trois et compare ensuite.</p>`,
      fields: [{ key: 'chistes', label: 'Trois blagues complètes', ph: 'Blague 1 : préparation / chute…', tall: true }],
      ejemplo: [{ label: 'Guide', text: 'Pas : prémisse → situation → attente → lecture alternative → punchline → 3 alternatives → lire à voix haute → choisir.' }],
      consejos: ['Si une blague ne prend pas en 10 minutes, mets-la de côté et passe à la suivante.'],
      criterios: ['Trois blagues avec attente claire et chute à la fin de la phrase ?'] },
    { id: 's03-b', titulo: 'B · Chute libre sur le meilleur',
      objetivo: 'Le bit a une structure (objectif et obstacle).',
      duracion: '15 min',
      consigna: `<p>Ta meilleure blague, passée par le « chute libre » du module 04 : chute simple, absurde, sarcastique, d’autodérision et d’exagération. Garde celles que tu ne choisis pas : ce sont des tags futurs.</p>`,
      fields: [{ key: 'remates', label: 'Cinq chutes', ph: '', tall: true }],
      ejemplo: [{ label: 'Guide', text: 'Mon attitude d’ouverture est consciente.' }],
      criterios: ['Cinq familles distinctes ?', 'As-tu choisi avec une raison écrite ?'] },
    { id: 's03-c', titulo: 'C · Tags et règle de trois',
      objetivo: 'Répétition complète sans t’arrêter pour corriger ?',
      duracion: '15 min',
      consigna: `<p>Deux tags par blague et une « règle de trois » construite à partir de l’une d’elles (deux éléments logiques + le troisième cassé). Lis l’ensemble à voix haute et chronomètre.</p>`,
      fields: [{ key: 'tags', label: 'Tags et règle de trois', ph: '', tall: true }],
      criterios: ['Chronomètre-le à voix haute : 60–90 secondes.'] }
  ],
  resultado: 'Trois blagues complètes, un chute libre, des tags et une règle de trois. Le meilleur ensemble, gardé dans Mes blagues avec technique et évaluation.',
  autoeval: [
    'J’ai une date ou un lieu pour le premier test public.',
    'Pas I · Transformer une anecdote en bit',
    'Trois blagues complètes avec le processus de 8 pas.',
    'Les tags prolongent sans répéter.',
    'Choisir et écrire ta contradiction centrale de travail.'
  ],
  siguiente: 'Séance 04 : trouver le personnage scénique qui soutiendra ce matériel.'
},

{
  id: 's04',
  titulo: 'Mets-tu à jour ta fiche dans Mes personnages ?',
  duracion: '60–75 min',
  objetivos: [
    'Séance 05 : de blagues en vrac à des bits avec histoire.',
    'Trouver ta contradiction centrale.',
    'Construire tes deux premières blagues complètes, avec tags.',
    'Valider que le matériel du module 04 « sonne » comme ton personnage.'
  ],
  teoria: [
    { t: 'Rappel rapide', h: `
      <p>Relis <a href="#/modulo/m06">Module 06 · Personnage scénique</a> : masque social vs réalité intérieure, ingrédients de la fiche. Ta fiche de la séance 01 est dans <a href="#/personaje">Mes personnages</a> : ouvre-la.</p>` }
  ],
  ejercicios: [
    { id: 's04-a', titulo: 'Structurer une anecdote en cinq étapes.',
      objetivo: 'Une seconde passe de l’autoportrait, une semaine après le premier.',
      duracion: '20 min',
      consigna: `<p>Réponds de nouveau aux huit questions de l’autoportrait (module 06) SANS regarder la première version. Ensuite compare-les : là où elles coïncident, il y a un personnage ; là où non, il y a un état d’âme.</p>`,
      fields: [{ key: 'v2', label: 'Seconde version de l’autoportrait', ph: '', tall: true }, { key: 'comparacion', label: 'Coïncidences avec la première', ph: '', tall: true }],
      criterios: ['Mes prémisses ont un point de vue propre.'] },
    { id: 's04-b', titulo: 'Séance 01 · Trouver du matériel personnel',
      objetivo: 'Choisir tes 3 prémisses les plus puissantes pour la séance 03.',
      duracion: '15 min',
      consigna: `<p>De ton tableau de contradictions, choisis-en une et écris-la en trois formats : comme titre de ton show, comme réponse à « de quoi tu parles ? », et comme blague en soi.</p>`,
      fields: [{ key: 'tres', label: 'La contradiction en trois formats', ph: '', tall: true }],
      criterios: ['Observationnel : …\nSarcastique : …\nJe garde… parce que…'] },
    { id: 's04-c', titulo: 'C · Ton personnage lit tes blagues',
      objetivo: 'Blague 1 tags :\n1. …\n2. …\nBlague 2 tags :\n…',
      duracion: '20 min',
      consigna: `<p>Prends tes blagues de la séance 03 et réécris-les « avec la voix de ton personnage scénique » (son vocabulaire, son attitude face au conflit). Est-ce qu’elles changent ? Est-ce qu’elles s’améliorent ? Note quels ajustements le personnage fait au matériel.</p>`,
      fields: [{ key: 'reescritos', label: 'Blagues réécrites avec le personnage', ph: '', tall: true }, { key: 'notas', label: 'Ce qui a changé', ph: '', tall: true }],
      criterios: ['Appliquer la liste de révision à ton meilleur matériel.', 'Deux minutes par chute. Sans corriger.'] }
  ],
  resultado: 'Fiche de personnage scénique consolidée (autoportrait v2, contradiction centrale, ajustement de matériel). Le reste du cours s’écrit « avec cette voix ».',
  autoeval: [
    'J’ai réécrit sans détruire ce qui fonctionnait.',
    'Je peux la décrire en une phrase.',
    'Pas C · Trouver du matériel autobiographique',
    'Pas B · Obsessions et injustices personnelles',
    'Je sais quelles émotions je gère en scène (confesser, accuser, me rendre).'
  ],
  siguiente: 'Les blagues réécrites sonnent-elles comme la même personne ?'
},

{
  id: 's05',
  titulo: 'Ajouter des tags et une règle de trois au matériel.',
  duracion: '75–90 min',
  objetivos: [
    'Mon personnage a une contradiction claire.',
    'Mes angles sonnent comme des personnes différentes.',
    'Marquer et répéter le set avec pauses et attitudes.',
    'Avoir un premier bit de 2 minutes.'
  ],
  teoria: [
    { t: 'Rappel rapide', h: `
      <p>Relis <a href="#/modulo/m05">Module 05 · Storytelling et bits</a> : anatomie du bit, types de transition, la règle « objectif petit, effort disproportionné ».</p>` }
  ],
  ejercicios: [
    { id: 's05-a', titulo: 'Classer les chutes et détecter des motifs.',
      objetivo: 'Développer une escalade et une survanne.',
      duracion: '30 min',
      consigna: `<p>Fais les exercices « Une anecdote en cinq étapes » et « L’escalade » du module 05 sur la même histoire : d’abord la structure, ensuite la chaîne de conséquences absurdes. Assemble les deux en un brouillon.</p>`,
      fields: [{ key: 'bit', label: 'Le brouillon du bit', ph: '', tall: true }],
      criterios: ['A-t-il contexte, objectif, obstacle et au moins trois pas d’escalade ?'] },
    { id: 's05-b', titulo: 'B · Survanne et transitions',
      objetivo: 'As-tu noté un détail concret dans chacune ?',
      duracion: '25 min',
      consigna: `<p>Applique la survanne (module 05) à la meilleure chute de ton bit, et connecte ton bit avec la blague de la séance 03 au moyen de deux types de transition différents.</p>`,
      fields: [{ key: 'survanne', label: 'Survanne', ph: '', tall: true }, { key: 'transiciones', label: 'Deux transitions', ph: '', tall: true }],
      criterios: ['Répétition générale et préparation du test public.'] },
    { id: 's05-c', titulo: 'C · Le bit complet de 2 minutes',
      objetivo: 'Assembler et chronométrer.',
      duracion: '20 min',
      consigna: `<p>Assemble ouverture + bit + tag + clôture dans un texte de 2 minutes. Chronomètre-le debout, à voix haute. Garde-le dans Mes textos avec le statut « En développement ».</p>`,
      fields: [{ key: 'texto', label: 'Le bit de 2 minutes', ph: '', tall: true }, { key: 'crono', label: 'Tempos', ph: '', tall: true }],
      criterios: ['2:00–2:30 réelles ?'] }
  ],
  resultado: 'Un bit de 2 minutes structuré, avec survanne et transitions, gardé et chronométré.',
  autoeval: [
    'Colle ici le bit et la blague édités…',
    'L’escalade aggrave pas à pas.',
    'Les transitions ne forcent pas.',
    'L’ensemble dure ce qu’il doit.',
    'Les versions sont-elles vraiment distinctes ?'
  ],
  siguiente: 'Les trois formats disent-ils la même chose sans répéter des mots ?'
},

{
  id: 's06',
  titulo: 'Un bit structuré avec escalade interne.',
  duracion: '60–75 min',
  objetivos: [
    'Approfondir le brouillon de personnage de la séance 01.',
    'Pas A · Inventaire de contradictions',
    'Écrire ton manifeste humoristique.',
    'Définir deux signatures de style à conserver et une à casser.'
  ],
  teoria: [
    { t: 'Rappel rapide', h: `
      <p>Relis <a href="#/modulo/m07">Module 07 · Trouver ton style</a> : tendances et profil d’évolution. Garde à portée de main le <a href="#/evolucion">tableau Mon évolution</a> : ses statistiques alimentent cette analyse.</p>` }
  ],
  ejercicios: [
    { id: 's06-a', titulo: 'A · Audit de ton matériel',
      objetivo: 'Je sais quelle chute est la plus forte du bit.',
      duracion: '25 min',
      consigna: `<p>Fais les exercices B, C et E du module 07 (techniques qui sortent toutes seules, obsessions, signatures). Avec les données, réponds : quelle tendance domine ? laquelle manque ?</p>`,
      fields: [{ key: 'auditoria', label: 'Conclusions de l’audit', ph: '', tall: true }],
      criterios: ['Connecter deux sujets avec des transitions travaillées.'] },
    { id: 's06-b', titulo: 'B · Le manifeste',
      objetivo: 'Écrire ton manifeste humoristique.',
      duracion: '20 min',
      consigna: `<p>Exercice D du module 07 : le manifeste. Ensuite écris une phrase de « lettre de présentation » qui résume ton style en une ligne (ton « monde en une phrase », mis à jour).</p>`,
      fields: [{ key: 'manifiesto', label: 'Manifeste + phrase de présentation', ph: '', tall: true }],
      criterios: ['Pourrais-tu la mettre en bio ?'] }
  ],
  resultado: 'Une carte de ton style actuel (tendances dominantes, techniques, sujets, signatures) et un manifeste gardé.',
  autoeval: [
    'Je sais où je précipite et je l’ai corrigé.',
    'Je sais quelles techniques dominent chez moi.',
    'Je sais ce qui me manque à entraîner.',
    'Le manifeste me représente.',
    'Je sais quelle signature je veux briser.'
  ],
  siguiente: 'Distinguer observation et opinion dans tes propres textes.'
},

{
  id: 's07',
  titulo: 'La liste de sortie inclut-elle où jouer ?',
  duracion: '90–120 min',
  objetivos: [
    'Pratiquer cinq familles de chute (chute libre).',
    'Pratiquer la coupe des 30 %.',
    'Monter le set de 5 minutes avec ouverture, deux blocs et clôture.',
    'La dernière version est-elle plus courte et sonne-t-elle orale ?'
  ],
  teoria: [
    { t: 'Rappel rapide', h: `
      <p>Relis <a href="#/modulo/m08">Module 08 · Réécriture</a> et <a href="#/modulo/m10">Module 10 · Construire un set</a> : liste de révision, oralité, structure de prestation.</p>` }
  ],
  ejercicios: [
    { id: 's07-a', titulo: 'A · Réécriture complète',
      objetivo: 'Deux passes d’édition sur ton bit.',
      duracion: '30 min',
      consigna: `<p>Applique les exercices « Trois versions » et « Éliminer le 30 % » du module 08 à ton bit de 2 minutes. Laisse passer une nuit entre les passes si tu peux.</p>`,
      fields: [{ key: 'versiones', label: 'Les versions', ph: '', tall: true }],
      criterios: ['Exemple complet (inventé pour ce cours)'] },
    { id: 's07-b', titulo: 'B · Le set de 5 minutes',
      objetivo: 'Pas D · Échauffement : dix prémisses rapides',
      duracion: '40 min',
      consigna: `<p>Monte le set de 5 avec l’exercice « Projet 2 » du module 10 et l’organisateur de set. Script complet marqué avec les pauses.</p>`,
      fields: [{ key: 'guion', label: 'Script du set de 5', ph: '', tall: true }],
      criterios: ['5:00–6:00 réelles avec chronomètre ?'] },
    { id: 's07-c', titulo: 'C · Plan de feu',
      objetivo: 'Préparer le test public.',
      duracion: '15 min',
      consigna: `<p>Identifie le maillon faible du set et écris ton plan : que fais-tu si cette blague tombe (tag de réserve, transition d’urgence). Répète le set complet une fois debout.</p>`,
      fields: [{ key: 'plan', label: 'Maillon faible et plan B', ph: '', tall: true }],
      criterios: ['Cinq familles de chute sur ta meilleure blague.'] }
  ],
  resultado: 'Bit réécrit en deux passes, set de 5 minutes monté et chronométré, plan B pour le matériel faible.',
  autoeval: [
    'Séance 07 · Réécrire et construire un set',
    'Le texte est nettement plus court.',
    'Le set a une structure claire.',
    'J’ai chronométré par blocs.',
    'J’ai un plan B pour le matériel faible.'
  ],
  siguiente: 'Séance 08 : interprétation et préparation scénique. À partir d’ici, le travail se fait debout.'
},

{
  id: 's08',
  titulo: 'Mes préparations activent une attente claire.',
  duracion: '90–120 min',
  objetivos: [
    'Les transitions sonnent-elles naturelles à voix haute ?',
    'T’enregistrer et corriger les précipitations.',
    'Mon analyse se base sur du matériel réel.',
    'Ouverture + bit 1 + bit 2 + callback + clôture.'
  ],
  teoria: [
    { t: 'Rappel rapide', h: `
      <p>Relis <a href="#/modulo/m09">Module 09 · Interprétation</a> : instruments, gestion des rires, rire différé. Tu auras besoin du téléphone pour enregistrer.</p>` }
  ],
  ejercicios: [
    { id: 's08-a', titulo: 'A · Marquage et essai technique',
      objetivo: 'Script marqué et trois passes debout.',
      duracion: '30 min',
      consigna: `<p>Marque ton set de 5 (pauses | et ||), répète-le trois fois debout à voix haute et enregistre la troisième. Écoute : où précipites-tu ? où l’énergie tombe-t-elle ?</p>`,
      fields: [{ key: 'marcado', label: 'Script marqué', ph: '', tall: true }, { key: 'notas', label: 'Notes des enregistrements', ph: '', tall: true }],
      criterios: ['Trois passes enregistrées au moins ?'] },
    { id: 's08-b', titulo: 'B · Attitudes et mouvement',
      objetivo: 'Répéter le mouvement et les act-outs.',
      duracion: '30 min',
      consigna: `<p>Fais les exercices « L’attitude avant le texte » et « Le mouvement scénique » du module 09 sur l’ouverture et la clôture de ton set (les deux zones les plus exposées). Décide des attitudes et mouvements finaux.</p>`,
      fields: [{ key: 'decisiones', label: 'Attitude et mouvements finaux', ph: '', tall: true }],
      criterios: ['Chaque mouvement a-t-il un but ?'] },
    { id: 's08-c', titulo: 'C · Simulation et liste de sortie',
      objetivo: 'Pas E · Transformer des observations en prémisses',
      duracion: '30 min',
      consigna: `<p>Répétition générale complète : debout, chronomètre, public imaginaire ou réel. Ensuite écris ta liste de sortie pour la vraie prestation : où chercher un micro ouvert, ce que tu emportes (script imprimé avec les pauses), ton plan si la salle est vide, et la note que tu te laisseras après avoir joué (la réécriture post-prestation, module 10).</p>`,
      fields: [{ key: 'simulacro', label: 'Notes de la répétition générale', ph: '', tall: true }, { key: 'salida', label: 'Liste de sortie', ph: '', tall: true }],
      criterios: ['A · Anecdote en cinq étapes + escalade', 'Mes chutes arrivent à la fin de la phrase.'] }
  ],
  resultado: 'Set de 5 minutes répété, marqué, enregistré et corrigé ; attitude et mouvement décidés ; plan de test public écrit. Le cycle complet du cours : matériel → blagues → personnage → bits → set → scène.',
  autoeval: [
    'Le script est marqué avec des pauses.',
    'Je sais où je précipite et je l’ai corrigé.',
    'Obsessions :\n1. …\nInjustices :\n1. …',
    'La répétition générale a flué sans arrêts.',
    'Se base-t-il sur des pièces concrètes, pas sur des impressions ?'
  ],
  siguiente: 'Joue. Note juste après. Réécris. Et recommence : la séance 1, un mois plus tard, avec du meilleur matériel.'
}
];
