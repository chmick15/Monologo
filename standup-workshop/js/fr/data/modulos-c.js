/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 06 y 07
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm06',
  slug: 'persona-escenica',
  num: '06',
  titulo: 'Créer ton personnage scénique',
  sub: 'Le personnage que le public retient : pas une imposture, une sélection de toi.',
  objetivo: 'Construire une fiche de personnage scénique propre et évolutive, basée sur la distance entre l’image que tu projettes et la réalité que tu vis.',
  comoUsarlo: 'Ce module travaille avec toi, pas avec tes sujets. Sois honnête dans les exercices : le personnage scénique n’est pas un masque héroïque, c’est ton matériau réel organisé pour la scène.',

  secciones: [
    { t: 'Personnalité réelle et personnage scénique', h: `
      <p>Ton personnage scénique (stage persona) <strong>n’est pas toi à 100 %, mais ce n’est pas non plus un personnage inventé</strong> : c’est une version sélectionnée, amplifiée et ordonnée de toi, avec un point de vue clair et un répertoire de réactions reconnaissable. Judy Carter en fait le centre de sa méthode : le personnage scénique naît de tes traits réels les plus comiquement exploitables (voir la bibliographie).</p>
      <p>Pourquoi ne pas jouer “comme tu es” ? Parce que la scène exagère : ce qui dans la vie est une nuance, sur la scène est un cri. Et parce que le public a besoin d’un filtre : si tu montres tout, il ne retient rien. Le personnage scénique est un zoom sur trois ou quatre traits.</p>
      <div class="inset"><strong>Ce que ce N’EST PAS :</strong> ce n’est pas une identité imposée, ni un type de comédie obligatoire (« le furieux », « le maladroit »), ni quelque chose de permanent. C’est une hypothèse de travail qui s’édite à chaque représentation.</div>` },
    { t: 'Le masque social et la réalité intérieure', h: `
      <p>Tout le monde gère une image : le masque social avec lequel nous nous présentons. La comédie vit dans la fissure entre ce masque et ce qui passe en dessous. C’est pourquoi les meilleurs matériaux de personnage scénique répondent à deux questions jumelles : <em>comment je veux qu’on me voie ?</em> et <em>comment je suis vraiment ?</em></p>
      <p>Steve Kaplan décrit l’humour du personnage comme le résultat de poursuivre un objectif depuis une carence : le personnage comique ne voit pas ce que tous voient (sa propre disproportion). Ton personnage scénique a besoin exactement de cela : un domaine où toi tu es le dernier à l’apprendre (voir la bibliographie).</p>` },
    { t: 'Les ingrédients de la fiche', h: `
      <ul class="compact">
        <li><strong>Contradictions :</strong> image extérieure vs réalité intérieure. Le moteur principal.</li>
        <li><strong>Défauts exploitables :</strong> pas des vices moraux, mais des manies, des maladresses, des obstinations au rythme comique.</li>
        <li><strong>Insécurités :</strong> ce dont tu te protèges. Avouée, elle devient complicité.</li>
        <li><strong>Obsessions :</strong> ce qui te sort de tes gonds. Ça définit tes sujets récurrents.</li>
        <li><strong>Point de vue :</strong> comment tu juges le monde. Il doit être discutable : si personne ne pourrait te contredire, ce n’est pas un point de vue.</li>
        <li><strong>Comportement :</strong> comment tu réagis (ce que tu fais quand quelque chose tourne mal). C’est ce que le public <em>voit</em>, plus que ce que tu dis.</li>
        <li><strong>Relation au conflit :</strong> tu fuis, tu attaques, tu joues l’imbécile, tu négocies, tu te rends avec style.</li>
        <li><strong>Relation au public :</strong> es-tu celui qui avoue, celui qui accuse, celui qui explique, celui qui se rend ?</li>
      </ul>` },
    { t: 'Du raye au personnage scénique : la voix du blessé', h: `
      <p>Le cadre de Gonzalo Valderrama apporte une pièce que la théorie classique du personnage scénique ne développe pas : <strong>le personnage scénique comme traitement du raye</strong> (voir la bibliographie). Sa phrase centrale — la comédie est « parler à travers les démons intérieurs » — définit un type de personnage scénique reconnaissable immédiatement : pas celui qui possède un style, mais celui qui <strong>a des blessures visibles et a appris à les manipuler en public</strong>. Celui que la salle écoute vraiment, c’est celui qui transforme sa douleur en quelque chose de manipulable, en temps réel, devant tous.</p>
      <p>Ce que cela ajoute à ta fiche de personnage scénique :</p>
      <ul class="compact">
        <li><strong>Le point de vue du blessé :</strong> ton personnage scénique n’a pas besoin d’être « drôle » par nature ; il a besoin d’une relation reconnaissable avec ce qui lui fait mal. Le public identifie la fissure et l’attente s’installe : comment ce type va-t-il gérer ÇA ?</li>
        <li><strong>La répétition comme signature :</strong> le même raye raconté de façons différentes pendant des années n’est pas du matériau répété : c’est le personnage qui montre son mécanisme d’adaptation, qui évolue avec toi.</li>
        <li><strong>L’honnêteté comme autorité :</strong> qui nomme sa fissure obtient la permission pour la blague la plus dure. Le personnage scénique du blessé peut aller plus loin dans l’humour noir (module 12) que n’importe quel autre, parce que la salle sait d’où il vient.</li>
      </ul>
      <div class="inset"><strong>Carrefour avec le module 01 :</strong> l’exercice « E · Inventaire de rayes » t’a donné la matière. Ici la question est différente : pas « qu’est-ce qui me fait mal », mais « qui suis-je quand je le raconte ». Le personnage scénique est la réponse consistante à cette seconde question.</div>` }
  ],

  ejercicios: [
    { id: 'm06-autorretrato', titulo: 'Autoportrait comique',
      objetivo: 'Répondre aux huit questions qui délimitent la distance entre image et réalité.',
      duracion: '20–30 min',
      consigna: `<p>Réponds avec des phrases concrètes, pas des adjectifs. Si une réponse sonne comme un entretien d’embauche, réécris-la jusqu’à ce qu’elle sonne comme une confession.</p>`,
      fields: [
        { key: 'verme', label: 'Comment je veux qu’on me perçoive ?', ph: '' },
        { key: 'soy', label: 'Comment suis-je vraiment ?', ph: '', tall: true },
        { key: 'dominar', label: 'Qu’est-ce que je veux dominer ?', ph: '' },
        { key: 'costar', label: 'Qu’est-ce qui me coûte de reconnaître ?', ph: '', tall: true },
        { key: 'critico', label: 'Qu’est-ce que je critique chez les autres ?', ph: '', tall: true },
        { key: 'hago', label: 'Qu’est-ce que je fais moi-même (de ce que je critique) ?', ph: '', tall: true },
        { key: 'superior', label: 'Qu’est-ce qui me fait me sentir supérieur ?', ph: '' },
        { key: 'inseguro', label: 'Qu’est-ce qui me fait me sentir en insécurité ?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple partiel (inventé pour ce cours)', text: 'Comment je veux qu’on me voie ? Comme quelqu’un d’insouciant, qui flotte.\nComment je suis vraiment ? J’ai trois listes pour cette question.\nQu’est-ce qui me coûte à reconnaître ? Que quand je dis “peu importe”, il y a un document avec les options numérotées.' }],
      consejos: ['Les questions 5 et 6 ensemble (ce que je critique / ce que moi je fais) sont la mine la plus productive : ne les saute pas.', 'Écris à la première personne et au présent.'],
      criterios: ['Les réponses sont-elles des faits, pas des adjectifs ?', 'Y en a-t-il une que tu ne raconterais pas à un dîner ? Celle-là est probablement la meilleure.'] },

    { id: 'm06-contradiccion', titulo: 'La contradiction centrale',
      objetivo: 'Construire un tableau image extérieure / réalité intérieure et choisir la contradiction centrale.',
      duracion: '15–20 min',
      consigna: `<p>Complète le tableau avec au moins six combinaisons à toi. Ensuite choisis celle que tu sens la plus tienne et écris-la comme “contradiction centrale” : une phrase qui pourrait donner le titre de ton spectacle.</p>`,
      fields: [
        { key: 'tabla', label: 'Ta table de contradictions', ph: 'Je veux paraître X | En réalité Y\n(six lignes minimum)', tall: true },
        { key: 'central', label: 'Ma contradiction centrale', ph: '' }
      ],
      ejemplo: [{ label: 'Exemples d’étude (inventés pour ce cours)', text: 'Je veux paraître indépendant | J’ai besoin qu’on me dise que je le fais bien\nJe veux être spontané | Je planifie tout, y compris la spontanéité\nJe veux paraître intelligent | Je ne comprends pas les instructions du café en capsules\nJe veux donner une image détendue | J’ai trois alarmes pour me rappeler de respirer' }],
      consejos: ['La contradiction doit être quotidienne : “je veux la paix mondiale mais je ronge le stylo” n’est pas contradictoire, c’est déséquilibré.', 'La contradiction centrale doit pouvoir générer des blagues de sujets différents, pas seulement une.'],
      criterios: ['Les deux colonnes sont-elles vraies chacune séparément ?', 'Peux-tu expliquer la centrale sans avoir trop honte ni te vanter ?'] },

    { id: 'm06-superpoder', titulo: 'Ton défaut en super-pouvoir',
      objetivo: 'Transformer un défaut en trait comique récurrent.',
      duracion: '15 min',
      consigna: `<p>Choisis un défaut réel à toi. Réécris-le trois fois : 1) comme confession honnête, 2) comme super-pouvoir (avec un nom de super-héros), 3) comme service professionnel que tu offres. La troisième version, dite à voix haute, te dira quelle est la forme scénique du défaut.</p>`,
      fields: [
        { key: 'defecto', label: 'Le défaut réel', ph: '' },
        { key: 'tres', label: 'Les trois versions', ph: '1. Aveu : …\n2. Super-pouvoir : …\n3. Service professionnel : …', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Défaut : j’arrive en retard à tout.\n1. Confession : « J’ai une relation conflictuelle avec le 20 h 30 ».\n2. Super-pouvoir : « Je suis le Chrono-Glisseur : mon pouvoir est de plier le temps des autres ».\n3. Service : « J’offre une ponctualité de contraste : quand j’arrive, la réunion semble déjà ponctuelle ».' }],
      consejos: ['Le “super-pouvoir” ne fonctionne que si le défaut est réel : la grâce est dans l’honnêteté du matériau.', 'Garde-le : une caractéristique récurrente dans différents bits construit une identité.'],
      criterios: ['Le défaut est-il réel et spécifique ?', 'La version scénique te représente-t-elle sans t’humilier ?'] },

    { id: 'm06-tres', titulo: 'Trois personnages, une histoire',
      objetivo: 'Vérifier comment change une même expérience selon le personnage scénique qui la narre.',
      duracion: '20–25 min',
      consigna: `<p>Choisis une expérience à toi. Raconte-la trois fois avec trois personnages scéniques différents : 1) celui qui se justifie, 2) celui qui sarcaste tout, 3) celui qui se rend avec élégance. Garde les faits ; change la voix.</p>`,
      fields: [{ key: 'experiencia', label: 'L’expérience', ph: '' }, { key: 'tres', label: 'Les trois versions', ph: 'Celui qui se justifie : …\nLe sarcastique : …\nCelui qui se rend avec élégance : …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Expérience : j’ai brûlé le dîner d’anniversaire.\nCelui qui se justifie : « Le manuel disait 45 minutes. Personne ne précise que ce sont 45 minutes EXISTANTES ».\nLe sarcastique : « Oui, il y a eu de la fumée. C’est ce qui arrive quand on combine cuisine et confiance ».\nCelui qui se rend : « J’ai éteint le four, j’ai éteint la bougie et nous avons dit : anniversaire à sang froid ».' }],
      consejos: ['Ne juge pas encore : l’objectif est d’entendre les trois voix.', 'La version la plus naturelle ressemble probablement à ton personnage scénique réel.'],
      criterios: ['Entend-on trois voix distinctes ?', 'Peux-tu indiquer laquelle est la tienne ?'] },
        { id: 'm06-raye', titulo: 'La voix du blessé',
      objetivo: 'Définir qui tu es sur la scène quand tu racontes ce qui te fait mal, et le fixer dans la fiche de personnage scénique.',
      duracion: '20–30 min',
      consigna: `<p>Prends le raye que tu as travaillé au module 01 (ou le plus actif de ta liste). Réponds : 1) quelle relation as-tu avec ton raye quand tu le racontes (tu le caches, tu l’exhibes, tu le combats, tu en fais la comédie) ? ; 2) qu’attend la salle de toi quand tu dis que tu vas en parler ? ; 3) écris trois phrases de « voix du blessé » : la même blessure racontée avec ton point de vue, en assumant et sans demander la permission. Enfin, décide si cette voix fait partie de ta fiche de personnage scénique et écris la ligne qui s’ajoute à la fiche.</p>`,
      fields: [
        { key: 'relacion', label: 'Ma relation avec mon raye sur scène', ph: '', tall: true },
        { key: 'expectativa', label: 'Ce que la salle attend de moi quand je le raconte', ph: '', tall: true },
        { key: 'frases', label: 'Les trois phrases de la voix du blessé', ph: '', tall: true },
        { key: 'ficha', label: 'La ligne que j’ajoute à ma fiche de personnage scénique', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Relation : je l’exhibe, mais déguisé en logistique : je raconte l’abandon comme si c’était un problème d’agenda.\nLa salle attend : que je me fissure un peu. Quand je ne me fissure pas, elle s’ennuie.\nPhrases : « Mon père ne manquait à rien : au foot, au travail, à la maison neuve. L’anniversaire, c’était du matériau jetable. » « J’ai appris à demander pardon d’exister avec une efficacité qu’aujourd’hui j’admire. » « Le mien n’a pas été un abandon : c’était une externalisation précoce. »\nLigne de fiche : « Il raconte ses blessures comme des rapports de gestion : la distance EST le personnage. »' }],
      consejos: ['La voix du blessé n’est pas triste : c’est le mécanisme que tu utilises pour survivre à ce qui t’arrive, raconté tel quel. Ce mécanisme, vu de dehors, est déjà comique.', 'Si les trois phrases demandent la permission ou expliquent trop, ce sont des plaintes : réécris en assumant.'],
      criterios: ['La relation au raye est-elle nommée (cacher, exhiber, combattre, comédie) ?', 'Les trois phrases s’en chargent-elles sans demander la permission ?', 'La ligne de fiche est-elle spécifique à toi (une autre personne ne pourrait pas la signer) ?'] },

    { id: 'm06-nosoy', titulo: 'Qui je ne suis pas',
      objetivo: 'Définir le personnage scénique par son espace négatif (exercice “Qui n’êtes-vous pas ?” de Standup France) : ce que tu N’ES PAS est aussi distinctif que ce que tu es.',
      duracion: '15–20 min',
      consigna: `<p>Écris trois listes sur ton personnage scénique. 1) « Je ne suis pas » : cinq adjectifs ou rôles que le public pourrait supposer de toi et qui ne s’appliquent pas (le rêveur, le barbu sérieux, le furieux…). 2) « Je ne ferai pas » : trois choses que d’autres humoristes font et que toi non (humour d’imitations, blagues sur ton couple, matériau politique…). 3) « Je ne dis pas » : deux phrases typiques de la scène qui ne sortiraient jamais de ta bouche. Ensuite, la partie sérieuse : pour chaque « non », écris ce que tu OUIS fais à sa place. Le personnage scénique se définit par ce qu’il choisit autant que par ce qu’il rejette : tes rejets sont ton territoire.</p>`,
      fields: [
        { key: 'nosoy', label: 'Je ne suis pas (cinq et leur « à leur place je suis… »)', ph: '1. Je ne suis pas … → à la place : …', tall: true },
        { key: 'nohare', label: 'Je ne ferai pas (trois et ce que je fais à la place)', ph: '', tall: true },
        { key: 'nodigo', label: 'Je ne dis pas (deux phrases interdites pour ma voix)', ph: '', tall: true },
        { key: 'territorio', label: 'Mon territoire (une phrase qui résume ce qui reste)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Je ne suis pas : le courageux (→ je suis celui qui a peur avec style), l’expert (→ celui qui documente sa maladresse), le furieux (→ celui qui s’irrite avec une politesse de notaire), la victime (→ l’auditeur de ses malheurs), l’amateur charmant (→ le maladroit professionnel).\nJe ne ferai pas : des imitations (elles ne sortent même pas payées), de l’humour sur mon couple (autant garder le couple), des blagues d’avalanches de style international (mon matériau vit dans le hall d’en bas).\nJe ne dis pas : « Ça va, vous ? » automatique (moi je pose des questions spécifiques), « sans vouloir offenser personne » (j’offense en choisissant bien la cible).\nTerritoire : la bureaucratie émotionnelle vue par un comptable involontaire.' }],
      consejos: ['Chaque « non » sans « à sa place » n’est qu’une plainte : le personnage scénique se construit avec des alternatives.', 'Reviens à cette fiche quand un texte sonne comme une imitation : cela signifie souvent que tu as marché sur ton « je ne ferai pas ».'],
      criterios: ['Les trois « non » ont-ils leur alternative positive écrite ?', 'Les rejets sont-ils spécifiques (pas génériques comme « je ne suis pas mauvais ») ?', 'La phrase de territoire est-elle reconnaissable pour qui t’a vu jouer ?'] }
  ],

  resultado: 'Une fiche de personnage scénique éditable, gardée dans “Mes personnages” : contradictions, défaut récurrent, point de vue, relation au public et espace négatif (qui tu n’es pas, ce que tu ne feras pas, ce que tu ne diras pas). Revisite la fiche chaque mois : elle doit évoluer avec ta pratique.'
},

{
  id: 'm07',
  slug: 'estilo-propio',
  num: '07',
  titulo: 'Trouver ton style',
  sub: 'Ce qui rend ton écriture reconnaissable quand on te lit sans signature.',
  objetivo: 'Identifier les tendances d’humour qui dominent dans tes textes et construire un profil d’évolution basé sur tes propres productions, sans étiquettes fermées ni diagnostics.',
  comoUsarlo: 'Ce module se nourrit de ce que tu as déjà écrit. Fais-le quand tu as au moins dix pièces (exercices, blagues ou textes) gardées. L’objectif n’est pas de te classer : c’est de te rendre conscient de tes inclinations pour les cultiver consciemment.',

  secciones: [
    { t: 'Les grandes tendances (non exclusives)', h: `
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Tendance</th><th>Son moteur</th><th>Question de reconnaissance</th></tr></thead>
        <tbody>
          <tr><td>Observationnelle</td><td>Nommer ce que tous vivent en silence.</td><td>Mes textes décrivent-ils des comportements collectifs ?</td></tr>
          <tr><td>Autobiographique</td><td>Histoires personnelles avec conflit.</td><td>Je narre des anecdotes plus que des réflexions ?</td></tr>
          <tr><td>Sarcastique</td><td>Louange feinte, tranchant direct.</td><td>Mes chutes attaquent-elles ?</td></tr>
          <tr><td>Absurde</td><td>Premisses impossibles développées au sérieux.</td><td>Mes mondes ont-ils des règles brisées mais cohérentes ?</td></tr>
          <tr><td>Ironique</td><td>Double couche de sens pactisée avec le public.</td><td>Dis-je souvent le contraire de ce que je pense ?</td></tr>
          <tr><td>Narrative</td><td>Escalades, climaxes, retournements.</td><td>Mes pièces ont-elles une histoire plutôt qu’une liste de chutes ?</td></tr>
          <tr><td>Provocatrice</td><td>Avis impopulaires défendus au sérieux.</td><td>Je cherche-t-il la dissidence ?</td></tr>
          <tr><td>Philosophique</td><td>Grandes questions sur des petites choses.</td><td>Mes blagues finissent-elles en une thèse ?</td></tr>
          <tr><td>Autocritique</td><td>Moi comme cible principale.</td><td>Dans mes chutes, est-ce moi qui y perds ?</td></tr>
          <tr><td>Satirique</td><td>Cibles externes : systèmes, modes, pouvoirs.</td><td>J’attaque-t-il plus les institutions que moi ?</td></tr>
          <tr><td>Humour noir</td><td>Sujets sérieux traités avec légèreté contrôlée.</td><td>Mes sujets tabous réapparaissent-ils ?</td></tr>
        </tbody>
      </table></div>
      <p>Aucune tendance n’est supérieure. Un grand humoriste en combine souvent deux ou trois et rend claire laquelle est dominante. L’erreur de débutant opposée est de n’en avoir aucune : tout essayer sans approfondir rien.</p>` },
    { t: 'Le profil d’évolution (basé sur tes productions)', h: `
      <p>La section <a href="#/evolucion">Mon évolution</a> de cette application analyse tes propres pièces : quelles techniques tu utilises le plus, dans quels exercices tu obtiens les meilleurs scores, quelles catégories de créativité tu répètes. C’est un miroir statistique de ton écriture, pas un diagnostic de talent : <strong>les scores indiquent où consacrer du travail, ils ne valent pas ton humour</strong>.</p>
      <p>La règle d’atelier : si un trait apparaît dans 70 % de tes textes, c’est ta signature, pas ta manie. Cultive-le délibérément. S’il apparaît dans 100 %, c’est un plafond : casse-en un par semaine à dessein.</p>` }
  ],

  ejercicios: [
    { id: 'm07-tres', titulo: 'A · Le même sujet, trois styles',
      objetivo: 'Sentir dans la main la différence entre les tendances.',
      duracion: '20–25 min',
      consigna: `<p>Choisis un sujet à toi et écris un paragraphe en trois styles : observationnel, autobiographique et absurde. Garde le sujet intact ; change seulement la machine.</p>`,
      fields: [{ key: 'tema', label: 'Le sujet', ph: '' }, { key: 'tres', label: 'Les trois paragraphes', ph: 'Observationnel : …\nAutobiographique : …\nAbsurde : …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Sujet : les appels de spam.\nObservationnel : « Personne ne décroche plus le téléphone s’il ne reconnaît le numéro. Nous avons converti la sonnerie en filtre anti-spam humain ».\nAutobiographique : « J’ai répondu à un 900 par habitude. Je me suis retrouvé abonné à quelque chose. Je ne sais toujours pas à quoi ».\nAbsurde : « Il existe déjà des lignes téléphoniques avec forêt vierge : quelque part sonne un téléphone dans une cabane et personne n’a raccroché depuis 1998 ».' }],
      consejos: ['Écris vite les trois : l’objectif est de comparer, pas de polir.', 'Le style qui sort « tout seul » est probablement ton dominant.'],
      criterios: ['Les trois sont-ils reconnaissablement distincts ?', 'Lequel t’a le plus amusé à écrire ?'] },

    { id: 'm07-tecnicas', titulo: 'B · Les techniques qui sortent seules',
      objetivo: 'Détecter tes mécanismes dominants dans du matériel déjà écrit.',
      duracion: '15 min',
      consigna: `<p>Ouvre trois pièces récentes à toi (du carnet). Revise chaque chute et classe-la avec les mécanismes du module 03. Note le compte et les conclusions.</p>`,
      fields: [{ key: 'analisis', label: 'Analyse de trois pièces', ph: 'Pièce 1 : chutes et mécanismes…\nPièce 2 : …\nPièce 3 : …\nCompte : …\nConclusions : …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Pièce 1 (réfrigérateur) : 2 chutes → exagération, personification.\nPièce 2 (salle de sport) : 3 chutes → contradiction, autodérision, observation.\nCompte : dominent autodérision (4/9) et observation sociale (3/9).\nConclusion : mon registre naturel est confessionnel. Il manque du travail d’ironie.' }],
      consejos: ['Fais-le avec des pièces non polies : le style est dans ce que tu écris sans effort.', 'Les mécanismes absents sont ta liste d’entraînement du mois.'],
      criterios: ['As-tu classé au moins 8 chutes ?', 'Y a-t-il un mécanisme dominant clair ?'] },

    { id: 'm07-obsesiones', titulo: 'C · Analyser mes obsessions',
      objetivo: 'Trouver les sujets vers lesquels tu reviens toujours.',
      duracion: '10–15 min',
      consigna: `<p>Lis ta banque d’idées complète et note quels sujets, personnages ou situations se répètent. Ces schémas ne sont pas du hasard : c’est ton territoire. Énumère-les et choisis les cinq récurrents les plus forts.</p>`,
      fields: [{ key: 'patrones', label: 'Motifs détectés', ph: '', tall: true }, { key: 'top5', label: 'Mes cinq sujets récurrents', ph: '1. …\n2. …\n3. …\n4. …\n5. …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Schémas : des appareils qui se comportent mal, des réunions qui ne décident rien, des gens qui m’expliquent ma propre maison.\nTop 5 : la technologie domestique, la bureaucratie, le sport comme culte, la ponctualité, l’enthousiasme d’autrui mal dirigé.' }],
      consejos: ['Un sujet récurrent est un atout : il prophétise ton identité, pas ta limite.', 'S’il n’y a pas encore de schémas, reviens à cet exercice quand la banque aura grandi.'],
      criterios: ['Se base-t-elle sur du matériel réel à toi, pas sur ce que tu aimerais écrire ?', 'Les cinq sont-ils des aires distinctes, pas cinq versions d’une seule ?'] },

    { id: 'm07-manifiesto', titulo: 'D · Mon manifeste humoristique',
      objetivo: 'Déclarer par écrit de quoi tu ris, de quoi non, et pourquoi.',
      duracion: '20 min',
      consigna: `<p>Écris un manifeste de 8 à 12 phrases avec le format “Moi je ris de… / Moi je ne ris pas de… / Je crois que la comédie est…”. Sois radicalement honnête : le manifeste n’est pas de la publicité, c’est une boussole.</p>`,
      fields: [{ key: 'manifiesto', label: 'Le manifeste', ph: 'Je ris de…\nJe ne ris pas de…\nJe crois que la comédie est…', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Moi je ris de la solennité mal placée et des appareils avec une personnalité.\nMoi je ne ris pas des gens qui passent un vrai mauvais moment.\nJe crois que la comédie est la science de mesurer les choses avec la mauvaise unité.' }],
      consejos: ['Revisite le manifeste tous les six mois : s’il ne change pas, ou tu es très constant ou très paresseux.', 'Le “je ne ris pas de” est aussi important que le “je ris de” : définis tes limites.'],
      criterios: ['Pourrais-tu défendre chaque phrase dans un débat ?', 'Y en a-t-il au moins une qui te surprenne toi-même ?'] },

    { id: 'm07-rasgos', titulo: 'E · Traits qui se répètent dans mes textes',
      objetivo: 'Identifier des signatures de style : béquilles, structures et rythmes récurrents.',
      duracion: '15 min',
      consigna: `<p>Analyse quatre pièces à toi et cherche des signatures : des structures de phrase que tu répètes, des types de chute habituels, des sujets que tu ouvres toujours de la même façon. Note trois signatures que tu veux conserver et une que tu veux casser.</p>`,
      fields: [{ key: 'firmas', label: 'Signatures détectées', ph: '' }, { key: 'romper', label: 'Une signature que je veux briser', ph: '' }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Signatures : je commence les histoires par la fin ; je conclus avec des verbes administratifs (“officialiser”, “gérer”) ; j’utilise beaucoup de première personne du pluriel ironique.\nÀ casser : la béquille “et donc voilà”, qui est déjà un tic.' }],
      consejos: ['Les signatures sont un atout quand elles sont conscientes et un plafond quand elles sont aveugles.', 'Briser une signature est un exercice : fais-le exprès une fois par semaine.'],
      criterios: ['Les signatures sont-elles observables dans les textes, pas des suppositions ?', 'As-tu choisi quoi briser, avec un plan ?'] }
  ],

  resultado: 'Une auto-analyse de style : trois styles essayés sur un sujet, techniques dominantes détectées, cinq sujets récurrents, un manifeste personnel et un plan de signatures (conserver/casser). Refais-le chaque trimestre.'
}
);
