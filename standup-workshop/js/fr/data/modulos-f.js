/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 15, 16 y 17
   m15: ritmo y música del chiste (On Jokes, de Jimmy Carr,
   Amanda Baker y Abi Grant; Standup France).
   m16: voz, cuerpo y silencio (Standup France, nivel avanzado;
   complementa el módulo 09).
   m17: profesionalización (Manual de Stand Up II, de Kristof
   Micholt; Standup France).
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm15',
  slug: 'ritmo-chiste',
  num: '15',
  titulo: 'Le rythme de la blague : la musique de la parole',
  sub: 'Une blague est du sens et aussi de la musique : le sens surprend, la musique fait atterrir.',
  objetivo: 'Apprendre à traiter le texte comme une partition : décomposer la blague en composants séparables, reconnaître ses formes récurrentes, construire avec un rythme ternaire et couper chaque mot inutile jusqu’à ce que la chute tombe sur la pulsation.',
  comoUsarlo: 'Ce module se travaille À VOIX HAUTE. Toute écriture doit se lire avec un applaudissement, un pied ou un métronome en fond : si une phrase ne se dit pas bien, elle n’est pas bien écrite. Fais-le après les modules 04 et 08 : ici on raffine du matériel qui existe déjà.',
  secciones: [
    { t: 'La blague comme musique : le sens ne suffit pas', h: `
      <p>Les humoristes de blague à blague (one-liner) insistent sur quelque chose que la théorie classique traite peu : <strong>le matériel doit tenir dans la bouche</strong>. Une blague à la logique parfaite peut échouer parce que son rythme oblige à dire le mot-clé à un mauvais endroit, ou parce que la phrase finale est trop longue pour soutenir la tension. La comédie est un art de la parole, et la parole a une pulsation, un accent et une durée.</p>
      <p>Dans <em>On Jokes</em>, Jimmy Carr, Amanda Baker et Abi Grant proposent d’écrire en pensant à la pulsation : <strong>le mot-clé de la chute doit tomber sur le temps fort</strong>, ne pas se traîner sur une syllabe sans accent ni se perdre après trois mots de remplissage. Si la chute finit sur un mot faible, l’oreille de la salle reçoit la surprise en retard : le rire se coupe en deux.</p>
      <div class="inset"><strong>Test de bouche :</strong> lis ta chute et marque d’un coup de pied chaque temps. Le mot qui déclenche le rire tombe-t-il sur le coup ? Sinon, réordonne la phrase : presque toujours tu peux déplacer le mot-clé à la fin sans perdre la clarté.</div>
` },
    { t: 'Anatomie séparable : prémisse, angle, préparation, détour, chute, tag', h: `
      <p>L’anatomie classique (préparation, préparation du public, chute) peut être raffinée : chaque blague est une chaîne de pièces <strong>identifiables et substituables séparément</strong>. Le livre <em>On Jokes</em> la décompose ainsi :</p>
      <ul class="compact">
        <li><strong>Prémisse :</strong> le territoire et la tension (le sujet que la salle reconnaît).</li>
        <li><strong>Angle :</strong> ton regard particulier sur cette prémisse : ce qui la rend tienne et non générique.</li>
        <li><strong>Préparation (setup) :</strong> le récit qui installe les suppositions du public.</li>
        <li><strong>Détour (misdirect) :</strong> le pas où le public croit savoir où tu vas. C’est le levier de la blague.</li>
        <li><strong>Chute (punchline) :</strong> la révélation qui brise la supposition.</li>
        <li><strong>Tag :</strong> la chute secondaire qui réutilise la même supposition brisée.</li>
      </ul>
      <p>L’utilité pratique est chirurgicale : si une blague échoue, tu peux opérer <em>une seule pièce</em>. Une blague molle avec une bonne chute a besoin d’un meilleur détour, pas d’une nouvelle chute. Ce diagnostic par composants économise des heures de réécriture à l’aveugle.</p>
` },
    { t: 'Le catalogue des formes : des patrons qui fonctionnent déjà', h: `
      <p>Une partie du travail d’<em>On Jokes</em> est de cataloguer les formes récurrentes de la blague. Ce ne sont pas des formules magiques : ce sont des <strong>moules d’attente</strong> que le public connaît déjà à moitié, et les connaître te donne des options de construction :</p>
      <ul class="compact">
        <li><strong>Paraprosdokian :</strong> la phrase qui oblige à réinterpréter sa première moitié (« J’ai pris l’escalier : l’ascenseur était occupé à parler au téléphone… »).</li>
        <li><strong>Switcheroo :</strong> inverser les rôles d’une situation reconnaissable.</li>
        <li><strong>Comparaison absurde :</strong> comparer avec quelque chose qui partage un seul trait et écrase tous les autres.</li>
        <li><strong>Répétition et écho :</strong> réintroduire une phrase d’une histoire antérieure au pire moment possible.</li>
        <li><strong>Rant :</strong> l’escalade d’indignation au rythme croissant, avec une chute de reddition.</li>
        <li><strong>Blague longue (long-form) :</strong> une seule histoire avec plusieurs chutes internes et une chute qui recadre tout.</li>
      </ul>
      <p>Identifie sous quelle forme est écrite chacune de tes blagues : chaque forme échoue pour des raisons différentes et se répare de manière différente.</p>
` },
    { t: 'La règle de trois et le rythme ternaire', h: `
      <p>Le ternaire est le patron rythmique le plus stable de l’humour : <strong>deux éléments qui établissent un motif + un troisième qui le brise</strong>. Standup France l’appelle la « Règle des triples » et le « rythme ternaire » : la première instance installe, la deuxième confirme le motif, la troisième brise. La grâce ne vit pas dans le troisième élément en soi, mais dans la <em>confirmation</em> que font les deux premiers.</p>
      <p>Erreurs typiques du ternaire :</p>
      <ol class="compact">
        <li>Les trois éléments ont la même longueur : il n’y a pas de rythme, il y a une liste. Coupe le troisième à la moitié.</li>
        <li>Le motif n’est pas confirmé : si le deuxième élément est déjà bizarre, la rupture du troisième ne surprend pas.</li>
        <li>Le troisième est le plus long et le plus expliqué : la chute ternaire doit être la plus courte.</li>
      </ol>
` },
    { t: 'Économie de texte : chaque mot inutile affaiblit la blague', h: `
      <p>Le principe de Standup France est catégorique : <em>chaque mot inutile affaiblit la blague</em>. La chute est une caisse de résonance : chaque mot superflu avant le mot-clé amortit le coup. Le régime de la blague :</p>
      <ul class="compact">
        <li><strong>Élimine les connecteurs de départ :</strong> « bah », « alors », « c’est-à-dire », « un peu », « genre ». Le public n’en a pas besoin.</li>
        <li><strong>Réduis le contexte au minimum lisible :</strong> le public reconnaît la situation avec trois données, pas avec dix (voir module 03).</li>
        <li><strong>Termine la chute sur le mot-clé :</strong> rien après le mot qui déclenche le rire. Ni un « n’est-ce pas ? », ni un petit rire à toi.</li>
        <li><strong>Compte les mots de la chute :</strong> si elle en a plus de dix, il existe probablement une version à six.</li>
      </ul>
      <p>Le critère de Jimmy Carr est brutal et utile : si une blague ne fonctionne pas après trois essais au mic, on la coupe, que tu le veuilles ou non. L’économie est aussi éditoriale : ton temps de scène est fini et chaque minute doit être payée.</p>
` }
  ],
  ejercicios: [
    { id: 'm15-anatomia', titulo: 'A · Chirurgie par composants',
      objetivo: 'Décomposer trois blagues à toi en leurs six composants et opérer le composant faible de chacune.',
      duracion: '25–35 min',
      consigna: `<p>Choisis trois de tes blagues (ou de tes brouillons). Pour chacune, identifie-la dans le tableau : prémisse, angle, préparation, détour, chute et tag (si elle en a). Ensuite marque le composant <strong>le plus faible</strong> et écris deux variantes qui le renforcent SANS toucher les autres composants.</p>`,
      fields: [
        { key: 'c1', label: 'Blague 1 · composants et pièce faible', ph: 'Prémisse : … / Angle : … / Préparation : … / Détour : … / Chute : … / Tag : … → faible : …', tall: true },
        { key: 'v1', label: 'Blague 1 · deux variantes de la pièce faible', ph: '', tall: true },
        { key: 'c2', label: 'Blague 2 · composants et pièce faible', ph: '', tall: true },
        { key: 'v2', label: 'Blague 2 · deux variantes', ph: '', tall: true },
        { key: 'c3', label: 'Blague 3 · composants et pièce faible', ph: '', tall: true },
        { key: 'v3', label: 'Blague 3 · deux variantes', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Blague : « Mon thérapeute dit que je dois apprendre à lâcher prise. Je lui ai dit d’en parler avec sa facturation mensuelle. »\nPrémisse : la thérapie. Angle : le soupçon qu’elle ne finit jamais. Détour : le public attend une blague sur moi en train de lâcher prise. Chute : la facturation. Faible : le détour (on le devine). Variante : donner au public un faux indice que c’est moi qui m’améliorerai (« …mais avant je veux finir de me mettre à l’épreuve : voilà deux ans et une excuse par séance »).' }],
      consejos: ['Ne touche qu’un seul composant par variante : si tu en changes deux, tu ne sauras pas lequel a réparé (ou cassé) la blague.', 'Si le détour est faible, demande-toi quelle supposition alternative pourrait avoir le public à ce moment.'],
      criterios: ['Les six composants sont-ils identifiés dans chaque blague ?', 'Chaque variante modifie-t-elle seulement la pièce faible ?', 'Au moins une variante surpasse-t-elle l’original à voix haute ?'] },

    { id: 'm15-beat', titulo: 'B · Le mot sur la pulsation',
      objetivo: 'Réécrire des chutes pour que le mot-clé tombe sur le temps fort du rythme de la parole.',
      duracion: '15–20 min',
      consigna: `<p>Prends cinq chutes à toi. Pour chacune : 1) marque-la à voix haute en frappant la table sur chaque temps fort (ou utilise un métronome à 90–95 bpm, la pulsation conversationnelle) ; 2) identifie en quelle position reste le mot-clé ; 3) s’il ne tombe pas sur un temps fort ou n’est pas le dernier mot, réécris-la. Teste les deux versions à voix haute trois fois chacune.</p>`,
      fields: [
        { key: 'remates', label: 'Les cinq chutes (version originale)', ph: 'Une par ligne…', tall: true },
        { key: 'marcado', label: 'Où tombe le mot-clé (et ce qui échoue)', ph: 'Chute 1 : tombe sur syllabe faible…', tall: true },
        { key: 'nueva', label: 'Les cinq versions réécrites', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Original : « Et alors il m’a dit que la réunion était très importante… au point de l’annuler deux fois. »\nProblème : « annuler » tombe sur un temps faible et il reste trois mots après.\nRéécriture : « La réunion était si importante qu’ils l’ont annulée. Deux fois. » — le mot-clé (« deux fois ») est la fin de la pulsation.' }],
      consejos: ['La pulsation conversationnelle tourne autour de 90 bpm : plus vite, c’est un rant ; plus lent, c’est un documentaire.', 'Si tu as besoin de « deux fois » comme coup final, ne le dis pas avant : le numéro à la fin est le coup.'],
      criterios: ['Le mot-clé est-il le dernier mot de chaque chute réécrite ?', 'Chaque version réécrite est-elle plus courte que l’originale ?', 'As-tu lu chaque version trois fois à voix haute (pas seulement regardée) ?'] },

    { id: 'm15-tres', titulo: 'C · Fabrique de ternaires',
      objetivo: 'Construire cinq règles de trois correctes sur un même sujet, avec le troisième élément toujours plus court.',
      duracion: '10–15 min',
      consigna: `<p>Choisis un sujet à toi (un travail, un proche, un passe-temps). Écris cinq ternaires : les deux premiers éléments confirment un motif, le troisième le brise. Restrictions : le troisième élément doit être le plus court des trois, et les deux premiers doivent être ennuyeusement crédibles. Ensuite inverse : cherche un vieux ternaire raté à toi et diagnostique laquelle des trois erreurs structurelles il avait.</p>`,
      fields: [
        { key: 'tema', label: 'Le sujet choisi', ph: '' },
        { key: 'ternarios', label: 'Les cinq ternaires', ph: '1) …, …, y …', tall: true },
        { key: 'diagnostico', label: 'Un vieux ternaire raté et son diagnostic', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Sujet : ma salle de sport.\n« Dans ma salle de sport il y a trois types de gens : ceux qui s’entraînent, ceux qui se filment en s’entraînant, et moi, qui évalue la musique. »\nLes deux premiers confirment le motif (des gens qui font quelque chose), le troisième brise et est le plus court.' }],
      consejos: ['Écris dix ternaires pour en garder cinq : l’écart fait partie de l’exercice.', 'Si le troisième a besoin d’une explication, il ne brise pas : il interrompt.'],
      criterios: ['Le troisième élément est-il toujours le plus court ?', 'Les deux premiers confirment-ils le motif sans être encore drôles ?', 'Le diagnostic du vieux ternaire nomme-t-il une des trois erreurs structurelles ?'] },

    { id: 'm15-dieta', titulo: 'D · Le régime de la blague',
      objetivo: 'Réduire trois blagues d’au moins 30 % de mots sans perdre une seule donnée nécessaire.',
      duracion: '15–20 min',
      consigna: `<p>Choisis trois de tes blagues de plus de 40 mots. Compte les mots exacts et note le nombre. Coupe : connecteurs de départ, contexte superflu, mots après le mot-clé. Recompte. L’objectif : 30 % de mots en moins, zéro donnée nécessaire perdue. Enfin, lis les deux versions à voix haute avec un métronome et marque quelle version atterrit mieux.</p>`,
      fields: [
        { key: 'o1', label: 'Blague 1 · originale (avec comptage de mots)', ph: 'Original : XX mots…', tall: true },
        { key: 'r1', label: 'Blague 1 · raccourcie (avec comptage)', ph: '', tall: true },
        { key: 'o2', label: 'Blague 2 · originale et raccourcie', ph: '', tall: true },
        { key: 'o3', label: 'Blague 3 · originale et raccourcie', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Original (48 mots) : « L’autre jour, c’est-à-dire jeudi, je suis allé avec ma sœur dans un restaurant qu’on nous avait recommandé et il se trouve que… »\nRaccourci (29 mots) : « Nous sommes allés au restaurant recommandé. Le serveur nous a reconnus de la dernière critique que nous avons laissée. »' }],
      consejos: ['Compte les mots réels, pas à l’œil : le chiffre est ce qui t’oblige à décider.', 'Le contexte minimum lisible est de trois données : qui, où, quoi d’étrange s’est passé.'],
      criterios: ['As-tu atteint au moins 30 % de réduction sur les trois ?', 'Aucune donnée nécessaire n’a disparu ?', 'La version courte atterrit-elle mieux à voix haute ? Sinon, quelle donnée as-tu perdue ?'] }
  ],
  resultado: 'Trois blagues décomposées par composants avec leur pièce faible opérée, cinq chutes réécrites avec le mot-clé sur la pulsation, cinq ternaires corrects et trois blagues réduites de 30 %. Plus une habitude : lire toute nouvelle chute à voix haute avec pulsation avant de la donner pour écrite.'
},

{
  id: 'm16',
  slug: 'voz-cuerpo-silencio',
  num: '16',
  titulo: 'Voix, corps et silence : l’interprétation avancée',
  sub: 'Le débutant bouge pour remplir ; l’avancé bouge pour raconter. Ce module entraîne ce que la salle voit et entend avant de comprendre.',
  objetivo: 'Maîtriser les trois couches non verbales de l’interprétation : le corps qui raconte avant de parler, la voix comme instrument (rythme, tension, sincérité) et le silence comme réplique avec laquelle on dirige le rire différé et la chuta émotionnelle. Complète le module 09 : là, on introduit le texte ; ici, on polirait l’instrument.',
  comoUsarlo: 'Il te faut un téléphone avec enregistreur et un espace où faire du bruit. Chaque exercice alterne écriture et enregistrement vidéo ou audio : la règle est de ne rien juger avant de l’avoir vu enregistré. Travaille-le avec un bit qui fonctionne déjà : n’inaugure jamais une technique nouvelle avec du matériel nouveau.',
  secciones: [
    { t: 'Le corps comique : faire rire avant de parler', h: `
      <p>Standup France le formule comme un diagnostic : <strong>« l’humoriste débutant bouge pour remplir ; l’avancé bouge pour raconter »</strong>. Le mouvement nerveux (se peser d’un pied sur l’autre, gesticuler sans référence, parcourir la scène) dépense l’attention de la salle sans rien lui ajouter. Le mouvement narratif prend sa place : chaque déplacement ou geste ouvre un chapitre, situe une scène ou incarne un personnage.</p>
      <p>Outils du corps narratif :</p>
      <ul class="compact">
        <li><strong>Les trois points de la scène :</strong> attribue des zones (maison, travail, « et ici, je suis maintenant »). Revenir à une zone réactive la scène entière dans la mémoire de la salle.</li>
        <li><strong>Le corps du personnage :</strong> dans les act-outs, change l’axe des épaules ou le niveau du regard, pas seulement la voix. Le corps trahit le personnage avant l’imitation.</li>
        <li><strong>L’immobilité comme chute :</strong> se figer au moment de la chute concentre toute l’attention sur le mot. Le mouvement après la chute le défait.</li>
      </ul>
      <p>Le rire peut naître du corps même avant la première phrase : une posture absurde tenue avec sérieux installe une attente que la première phrase encaisse.</p>
` },
    { t: 'La voix comme arme cachée', h: `
      <p>La voix a quatre leviers et presque tous les débutants n’en utilisent qu’un (le volume) : <strong>rythme, musique, tension et sincérité</strong>.</p>
      <ul class="compact">
        <li><strong>Rythme :</strong> la vitesse à laquelle tu enchaînes les phrases. Changer de rythme marque les frontières de scène : rapide pour l’escalade, lent pour le détail qui compte.</li>
        <li><strong>Musique :</strong> la mélodie de tes phrases. Le même texte avec l’intonation d’une information tragique ou d’un spot de téléachat sont deux blagues distinctes.</li>
        <li><strong>Tension :</strong> la voix qui se serre communique un inconfort réel : c’est le moteur de l’humour d’inconfort. La voix détendue sur un sujet tendu crée la distance comique.</li>
        <li><strong>Sincérité :</strong> le registre de la conversation réelle. C’est la voix par défaut du monologue : si tout du long « tu fais de la comédie », la salle se repose quand tu arrêtes.</li>
      </ul>
      <p>L’outil de diagnostic le moins cher et le plus efficace : <strong>enregistre-toi en racontant une histoire simple</strong> (ce que tu as fait aujourd’hui) sans essayer d’être drôle. Écoute le résultat trois fois : une fois pour le rythme, une pour la mélodie, une pour la sincérité. Ta voix naturelle est une meilleure matière de travail que ta « voix de scène » : la scène se construit en s’en écartant à des moments précis, pas en vivant dans l’écart.</p>
` },
    { t: 'Gérer le silence : pause, respiration et rire différé', h: `
      <p>Le silence n’est pas l’absence de texte : c’est une réplique que tu diriges. Trois silences distincts, trois fonctions distinctes (le module 09 les présente ; ici on les entraîne) :</p>
      <ol class="compact">
        <li><strong>La pause d’installation :</strong> une seconde avant la prémisse. Elle donne à la salle le temps d’« entrer » et à toi le temps de respirer. Sa durée semble éternelle sur scène et est invisible pour la salle.</li>
        <li><strong>Le rire différé :</strong> la seconde de silence entre la chute et la compréhension. Certaines blagues ne fonctionnent pas si le public comprend trop vite : la chute arrive, la salle traite, et le rire explose un beat plus tard. Ne remplis pas ce silence : il fait partie de la blague.</li>
        <li><strong>Le silence de gestion :</strong> quand la salle rit, ne continue pas de parler. Plus il y a de rire, plus il faut de silence avant de continuer. Parler par-dessus le rire le coupe ; l’attendre le respecte et te donne le contrôle.</li>
      </ol>
      <p>La respiration est l’horloge de tout cela : la plupart des « otages du rythme » (parler vite, ne pas s’arrêter) sont un manque d’air planifié. Marque dans ton texte où respirer, comme tu marquerais où il y a une chute.</p>
` },
    { t: 'La chuta émotionnelle : finir en résonance', h: `
      <p>La chuta émotionnelle est la fin qui ne cherche pas le rire : elle cherche <strong>le silence chargé</strong>. Après la dernière chute, une phrase brève et vraie laisse la salle dans une émotion qui a un nom (tendresse, mélancolie, complicité), et cette émotion est ce qu’ils emportent à la maison. C’est ce qui sépare un bon set d’un bon spectacle.</p>
      <p>Règles de construction :</p>
      <ul class="compact">
        <li><strong>Dernière place, pas dernière blague :</strong> la phrase émotionnelle va après la chute la plus forte, pas à sa place. D’abord la décharge, ensuite la résonance.</li>
        <li><strong>Deux phrases maximum :</strong> à partir de la troisième, c’est déjà un discours. Une seule phrase vraie pèse plus.</li>
        <li><strong>Du même sujet que le set :</strong> la chuta émotionnelle recadre le matériel que la salle vient de faire rire, elle n’ouvre pas un sujet nouveau.</li>
        <li><strong>Sans rien demander :</strong> ce n’est pas une morale ni un applaudissement demandé. C’est une vérité dite au passage.</li>
      </ul>
` },
    { t: 'Le microphone, le pied et la scène', h: `
      <p>La logistique scénique à laquelle le cours de Pugliese et D’Agostino consacre une classe entière, parce que les désastres techniques coûtent plus de rires que les mauvaises blagues. Trois opérations, répétées avant d’en avoir besoin :</p>
      <ul class="compact">
        <li><strong>Sortir le micro du pied</strong> est le premier geste que voit la salle. Répète-le : une main ferme, sans regarder le micro, pendant que tu dis ta première phrase. Le geste maladroit se voit du dernier rang et communique du nervosisme.</li>
        <li><strong>La distance au micro :</strong> poing + poignet entre la grille et ta bouche. Plus près, ça sature ; plus loin, tu es obligé de crier et tu perds des nuances. Quand tu tournes la tête pour un act-out, tourne avec le micro : le volume du personnage ne doit pas dépendre de l’endroit où tu regardes.</li>
        <li><strong>Le pied et le câble :</strong> occupe ton espace dans les premières secondes (où est le pied, par où descend le câble). Le décider avant la première phrase libère la tête pour le texte ; le découvrir en plein bit produit des déplacements gênants et des blagues écrasées.</li>
      </ul>
      <p>Et la règle générale : chaque salle est différente (hauteur du micro, son, retours). Avant ton tour, regarde comment sonnent les autres et ajuste ta distance mentale. Demander au technicien ne retire jamais de professionnalisme (module 14 : étiquette du circuit).</p>
` },
    { t: 'Autofiction et quatrième mur : tu es le personnage', h: `
      <p>Le stand-up ne représente pas un personnage : <strong>il exhibe une version accentuée de toi</strong>. C’est l’autofiction : ta vie réelle, ordonnée avec un critère dramatique. De là sortent deux outils d’interprétation avancée :</p>
      <ul class="compact">
        <li><strong>Jouer l’attitude, pas l’émotion :</strong> ne « mets pas de la tristesse » : adopte l’attitude du personnage que tu es dans le bit (celui qui paie toujours, celui qui n’est pas au courant, l’expert de rien). L’attitude dirige le corps et la voix sans que tu aies à y penser.</li>
        <li><strong>Briser le quatrième mur avec intention :</strong> regarder le public de face, signaler sa propre blague, commenter la salle en direct. La rupture fonctionne quand elle est délibérée et rare : un clin d’œil par bit. Si tu brises le mur constamment, il n’y a plus de mur et donc plus de rupture.</li>
      </ul>
      <p>Et la règle qui ordonne tout : <strong>tu es déjà une incongruité</strong>. Ton corps, ta voix et ton sujet ne coïncident pas tout à fait (et c’est ça la grâce). L’interprétation ne consiste pas à le cacher : elle consiste à le diriger.</p>
` }
  ],

  ejercicios: [
    { id: 'm16-cuerpo', titulo: 'A · Les trois points de la scène',
      objetivo: 'Convertir un bit existant en bit d’entreprise : zones scéniques, corps de personnage et immobilité dans les chutes.',
      duracion: '30–40 min',
      consigna: `<p>Choisis un bit à toi avec au moins deux scènes. 1) Attribue une zone de la scène à chaque scène et répète les déplacements. 2) Dans chaque act-out, décide un changement physique (épaules, niveau du regard, mains), pas seulement de voix. 3) Fige une seconde à chaque chute. Enregistre-toi en vidéo une fois par semaine pendant trois semaines et compare le mouvement : compte combien de mouvements nerveux (sans fonction narrative) survivent.</p>`,
      fields: [
        { key: 'zonas', label: 'Bit choisi · zones scéniques attribuées', ph: 'Zone gauche : … / centre : … / droite : …', tall: true },
        { key: 'cuerpo', label: 'Changement physique de chaque act-out', ph: '', tall: true },
        { key: 'seguimiento', label: 'Semaine 1 / 2 / 3 · mouvements nerveux détectés', ph: 'Semaine 1 : … mouvements (lesquels)…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Bit : ma mère et le WhatsApp. Zone gauche : elle (épaules tombantes, téléphone à 20 cm du visage). Centre : moi narrateur. Droite : la salle familiale à Noël.\nAct-out : épaules tombantes + regard au sol avec le bras levé (l’émoji du rire qu’elle envoie en physique).' }],
      consejos: ['Si un mouvement n’ouvre pas la scène, ne situe pas un personnage et ne chute pas une blague, il est nerveux : élimine-le.', 'La caméra ne ment pas : regarde la vidéo une fois à vitesse normale et une fois en silence (tu ne verras que le corps).'],
      criterios: ['Chaque zone correspond-elle à une scène stable du bit ?', 'Chaque act-out a-t-il un changement physique défini par écrit ?', 'Les mouvements nerveux diminuent-ils entre la semaine 1 et la 3 ?'] },

    { id: 'm16-grabacion', titulo: 'B · L’histoire du jour, aux quatre leviers',
      objetivo: 'Diagnostiquer ta voix propre avec un enregistrement quotidien et contrôler les quatre leviers (rythme, musique, tension, sincérité).',
      duracion: '10–15 min par jour, 5 jours',
      consigna: `<p>Cinq jours d’affilée, enregistre-toi en racontant en 2 minutes l’histoire la plus simple possible de ta journée (sans essayer d’être drôle). Chaque jour, écoute l’enregistrement trois fois avec un seul levier par passe : rythme (où t’accélères-tu ?), musique (où ta mélodie contredit-elle le contenu ?), tension (où te serres-tu ?) et sincérité (où « fais-tu de la comédie » et arrêtes-tu de parler ?). Note la découverte du jour.</p>`,
      fields: [
        { key: 'd1', label: 'Jour 1 · rythme', ph: 'Qu’ai-je enregistré / où je m’accélère…', tall: true },
        { key: 'd2', label: 'Jour 2 · musique', ph: '', tall: true },
        { key: 'd3', label: 'Jour 3 · tension', ph: '', tall: true },
        { key: 'd4', label: 'Jour 4 · sincérité', ph: '', tall: true },
        { key: 'd5', label: 'Jour 5 · synthèse (ma voix par défaut)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Jour 4 (sincérité) : quand je raconte que j’ai mal dormi, je monte le ton et je souris dans l’enregistrement : je « représente la fatigue » au lieu de la dire. Avec la même phrase en registre plat, ça sonne vrai… et c’est plus drôle, parce que la fatigue réelle est déjà comique.' }],
      consejos: ['Pas de script : raconte de mémoire et au présent, comme tu le raconterais à un ami.', 'Garde les enregistrements : la comparaison du jour 1 avec le jour 5 est la preuve réelle de progrès.'],
      criterios: ['Cinq jours avec enregistrement et trois écoutes chacun ?', 'Chaque jour a-t-il une découverte concrète (avec la minute de l’enregistrement, si possible) ?', 'Le jour 5 définit-il ta voix par défaut en une phrase ?'] },

    { id: 'm16-silencios', titulo: 'C · Partition de silences',
      objetivo: 'Écrire sur le papier les pauses d’un bit : installation, rire différé et gestion du rire.',
      duracion: '20–30 min',
      consigna: `<p>Prends un bit qui fonctionne et transforme-le en partition : marque avec des barres verticales | chaque pause, écris son type (installation / différée / gestion) et sa durée estimée (1 s, 2 s, « jusqu’à ce que le rire redescende »). Marque aussi d’un symbole les endroits où tu respires. Répète la partition trois fois et ajuste : presque toujours les pauses écrites doivent être 50 % plus longues qu’il ne te semble naturel.</p>`,
      fields: [
        { key: 'partitura', label: 'Le bit avec sa partition', ph: 'Phrase | (installation, 1 s) phrase | phrase… (RIRE) [attendre] …', tall: true },
        { key: 'respiraciones', label: 'Marques de respiration', ph: '', tall: true },
        { key: 'ajustes', label: 'Qu’ai-je ajusté après répétition (et pourquoi)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '« Mon père m’a appris à nager | (installation, 1 s) en me jetant du bateau. | Ce fut tout le tutoriel. | (différée, 2 s) J’ai appris à nager | (gestion : jusqu’à ce que ça redescende) et à ne pas faire confiance à la pédagogie familiale. »\nRespiration marquée avant « J’ai appris », parce que la phrase finale a besoin d’air pour sortir lentement.' }],
      consejos: ['Le silence est une décision écrite, pas un accident de nerfs : s’il n’est pas dans la partition, il n’existe pas.', 'Si un rire différé ne fonctionne pas, ne le coupe pas : vérifie d’abord si la chute est arrivée trop vite.'],
      criterios: ['Les pauses ont-elles type et durée (pas seulement des barres) ?', 'Y a-t-il des respirations marquées avant les phrases longues ?', 'As-tu répété la partition trois fois et noté les ajustements ?'] },

    { id: 'm16-autoficcion', titulo: 'D · Autofiction et quatrième mur',
      objetivo: 'Définir l’attitude de ton personnage réel et écrire deux ruptures de quatrième mur avec intention.',
      duracion: '25–35 min',
      consigna: `<p>Choisis un bit à toi qui fonctionne déjà. D’abord, nomme ton attitude dominante dans ce bit (une seule : celui qui paie, celui qui n’est pas au courant, l’accidenté expert…) et ce que font ton corps et ta voix quand l’attitude commande (module 16 : corps et voix). Ensuite écris deux ruptures de quatrième mur avec lieu et heure exacts : ce que tu dis en regardant le public et à quelle minute du bit. Enregistre le bit avec les deux ruptures et décide si elles restent, se déplacent ou s’enlèvent.</p>`,
      fields: [
        { key: 'actitud', label: 'Mon attitude dominante dans le bit (et comment le corps et la voix la portent)', ph: '', tall: true },
        { key: 'roturas', label: 'Les deux ruptures de quatrième mur (ce que tu dis et à quelle minute)', ph: '', tall: true },
        { key: 'prueba', label: 'Résultat de l’enregistrement : elles restent, elles bougent ou elles s’enlèvent', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Bit : celui de la salle de sport et de la série de 3 visites.\nAttitude : l’élève modèle qui se vante du minimum. Corps : poitrine en avant, petits pas de victoire. Voix : annonces de supermarché.\nRuptures : 1) minute 0:40 — regard direct : « oui, cette série aussi va se terminer, tenez bon ». 2) minute 1:30 — signaler sa propre blague : « cette chute est avec moi à la salle de sport depuis trois ans ».\nTest : la 1 reste (la salle a ri avant la chute) ; la 2 s’enlève (elle annonçait le coup, elle le désactivait).' }],
      consejos: ['Une rupture par bit, deux maximum : la rareté est l’effet.', 'L’attitude doit sortir seule du corps : si tu dois la penser en scène, le bit n’est pas monté.'],
      criterios: ['L’attitude est-elle une seule et descriptible en un mot ou deux ?', 'Chaque rupture a-t-elle minute, phrase et verdict après l’enregistrement ?'] }
  ],

  resultado: 'Un bit transformé en bit d’entreprise avec zones scéniques et suivi de trois semaines, cinq enregistrements avec diagnostic par leviers et une définition de ta voix par défaut, et un bit avec partition de silences répétée. Plus une aptitude : distinguer mouvement narratif de mouvement nerveux, dans ta propre vidéo.'
},

{
  id: 'm17',
  slug: 'vivir-del-standup',
  num: '17',
  titulo: 'Vivre du stand-up : MC, événements et production',
  sub: 'De l’open mic gratuit au spectacle personnel : la seconde moitié du métier ne s’écrit pas, elle se gère.',
  objetivo: 'Apprendre la partie professionnelle qu’aucun module antérieur ne couvre : présenter des spectacles comme MC, improviser avec le public en sécurité, adapter le matériel aux événements sociaux et d’entreprise, et produire ton propre unipersonal avec budget et contrats.',
  comoUsarlo: 'Ce module se travaille quand tu as déjà 15 minutes qui fonctionnent régulièrement (modules 10 et 14). Ne le devance pas : la scène professionnelle récompense la patience et punit le matériel à moitié cuit. Les exercices produisent des documents réutilisables : garde-les dans le carnet.',
  secciones: [
    { t: 'La carte professionnelle : du mic à la paye', h: `
      <p>Le circuit a une progression relativement stable, et la connaître évite deux erreurs symétriques : sauter des étapes et rester bloqué dans une. Kristof Micholt, dans le <em>Manual de Stand Up II</em>, l’organise en niveaux :</p>
      <ol class="compact">
        <li><strong>Open mic :</strong> sans paye. Ton seul objectif est du temps de scène et du matériel vérifié (module 14).</li>
        <li><strong>Invité de 5–10 minutes :</strong> petite paye ou frais. La salle n’est plus composée d’humoristes : ton matériel doit fonctionner pour un public général.</li>
        <li><strong>Spot de 15–20 minutes :</strong> paye régulière. Ici compte la fiabilité : l’organisateur achète ta capacité de tenir 20 minutes sans chute.</li>
        <li><strong>MC résident :</strong> travail stable. Tu ne brilles pas : tu fais briller (section suivante).</li>
        <li><strong>Unipersonal personnel :</strong> un spectacle d’une heure que tu produis, vends et soutiens (dernière section).</li>
      </ol>
      <p>La règle pratique de Micholt : ne monte pas de niveau avec du matériel nouveau, monte avec du matériel vérifié. Chaque niveau exige moins d’expérimentation et plus de constance.</p>
` },
    { t: 'Le MC : faire briller, ne pas briller', h: `
      <p>Le rôle de maître de cérémonie est l’emploi le plus courant du stand-up professionnel et le plus mal compris. Standup France le résume : <strong>« le MC n’est pas là pour briller, il est là pour faire briller »</strong>. Ta matière première n’est pas tes blagues : ce sont les transitions, l’énergie de la salle et l’entrée de chaque humoriste.</p>
      <ul class="compact">
        <li><strong>L’introduction :</strong> ne lis jamais le CV. Une phrase qui situe l’humoriste et une qui crée l’attente (« ce qu’il va raconter lui est vraiment arrivé, et il le sait »). Demande à chaque humoriste comment il veut être présenté.</li>
        <li><strong>La récupération de la salle :</strong> après chaque passage, un geste bref de gratitude qui rende l’énergie au public avant le nom suivant.</li>
        <li><strong>Le matériel propre du MC :</strong> blagues courtes de contexte (la salle, l’ordre, la soirée), jamais ton matériel le plus personnel ni ton set le plus sombre. Le MC est la voix de la soirée, pas celle de son catalogue.</li>
        <li><strong>La gestion du retard et du désastre :</strong> le MC absorbe les imprévus (micro cassé, humoriste qui n’arrive pas) pour que le spectacle paraisse conçu ainsi.</li>
      </ul>
` },
    { t: 'Improviser avec le public : interaction sûre', h: `
      <p>Dans les spectacles professionnels, l’interaction avec le public est une partie programmée du spectacle, pas un accident. Micholt lui consacre un bloc entier. Les règles de sécurité :</p>
      <ul class="compact">
        <li><strong>Questions à réponse courte :</strong> « quel est ton métier ? » est un puits ; « travail ou études ? » est une pièce. Plus la réponse attendue est courte, plus tu gardes le contrôle.</li>
        <li><strong>Ne jamais relancer sur le même détail :</strong> si le spectateur dit quelque chose de drôle, la blague est à lui et la tâche à toi : tu récupères et tu reviens au spectacle avec une phrase-pont.</li>
        <li><strong>La cible toujours disponible :</strong> l’interaction se fait avec quelqu’un venu à un spectacle : il peut jouer. Mais si une réponse révèle un inconfort réel, clos avec générosité et change de cible.</li>
        <li><strong>Plan B écrit :</strong> pour chaque question que tu poses, aie une réaction préparée aux trois réponses possibles : la drôle, l’ennuyeuse et l’hostile. Sans plan B, l’interaction est un pari ; avec plan B, c’est du matériel.</li>
      </ul>
      <p>L’erreur du débutant est de croire que l’interaction, c’est « ne pas avoir de matériel préparé ». C’est le contraire : c’est avoir tout préparé sauf la réponse du spectateur.</p>
` },
    { t: 'Événements sociaux et d’entreprise : adapter le matériel', h: `
      <p>Les événements (mariages, dîners d’entreprise, congrès) paient mieux et exigent plus d’adaptation. Le matériel ne se change pas : il s’habille. Protocole d’adaptation :</p>
      <ol class="compact">
        <li><strong>Inventaire préalable :</strong> demande qui engage, qui ils sont et ce qu’il ne faut PAS toucher. Une blague qui fonctionne dans un club peut coûter un contrat dans une entreprise ; l’organisateur te le dira si tu poses la question, et ne te le pardonnera pas sinon.</li>
        <li><strong>La cible de l’événement :</strong> lors d’un mariage, ris des mariés (avec tendresse et depuis le privilège d’avoir été invité), de toi-même et de l’institution du mariage. Jamais d’un invité qui n’a pas demandé le protagonisme.</li>
        <li><strong>La version propre de la blague :</strong> presque tout ton matériel a une version sans gros mots qui conserve le mécanisme. Répète-la séparément : ce n’est pas ton set normal en parlant bas.</li>
        <li><strong>La sortie par la droite :</strong> clos les événements avec la chute la plus sûre de ton catalogue, pas avec la plus courageuse. Le souvenir de l’événement, c’est la dernière minute.</li>
      </ol>
` },
    { t: 'Produire ton unipersonal : salle, budget et contrats', h: `
      <p>L’unipersonal est le premier produit que tu vends comme marque complète : une heure, un titre, une salle. Micholt et les guides de négociation de Standup France convergent sur l’ordre des décisions :</p>
      <ul class="compact">
        <li><strong>Le matériel d’abord :</strong> une heure vérifiée (module 10) avant toute location. Un spectacle personnel avec 35 minutes réelles est une dette envers le public.</li>
        <li><strong>La salle à l’envers :</strong> choisis la salle pour une capacité que tu peux remplir, pas pour son prestige. 40 spectateurs dans une salle de 40 est un succès ; 40 dans une de 200 est une image d’échec avec fauteuils.</li>
        <li><strong>Le budget honnête :</strong> location, technicien, promotion, cachets des invités. Soustraire avant de fixer le prix de l’entrée. Le décor d’un unipersonal à perte est le même, mais la carrière est plus courte.</li>
        <li><strong>Le contrat par écrit :</strong> avec les salles et avec les producteurs : date, durée, cachet, qui apporte quoi (son, billetterie, promotion) et ce qui se passe en cas d’annulation. Standup France insiste : la négociation des cachets s’apprend par écrit, pas par confiance. Ce qui n’est pas dans le contrat est une conversation, et les conversations s’oublient.</li>
        <li><strong>Le titre comme promesse :</strong> le titre du spectacle promet une expérience. « Une heure sur [ton sujet] et pourquoi je n’ai pas pu m’en détacher » vend mieux que ton nom (qui n’est pas encore la marque).</li>
      </ul>
` }
  ],
  ejercicios: [
    { id: 'm17-mc', titulo: 'A · Le kit du MC',
      objetivo: 'Préparer un kit de présentation et de transitions réutilisable pour présenter un spectacle réel ou simulé.',
      duracion: '30–40 min',
      consigna: `<p>Imagine un spectacle avec cinq humoristes fictifs (ou réels, si tu vas en présenter un). Pour chacun écris : l’introduction de deux phrases (situer + créer l’attente) et la transition de sortie après son passage. Ajoute trois blagues de contexte générique (la salle, la soirée, l’ordre) et deux protocoles de désastre écrits (micro cassé, trou de cinq minutes par absence). Lis tout le kit à voix haute en chronométrant : il ne doit pas dépasser 4 minutes.</p>`,
      fields: [
        { key: 'intros', label: 'Les cinq introductions', ph: 'Humoriste 1 : … / Humoriste 2 : …', tall: true },
        { key: 'transiciones', label: 'Les cinq transitions de sortie', ph: '', tall: true },
        { key: 'contexto', label: 'Trois blagues de contexte', ph: '', tall: true },
        { key: 'desastres', label: 'Deux protocoles de désastre', ph: 'Si le micro casse : …', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Introduction : « Le prochain a juré que tout ce qu’il va raconter est vrai, et son avocat lui a demandé de préciser que non. » Transition de sortie : « [Prénom] ! Vous savez maintenant pourquoi on l’appelle le serrurier : il emporte la clé de tout. »' }],
      consejos: ['L’introduction ne raconte jamais la blague de l’autre : elle situe, elle ne résume pas.', 'Chronomètre tout le kit : le MC qui occupe 8 minutes vole le spectacle.'],
      criterios: ['Chaque introduction a-t-elle deux phrases (situer + attente) et ne résume pas le matériel ?', 'Les protocoles de désastre sont-ils opérationnels (phrases exactes, pas des intentions) ?', 'Tout le kit tient-il en 4 minutes ?'] },

    { id: 'm17-publico', titulo: 'B · Interaction avec plan B',
      objetivo: 'Concevoir un protocole d’interaction complet : questions, réponses préparées et sorties.',
      duracion: '20–30 min',
      consigna: `<p>Choisis trois questions d’interaction à réponse courte. Pour chacune, écris le plan B triple : ta réaction si la réponse est drôle (tu récupères et tu reviens), si elle est ennuyeuse (deuxième question de sauvetage) et si elle est hostile (sortie avec générosité). Ensuite entraîne-toi avec un être humain réel (famille, ami) qui répond au hasard, et note quelle version du plan B tu as utilisée et si elle a fonctionné.</p>`,
      fields: [
        { key: 'p1', label: 'Question 1 · plan B triple', ph: 'Drôle : … / Ennuyeuse : … / Hostile : …', tall: true },
        { key: 'p2', label: 'Question 2 · plan B triple', ph: '', tall: true },
        { key: 'p3', label: 'Question 3 · plan B triple', ph: '', tall: true },
        { key: 'practica', label: 'Pratique réelle · ce que tu as utilisé et ce qui a fonctionné', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Question : « depuis combien d’années êtes-vous mariés ? »\nDrôle (« trop ») : « Cette réponse, le spectateur précédent l’a prépayée. [Retour au spectacle] ».\nEnnuyeuse (« cinq ») : « Cinq ? Et le sixième sentiment, celui de l’Hypothèque, il va bien ? » (sauvetage).\nHostile (« pourquoi tu t’en soucies ») : « Parce que je suis le seul de la salle qui ne peut pas consulter son portable. Un applaudissement pour le couple courageux. » (sortie).' }],
      consejos: ['La sortie hostile récompense le spectateur, ne te venge pas : la salle se souvient de comment tu as laissé les gens.', 'Entraîne-toi avec quelqu’un qui ne connaît pas tes plans : l’utilité du plan B se mesure avec des réponses réelles.'],
      criterios: ['Les trois questions attendent-elles une réponse courte ?', 'Chaque plan B a-t-il les trois variantes par écrit (des phrases, pas des idées) ?', 'La pratique réelle est-elle notée avec résultat ?'] },

    { id: 'm17-evento', titulo: 'C · La version de l’événement',
      objetivo: 'Adapter trois blagues du catalogue à un événement concret sans les vider de leur drôlerie.',
      duracion: '25–35 min',
      consigna: `<p>Choisis un événement type (mariage, dîner d’entreprise, anniversaire des 50 ans). Écris l’inventaire préalable (qui engage, qui ils sont, ce qu’on ne touche pas). Ensuite choisis trois de tes blagues et produis pour chacune : la version propre (même mécanique, registre adaptable), la connexion locale (un détail de l’événement qui l’ancre à la salle) et la décision de cible (de qui je ris et pourquoi il est en scène). Clos avec la « sortie par la droite » : quelle chute de ton catalogue ferme l’événement.</p>`,
      fields: [
        { key: 'inventario', label: 'Inventaire préalable de l’événement', ph: 'Contractant : … / Public : … / On ne touche pas : …', tall: true },
        { key: 'adaptaciones', label: 'Les trois blagues adaptées', ph: 'Blague 1 : version propre / connexion locale / cible…', tall: true },
        { key: 'salida', label: 'La sortie par la droite', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Événement : dîner d’entreprise d’un cabinet comptable.\nBlague originale : sur la déclaration de revenus et la peur ancestrale du fisc.\nVersion propre : sans le gros mot de la fin (le mécanisme est la résignation, pas le mot).\nConnexion locale : « je travaille dans le seul secteur où dire “c’est pour toi, pas pour moi” est une stratégie fiscale ».\nCible : le fisc (le pouvoir) et moi-même (impliqué). Jamais le patron qui a engagé.' }],
      consejos: ['La version propre s’écrit complète et se répète seule : ce n’est pas ton set normal avec un filtre en direct.', 'Si une blague a besoin de l’inventaire pour décider si on peut la raconter, c’est une candidate à ne pas être racontée.'],
      criterios: ['L’inventaire préalable nomme-t-il au moins deux sujets interdits réels ?', 'Chaque adaptation conserve-t-elle le mécanisme (elle ne change pas seulement des mots) ?', 'La cible de chaque blague est-elle justifiée en une phrase ?'] },

    { id: 'm17-produccion', titulo: 'D · Le dossier de ton unipersonal',
      objetivo: 'Produire le document de planification complet d’un spectacle d’une heure : matériel, salle, budget, titre et contrat.',
      duracion: '45–60 min',
      consigna: `<p>Écris le dossier de ton premier (ou prochain) unipersonal : 1) l’inventaire honnête du matériel vérifié que tu as (minutes réelles, pas minutes avec de la chance) et ce qui manque ; 2) la salle : capacité réaliste que tu peux remplir et son coût de location ; 3) le budget avec lignes (location, technicien, promotion, invités) et le prix d’entrée qui le couvre avec 60 % de remplissage ; 4) trois titres candidats avec la promesse de chacun ; 5) les cinq points que ton contrat avec la salle doit fixer (date, durée, cachet, apports, annulation).</p>`,
      fields: [
        { key: 'material', label: 'Inventaire de matériel vérifié (et manquant)', ph: 'Vérifiées : XX min / Manque : XX min sur…', tall: true },
        { key: 'sala', label: 'La salle et sa capacité réaliste', ph: '', tall: true },
        { key: 'presupuesto', label: 'Budget et prix d’entrée', ph: '', tall: true },
        { key: 'titulos', label: 'Trois titres avec leur promesse', ph: '', tall: true },
        { key: 'contrato', label: 'Les cinq points du contrat', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Matériel : 34 min vérifiées (bits m04, m05) + 12 min en essais = il manque une heure ; plan : 2 mois de mics à 4 par semaine.\nSalle : 45 sièges, 120 €/nuit.\nBudget : 120 location + 60 technicien + 80 promotion = 260 € → entrée à 10 € avec 60 % de remplissage couvre et laisse une marge pour les invités.' }],
      consejos: ['Le budget se fait avant l’enthousiasme, pas après : c’est ce qui sépare un spectacle d’un caprice.', 'Refais le dossier tous les trois mois : le matériel grandit et la salle correcte change avec lui.'],
      criterios: ['L’inventaire distingue-t-il les minutes vérifiées des minutes en essais ?', 'Le prix d’entrée couvre-t-il le budget avec 60 % de remplissage (un chiffre, pas un espoir) ?', 'Les cinq points du contrat sont-ils dans une liste fermée et signable ?'] },

    { id: 'm17-pitch', titulo: 'E · Le pitch de ton humour',
      objetivo: 'Résumer ton humour en trois formats (exercices « résumer son spectacle », « résumez votre humour » et « le pitch version twitter » de Standup France) : une phrase, 30 secondes et un tuit.',
      duracion: '15–20 min',
      consigna: `<p>Le pitch ne vend pas le spectacle : il oriente celui qui écoute (un producteur, une émission, une salle) sur ce qu’il va voir. Écris ton humour en trois formats. 1) La phrase (une ligne, sans noms d’humoristes étrangers) : « Je fais du stand-up sur… avec un regard… ». 2) Les 30 secondes (40–60 mots) : quels sujets, quelle attitude, ce que le spectateur emporte. 3) Le tuit (280 caractères) : la version avec une de tes blagues dedans, pas une description de blagues. Épreuve du feu : dis-le à quelqu’un qui ne t’a jamais vu et demande-lui de résumer ce que fait ton humour ; si son résumé ressemble au tien, ça fonctionne.</p>`,
      fields: [
        { key: 'frase', label: 'La phrase (une ligne)', ph: 'Je fais du stand-up sur… avec un regard…', tall: true },
        { key: 'treinta', label: 'Les 30 secondes (40–60 mots)', ph: '', tall: true },
        { key: 'tuit', label: 'Le tuit (280 caractères, avec une blague dedans)', ph: '', tall: true },
        { key: 'prueba', label: 'Le test : ce qu’a répondu quelqu’un qui ne t’a pas vu', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Phrase : « Je fais du stand-up sur la bureaucratie émotionnelle : tout ce qu’on gère mal, avec procès-verbal signé ».\n30 secondes : « Je raconte ma vie comme si c’était une démarche administrative : le déménagement avec procès-verbal, le deuil avec formulaire, la famille avec commission mixte. De l’humour de gestion : maladroit, documenté et avec incidents. Tu sors en pensant que ton désordre domestique, au moins, n’a pas de dossier ».\nTuit : « Ma salle de sport me fait payer pour ne pas y aller. C’est le seul endroit où mon inactivité génère des factures. La mairie essaie, mais le paperasse ne sort pas encore. Stand-up sur la bureaucratie émotionnelle, vendredi, 19:00 ».\nTest : il a répondu « celui des papiers et des émotions » — le noyau a tenu.' }],
      consejos: ['Interdit de citer d’autres humoristes dans le pitch (« c’est comme X mais… ») : décris TON territoire, pas une comparaison de marché.', 'Les trois formats doivent dire la même chose avec des longueurs différentes : si le tuit contredit la phrase, le pitch est cassé.'],
      criterios: ['Les trois formats sont-ils cohérents entre eux ?', 'Le tuit contient-il une vraie blague, pas une description ?', 'Le test avec des tiers confirme-t-il que le noyau arrive ?'] }
  ],
  resultado: 'Un kit de MC complet et chronométré, un protocole d’interaction avec plan B testé avec des personnes réelles, trois blagues adaptées à un événement avec cible justifiée, le dossier complet d’un unipersonal (matériel, salle, budget, titre et contrat) et le pitch de ton humour en trois formats. Plus un changement de critère : le niveau professionnel se monte avec du matériel vérifié, pas avec du matériel nouveau.'
}
);
