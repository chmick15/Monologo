/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 08, 09 y 10
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm08',
  slug: 'reescritura',
  num: '08',
  titulo: 'Réécriture et édition',
  sub: 'Le métier est dans la seconde passe, pas dans la première.',
  objetivo: 'Apprendre à améliorer un texte sans détruire sa personnalité, avec un système de versions qui conserve chaque passe.',
  comoUsarlo: 'Travaille toujours sur une copie : cette application garde chaque version que tu enregistres et n’écrase jamais silencieusement ton travail antérieur. Lis d’abord les règles d’édition ; puis applique les trois exercices à un vrai texte à toi.',

  secciones: [
    { t: 'La première version est du matériel, pas de l’œuvre', h: `
      <p>Gene Perret insiste sur un principe central de l’écriture professionnelle : le premier brouillon est une production de matériel, et la vraie écriture commence dans la réécriture. Supprimer et couper n’est pas détruire ton travail : c’est le travail.</p>
      <p>Règle d’atelier : <strong>ne modifie pas le jour même où tu as écrit</strong>. La distance temporelle (une nuit au minimum) te permet de voir le texte comme le verrait le public, qui n’était pas dans ta tête quand tu l’as écrit.</p>
    ` },
    { t: 'La liste de révision', h: `
      <p>Parcours ces douze points à chaque révision sérieuse. Ils ne s’appliquent pas tous à tous les textes, mais passe-les tous en revue :</p>
      <ol class="compact">
        <li><strong>Première version :</strong> as-tu gardé l’originale avant de toucher à quoi que ce soit ?</li>
        <li><strong>Sélection du matériel :</strong> tout ce qui s’y trouve appartient-il à ce texte ?</li>
        <li><strong>Mots inutiles :</strong> chaque mot travaille-t-il ? (voir l’exercice « Éliminer les 30 % »)</li>
        <li><strong>Précision :</strong> les détails sont-ils spécifiques ou génériques ?</li>
        <li><strong>Prémisse :</strong> l’avis reste-t-il clair et discutable ?</li>
        <li><strong>Attente :</strong> la préparation active-t-elle la supposition que la chute rompt ?</li>
        <li><strong>Chutes :</strong> y a-t-il une meilleure famille de chute ? (revois la chute libre)</li>
        <li><strong>Tags :</strong> chaque bonne chute a-t-elle des prolongements ?</li>
        <li><strong>Explications :</strong> expliques-tu une blague ? Supprime-la. Toujours.</li>
        <li><strong>Transitions :</strong> les ponts sont-ils naturels ou y a-t-il des « et alors » ?</li>
        <li><strong>Callbacks :</strong> y a-t-il du matériel antérieur qui mérite de revenir ?</li>
        <li><strong>Oralité :</strong> lu à voix haute, cela sonne-t-il comme une personne ou comme un texte ?</li>
      </ol>
    ` },
    { t: 'L’oralité : l’épreuve finale', h: `
      <p>Un texte de stand-up ne se lit pas : il se dit. Avant de déclarer bonne n’importe quelle version, lis-la à voix haute (sérieusement, pas dans ta tête). Là où tu butes, le public butera. Les symptômes classiques du texte non oral :</p>
      <ul class="compact">
        <li>Des phrases que tu dois relire pour les comprendre.</li>
        <li>Des subordonnées à plus de deux niveaux.</li>
        <li>Des mots que tu ne sais pas prononcer naturellement.</li>
        <li>Des chutes qui arrivent avant le dernier mot de la phrase.</li>
      </ul>
      <p>La réécriture orale est presque toujours un découpage : ce qui est de trop pour la voix, c’est 20 à 40 % de ce qu’on écrit.</p>
    ` },
    { t: 'La répétition délibérée', h: `
      <p>Nihill distingue deux choses que les débutants confondent : <strong>répéter</strong> (lire et répéter jusqu’à ce que le texte sorte tout seul) et <strong>répéter délibérément</strong> (répéter en visant une faute précise identifiée). La répétition délibérée est à la réécriture ce que la seconde passe est à la première : chaque répétition a une mission distincte, ce n’est pas une promenade de plus dans le texte.</p>
      <p>Ses quatre principes :</p>
      <ul class="compact">
        <li><strong>Répéter à voix haute et debout,</strong> toujours : le texte appris assis, « dans sa tête », s’effondre quand le corps est nerveux.</li>
        <li><strong>Une mission par passe :</strong> cette passe chronomètre seulement ; la suivante marque seulement les respirations ; l’autre vérifie seulement que chaque chute finit avant le dernier mot de la phrase.</li>
        <li><strong>Enregistre la passe,</strong> écoute-la une fois et note une seule faute : celle qui apparaît le plus souvent. C’est l’objectif de la répétition suivante.</li>
        <li><strong>Répète les enchaînements, pas seulement la blague :</strong> les trous entre blocs sont là où le trac improvise. Une transition non répétée est une invitation au désastre.</li>
      </ul>
      <p>Règle d’atelier : si tu peux réciter le texte mais que tu ne peux pas t’interrompre à la blague trois et reprendre à la quatre, tu ne le sais pas : tu l’as mémorisé. Le matériel maîtrisé survit aux interruptions (téléphones, plaisanteries du public, coupures) ; le matériel seulement mémorisé non.</p>
    ` }
  ],

  ejercicios: [
    { id: 'm08-tres', titulo: 'Trois versions',
      objetivo: 'Conserver et comparer version originale, première réécriture et seconde réécriture.',
      duracion: '30–40 min',
      consigna: `<p>Prends un texte à toi (ou crée-en un rapide de 150 à 200 mots). Fais trois passes séparées : original, première réécriture (coupe et précision) et seconde réécriture (chutes et rythme). Tu peux aussi utiliser l’éditeur de <a href="#/textos">Mes textes</a>, dont l’historique conserve chaque version.</p>`,
      fields: [
        { key: 'v1', label: 'Version originale (ne la modifie pas ensuite)', ph: '', tall: true },
        { key: 'v2', label: 'Première réécriture : ce que tu as coupé et pourquoi', ph: '', tall: true },
        { key: 'v3', label: 'Seconde réécriture : quelles chutes tu as changées', ph: '', tall: true },
        { key: 'lecciones', label: 'Ce que tu as appris en comparant', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple de décisions d’édition (inventé pour ce cours)', text: 'v1→v2 : j’ai coupé deux phrases de contexte, remplacé « un appareil ancien » par « le grille-pain de 2007 », supprimé l’explication de la blague de la fumée.\nv2→v3 : changé la chute finale de « ce fut un désastre » en « nous avons soufflé les bougies et déclaré l’anniversaire résolu » ; ajouté un tag sur le détecteur de fumée.' }],
      consejos: ['Garde TOUJOURS la version originale : elle te dit combien tu as appris.', 'Entre deux passes, laisse passer au moins une nuit.'],
      criterios: ['Chaque version est-elle sensiblement distincte, pas une révision d’accents ?', 'La dernière version est-elle plus courte et plus rapide ?'] },

    { id: 'm08-30', titulo: 'Éliminer les 30 %',
      objetivo: 'Couper le texte d’un tiers en conservant le sens et en améliorant le rythme.',
      duracion: '15–20 min',
      consigna: `<p>Colle ici un texte à toi d’au moins 150 mots. Compte ses mots (approx.), fixe l’objectif (70 %) et réécris-le en coupant. Interdit de perdre une information essentielle ou des chutes : seuls peuvent mourir les mots qui ne travaillent pas.</p>`,
      fields: [
        { key: 'original', label: 'Texte original', ph: '', tall: true },
        { key: 'recortado', label: 'Version coupée (−30 %)', ph: '', tall: true },
        { key: 'notas', label: 'Ce qui était de trop (schéma pour l’avenir)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple de coupe (inventé pour ce cours)', text: 'AVANT (52 mots) : « L’autre jour je suis allé à la boutique du quartier acheter du pain, ce que je fais assez souvent, et je me suis trouvé devant le fait qu’il n’y avait pas de pain, ce qui m’a paru une situation assez curieuse pour une boutique qui se consacre principalement à vendre du pain. »\nAPRÈS (30 mots) : « Je suis allé à la boulangerie acheter du pain. Il n’y avait pas de pain. Cela m’a paru curieux, dans un établissement dont l’idée unique de commerce est le pain. »' }],
      consejos: ['Les premiers candidats : les adjectifs décoratifs, « assez », « pratiquement », les phrases de contexte dupliquées.', 'Compte les chutes : si tu en perds une, tu as trop coupé.'],
      criterios: ['As-tu atteint l’objectif de coupe ?', 'Le texte coupé est-il plus rapide à dire à voix haute ?'] },

    { id: 'm08-peor', titulo: 'La pire version',
      objetivo: 'Débloquer la réécriture par la voie inverse (exercice « la pire version » de Standup France) : écrire exprès la pire version possible pour voir le matériel de l’extérieur.',
      duracion: '10–15 min',
      consigna: `<p>Prends un texte que tu as bloqué (il te plaît à moitié, il ne fait pas rire, tu ne le lâches pas). Écris-en LA PIRE VERSION POSSIBLE : exagère ses défauts (contexte interminable, explications, clichés, chute anticipée) sans changer de sujet. Lis-la à voix haute et ris-toi. Puis réponds : quel défaut à moi apparaît vraiment amplifié dans la pire version ? Ce défaut, avec un nom, c’est la réécriture en attente. Termine avec la version 3 : la bonne, écrite juste après avoir su quoi combattre.</p>`,
      fields: [
        { key: 'original', label: 'Le texte bloqué (résumé ou collé)', ph: '', tall: true },
        { key: 'peor', label: 'La pire version possible (exprès, avec fierté)', ph: '', tall: true },
        { key: 'defectos', label: 'Mes défauts réels amplifiés dans la pire version', ph: '', tall: true },
        { key: 'buena', label: 'La version 3 (la bonne, déjà débloquée)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Texte bloqué : le bit du mariage avec discours.\nPire version : « Au mariage il y avait des gens. Ils mangeaient. J’ai fait un discours. Le discours parlait des mariés. Tout le monde a ri parce que le discours était drôle. Fin ».\nDéfauts réels amplifiés : 1) je raconte le cadre et pas la scène (rien n’arrive, j’informe seulement) ; 2) j’explique la blague au lieu de la monter ; 3) la chute ne recadre pas : elle referme seulement.\nVersion 3 : « J’ai fait le discours de ma sœur. J’ai survécu. Mon beau-frère aussi, même s’il a arrêté de m’appeler oncle : maintenant je suis « celui qui improvise ». »' }],
      consejos: ['La pire version est un diagnostic déguisé en parodie : ne l’écris pas avec humour, écris-la avec précision.', 'Si la pire version te fait rire, note pourquoi : parfois le désastre a trouvé un mécanisme que la bonne version avait caché.'],
      criterios: ['La pire version amplifie-t-elle des défauts concrets du texte, pas des défauts génériques ?', 'As-tu identifié au moins un défaut avec un nom propre ?', 'La version 3 corrige-t-elle spécifiquement ce défaut ?'] },

    { id: 'm08-sketch', titulo: 'Améliorer un sketch établi',
      objetivo: 'Diagnostiquer et améliorer un texte que tu considères déjà comme terminé.',
      duracion: '25–30 min',
      consigna: `<p>Choisis un texte à toi « terminé » et soumets-le aux quatre questions : ce qui fonctionne (garde-le intact), ce qui ne fonctionne pas (modifie-le), où l’attention se perd (mesure où tu t’ennuies en le relisant), ce qui peut être éliminé ou développé. Puis écris la version améliorée.</p>`,
      fields: [
        { key: 'diagnostico', label: 'Diagnostic (fonctionne / ne fonctionne pas / où l’attention se perd)', ph: '', tall: true },
        { key: 'decisiones', label: 'Ce que j’élimine / ce que je développe', ph: '', tall: true },
        { key: 'mejorado', label: 'La version améliorée', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple de diagnostic (inventé pour ce cours)', text: 'Fonctionne : le personnage du grille-pain (conserver des phrases exactes).\nNe fonctionne pas : le paragraphe de contexte de l’anniversaire (il me retire 20 secondes sans donner de rire).\nL’attention se perd : à la troisième explication de la blague de la fumée (à supprimer entièrement).\nDéveloppement : la scène du voisin qui appelle le gardien mérite un act-out.' }],
      consejos: ['Marque d’abord ce qui FONCTIONNE : la réécriture destructrice est l’erreur classique.', 'La zone où tu t’ennuies en relisant est exactement là où le public est parti.'],
      criterios: ['Le diagnostic est-il concret (des phrases, pas des sensations) ?', 'La version améliorée conserve-t-elle ce qui fonctionnait ?'] },

    { id: 'm08-ensayo', titulo: 'La répétition délibérée',
      objetivo: 'Appliquer la méthode de Nihill : des passes avec une mission chacune, l’enregistrement et une seule faute par répétition.',
      duracion: '30–40 min (repartidos)',
      consigna: `<p>Prends le texte que tu as réécrit dans les exercices précédents et répète-le délibérément. Fais quatre passes à voix haute et debout, chacune avec une seule mission (chronométrage / respirations / chutes avant le dernier mot / enchaînements), enregistre la dernière et note après chaque passe : quelle était sa mission, quelle faute unique tu as détectée et que fera la passe suivante. Termine par l’épreuve d’interruption : récite la blague trois, arrête-toi à la quatre, reprends. Si tu ne peux pas reprendre, le matériel est mémorisé, pas appris.</p>`,
      fields: [
        { key: 'p1', label: 'Passe 1 — mission : chronométrage', ph: 'Temps : … / Faute unique détectée : …', tall: true },
        { key: 'p2', label: 'Passe 2 — mission : respirations et pauses', ph: 'Faute unique : … / Où s’accumule l’air : …', tall: true },
        { key: 'p3', label: 'Passe 3 — mission : chutes avant le dernier mot', ph: 'Faute unique : …', tall: true },
        { key: 'p4', label: 'Passe 4 (enregistrée) — mission : enchaînements et transitions', ph: 'Faute unique : … / Ce que j’écouterai à l’enregistrement : …', tall: true },
        { key: 'interrupcion', label: 'Épreuve d’interruption (blague trois → arrêt → quatre)', ph: 'Ai-je pu reprendre sans recommencer du début ? Quelle phrase m’est tombée ?', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'P1 (chrono) : 2:40 alors que l’objectif était 2:00. Faute unique : je m’arrête pour chercher le mot exact dans le bloc du grille-pain.\nP2 (respiration) : Faute unique : je respire au milieu de l’escalade, juste avant la chute, et je lui retire de la tension.\nP3 (chutes) : Faute unique : la chute de l’anniversaire, je la lâche en même temps que le dernier mot du setup.\nP4 (enregistrée/enchaînements) : Faute unique : la transition WhatsApp→ascenseur, je la dis en baissant la voix et elle se perd.\nInterruption : oui, mais j’ai perdu la phrase « la norme était loi » ; je la note dans la bibliothèque comme phrase étoile (module 05).' }],
      consejos: ['Une mission par passe : si tu vises trois choses, tu ne vises rien.', 'Écoute l’enregistrement une seule fois par passe : réécouter sans corriger, c’est de la procrastination avec casque.'],
      criterios: ['Chaque passe avait-elle une mission distincte et une faute unique notée ?', 'La faute de chaque passe est-elle différente de la précédente (la précédente a-t-elle été corrigée) ?', 'As-tu réussi l’épreuve d’interruption, ou le point exact où ça casse est-il documenté ?'] }
  ],

  resultado: 'Un système de réécriture appliqué : trois versions comparées d’un texte, un exercice de coupe des 30 % et une amélioration documentée d’un texte établi, tout avec un historique de versions conservé.'
},

{
  id: 'm09',
  slug: 'interpretacion-escenica',
  num: '09',
  titulo: 'Interprétation scénique',
  sub: 'Le texte est la moitié du spectacle. L’autre moitié, c’est toi.',
  objetivo: 'Entraîner les instruments de l’interprétation : voix, rythme, pauses, attitude, mouvement, relation avec le public et gestion des rires.',
  comoUsarlo: 'Ce module se pratique debout, à voix haute, avec des enregistrements. Il te faut un téléphone pour t’enregistrer et un miroir ou une caméra. Les exercices ont des champs de texte pour planifier et annoter, mais le travail réel est physique. Sois courageux : s’entendre est inconfortable les trois premiers jours et révélateur le reste de la vie.',

  secciones: [
    { t: 'Les instruments', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Instrument</th><th>Ce qu’il contrôle</th><th>Test rapide</th></tr></thead>
        <tbody>
          <tr><td>Voix</td><td>Volume, ton, registre.</td><td>T’entend-on au fond d’une salle bruyante ?</td></tr>
          <tr><td>Diction</td><td>Clarté de chaque syllabe.</td><td>Enregistre-toi en lisant et vérifie que tout se comprend.</td></tr>
          <tr><td>Respiration</td><td>Soutien des phrases longues et des pauses.</td><td>Tu manques d’air à mi-chemin de la préparation ?</td></tr>
          <tr><td>Rythme</td><td>Vitesse et variation.</td><td>Tu n’as qu’un seul tempo ou sais-tu accélérer et freiner ?</td></tr>
          <tr><td>Pauses et silences</td><td>Le temps avant et après la chute.</td><td>Tu ponctues la chute avec de l’air ou tu l’écrases ?</td></tr>
          <tr><td>Attitude</td><td>L’état émotionnel qui se voit avant le texte.</td><td>Ton visage dit-il quelque chose avant que tu parles ?</td></tr>
          <tr><td>Regard</td><td>Contact avec des zones du public.</td><td>Regardes-tu ou récites-tu dans le vide ?</td></tr>
          <tr><td>Mouvement</td><td>Position et déplacement avec intention.</td><td>Bouges-tu par nervosité ou par intention ?</td></tr>
          <tr><td>Énergie</td><td>La quantité de « présent » que tu donnes.</td><td>On dirait une première ou la répétition de la répétition ?</td></tr>
        </tbody>
      </table></div>
    ` },
    { t: 'Les rires : comment on les gère', h: `
      <p>Le silence le plus difficile du stand-up n’est pas celui de la salle vide : c’est celui de la salle qui rit pendant que toi tu as la bouche fermée. Trois règles de gestion :</p>
      <ul class="compact">
        <li><strong>Ne marche pas sur le rire :</strong> quand le public rit, tais-toi et attends. Marcher sur le rire (continuer de parler par-dessus) détruit la blague suivante et trahit la nervosité.</li>
        <li><strong>Rire différé :</strong> parfois le public met une seconde à saisir (la compréhension voyage). Ne précipite pas la phrase suivante : laisse le temps de compréhension. C’est inconfortable ; c’est professionnel.</li>
        <li><strong>Le survanne en scène :</strong> si le rire est grand, tu peux l’allonger avec un geste ou un prolongement préparé (module 05). S’il est petit, continue ton texte sans punition.</li>
      </ul>
      <p>Le « timing » n’est pas un talent magique : c’est la conséquence de répéter avec les pauses notées. Écris les pauses dans ton script comme si c’étaient du texte, parce qu’elles le sont.</p>
    ` }
  ],

  ejercicios: [
    { id: 'm09-actitud', titulo: 'L’attitude avant le texte',
      objetivo: 'Vérifier que l’attitude transmet plus que les mots.',
      duracion: '20–25 min',
      consigna: `<p>Choisis un texte bref à toi (60–90 secondes). Interprète-le (et enregistre chaque version) avec six attitudes : nervosité, indifférence, arrogance, honte, colère, enthousiasme. Puis écoute les enregistrements et réponds : quelle version sonne le plus comme toi ? laquelle a le mieux servi le texte ?</p>`,
      fields: [
        { key: 'notas', label: 'Notes des six versions', ph: 'Nervosité : …\nIndifférence : …\nArrogance : …\nHonte : …\nColère : …\nEnthousiasme : …', tall: true },
        { key: 'conclusion', label: 'Laquelle sonne le plus comme toi ?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Comment évaluer l’enregistrement', text: 'Écoute et demande pour chaque version : ai-je compris la blague ? crois-je à cette personne ? ai-je trop ou pas assez d’énergie ? La version qui rend le texte « meilleur » et sonne le plus comme toi est le point de départ de ton personnage scénique.' }],
      consejos: ['Enregistre-toi en audio seul : avec la caméra tu t’auto-supervises et l’exercice se fausse.', 'L’attitude qui te fait honte à faire est probablement celle qui a besoin de travail.'],
      criterios: ['As-tu vraiment fait les six versions (ça s’entend à l’enregistrement) ?', 'As-tu identifié ton attitude naturelle ?'] },

    { id: 'm09-silencios', titulo: 'Les silences',
      objetivo: 'Marquer les pauses avant et après chaque chute et noter la différence.',
      duracion: '15–20 min',
      consigna: `<p>Prends un texte avec au moins trois chutes. Marque-le : une barre verticale avant chaque chute (pause d’attente) et deux après (temps de rire). Interprète-le deux fois : une sans respecter les pauses, l’autre en les respectant au maximum. Enregistre les deux et compare.</p>`,
      fields: [
        { key: 'marcado', label: 'Le texte marqué', ph: 'Utilise | pour la pause et || pour le silence après la chute…', tall: true },
        { key: 'comparacion', label: 'Ce qui a changé entre les versions', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple de marquage', text: "Ma grand-mère m’envoie un cœur animé chaque matin. | C’est sa manière de dire que tu es toujours célibataire. ||\nEt si je ne réponds pas, | elle me le renvoie. || Avec le cœur en négatif. ||" }],
      consejos: ['La pause avant la chute est courte (une demi-seconde) ; celle d’après est longue (le temps que dure le rire).', 'Si le silence te donne le vertige, compte mentalement jusqu’à deux : c’est sa durée.'],
      criterios: ['Le texte marqué a-t-il les pauses écrites ?', 'La version avec pauses sonne-t-elle plus calme ?'] },

    { id: 'm09-diferida', titulo: 'Le rire différé',
      objetivo: 'Entraîner la patience du temps de compréhension sans précipiter la phrase suivante.',
      duracion: '10–15 min',
      consigna: `<p>Choisis les trois blagues les plus « intellectuelles » de ton matériel (celles qui demandent une seconde de traitement). Travaille-les avec une règle : après la chute, <strong>ne dis rien jusqu’à compter mentalement jusqu’à trois</strong>, même si le silence te paraît éternel. Enregistre-toi et écoute s’il y a eu précipitation.</p>`,
      fields: [{ key: 'chistes', label: 'Les trois blagues choisies', ph: '', tall: true }, { key: 'notas', label: 'Notes de l’exercice', ph: 'As-tu tenu les trois secondes ? Où as-tu précipité ?', tall: true }],
      ejemplo: [{ label: 'Comment savoir si tu as précipité', text: 'Écoute l’enregistrement : si ta phrase suivante commence pendant que dans ta tête tu entends encore l’écho de la chute, tu as précipité. Le public a besoin de cet écho pour rire.' }],
      consejos: ['Le silence te paraîtra deux fois plus long qu’il ne l’est : fais confiance à l’enregistrement, pas à ta sensation.', 'Si après trois secondes il n’y a pas de rire, continue le texte sans commentaire. Ne demande jamais le rire.'],
      criterios: ['As-tu tenu le temps dans les trois ?', 'As-tu détecté ton schéma de précipitation ?'] },

    { id: 'm09-voz', titulo: 'La voix',
      objetivo: 'Enregistrer et comparer différentes interprétations pour trouver ton registre scénique.',
      duracion: '20 min',
      consigna: `<p>Enregistre le même texte dans quatre registres : voix de conversation normale, voix un cran plus haute (volume et énergie), voix basse et proche (confidence) et voix exagérée (caricature). Écoute les quatre et décris : dans laquelle on comprend le mieux, dans laquelle tu sonnes le plus toi, laquelle est soutenable pendant 15 minutes.</p>`,
      fields: [{ key: 'notas', label: 'Notes des quatre registres', ph: '', tall: true }, { key: 'registro', label: 'Mon registre scénique de départ', ph: '', tall: true }],
      ejemplo: [{ label: 'Comment évaluer', text: 'Le registre scénique se situe généralement entre ta conversation normale et un cran de plus : clair, projeté, mais soutenable. La caricature sert aux act-outs ponctuels, pas pour raconter.' }],
      consejos: ['Répète l’exercice chaque mois : ta voix change quand tu gagnes en confiance.', 'Si t’entendre t’incommode : c’est le cas de tous. L’étape suivante est de l’accepter.'],
      criterios: ['As-tu fait et écouté les quatre enregistrements ?', 'As-tu choisi un registre soutenable (pas la caricature) ?'] },

    { id: 'm09-movimiento', titulo: 'Le mouvement scénique',
      objetivo: 'Vérifier si le geste et la position aident le texte ou le distraient.',
      duracion: '20 min',
      consigna: `<p>Interprète le même texte en trois versions physiques : 1) immobile en un point, 2) avec des déplacements à chaque changement de sujet, 3) avec des act-outs (incarner les personnages). Enregistre une vidéo si tu peux et évalue : dans quelle version l’histoire se comprend-elle le mieux ? Quel geste est de trop ?</p>`,
      fields: [{ key: 'notas', label: 'Notes des trois versions', ph: '', tall: true }, { key: 'plan', label: 'Mon plan de mouvement pour ce texte', ph: 'Où je me déplace, où je joue, où je reste immobile…', tall: true }],
      ejemplo: [{ label: 'Principe d’atelier', text: 'Un déplacement = un changement d’unité de sens. Si tu bouges au milieu d’une chute, le public ne sait pas où regarder. Les act-outs méritent un pas de côté : tu entres dans le personnage, tu sors et tu reviens à toi.' }],
      consejos: ['Mouvement avec intention, pas avec les nerfs : si tu doutes, reste immobile.', 'L’act-out économise des mots : il montre la scène au lieu de l’expliquer.'],
      criterios: ['As-tu essayé les trois versions ?', 'Ton plan final a-t-il des mouvements avec intention (pas par nervosité) ?'] },

    { id: 'm09-emocional', titulo: 'La chute émotionnelle',
      objetivo: 'Trouver l’émotion derrière le texte et essayer des conclusions distinctes, dont une finale sans chute.',
      duracion: '20–25 min',
      consigna: `<p>Choisis un bit à toi. Réponds : qu’est-ce que je ressens vraiment derrière ce sujet ? Puis écris et essaie trois fins distinctes : 1) la chute comique actuelle, 2) une chute plus sombre ou plus sérieuse, 3) une fin sans chute : une phrase honnête qui referme le sujet. Interprète-les et note ce que fait chaque version au public (ou à toi, s’il n’y a pas encore de public).</p>`,
      fields: [
        { key: 'emocion', label: 'L’émotion réelle derrière le sujet', ph: '', tall: true },
        { key: 'tres', label: 'Les trois fins', ph: '1. Chute actuelle : …\n2. Fin sombre/sérieuse : …\n3. Fin sans chute : …', tall: true },
        { key: 'veredicto', label: 'Verdict', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Principe d’atelier', text: 'Le « dénouement émotionnel » ne remplace pas la chute : il l’assoit. Beaucoup de grandes clôtures de show sont une phrase honnête après le dernier rire : le public repart avec le rire et avec quelque chose à emporter.' }],
      consejos: ['La fin honnête ne fonctionne que si tu l’as gagnée avec des rires avant : ne commence pas par là.', 'L’émotion réelle est le ciment du bit : sans elle, ce ne sont que des chutes.'],
      criterios: ['As-tu identifié l’émotion sans la diluer (« je m’en fiche » n’est pas une émotion) ?', 'As-tu essayé la fin honnête à voix haute ?'] }
  ],

  resultado: 'Un premier travail d’interprétation documenté : attitudes essayées et enregistrées, silences marqués dans ton script, registre de voix choisi, plan de mouvement et une décision sur la chute émotionnelle de ton bit principal.'
},

{
  id: 'm10',
  slug: 'construir-set',
  num: '10',
  titulo: 'Construire un set de stand-up',
  sub: 'De la collection de pièces à un spectacle qui a une forme.',
  objetivo: 'Organiser le matériel en sets de 2, 5 et 10 minutes et une structure de 15, avec contrôle de la durée, des ouvertures et des clôtures solides, et une méthode de test et de réécriture post-prestation.',
  comoUsarlo: 'Ce module est le projet final. Il te faut du matériel de tous les précédents. L’outil d’organisation de set est juste ici : ajoute tes bits, ordonne-les et estime les durées. Souviens-toi : l’estimation est indicative ; les rires allongent et le trac accélère.',

  secciones: [
    { t: 'Qu’est-ce qu’un set (et l’erreur classique)', h: `
      <p>Un <strong>set</strong> est une prestation complète qui a une forme : ouverture, développement, transitions, clôture. Ce n’est pas une liste de bits : la différence entre une liste de lecture et un concert. L’erreur classique du débutant est d’ordonner les bits « du meilleur au pire », ce qui produit une prestation en descente qui finit morte.</p>
      <p>La règle de construction : <strong>ouvre fort, pas avec ton meilleur matériel</strong>. L’ouverture doit être une blague solide qui gagne la salle (de la confiance, pas de l’épique). Le meilleur matériel va au deuxième tiers, là où le public est déjà avec toi. La clôture se construit avec le matériel qui laisse la meilleure impression, presque toujours appuyé sur un callback.</p>
    ` },
    { t: 'Structure d’une prestation', h: `
      <ul class="compact">
        <li><strong>Ouverture (30–60 premières s) :</strong> te présenter, ancrer le personnage scénique, première blague solide. Rien d’expérimental.</li>
        <li><strong>Développement :</strong> 2–4 blocs thématiques (bits) reliés par des transitions. C’est ici qu va le matériel le plus fort, par vagues : chute, tag, chute.</li>
        <li><strong>Rythme :</strong> alterne rythme (blagues rapides) et fond (bits narratifs). Deux bits du même tempo à la suite s’annulent.</li>
        <li><strong>Répartition des sujets :</strong> ne répète pas ton territoire : si deux bits parlent du même sujet, l’un doit muter d’angle ou attendre une autre prestation.</li>
        <li><strong>Clôture :</strong> la dernière minute se répète plus que la première. Le public se souvient de la fin. Un callback bien placé multiplie la clôture.</li>
      </ul>
    ` },
    { t: 'Durée, répétition et test', h: `
      <p><strong>Contrôle de la durée :</strong> un texte parlé au rythme de la scène dure en général 130–150 mots par minute, mais les rires ajoutent 20 à 40 % de temps réel. C’est pourquoi l’estimateur de cette application est indicatif : mesure toujours au chronomètre et devant du public.</p>
      <p><strong>Répétition :</strong> trois niveaux : à voix haute seul (maîtrise du texte), enregistré (ajustement de l’interprétation, module 09) et debout devant quelqu’un (test privé). Si ça ne tient pas dans le temps en répétant chez toi, ça ne tiendra pas sur scène.</p>
      <p><strong>Test public :</strong> cherche des micros ouverts, des petites salles, tout endroit avec de vraies personnes. Chaque blague fait sa première à l’endroit le moins cher possible : c’est la règle.</p>
      <p><strong>Réécriture post-prestation :</strong> note juste après (pas de mémoire le lendemain) : ce qui a marché, ce qui est mort, où il y a eu du rire là où tu ne l’attendais pas. La salle est ton éditeur le plus cher : utilise ses notes.</p>
    ` },
    { t: 'Le projet final progressif', h: `
      <p>Construis par paliers, sans en sauter aucun :</p>
      <ol class="compact">
        <li><strong>Set de 2 minutes :</strong> un petit bit ou trois blagues reliées. C’est ta carte de visite et ton banc d’essai.</li>
        <li><strong>Set de 5 minutes :</strong> ouverture + deux bits + clôture. C’est le format standard des micros ouverts.</li>
        <li><strong>Set de 10 minutes :</strong> trois ou quatre blocs avec des callbacks entre eux. Ici, on voit déjà si tu as un personnage scénique.</li>
        <li><strong>Structure de 15 minutes :</strong> le squelette : où entre chaque bit, où sont les clôtures de section et quel matériel manque. Pas besoin de tout avoir écrit : il faut avoir la carte.</li>
      </ol>
      <p>Utilise l’outil ci-dessous pour monter chaque set : ajoute des pièces, ordonne-les et estime la durée.</p>
    ` }
  ],

  ejercicios: [
    { id: 'm10-set2', titulo: 'Projet 1 · Le set de 2 minutes',
      objetivo: 'Monter et chronométrer ta première unité de prestation.',
      duracion: '30–40 min',
      consigna: `<p>Choisis 2–3 pièces courtes à toi (blagues du module 04 ou un petit bit du 05). Écris le texte complet de la prestation : salut, matériel, clôture. Marque-le avec des pauses (module 09). Chronomètre-le à voix haute : objectif 2:00–2:30 réels.</p>`,
      fields: [
        { key: 'texto', label: 'Le texte complet du set', ph: 'Avec les pauses marquées : | avant la chute, || après…', tall: true },
        { key: 'crono', label: 'Résultat du chronométrage', ph: 'Temps de chaque essai et ajustements…', tall: true }
      ],
      ejemplo: [{ label: 'Référence de temps', text: '2 minutes ≈ 260–300 mots au rythme scénique, plus la marge pour les rires. Si ton texte dépasse 350 mots, il est surchargé pour 2 minutes.' }],
      consejos: ['Répète-le debout, pas assis : le corps change le rythme.', 'S’il reste du temps, n’accélère pas : retire du matériel.'],
      criterios: ['As-tu chronométré au moins deux fois ?', 'La clôture est-elle une phrase avec intention, pas un « et c’est tout » ?'] },

    { id: 'm10-set5', titulo: 'Projet 2 · Le set de 5 minutes',
      objetivo: 'Construire la structure standard du micro ouvert : ouverture + deux bits + clôture.',
      duracion: '45–60 min',
      consigna: `<p>Monte le set de 5 avec cette structure : ouverture solide (30 s), bit 1 (1:30), transition, bit 2 (1:30), un callback ou tag final (1:00) et la clôture. Utilise l’organisateur de set de ce module et écris ici le script complet marqué.</p>`,
      fields: [{ key: 'guion', label: 'Script du set de 5', ph: 'Avec des marques de pause et des notes d’interprétation…', tall: true }, { key: 'riesgos', label: 'Le matériel le plus faible et mon plan s’il tombe', ph: '', tall: true }],
      ejemplo: [{ label: 'Référence de temps', text: '5 minutes ≈ 650–750 mots + rires. Le bit le plus fort va au deuxième tiers, jamais au début ni à la toute fin (la fin appartient à la clôture).' }],
      consejos: ['Identifie ton maillon faible et décide : le réécrire, le raccourcir ou avoir un remplaçant.', 'Le callback final doit se connecter à du matériel qui a DÉJÀ fonctionné dans ce set.'],
      criterios: ['Y a-t-il une ouverture, deux blocs et une clôture différenciés ?', 'As-tu chronométré par blocs, pas seulement le total ?'] },

    { id: 'm10-set10', titulo: 'Projet 3 · Le set de 10 minutes',
      objetivo: 'Soutenir trois ou quatre blocs avec des callbacks et une variation de rythme.',
      duracion: '60–90 min',
      consigna: `<p>Étends à 10 minutes : trois ou quatre blocs thématiques avec des transitions travaillées (module 05) et au moins deux callbacks. Marque dans le script les « mètres de rire » prévus (où tu attends un grand rire) et le plan B pour chacun.</p>`,
      fields: [{ key: 'guion', label: 'Script du set de 10', ph: '', tall: true }, { key: 'metros', label: 'Mètres de rire prévus et plans B', ph: 'Minute 1:40 — chute du voisin — plan B : tag du gardien…', tall: true }],
      ejemplo: [{ label: 'Référence de temps', text: '10 minutes ≈ 1 300–1 500 mots + rires. Avec 30 % de temps de rire, tu es proche de 13 minutes réelles : mieux vaut avoir du matériel en trop qu’en manquer.' }],
      consejos: ['À 10 minutes, le personnage scénique se voit : si le public ne peut pas te décrire en une phrase, retourne au module 06.', 'Répéter 10 minutes demande de l’endurance : alterne les blocs dans la répétition, pas toujours en continu.'],
      criterios: ['Y a-t-il au moins deux callbacks ?', 'Le rythme alterne-t-il (narratif/rapide) ?'] },

    { id: 'm10-set15', titulo: 'Projet 4 · La structure de 15 minutes',
      objetivo: 'Concevoir la carte complète : ce qui entre, ce qui manque et où.',
      duracion: '30–45 min',
      consigna: `<p>N’écris pas 15 minutes : conçois sa carte. Pour chaque tronçon, indique quel bit entre, quelle fonction il remplit (ouvrir, soutenir, remonter) et quel matériel reste à écrire. Utilise l’organisateur de set pour la durée estimée totale.</p>`,
      fields: [{ key: 'mapa', label: 'La carte des 15 minutes', ph: '0:00–1:00 ouverture…\n1:00–3:00 bit X…\n…', tall: true }, { key: 'faltan', label: 'Matériel manquant et plan pour l’écrire', ph: '', tall: true }],
      ejemplo: [{ label: 'Référence de temps', text: '15 minutes ≈ 2 000–2 300 mots + rires ≈ 18–20 minutes réelles. C’est la porte des « premières demies-heures » des circuits : si cette carte existe, le matériel arrive.' }],
      consejos: ['Une carte honnête avec des trous vaut plus que 15 minutes gonflées.', 'Marque les trois « moments de grand rire » prévus : c’est la colonne vertébrale.'],
      criterios: ['La carte a-t-elle une fonction assignée par bloc ?', 'Les trous ont-ils un plan d’écriture ?'] }
  ],

  resultado: 'Un set de 2 minutes chronométré, un de 5 avec plan B, un de 10 avec callbacks et la carte honnête des 15 minutes. Plus l’habitude définitive : essayer en public et réécrire après.'
}
);
