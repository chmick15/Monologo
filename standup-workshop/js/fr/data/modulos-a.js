/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 01 y 02
   Contenido original inspirado en los enfoques de Judy Carter,
   Greg Dean, Gene Perret y Steve Kaplan (ver bibliografía).
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm01',
  slug: 'materia-prima',
  num: '01',
  titulo: 'Matière première : trouver des sujets',
  sub: 'La comédie ne naît pas sur le plateau : elle naît dans ta vie quotidienne.',
  objetivo: 'Apprendre à trouver du matériau comique dans ta propre vie et à construire une bibliothèque initiale d’idées avec du potentiel de développement.',
  comoUsarlo: 'Lis les sections dans l’ordre et fais les exercices en y arrivant. N’essaie pas encore d’écrire des blagues : ce module consiste à accumuler de la matière, pas à la polir. Une bonne future blague commence presque toujours comme une note moche écrite aujourd’hui.',

  secciones: [
    { t: 'Ce qui constitue un matériau comique', h: `
      <p>Un matériau comique n’est pas « un truc drôle qui m’est arrivé ». C’est n’importe quel domaine de ton expérience sur lequel <strong>tu as une réaction personnelle</strong> : ça te sort de tes gonds, ça te gêne, ça t’obsède, ça te fait peur, ça te semble injuste ou absurde. Le sel n’est pas dans le fait en soi, mais dans <em>ta relation</em> au fait.</p>
      <p>Un malentendu à l’aéroport n’est pas un matériau comique. Un malentendu à l’aéroport <strong>sur ce que signifie pour toi voyager avec quelqu’un qui se prend pour un expert des aéroports</strong> : ça, c’est déjà de la matière première.</p>
      <div class="inset"><strong>Règle pratique :</strong> si tu peux le raconter sans passion (« il m’est arrivé X et voilà »), ce n’est probablement pas du matériau. Si en le racontant tu t’agaces, tu ris, tu te défends ou tu te justifies, il y a quelque chose. L’émotion est le détecteur.</div>` },
    { t: 'Sujet, observation, avis, premisse et blague', h: `
      <p>Ce sont cinq niveaux distincts et il vaut mieux ne pas les mélanger :</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Niveau</th><th>Ce que c’est</th><th>Exemple</th></tr></thead>
        <tbody>
          <tr><td><strong>Sujet</strong></td><td>Le domaine général dont tu parles.</td><td>« Les groupes de famille sur WhatsApp »</td></tr>
          <tr><td><strong>Observation</strong></td><td>Un fait précis que tu as remarqué.</td><td>« Ma tante transfère des chaînes de bons jours avec des roses animées »</td></tr>
          <tr><td><strong>Avis</strong></td><td>Ce que toi tu penses de ce fait.</td><td>« Transférer des roses, c’est du bonjour à budget émotionnel minimum : ça ne prouve pas de l’affection, ça prouve zéro effort »</td></tr>
          <tr><td><strong>Premisse</strong></td><td>L’avis énoncé comme une phrase à tension : quelque chose que le public peut contester.</td><td>« Dans ma famille, l’affection se mesure en mégas »</td></tr>
          <tr><td><strong>Blague</strong></td><td>La construction technique qui transforme la premisse en surprise : préparation + chute (et étiquettes).</td><td>« Ma grand-mère m’envoie un cœur animé chaque matin. C’est sa façon de dire “tu es toujours célibataire”. »</td></tr>
        </tbody>
      </table></div>
      <p>Beaucoup de gens essaient d’écrire des blagues directement depuis le sujet. Le saut de qualité consiste à passer par l’avis et la premisse : sans un point de vue, tu n’as qu’un compte rendu de ta semaine.</p>` },
    { t: 'Le personnel qui devient universel', h: `
      <p>Une erreur de débutant est de croire que les expériences personnelles sont « peu intéressantes parce qu’elles ne m’arrivent qu’à moi ». Au contraire : plus le détail est spécifique, plus il est reconnaissable pour les autres. Personne n’épouse ton beau-frère exact, mais tout le monde a un beau-frère.</p>
      <p>Le mécanisme est : <strong>toi tu racontes le concret ; le public complète avec le sien</strong>. Si tu dis « ma mère », chaque personne du public a une mère et tes phrases activent la sienne. Si tu dis « les mères en général », personne ne voit personne.</p>
      <p>Ceci se relie au principe que Judy Carter développe dans son travail sur la recherche de matériau dans sa propre vie : tes plus grandes frustrations et obsessions contiennent souvent ton meilleur matériau, précisément parce qu’elles t’importent vraiment. (Voir la <a href="#/bibliografia">bibliographie</a>.)</p>` },
    { t: 'De la frustration à l’idée', h: `
      <p>Les frustrations sont des mines d’or parce qu’elles incluent, gratuitement, trois choses : un ennemi (la situation), une émotion (l’énervement) et un objectif (ce que tu veux qui arrive et qui n’arrive pas).</p>
      <ol class="compact">
        <li>Nomme la frustration de façon concrète (« l’appareil de la cuisine qui bippe quand il a fini, pas quand il brûle »).</li>
        <li>Formule ce que tu attendais (« bipper = prévenir, pas fêter »).</li>
        <li>Demande-toi : qui conçoit ces choses ? qui d’autre vit ça ? qu’est-ce que je ferais si j’étais le maître du monde ?</li>
        <li>Cherche la question qui fait rire : « quelle espèce de personne… ? » et « quelle espèce de monde est celui dans lequel… ? ».</li>
      </ol>
      <p class="help">Note : ne cherche pas encore la chute. Cherche la tension. Les chutes arrivent toutes seules quand la tension est bien plantée (module 04).</p>` },
    { t: 'Les contradictions personnelles', h: `
      <p>Une contradiction est la distance entre ce que tu projettes et ce que tu fais. C’est un matériau comique de premier ordre parce que l’humour vit de la tension entre deux vérités incompatibles.</p>
      <div class="example"><span class="ex-label">Exemple développé (original de ce cours)</span>Image : je me présente comme une personne minimaliste, sans attachements.
Réalité : j’ai une boîte de câbles « au cas où » qui a déménagé avec moi dans trois appartements.

Angle : l’austérité comme religion que je pratique avec fanatisme... sauf quand il faut la pratiquer.</div>
      <p>L’exercice « A · Inventaire d’expériences » plus bas inclut la recherche de contradictions ; le module 06 (personnage scénique) les exploitera à fond.</p>` },
    { t: 'Le détail spécifique', h: `
      <p>« Je suis allé dans un mauvais restaurant » ne vaut rien. « J’ai commandé un risotto qui est arrivé dans la même assiette creuse que le client précédent avait utilisée pour la soupe, et le serveur le savait » commence à valoir quelque chose. Le détail spécifique fait trois travaux : il crée l’image, donne de l’autorité (il semble vrai parce que personne n’invente ça) et remet au public le matériau visuel dont il rit.</p>
      <p>Gene Perret insiste sur l’idée générative : l’écriture de comédie est, avant tout, une production massive de matériau. Écris beaucoup, trie ensuite. (Voir la bibliographie.)</p>` },
    { t: 'Où chercher : souvenirs, gênes, peurs et obsessions', h: `
      <ul class="compact">
        <li><strong>Gênes :</strong> les moments que tu ne racontes jamais sont, statistiquement, ceux qui produisent le plus de rires quand enfin tu les racontes. Le public s’identifie à celui qui tombe, pas à celui qui gagne.</li>
        <li><strong>Peurs :</strong> une peur avouée avec honnêteté crée une complicité immédiate. En plus, les peurs viennent avec leur propre logique absurde : du matériau garanti.</li>
        <li><strong>Obsessions :</strong> ce à quoi tu penses plus que de raisonnable. Si toi tu t’obsèdes avec quelque chose, tu peux emmener le public à s’obséder avec toi.</li>
        <li><strong>Souvenirs d’enfance et d’adolescence :</strong> ils fonctionnent parce que tout le public est passé par là, mais toi tu as les détails exacts.</li>
        <li><strong>Gens que tu connais :</strong> le clown du bureau, le parent qui dit toujours la même chose. Attention : change les noms, mélange les traits et protège-toi. L’objectif n’est de juger personne, c’est de peindre des schémas.</li>
      </ul>` },
    { t: 'Le raye : la blessure qui devient du matériau', h: `
      <p>L’humoriste colombien Gonzalo Valderrama, dans <em>Del Raye a la Rutina</em>, donne un nom à la matière première la plus honnête du stand-up : <strong>le raye</strong>. Un raye est la fissure que laissent dans la tête les douleurs du quotidien — la colère, le désamour, l’oubli, la frustration non résolue — cette chose qui continue de te tourner autour des mois après et que tu ne peux plus raconter à un dîner parce qu’« elle est toujours vivante » (voir la bibliographie).</p>
      <p>La thèse de Valderrama inverse l’ordre habituel de l’atelier : tu ne cherches pas d’abord du matériau dans ta vie ; <strong>tu commences par ce qui te fait mal</strong>, parce que le raye réunit les trois conditions du meilleur matériau : il t’obsède (tu auras de nouvelles versions pendant des années), il t’importe vraiment (la salle le remarque) et il a un point de vue naturel (personne n’est neutre face à son propre raye). Le spectacle, dans ce cadre, ce n’est pas « raconter une blague sur quelque chose » : c’est <strong>transformer le raye en quelque chose que tu peux tenir, regarder et conclure</strong> — la comédie comme manière de parler à travers ses démons intérieurs plutôt que de parler d’eux.</p>
      <div class="inset"><strong>Différence avec la plainte :</strong> le raye raconté comme une plainte demande la permission à la salle (« ce n’est pas moi, c’est lui ») ; le raye transformé en spectacle en assume la responsabilité (« il m’arrive ceci, voici comment je réagis, c’est si absurde que ça »). La plainte cherche des alliés ; le spectacle, de la complicité. Le même contenu, deux relations différentes au public.</div>` },
    { t: 'Ta routine quotidienne : le plan de 5, 10 et 15 minutes', h: `
      <p>La matière première ne se trouve pas : elle se <strong>visite</strong>. Un plan quotidien bref fait plus pour ton inventaire qu’une après-midi d’inspiration par mois, parce que l’humour est un muscle du regard, pas du talent. Le schéma classique des carnets d’humour (voir la bibliographie : exercices quotidiens pour développer l’humour) s’adapte ainsi :</p>
      <ul class="compact">
        <li><strong>5 minutes (niveau minimum, pour les jours impossibles) :</strong> note une seule chose qui a attiré ton attention aujourd’hui. Une phrase, sans retouche. La chaîne compte plus que le contenu.</li>
        <li><strong>10 minutes (niveau par défaut) :</strong> trois notes + une avec son angle : ce que toi tu en penses. C’est déjà du matériau du module 02.</li>
        <li><strong>15 minutes (niveau avancé) :</strong> les trois notes + une transformée en observation comique complète (fait, avis, premisse) et réutilisable comme exercice du laboratoire de créativité.</li>
      </ul>
      <p>La règle de survie : le minimum, c’est 5 minutes et les 5 minutes comptent. Une série interrompue reprend sans punition ; un carnet quotidien devient une pépinière (module 04) et un radar à rayes (module 01).</p>` }
  ],

  ejercicios: [
    { id: 'm01-inv', titulo: 'A · Inventaire d’expériences',
      objetivo: 'Produire 50 notes personnelles classées : la pépinière de tout ce qui vient ensuite.',
      duracion: '30–45 min',
      consigna: `<p>Écris des listes rapides, sans autocensure et sans chercher à ce qu’elles soient drôles. Écris des <strong>faits concrets</strong>, pas des catégories. Mal : « les discussions avec mon frère ». Bien : « la discussion avec mon frère sur qui a payé le dernier taxi, ouverte depuis 4 ans ».</p>`,
      fields: [
        { key: 'vergonzosos', label: '10 souvenirs gênants', ph: 'Une par ligne…', tall: true },
        { key: 'absurdas', label: '10 situations absurdes qui te sont arrivées', ph: 'Une par ligne…', tall: true },
        { key: 'frustraciones', label: '10 frustrations actuelles', ph: 'Une par ligne…', tall: true },
        { key: 'habitos', label: '10 habitudes bien à toi', ph: 'Une par ligne…', tall: true },
        { key: 'contradicciones', label: '10 contradictions à toi', ph: 'Une par ligne…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Contradictions :\n1. Je dis que je déteste les chaînes WhatsApp et je les transfère.\n2. Je me présente comme spontané et j’ai le week-end planifié dans des notes.\n3. Je prêche la déconnexion numérique et je rêve que quelqu’un voie mes stories.' }],
      consejos: ['Écris d’abord, pense ensuite. Cet exercice se note en quantité.', 'Si tu bloques, change de décennie : qu’est-ce qui te gênait à 12 ans ?', 'Garde la liste entière, même ce qui te semble faible aujourd’hui : dans un mois tu le verras autrement.'],
      criterios: ['As-tu atteint le chiffre demandé ?', 'Ce sont des faits concrets et non des catégories ?', 'Y en a-t-il au moins 5 qui te gênent un peu à la relecture ?'] },

    { id: 'm01-temas', titulo: 'B · Cinq sujets de sketches',
      objetivo: 'Convertir cinq éléments de ton inventaire en sujets avec du potentiel de développement.',
      duracion: '20–30 min',
      consigna: `<p>Choisis cinq notes de l’exercice précédent et, pour chacune, complète : ce qui se passe (fait), ce que toi tu en penses (point de vue), à qui d’autre ça arrive (dimension universelle) et combien tu pourrais en raconter (potentiel).</p>`,
      fields: [
        { key: 't1', label: 'Sujet 1 — fait / mon avis / à qui d’autre ça arrive / puis-je en parler 2 minutes ?', ph: '', tall: true },
        { key: 't2', label: 'Sujet 2', ph: '', tall: true },
        { key: 't3', label: 'Sujet 3', ph: '', tall: true },
        { key: 't4', label: 'Sujet 4', ph: '', tall: true },
        { key: 't5', label: 'Sujet 5', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Fait : ma salle de sport m’écrit pour me féliciter pour “ta série de 3 visites”.\nAvis : le marketing de la salle mesure le succès par les culpabilités évitées.\nUniversel : tout le monde a payé pour une salle de sport à distance.\nPotentiel : haut — il y a un personnage (la salle de sport comme couple toxique), une escalade et une chute.' }],
      consejos: ['Priorise les sujets sur lesquels tu as une émotion réelle, pas seulement des sujets “bizarres”.', 'Un sujet avec du potentiel vient généralement avec un personnage et un obstacle inclus.'],
      criterios: ['Chaque sujet a-t-il ton avis, pas seulement une description ?', 'Y en a-t-il au moins une que tu as envie de raconter à voix haute maintenant ?'] },

    { id: 'm01-detalle', titulo: 'C · Le détail qui m’obsède',
      objetivo: 'Transformer de petites irritations en observations comiques avec leur propre logique.',
      duracion: '15–20 min',
      consigna: `<p>Choisis 3 petites choses qui te provoquent une réaction disproportionnée. Pour chacune écris : ce que c’est, quelle réaction elle te provoque, pourquoi tu crois qu’elle t’agace, et une observation comique qui commence par « Ce qui me rend fou de… ce n’est pas X, c’est… ».</p>`,
      fields: [
        { key: 'd1', label: 'Obsession 1', ph: 'Quoi / réaction / pourquoi / observation comique…', tall: true },
        { key: 'd2', label: 'Obsession 2', ph: '', tall: true },
        { key: 'd3', label: 'Obsession 3', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Obsession : les gens qui mettent leurs écouteurs pour dire “ pardon, vous avez une minute ”.\nObservation : mettre un écouteur pour parler est l’équivalent adulte de se couvrir le visage en croyant qu’on disparaît ainsi.' }],
      consejos: ['Plus l’obsession est petite, mieux c’est : le dérisoire est dans la proportion, pas dans le sujet.', 'N’explique pas trop : une observation comique suppose la logique connue.'],
      criterios: ['L’obsession se comprend-elle en une phrase ?', 'L’observation a-t-elle un point de vue, pas seulement une plainte ?'] },

    { id: 'm01-mina', titulo: 'D · La mine autobiographique',
      objetivo: 'Explorer les étapes de la vie et détecter 3 histoires avec un vrai potentiel de bit.',
      duracion: '25–35 min',
      consigna: `<p>Parcours ta vie par étapes (enfance, collège, premier logement, famille, travail, voyages, relations) et note dans chacune les histoires qui <em>finissent toujours par être racontées aux dîners</em>. Ensuite marque les trois que tu as envie de travailler : pourquoi elles fonctionnent, quel détail est le meilleur et lequel est le conflit.</p>`,
      fields: [
        { key: 'etapas', label: 'Exploration par étapes', ph: 'Enfance : …\nCollège : …\nFamille : …\nTravail : …', tall: true },
        { key: 'top3', label: 'Les 3 histoires avec le plus de potentiel (conflit et meilleur détail)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Collège : j’ai failli monter “Hamlet” avec une bande dessinée de lecture rapide parce que personne n’avait lu la pièce, moi compris.\nConflit : jouer la culture face à reconnaître l’ignorance en public.\nMeilleur détail : le moment où le professeur me demande ce que signifie “être ou ne pas être” et je réponds “c’est un dilemme de transport”.' }],
      consejos: ['Les histoires qui fonctionnent déjà aux dîners sont celles que le public d’un bar acceptera en premier.', 'Note toujours le meilleur détail : la scène vit là.'],
      criterios: ['Y a-t-il un conflit (quelque chose à vouloir et quelque chose qui l’empêche) ?', 'Peux-tu signaler un détail que toi seul connais ?'] },
        { id: 'm01-raye', titulo: 'E · Inventaire de rayes',
      objetivo: 'Identifier les douleurs non résolues que tu portes déjà et choisir la première à convertir en matériau.',
      duracion: '20–30 min',
      consigna: `<p>Sans encore y chercher le rire, liste jusqu’à dix rayes à toi : des choses qui continuent de te tourner autour, des frustrations vivantes, des désamours, des petites colères que tu devrais déjà avoir lâchées. Pour chacune note son âge (quand elle a commencé) et si elle reste active. Ensuite choisis la plus active et écris : ce qui s’est passé (les faits), comment toi tu réagis quand ça revient (ton schéma), et une première phrase qui le dise à voix haute comme tu le dirais sur un plateau — pas comme une plainte, en assumant.</p>`,
      fields: [
        { key: 'rayes', label: 'Les rayes (avec leur âge)', ph: '1) … (commencé en 20XX, toujours actif)', tall: true },
        { key: 'elegido', label: 'Le raye choisi : les faits et ton schéma', ph: '', tall: true },
        { key: 'frase', label: 'La première phrase (en assumant, pas en te plaignant)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Raye choisi : mon groupe d’amis du quartier organise des sorties et les annule. Âge : 7 ans, hyper actif.\nSchéma : je continue de proposer des sorties et de me préparer comme si c’était la première.\nPremière phrase : « Ma sortie du samedi a sept ans de production. C’est le projet le plus ambitieux de mon groupe d’amis et le seul qui ne sort jamais. »' }],
      consejos: ['Un raye de plus de deux ans d’ancienneté est un meilleur matériau qu’un récent : il a des couches et de l’obsession.', 'Si un raye fait trop mal pour le raconter aujourd’hui, note-le quand même : il est dans la liste et la liste attend.'],
      criterios: ['Y a-t-il au moins six rayes avec âge et état ?', 'Le raye choisi a-t-il des faits et un schéma (pas seulement une émotion) ?', 'Est-ce que la première phrase te fait prendre en charge le problème au lieu de demander la permission ?'] },

    { id: 'm01-rutina', titulo: 'F · Mon plan quotidien de matière première',
      objetivo: 'Concevoir et lancer ta routine quotidienne de notes : 5, 10 ou 15 minutes selon le jour.',
      duracion: '15–20 min',
      consigna: `<p>Choisis ton niveau par défaut (5, 10 ou 15 minutes) et l’heure à laquelle il s’adapte à ta journée réelle, pas à ta journée idéale. Écris la règle de départ facile (ce que tu fais exactement dans les 30 premières secondes : ouvrir la note du portable, le carnet, l’app) et la règle de série (ce qui compte comme jour fait et ce qui se passe si tu la romps). Ensuite, fais-le aujourd’hui : écris tes premières notes de niveau minimum dans le dernier champ.</p>`,
      fields: [
        { key: 'nivel', label: 'Mon niveau par défaut et mon heure réelle', ph: '', tall: false },
        { key: 'reglas', label: 'Règle de départ facile et règle de série', ph: '', tall: true },
        { key: 'hoy', label: 'Les notes du jour (niveau minimum déjà rempli)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Niveau : 10 minutes, avec le café de 8 h 40, dans la note du portable intitulée « mine ».\nDépart facile : ouvrir la note et écrire le premier mot qui m’est venu aujourd’hui. Sans effacer.\nSérie : jour fait = note ouverte, même une ligne. Rompue = on reprend demain sans petit texte.\nNotes du jour : 1) L’ascenseur de la salle de sport sent la réussite. 2) Mon quartier a trois boulangeries et aucune n’ouvre quand je travaille. 3) La caisse du super demande si tout va bien et personne ne répond vraiment.' }],
      consejos: ['La note s’écrit, elle ne se juge pas : juger, c’est le module 02.', 'Si un jour il ne sort rien, écris pourquoi il n’a rien sorti : c’est aussi une donnée de matière première.'],
      criterios: ['Le niveau choisi s’adapte-t-il à ta journée réelle (pas l’idéale) ?', 'La règle de série tolère-t-elle un mauvais jour ?', 'Y a-t-il des notes écrites aujourd’hui même ?'] }
  ],

  resultado: 'Une bibliothèque initiale avec au moins 20 à 50 idées personnelles classées (gênantes, absurdes, frustrations, habitudes, contradictions, obsessions et trois histoires candidates à un bit). Garde tout : tu l’utiliseras dans les modules 02, 04, 05 et 06.'
},

{
  id: 'm02',
  slug: 'mirada-comica',
  num: '02',
  titulo: 'Regard comique : trouver des angles',
  sub: 'N’importe quel sujet est usé. Aucun angle ne l’est.',
  objetivo: 'Développer une perspective propre : passer de la description de la réalité à son jugement depuis un endroit concret et reconnaissable.',
  comoUsarlo: 'Récupère tes sujets du module 01. Chaque exercice te demandera de les retourner. Ne cherche pas “le bon angle” : un sujet solide en supporte cinq, dix, vingt, et chacun est une blague différente.',

  secciones: [
    { t: 'Qu’est-ce qu’un angle comique', h: `
      <p>Un angle, c’est <strong>la position concrète depuis laquelle tu parles d’un sujet</strong> : qui tu es quand tu parles, ce que tu veux, qui tu accuses et ce que le sujet te propose. Deux humoristes avec le même sujet mais un angle différent font deux spectacles différents.</p>
      <p>La différence clé : <em>parler d’un sujet</em> est informatif ; <em>avoir un avis sur lui</em> est comique. L’avis crée de la tension (quelqu’un pourrait être en désaccord), et la tension est le terrain où poussent les rires.</p>
      <div class="example"><span class="ex-label">Même sujet, deux angles (exemples originaux)</span>Sujet : les traducteurs automatiques.

Angle 1 (victime) : « J’ai traduit avec le portable “j’ai attrapé froid” et j’ai commandé une pizza aux anchois. J’ai fait les deux choses en même temps et le téléphone n’en a compris qu’une. »

Angle 2 (accusateur) : « Le traducteur automatique ne te traduit pas : il te fait interpréter. Peu importe ce que tu dis : c’est lui qui décide qui tu es aujourd’hui. »</div>` },
    { t: 'Observation face à jugement', h: `
      <p>Une observation dit : « le monde est ainsi ». Un jugement dit : « le monde <em>devrait</em> être ainsi et ne l’est pas ». Les blagues les plus fortes combinent les deux : elles décrivent quelque chose que tous ont vu (empathie) et le jugent depuis un extrême (surprise).</p>
      <p>Conseil d’atelier : après chaque observation, écris derrière elle un « et ce qui m’agace c’est… » ou « et je trouve ça parfait, parce que… ». La seconde moitié, c’est celle qui te donne l’angle.</p>` },
    { t: 'Le répertoire des attitudes', h: `
      <p>Ces attitudes sont des angles vers lesquels tu peux te tourner quand un sujet reste plat. Aucune n’est « la bonne » : ce sont les couleurs d’une palette.</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Attitude</th><th>Question qui l’active</th><th>Micro-exemple (original)</th></tr></thead>
        <tbody>
          <tr><td>Exagération</td><td>Et si je poussais à l’extrême ?</td><td>« Mon plan d’économies est ambitieux : arrêter de payer des choses. »</td></tr>
          <tr><td>Ironie</td><td>Puis-je féliciter ce que je déteste ?</td><td>« J’adore que la compagnie aérienne me félicite d’arriver à l’heure. Avec trois heures de retard : ponctuels le lendemain. »</td></tr>
          <tr><td>Sarcasme</td><td>Comment le louer en feignant l’enthousiasme ?</td><td>« Génial, le syndic discute de l’ascenseur depuis mars. Presque une habitude religieuse. »</td></tr>
          <tr><td>Absurde</td><td>Et si la logique était autre ?</td><td>« Les pièces de rechange de l’aspirateur coûtent plus cher que l’aspirateur. On vend à l’unité pour que l’appareil meure avec dignité. »</td></tr>
          <tr><td>Autodérision</td><td>Où est-ce que j’y perds, moi ?</td><td>« J’ai fait une liste de résolutions pour l’année. Elle est dans mon portefeuille, comme un talisman de déceptions. »</td></tr>
          <tr><td>Mauvaise foi</td><td>Puis-je défendre l’indéfendable en toute sérieux ?</td><td>« Ce n’est pas que j’arrive en retard : c’est que je respecte le temps des autres juste ce qu’il faut. »</td></tr>
          <tr><td>Perspective inattendue</td><td>Que penserait l’autre partie impliquée ?</td><td>« Du point de vue du canapé, je suis un invité qui reste depuis douze ans sans partir. »</td></tr>
        </tbody>
      </table></div>
      <p>Ce catalogue est un outil d’écriture pratique : si tu bloques, parcours le tableau et essaie-les toutes. Cinq minutes par attitude.</p>` },
    { t: 'La règle de l’extrême honnête', h: `
      <p>L’angle le plus puissant se trouve presque toujours à l’extrême où <strong>tu sors mal placé ou où ton avis est impopulaire</strong>. Louer l’évident ne risque rien. Dire « je suis le problème » ou « tous ont tort et c’est moi qui le vois » engage l’auteur, et le public rit de celui qui s’engage.</p>
      <p>Ceci se relie au principe que Steve Kaplan décrit autour du personnage comique : l’humour naît de personnages qui, en poursuivant ce qu’ils veulent, se comportent de façon mal adaptée (voir la <a href="#/bibliografia">bibliographie</a>). Dans l’écriture personnelle, ta « mauvaise adaptation » est ta mine.</p>` },
    { t: 'La chaîne sujet → attitude → premisse', h: `
      <p>L’école argentine (la méthode qu’enseignent Martín Pugliese et Flor D’Agostino dans leur cours, et que Kristof Micholt reprend dans son manuel) insiste sur une chaîne de trois maillons que ce module parcourt dans l’ordre inverse :</p>
      <ul class="compact">
        <li><strong>Sujet</strong> (le thème que tu choisis) : la matière. Le plus générique possible au début : le supermarché, la famille, le travail.</li>
        <li><strong>Attitude</strong> (ce que toi tu ressens face à ce sujet) : l’énergie et la direction. Pas de stand-up sans attitude : le même sujet traité avec haine, avec gêne ou avec peur produit trois spectacles différents.</li>
        <li><strong>Premisse</strong> (le sujet + l’attitude en une phrase) : le point de départ de chaque blague. Revient toujours le même lot de huit attitudes de base : <em>haine, ça me paraît bizarre, ça m’agace, ça me fait peur, c’est difficile, c’est stupide, ça me gêne, ça me met mal à l’aise</em>.</li>
      </ul>
      <p>Deux règles de l’école sur la premisse : elle doit <strong>susciter de l’intérêt</strong> (quelque chose de contestable, pas une constatation) et l’attitude doit <strong>se voir quand on la dit</strong> — la gêne qui n’existe que sur le papier n’existe pas. Et un conseil de processus : dans la première phrase d’une blague (sujet et attitude), on ne cherche pas à être drôle ; on cherche à être sincère. Le rire arrive ensuite, dans la préparation et la chute (module 04).</p>` }
  ],

  ejercicios: [
    { id: 'm02-cinco', titulo: 'A · Cinq angles pour un même sujet',
      objetivo: 'Vérifier qu’un sujet supporte plusieurs positions et choisir la tienne.',
      duracion: '15–20 min',
      consigna: `<p>Choisis un sujet de ton inventaire. Écris-le en cinq versions, chacune répondant à une attitude différente (utilise le tableau des attitudes de la théorie). Marque d’un astérisque celle qui ressemble le plus à ta façon de parler dans la vie réelle.</p>`,
      fields: [{ key: 'angulos', label: 'Sujet + cinq angles', ph: 'Sujet : …\n1. Exagération : …\n2. Ironie : …\n3. Absurde : …\n4. Autodérision : …\n5. Mauvaise foi : …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Sujet : acheter des meubles à monter.\n1. Exagération : « Les meubles à monter, c’est le projet de fin d’études d’un couple ».\n2. Ironie : « J’adore que les instructions commencent par un sourire : c’est le dernier moment agréable ».\n3. Absurde : « La vis qui reste n’est pas une erreur : c’est une offrande aux dieux du foyer ».\n4. Autodérision : « Moi je termine les meubles avec cinq vis dehors et beaucoup de dignité ».\n5. Mauvaise foi : « Ce n’est pas que je monte mal les meubles : c’est que le design intègre des pièces symboliques ».' }],
      consejos: ['Ne corrige pas les premiers essais : l’objectif est de voir l’éventail.', 'L’angle avec astérisque te dit quelque chose sur ta voix (module 07).'],
      criterios: ['Les cinq versions sonnent-elles comme cinq personnes différentes ?', 'Y en a-t-il au moins une qui te fait sourire à la relecture ?'] },

    { id: 'm02-twiste', titulo: 'B · Retourne ton angle (change l’approche)',
      objetivo: 'Adaptation élargie de l’exercice publié par Standup France (voir la bibliographie) : partir d’une premisse et en dériver 3 à 5 approches aux logiques différentes.',
      duracion: '15–20 min',
      consigna: `<p>Écris une premisse brève. Transforme-la en changeant l’élément responsable : 1) moi je suis le problème, 2) l’autre est le problème, 3) le système est le problème, 4) personne n’est le problème mais le monde est absurde, 5) l’objet parle. Chaque retournement doit pouvoir se développer comme blague distincte.</p>`,
      fields: [{ key: 'premisa', label: 'Premisa inicial', ph: 'Une phrase avec de la tension…' }, { key: 'giros', label: 'Los cinco giros', ph: '1) Moi : …\n2) L’autre : …\n3) Le système : …\n4) Le monde : …\n5) L’objet : …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Premisse : « J’ai acheté un robot aspirateur pour gagner du temps ».\n1) Moi : « J’ai acheté un robot aspirateur pour ne pas passer l’aspirateur. Maintenant je déplace les meubles pour le robot : je travaille pour mon employé ».\n2) L’autre : « Ma colocataire lui a donné un nom, lui parle et le défend dans les discussions domestiques ».\n3) Le système : « Le robot cartographie ta maison. Ce qu’il ne dit pas, c’est ce qu’il fait avec la carte ».\n4) Le monde : « Nous vivons à l’époque où l’aspiration est une tâche délégable et l’affection, non ».\n5) L’objet : « De son point de vue, la maison est un continent hostile et les câbles, des prédateurs ».' }],
      consejos: ['Chaque retournement change celui qui détient le pouvoir dans la scène : c’est ça, le levier.', 'Si deux retournements sonnent pareil, l’un des deux n’a pas vraiment retourné.'],
      criterios: ['Chaque approche pourrait-elle soutenir une blague à elle seule ?', 'Y en a-t-il une que tu n’avais pas envisagée avant ?'] },

    { id: 'm02-perspectiva', titulo: 'C · Le changement de perspective',
      objetivo: 'Raconter une situation depuis le point de vue de différents personnages impliqués.',
      duracion: '15–20 min',
      consigna: `<p>Choisis une situation réelle à toi. Couvre-la trois fois : depuis ton point de vue, depuis celui de l’autre impliqué et depuis celui d’un témoin absurde (un objet de la scène, un animal, un voisin). Garde les faits, change le discours.</p>`,
      fields: [{ key: 'situacion', label: 'La situation en deux lignes', ph: '' }, { key: 'tres', label: 'Les trois perspectives', ph: 'Moi : …\nL’autre : …\nLe témoin : …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Situation : ma chemise est restée coincée dans la cabine d’essayage.\nMoi : « J’ai lutté deux minutes avec la chemise comme si c’était un duel judiciaire ».\nL’autre (l’employé) : « J’ai entendu une discussion monologue-dans-un-vêtement et j’ai décidé de ne pas entrer ».\nLe témoin (la cabine) : « Ici j’ai vu des choses. Cette chemise a gagné ».' }],
      consejos: ['Le personnage de l’objet est presque toujours le plus drôle parce qu’il n’a rien à perdre.', 'Change aussi le vocabulaire : chaque personnage parle différemment.'],
      criterios: ['Chaque version a-t-elle son propre ton ?', 'La version témoin absurde apporte-t-elle quelque chose que la tienne ne voit pas ?'] },

    { id: 'm02-mundo', titulo: 'D · Mon monde en une phrase',
      objetivo: 'Adaptation de l’exercice “Ton monde en une phrase” (Standup France, voir la bibliographie) : condenser ta vision du monde en une phrase humoristique qui fonctionne comme carte de visite.',
      duracion: '10–15 min',
      consigna: `<p>Complète : « Dans mon monde, … ». Cherche une phrase qui, si un inconnu l’entendait, lui fasse déjà savoir comment tu écris et de quoi tu ris. Fais cinq essais et garde celui que tu défendrais à une fête.</p>`,
      fields: [{ key: 'frases', label: 'Cinq phrases “Dans mon monde…”', ph: '1. …\n2. …\n3. …\n4. …\n5. …', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '1. Dans mon monde, “je m’en occupe demain” est un système de gestion avec une trajectoire.\n2. Dans mon monde, les sorties entre amis s’annulent pour cause interne : épuisement spirituel.\n3. Dans mon monde, répondre à un message après 48 heures est un acte de pudeur.' }],
      consejos: ['La phrase doit avoir un point de vue discutable, pas seulement te décrire.', 'Si ça sonne comme une biographie sérieuse, exagère-la d’un degré.'],
      criterios: ['Pourrais-tu ouvrir un spectacle avec elle ?', 'Te définit-elle mieux que ton CV ?'] },

    { id: 'm02-desproporcion', titulo: 'E · L’avis disproportionné',
      objetivo: 'Défendre un avis absurde avec le sérieux d’une affaire d’État.',
      duracion: '15 min',
      consigna: `<p>Choisis quelque chose de trivial (la taille des olives, la musique d’attente, l’ordre du bagage à main) et écris un plaidoyer de 6 à 8 phrases pour le défendre comme s’il s’agissait d’une réforme constitutionnelle. Utilise un langage solennel pour une affaire minuscule : ce contraste est le moteur.</p>`,
      fields: [{ key: 'alegato', label: 'Le plaidoyer', ph: '', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Objet : la première tranche du pain de mie.\n« Honorable public : pendant des années, quelqu’un a pris la première tranche — celle qui n’a pas de visage, la tranche technique — et l’a laissée au fond. Cette personne est parmi nous. J’exige un registre. La tranche technique n’est pas jetable : c’est la couverture du livre. Qui la saute ne respecte ni l’ordre ni l’attribution du destin ».' }],
      consejos: ['Plus le sujet est minuscule et le registre haut, mieux ça fonctionne.', 'Inclus au moins une “mesure” concrète (amende, recensement, tribunal).'],
      criterios: ['Le registre se maintient-il solennel du début à la fin ?', 'Y a-t-il une proposition concrète et ridicule ?'] },

    { id: 'm02-abogado', titulo: 'F · L’avocat du diable',
      objetivo: 'Défendre une position opposée à la tienne réelle : entraîner la mauvaise foi argumentative.',
      duracion: '15–20 min',
      consigna: `<p>Pense à quelque chose que tu détestes ou critiques vraiment. Maintenant écris sa défense la plus enthousiaste : joue l’avocat du diable avec une telle conviction que le public doute une seconde de si tu le dis sérieusement. Le comique naît de la précision des arguments malveillants.</p>`,
      fields: [{ key: 'defensa', label: 'La défense enthousiaste', ph: '', tall: true }],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Thèse défendue : le tourniquet de reconnaissance du supermarché (celui des étiquettes).\n« Si ton étiquette dit “disponible” et que le troisième arrive, ce n’est pas une erreur : c’est une course. Celui qui la laisse dehors parce qu’elle se remplit de moisissure mange gratuitement chez moi depuis des années ».' }],
      consejos: ['Les meilleurs arguments contre sont ceux qui citent des données réelles avec une interprétation tordue.', 'Soigne la fin : conclus avec la conséquence la plus illégale dite avec naturel.'],
      criterios: ['Soutiens-tu la position contraire sans la rompre ?', 'Y a-t-il un argument qui surprenne par sa logique ?'] },

    { id: 'm02-actitudes', titulo: 'Premisses depuis les huit attitudes',
      objetivo: 'Appliquer la chaîne sujet → attitude → premisse de la méthode argentine : un même sujet parcouru par les huit attitudes de base.',
      duracion: '15–20 min',
      consigna: `<p>Choisis UN sujet générique (le supermarché, les mariages, le travail, ton quartier). Écris huit premisses, une pour chaque attitude de base (haine, ça me paraît bizarre, ça m’agace, ça me fait peur, c’est difficile, c’est stupide, ça me gêne, ça me met mal à l’aise), chacune en une phrase au format « [attitude] + [ce qui m’arrive avec le sujet] ». Ensuite : marque les deux qui sont le plus TES (celles que tu pourrais dire à un dîner sans jouer) et développe l’une d’elles en une blague complète (premisse + préparation + chute).</p>`,
      fields: [
        { key: 'topico', label: 'Le cliché', ph: '' },
        { key: 'ocho', label: 'Les huit premisses (une par attitude)', ph: 'Haine : …\nÇa me paraît bizarre : …\nÇa m’agace : …\nÇa me fait peur : …\nC’est difficile : …\nC’est stupide : …\nÇa me gêne : …\nÇa me met mal à l’aise : …', tall: true },
        { key: 'mias', label: 'Les deux les plus toi (et pourquoi)', ph: '', tall: true },
        { key: 'chiste', label: 'La blague développée à partir de l’une d’elles', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Sujet : le supermarché.\nHaine : « Je déteste les files express : c’est un examen de réflexes que personne n’a étudié ».\nÇa me paraît bizarre : « Ça me paraît bizarre que le pain soit à côté du détergent : quelqu’un a décidé que l’odeur de liquide vaisselle ouvre l’appétit ».\nÇa m’agace : « Ça m’agace celui qui laisse son caddie au milieu du rayon : sa carte mentale n’a qu’un seul couloir ».\nÇa me fait peur : « Le poissonnier me fait peur : il connaît mon nom et je ne sais pas si c’est de l’amitié ou de la surveillance ».\nC’est difficile : « C’est difficile de sortir du supermarché avec trois articles : le troisième amène toujours des amis ».\nC’est stupide : « C’est stupide de demander des rayons en ordre : le désordre est le vrai design ».\nÇa me gêne : « Ça me gêne de payer tout en pièces de monnaie : je suis le retard officiel de la file ».\nÇa me met mal à l’aise : « L’écho dans le rayon surgelés me met mal à l’aise : on entend mes décisions ».\nMarquées : peur (le poissonnier a un potentiel de personnage) et gêne (les pièces).\nBlague : « Payer en pièces de monnaie transforme la file en tribunal : douze personnes en train de calculer si je suis le problème ou la monnaie ».' }],
      consejos: ['L’attitude s’écrit depuis le corps : si la premisse de gêne ne te gêne pas à la relire, ce n’est pas encore la tienne.', 'Ne corrige pas les huit en les écrivant : d’abord l’éventail complet, ensuite la sélection.'],
      criterios: ['Les huit attitudes sont-elles présentes et distinguables entre elles ?', 'Chaque premisse est-elle discutable (quelqu’un pourrait la contester) ?', 'Les deux marquées sonnent-elles comme toi, pas comme un humoriste générique ?'] }
  ],

  resultado: 'Un catalogue personnel d’angles : cinq pour chaque sujet travaillé, ton « monde en une phrase », les huit premisses d’attitude sur un sujet et au moins deux textes argumentatifs (avis disproportionné et avocat du diable) qui peuvent déjà commencer à se découper en blagues.'
}
);
