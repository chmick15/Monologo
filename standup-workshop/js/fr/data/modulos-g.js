/* ============================================================
   DATOS PEDAGÓGICOS — Módulo 18
   m18: estructura del show (Mastering Stand-Up, de Stephen
   Rosenfield; Manual de Stand Up II, de Kristof Micholt;
   Standup France). Complementa los módulos 10, 16 y 17.
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm18',
  slug: 'estructura-show',
  num: '18',
  titulo: 'Structure du show : du set au spectacle',
  sub: 'Un ensemble de bits est un catalogue ; un spectacle est un voyage. Ce module est l’architecte.',
  objetivo: 'Apprendre à construire l’arc d’un spectacle (5, 15, 45 et 60 minutes) : choisir ouverture et clôture, organiser des blocs d’énergie et de continuité, coudre avec des transitions et dessiner la carte complète avant de monter sur scène. Utilise le set list builder des Outils.',
  comoUsarlo: 'Travaille-le avec du matériel vérifié (modules 10 et 17) : la structure ne répare pas du matériel faible, elle l’ordonne. Les exercices produisent des documents (carte du spectacle, fiches d’ouverture et de clôture) qui alimentent directement le constructeur de set lists.',
  secciones: [
    { t: 'L’arc : pourquoi un show n’est pas une liste', h: `
      <p>Stephen Rosenfield, fondateur de l’American Comedy Institute, insiste sur la différence entre un ensemble de blagues et un spectacle : le spectacle <strong>a une forme temporelle</strong> — la salle entre avec une attente, ça monte, ça se réinstalle, elle rit plus fort qu’au début, et elle sort avec une sensation finale concrète. Un set qui se contente d’enchaîner des bits « qui fonctionnent » produit une sensation de liste, pas de spectacle : le public ne sait pas où il en est ni quand applaudir.</p>
      <p>L’arc minimum reconnaissable, quelle que soit la durée :</p>
      <ol class="compact">
        <li><strong>Atterrissage :</strong> les premières secondes décident si la salle t’accorde son attention. Tu ne commences pas par ta meilleure blague : tu commences par celle qui installe qui tu es.</li>
        <li><strong>Montée :</strong> deux ou trois pièces qui confirment que ça vaut la peine de t’écouter. Ici va du matériel solide et connu.</li>
        <li><strong>Pic :</strong> ton meilleur bloc, précédé d’une transition qui l’annonce sans le promettre.</li>
        <li><strong>Réinstallation :</strong> un moment délibérément plus bas (une histoire, un changement de sujet) qui prépare le second pic ou la clôture.</li>
        <li><strong>Clôture :</strong> la chute la plus sûre + la chuta émotionnelle (module 16) si la durée le permet.</li>
      </ol>
      <p>Dans un set de 5 minutes, l’arc tient compressé (atterrissage → montée → clôture). Dans une heure, il faut le concevoir avec des blocs complets : c’est la différence entre écrire et composer.</p>
` },
    { t: 'L’ouverture : gagner la salle sans dépenser l’arsenal', h: `
      <p>L’ouverture a un travail concret : <strong>installer ton personnage scénique et le contrat de la soirée</strong>. Erreurs classiques documentées dans presque tous les guides : ouvrir avec la blague la plus forte (et ne plus avoir où monter ensuite), ouvrir avec du matériel de contexte improvisé pendant cinq minutes (la salle attend le spectacle), ou ouvrir avec une excuse (s’excuser est la seule ressource qui ne fonctionne jamais).</p>
      <p>Ce qu’une bonne ouverture fait :</p>
      <ul class="compact">
        <li><strong>Elle s’appuie sur le local :</strong> une phrase sur la salle, la soirée ou la ville prouve que ce n’est pas un disque rayé. Une seule, pas un monologue de contexte.</li>
        <li><strong>Elle présente le territoire :</strong> si ton spectacle parle de ta famille, l’ouverture sent déjà la famille. La salle se situe.</li>
        <li><strong>Elle obtient le premier rire vite :</strong> avec la blague numéro 40 de ton catalogue, pas avec la numéro 1. Fiable avant brillant.</li>
        <li><strong>Elle ne dépend pas du public :</strong> l’interaction (module 17) n’est jamais l’ouverture : si la salle est froide, tu commences quand même.</li>
      </ul>
` },
    { t: 'La clôture : la dernière impression est l’impression', h: `
      <p>Le public ne retient pas la moyenne du spectacle : il retient la dernière minute. C’est pourquoi la clôture se choisit avec un critère différent du reste : <strong>pas la blague la plus courageuse, la plus fiable</strong>. Rosenfield recommande de clore avec du matériel déjà éprouvé maintes fois et dont tu connais la réaction par cœur : la salle emporte l’assurance, pas la surprise.</p>
      <p>Outils de clôture, par ambition croissante :</p>
      <ol class="compact">
        <li><strong>La chute sûre :</strong> ta blague au meilleur pourcentage historique. Simple et honnête.</li>
        <li><strong>Le callback final :</strong> clore avec l’écho d’une blague du début. Ça demande de la planification (module 05) et ça récompense ceux qui ont été attentifs toute la soirée : c’est la clôture des spectacles réussis.</li>
        <li><strong>La chuta émotionnelle :</strong> chute + une phrase vraie (module 16). Pour les spectacles de 45–60 minutes ; dans un set de 5, c’est souvent de trop.</li>
      </ol>
      <p>Règle technique : <strong>n’inaugure jamais une clôture</strong>. Le matériel nouveau s’inaugure dans le bloc du milieu, où un échec ne définit pas la soirée.</p>
` },
    { t: 'Blocs d’énergie et continuité', h: `
      <p>Au-delà de 15 minutes, le spectacle s’organise en <strong>blocs thématiques</strong> : des groupes de 2–4 pièces qui partagent un territoire (la famille, le travail, le corps, le quartier). Les blocs font trois travaux : ils donnent une forme reconnaissable au spectacle, permettent de réordonner sans réécrire (tu déplaces le bloc entier) et marquent les moments de réinstallation entre eux.</p>
      <p>L’énergie à l’intérieur du bloc a aussi une forme : chaque bloc commence moyen, monte vers son propre pic et redescend. Deux pics consécutifs sans creux entre eux épuisent la salle ; deux creux d’affilée la perdent. Dans le constructeur de set lists, la colonne d’énergie (1–5) existe exactement pour dessiner cela avant le mic.</p>
      <p>La continuité (Standup France l’appelle « l’Art de la Continuité ») est la cohérence implicite entre les blocs : même si les sujets changent, <strong>le personnage scénique est le même</strong>. Le spectacle d’une heure avec trois styles de blagues différents fonctionne s’il y a derrière un seul regard ; il échoue s’il y a trois personnages sans rapport.</p>
` },
    { t: 'Les transitions : la couture invisible', h: `
      <p>La transition est la phrase (ou le silence) qui mène d’un bloc au suivant. C’est la partie la plus oubliée du spectacle et celle qui sépare les sets « en fragments » des sets ronds. Types de base :</p>
      <ul class="compact">
        <li><strong>Par le sujet :</strong> nomme le nouveau territoire (« et si ma famille est un cirque, mon immeuble est la cage… »). Le plus sûr.</li>
        <li><strong>Par le contraste :</strong> utilise le bloc précédent comme tremplin (« ça, c’était ma semaine ; mon année a été pire »).</li>
        <li><strong>Par le callback :</strong> la transition déclenche un écho du matériel précédent et le nouveau sujet sort de là. Le plus élégant, le plus difficile.</li>
        <li><strong>Par le geste :</strong> changement physique de zone scénique (module 16) sans un mot : la salle comprend qu’un autre chapitre commence.</li>
      </ul>
      <p>Micholt recommande d’écrire les transitions complètes, comme les blagues : ce sont les phrases que tu dis le plus souvent en une soirée et celles qu’on mémorise le moins bien. Dans la carte du spectacle, chaque couture s’écrit : une transition improvisée se remarque.</p>
` },
    { t: 'Choisir et ordonner les blocs d’une heure', h: `
      <p>Une heure ne se remplit pas : elle se <strong>choisit</strong>. La méthode du journal d’un premier spectacle (David Arnau, voir bibliographie) est la carte : d’abord mesure ce que tu as vraiment (minutes réelles enregistrées, pas « à peu près une heure »), ensuite décide ce qui entre.</p>
      <p><strong>Choisir :</strong> trois critères dans l’ordre. 1) Vérifié : n’entre que ce qui a déjà fonctionné devant un public inconnu (module 10). 2) Variété : alterner sujets, énergies et formats (récit, one liners, act-out, chuta émotionnelle) pour que l’heure ne soit pas une chanson unique. 3) Jalon : chaque bloc fort s’appuie sur un petit qui le prépare ; si tout est pic, rien ne l’est.</p>
      <p><strong>Ordonner :</strong> l’énergie du spectacle est une courbe, pas une ligne : ouverture locale et rapide, premier pic avant la cinquième minute, creux délibéré à moitié (là où tu places le bloc lent décide si l’heure respire), escalade finale et clôture répétée. Et la règle de cohésion : des blocs différents font sensation de spectacle s’ils partagent ton point de vue (module 21) — la cohésion ne vient pas des sujets, elle vient de la thèse.</p>
` },
    { t: 'Répéter l’heure avant la première (sans la créer en avant-première)', h: `
      <p>La première d’une heure n’est pas la première répétition : c’est la dernière. Avant, il y a trois niveaux d’essai qui n’usent pas la première :</p>
      <ol class="compact">
        <li><strong>Répétition de bureau :</strong> l’heure entière debout, chronomètre, sans public. Objectif : durée réelle et coutures (transitions) écrites.</li>
        <li><strong>Répétition avec public bienveillant :</strong> trois ou quatre personnes de confiance. Objectif : détecter où tu accélères et où tu te perds — ne pas demander de rires (ils ne seront pas vrais) mais mesurer l’attention.</li>
        <li><strong>Blocs isolés dans des mics normaux :</strong> tu inaugures des pièces de l’heure dans tes mics habituels, comme tu l’as toujours fait (module 10). L’heure entière ne se révèle qu’à la première ; les blocs ont déjà payé leur entrée.</li>
      </ol>
      <div class="inset"><strong>Dernier conseil du journal :</strong> après la première commence la seconde vie de l’heure — réécrire ce qui n’a pas fonctionné et décider quel bloc meurt. Une heure ne se termine pas : elle se maintient.</div>
` }
  ],

  ejercicios: [
    { id: 'm18-arco', titulo: 'A · La carte de l’arc',
      objetivo: 'Dessiner l’arc de ton prochain set (5, 15 ou 45 min) avec des pièces réelles de ton carnet.',
      duracion: '30–45 min',
      consigna: `<p>Choisis la durée cible. Fais l’inventaire du matériel vérifié (module 10) et attribue chaque pièce à une phase de l’arc : atterrissage, montée, pic, réinstallation, clôture. Les pièces qui ne s’adaptent à aucune phase sont du matériel sans place : elles n’entrent pas. Ensuite reproduis l’ordre dans le constructeur de set lists (Outils) et vérifie la courbe d’énergie.</p>`,
      fields: [
        { key: 'objetivo', label: 'Durée cible et quantité de matériel vérifié', ph: 'Ex. : 15 min · j’ai 11 min vérifiés…', tall: true },
        { key: 'fases', label: 'Pièces par phase de l’arc', ph: 'Atterrissage : … / Montée : … / Pic : … / Réinstallation : … / Clôture : …', tall: true },
        { key: 'fuera', label: 'Matériel qui ne s’adapte pas (et pourquoi)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '15 min · vérifiées : 12.\nAtterrissage : entrée de la salle de sport (corps du personnage, sans blague forte).\nMontée : bit du WhatsApp de ma mère (7 min).\nPic : bit du taxi (4 min).\nRéinstallation : observation de la salle (2 min, écrite pour le jour).\nClôture : chute du régime (la plus fiable de mon catalogue).\nDehors : bit du dentiste (3 min, faible pour moi : pas de place ce mois-ci).' }],
      consejos: ['La réinstallation est obligatoire à partir de 15 minutes : sans creux, il n’y a pas de pic.', 'Si le matériel vérifié ne remplit pas l’arc, le spectacle est de cette longueur : ne le remplis pas avec de la chance.'],
      criterios: ['Chaque phase a-t-elle au moins une pièce (sauf réinstallation dans les sets de 5) ?', 'La clôture est-elle du matériel vérifié, pas une première ?', 'L’ordre est-il reproduit dans le constructeur de set lists ?'] },

    { id: 'm18-opener', titulo: 'B · Fiche d’ouverture',
      objetivo: 'Écrire trois ouvertures complètes de 60–90 secondes pour le même spectacle et choisir la meilleure.',
      duracion: '25–35 min',
      consigna: `<p>Écris trois ouvertures différentes pour le même set : 1) celle de contexte (une phrase de salle + ta blague fiable n° 40) ; 2) celle de territoire (ton sujet central annoncé avec humour dès la première phrase) ; 3) celle de personnage (ton personnage scénique qui s’installe avec un act-out avant de rien raconter). Lis les trois à voix haute en chronométrant 60–90 secondes et choisis : laquelle installe le mieux qui tu es ? Garde-la comme ouverture par défaut.</p>`,
      fields: [
        { key: 'contexto', label: 'Ouverture 1 · contexte', ph: '', tall: true },
        { key: 'territorio', label: 'Ouverture 2 · territoire', ph: '', tall: true },
        { key: 'personaje', label: 'Ouverture 3 · personnage', ph: '', tall: true },
        { key: 'eleccion', label: 'L’élue et pourquoi', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Contexte : « Belle salle : mes bras atteignent exactement le bar, première fois qu’un bar me respecte. [blague fiable de la salle de sport] »\nTerritoire : « Je vais parler de ma mère et de WhatsApp. J’ai survécu aux deux, c’est pour ça que je suis là. »\nPersonnage : (entrée avec les épaules tombantes et le téléphone à 20 cm du visage, sans un mot, 4 secondes, puis :) « Ma mère a découvert les audios de 11 minutes. »' }],
      consejos: ['L’ouverture par défaut est un document vivant : elle s’actualise avec chaque salle nouvelle, mais sa structure ne change pas.', 'Ne répète jamais la même ouverture de contexte dans des mics différents : la salle de ta ville l’a déjà entendue.'],
      criterios: ['Chaque ouverture dure-t-elle entre 60 et 90 secondes chronométrées ?', 'Le premier rire de chacune est-il du matériel fiable ?', 'L’élue est-elle marquée comme ouverture par défaut (set list ou notes) ?'] },

    { id: 'm18-bloques', titulo: 'C · Blocs et énergie',
      objetivo: 'Organiser le matériel en blocs thématiques avec une forme d’énergie propre.',
      duracion: '30–40 min',
      consigna: `<p>Regroupe ton catalogue en 3–4 blocs thématiques (2–4 pièces chacun). Pour chaque bloc : nomme-le, ordonne ses pièces en forme d’énergie (moyen → pic → descente) et écris la transition de sortie vers le bloc suivant (par sujet, contraste, callback ou geste). Ensuite monte l’ordre complet dans le constructeur de set lists avec des énergies 1–5 et vérifie qu’aucune paire de pics consécutifs ne reste sans creux.</p>`,
      fields: [
        { key: 'bloques', label: 'Les blocs (nom + pièces dans l’ordre)', ph: 'Bloc 1 « La famille » : …', tall: true },
        { key: 'transiciones', label: 'Les transitions de sortie (écrites complètes)', ph: '', tall: true },
        { key: 'revision', label: 'Ce que tu as corrigé après avoir vu la courbe d’énergie', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Bloc 1 « La famille » : entrée salle de sport (3) → WhatsApp mère (4) → tag grand-mère (2).\nTransition par contraste : « Ça, c’était ma famille. Mon immeuble est pareil mais avec des votes. »\nBloc 2 « L’immeuble » : …' }],
      consejos: ['Le bloc avec ta meilleure pièce n’a pas besoin d’aller en dernier : le pic du milieu soutient l’heure entière.', 'Si une transition a besoin d’explication, change de type : les coutures ne se remarquent pas.'],
      criterios: ['Chaque bloc a-t-il 2–4 pièces avec une énergie en forme (montée, pic, descente) ?', 'Les transitions sont-elles écrites phrase par phrase ?', 'La courbe du set list n’a-t-elle pas deux pics consécutifs à 5 ?'] },

    { id: 'm18-cierre', titulo: 'D · Le candidat à la clôture',
      objetivo: 'Choisir et préparer la clôture par données, pas par tendresse : pourcentage de succès, pas éclat.',
      duracion: '20–30 min',
      consigna: `<p>Sors ton journal de mics (module 14) et liste tes 5 chutes les plus utilisées avec leur pourcentage de succès estimé (combien de fois elle a fonctionné sur combien de fois elle a été utilisée). Choisis la clôture : celle au meilleur pourcentage parmi celles que tu aimes encore dire. Écris la clôture complète : chute + (si le spectacle dépasse 45 min) la chuta émotionnelle de deux phrases au maximum. Marque le dernier élément de ta set list avec la case « clôture ».</p>`,
      fields: [
        { key: 'candidatos', label: 'Les 5 candidats avec leur pourcentage', ph: 'Chute : 8/10 mics, a fonctionné…', tall: true },
        { key: 'elegido', label: 'La clôture choisie (et pourquoi)', ph: '', tall: true },
        { key: 'chuta', label: 'Chuta émotionnelle (si applicable)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Candidats : « régime de la blague » 9/11 · « taxi » 8/9 · « dentiste » 5/12 · « salle de sport » 10/12 · « thérapeute » 6/8.\nChoisi : salle de sport (10/12 et ça me plaît encore de la dire ; le thérapeute échoue dans les salles jeunes).\nChuta (pour le spectacle de 45) : « Je m’entraîne pour pouvoir porter la vie. Pour l’instant je ne porte que la barre… et les audios de ma mère. »' }],
      consejos: ['Le pourcentage s’estime honnête du journal, pas désiré : la clôture est une mathématique avec tendresse.', 'Si ta meilleure chute est aussi la plus courageuse, prépare les deux clôtures et décide selon la salle avant de sortir.'],
      criterios: ['Les pourcentages viennent-ils du journal de mics (pas de la mémoire) ?', 'La clôture choisie est-elle celle au meilleur pourcentage parmi celles que tu aimes encore ?', 'L’élément de clôture est-il marqué dans le set list ?'] },

    { id: 'm18-hora', titulo: 'E · La sélection et l’ordre de mon heure',
      objetivo: 'Passer du catalogue de bits au plan d’une heure : ce qui entre, dans quel ordre et pourquoi.',
      duracion: '35–50 min',
      consigna: `<p>Inventorie ton matériel vérifié avec des minutes réelles (du carnet ou des enregistrements du module 19). Applique les trois critères de sélection (vérifié, variété, jalon) et écarte avec motif ce qui n’entre pas. Ensuite ordonne la courbe : ouverture, premier pic, creux délibéré, escalade, clôture, avec des minutes estimées par bloc et les coutures (transitions) écrites entre les blocs.</p>`,
      fields: [
        { key: 'inventario', label: 'Inventaire de matériel vérifié (minutes réelles par pièce)', ph: '', tall: true },
        { key: 'descartes', label: 'Écarts motivés (ce qui n’entre pas et pourquoi)', ph: '', tall: true },
        { key: 'curva', label: 'La courbe de mon heure : blocs, minutes et transitions', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Inventaire vérifié : 52 min (salle de sport 9, déménagements 8, WhatsApp familial 12, ascenseurs 5, dentiste 6, repas qui traîne 7, app de la banque 5).\nÉcarts : app de la banque (actualité, périme avant la fin de la tournée) ; repas qui traîne (répète l’énergie de WhatsApp familial, même type de blague).\nCourbe : ouverture locale (3) → WhatsApp familial (12, premier pic) → ascenseurs (5, respiration) → déménagements (8) → dentiste (6, creux délibéré) → salle de sport (9, escalade) → clôture nouvelle (4) = 47 min + marge.\nCoutures : le frigo du WhatsApp mène au déménagement du frigo ; le dentiste finit sur « moins de trous » et ouvre la salle de sport.' }],
      consejos: ['Écarter avec motif écrit est ce qui évite le remords du mois prochain.', 'L’heure doit tenir en 50–55 minutes : le public aussi rit plus lentement que ta répétition.'],
      criterios: ['Les minutes sont-elles réelles (enregistrées), pas estimées à l’œil ?', 'Chaque écart a-t-il un motif ?', 'La courbe a-t-elle un pic, un creux délibéré et une clôture ?'] },

    { id: 'm18-estreno', titulo: 'F · La répétition générale de la première',
      objetivo: 'Concevoir et exécuter le plan d’essais de ton heure avant la vraie première.',
      duracion: '2–3 semaines (plan) · 60 min (répétition de bureau)',
      consigna: `<p>Écris ton plan de pré-première avec les trois niveaux (bureau, public bienveillant, blocs dans les mics) avec des dates réelles : quand tu répètes l’heure entière debout, qui tu réunis pour la répétition bienveillante et quelles pièces tu inaugures dans quels mics de ton calendrier. Ensuite fais tout de suite le niveau 1 : l’heure complète debout, chronomètre, en notant les trois points où tu te perds ou accélères et la durée réelle.</p>`,
      fields: [
        { key: 'plan', label: 'Le plan à trois niveaux avec dates', ph: '', tall: true },
        { key: 'escritorio', label: 'Résultat de la répétition de bureau (durée réelle + 3 points faibles)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Plan : 1) 12 mai, l’heure entière debout à la maison. 2) 19 mai, quatre amis, mesurer l’attention (sans demander de rires). 3) 23 et 30 mai : déménagements et dentiste dans les mics habituels ; ouverture locale écrite le jour du mic.\nBureau : 54:20 réelles (bien, marge de 6 min). Points : j’accélère à la couture déménagements→dentiste (la transition n’est pas écrite) ; je me perds à la minute 30 (il manque la respiration notée) ; la clôture nouvelle se remarque nouvelle (je l’enregistrerai au mic du 30).' }],
      consejos: ['La répétition bienveillante mesure l’attention, pas les rires : demander des rires à des amis enseigne des données fausses.', 'Ce que tu remarques à la répétition de bureau se répare par écrit, pas en répétant de mémoire.'],
      criterios: ['Le plan a-t-il des dates réelles pour les trois niveaux ?', 'Y a-t-il une durée réelle mesurée et trois points faibles notés ?'] }
  ],

  resultado: 'La carte de l’arc de ton prochain set avec du matériel réel, une fiche d’ouverture choisie parmi trois, le matériel organisé en blocs avec transitions écrites et courbe d’énergie révisée, et une clôture choisie par les données du journal de mics. Plus un document nouveau : ton ouverture par défaut, sauvegardée et vivante.'
}
);

window.DATA.modulos.push(
{
  id: 'm19',
  slug: 'grabacion-autoevaluacion',
  num: '19',
  titulo: 'Enregistrement et autoévaluation : la vraie salle est ton téléphone',
  sub: 'Ce que tu crois avoir dit, ce que tu as dit et ce que le public a entendu sont trois choses différentes. Ce module les met à la même table.',
  objetivo: 'Monter un système personnel d’enregistrement et d’analyse des mics : enregistrer toujours, écouter avec méthode (pas avec honte), mesurer les rires par minute et les pourcentages, repérer les minutes mortes et transformer chaque écoute en réécriture concrète. Basé sur le système d’enregistrement de Matt Nihill (Do You Talk Funny ?) et sur les exercices d’autoévaluation de Standup France.',
  comoUsarlo: 'Chaque exercice produit une fiche qui alimente la suivante : d’abord le protocole d’enregistrement, ensuite l’analyse d’un set concret, ensuite la métrique et enfin la réécriture. Combine-le avec le journal de mics (module 15) et l’analyseur de texte des Outils.',
  secciones: [
    { t: 'Enregistrer toujours : l’archive est le maître', h: `
      <p>Matt Nihill consacre un chapitre entier à ceci : <strong>enregistre tous tes sets, tous, sans exception</strong> — y compris les désastreux. La mémoire de l’humoriste est généreuse envers elle-même les bonnes soirées et cruelle les mauvaises ; l’enregistrement est la seule donnée objective. Une archive par set, avec date, salle et minutes, crée en quelques mois quelque chose de plus précieux que n’importe quel conseil : ta <strong>ligne de base</strong>, le registre de comment tu sonnais quand tu as commencé.</p>
      <p>Protocole minimum (le portable suffit) :</p>
      <ul class="compact">
        <li>Enregistre <strong>depuis la salle</strong> si tu peux (une petite table, un ami, le bar) : la référence, c’est ce qu’entend le public, pas ce qui sort de la baffle.</li>
        <li>Note dans le journal de mics la date et l’ordre des pièces <strong>avant</strong> de monter : après, tu ne t’en souviendras pas.</li>
        <li>Nomme les fichiers avec la date et la salle. Un fichier appelé <em>audio_003.m4a</em> n’est jamais écouté.</li>
        <li>La soirée du mic ne s’analyse pas : elle s’enregistre. L’analyse est un travail de table, avec du temps.</li>
      </ul>
` },
    { t: 'Écouter avec méthode : rires, sourires et silences', h: `
      <p>Écouter son propre set sans méthode ne produit que de la honte. Avec méthode, ça produit du matériel. La première écoute (une seule fois, sans arrêter) marque trois choses : <strong>où la salle a ri</strong> (rire réel), <strong>où elle a seulement souri</strong> (complicité, pas rire) et <strong>où on a entendu un silence avec des toux</strong> (la mort). Ne corrige rien pendant l’écoute : marque seulement les temps.</p>
      <p>À la deuxième écoute, pour chaque marque, note la cause probable :</p>
      <ol class="compact">
        <li><strong>Gros rire :</strong> pourquoi ça a fonctionné ? (surprise, callback, attitude, audace) — c’est ta signature, protège-la.</li>
        <li><strong>Sourire sans rire :</strong> presque toujours un setup trop long ou une chute enterrée entre les mots. C’est du matériel à raccourcir, pas du mauvais matériel.</li>
        <li><strong>Silence :</strong> la chute manquait-elle, la prémisse était-elle comprise, était-ce le mauvais sujet pour cette salle ? Trois morts d’affilée sur le même sujet = le sujet n’est pas encore le tien.</li>
        <li><strong>Rires de l’humoriste lui-même ou remplissage</strong> (« vous savez ? », « hein ? », « c’est-à-dire ») : du bruit qui mange du temps. On coupe sans pitié.</li>
      </ol>
` },
    { t: 'Métriques personnelles : densité, meilleur minute et minute morte', h: `
      <p>Avec deux ou trois sets enregistrés, tu peux calculer tes chiffres réels, les mêmes que ceux du journal de mics mais maintenant avec des preuves : <strong>pourcentage de pièces qui fonctionnent</strong> (rires réels / pièces totales), <strong>rires par minute</strong> (la densité de rire que poursuit tout le métier) et la <strong>minute morte</strong> — le passage le plus long sans réaction du public. Cette minute est ta tâche d’écriture numéro un : n’ajoute pas de matériel nouveau, répare celui que tu as déjà.</p>
      <p>Règles d’interprétation honnêtes :</p>
      <ul class="compact">
        <li>Compare-toi à <strong>toi-même</strong>, pas aux spéciaux : 15 % de grandes pièces dans un open mic, c’est un bon chiffre.</li>
        <li>Une pièce n’est « vérifiée » que lorsque la salle a réagi dans <strong>deux salles distinctes</strong>. Une soirée n’est pas une donnée.</li>
        <li>La vraie amélioration entre sets, c’est 1–2 pièces par cycle. Si « tu as tout réécrit », tu n’as rien mesuré.</li>
      </ul>
` },
    { t: 'La boucle : enregistrer, écouter, réécrire, répéter', h: `
      <p>Le métier avance en cycles : <strong>monter → enregistrer → écouter avec méthode → réécrire ce qui est marqué → retester ce qui est réécrit</strong>. Nihill insiste : le deuxième point — retester — est là où tout s’abandonne : le matériel réécrit qui ne retourne pas sur scène n’est que de la littérature. Chaque cycle devrait durer une ou deux semaines, et chaque cycle devrait se terminer par une version nouvelle dans le carnet (l’éditeur de textes garde la version précédente : sers-t’en pour comparer ce qui a changé).</p>
      <p>Signal de maturité : quand tu peux prédire avant de monter ce qui va fonctionner et ce qui ne fonctionnera pas, et te tromper rarement. Ce moment n’arrive qu’avec des enregistrements accumulés — jamais avant.</p>
` }
  ],
  ejercicios: [
    { id: 'm19-protocolo', titulo: 'A · Ton protocole d’enregistrement',
      objetivo: 'Définir, par écrit, le système avec lequel tu enregistreras les prochains mics.',
      duracion: '15 min',
      consigna: `<p>Décide les règles fixes de ton système : où tu places le portable ou qui enregistre, comment tu nommes les fichiers, ce que tu notes avant de monter et ce que tu laisses pour l’écoute. Un protocole décidé aujourd’hui évite le « je ne l’ai pas enregistré » de demain.</p>`,
      fields: [
        { key: 'sistema', label: 'Où et comment j’enregistrerai (téléphone, ami, enregistreur de la salle)', ph: 'Ex. : téléphone sur la table du fond, mode avion, enregistreur natif…', tall: true },
        { key: 'nombrar', label: 'Comment je nommerai chaque fichier', ph: 'Ex. : 2026-03-14_barsito_set1.m4a', tall: false },
        { key: 'antes', label: 'Ce que je noterai TOUJOURS avant de monter', ph: 'Ex. : date, salle, ordre des pièces, objectif de la soirée…', tall: true },
        { key: 'despues', label: 'Ce que je laisserai pour l’écoute (ne pas analyser la même soirée)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Portable sur la table du fond, mode avion, enregistreur natif.\nFichiers : AAAA-MM-JJ_salle_set.\nAvant de monter je note : salle, ordre et objectif de la soirée.\nL’écoute, le lendemain avec un café.' }],
      consejos: ['Le meilleur système est celui qui fonctionnera un mardi de paresse : moins il y a de pas, mieux c’est.', 'Teste le protocole une nuit entière avant de le déclarer définitif.'],
      criterios: ['Le protocole tient-il en une phrase par point ?', 'Ça dépend-il de toi et non de la collaboration de la salle ?'] },
    { id: 'm19-escucha', titulo: 'B · Les trois écoutes d’un set',
      objetivo: 'Analyser un enregistrement réel (ou imaginé en détail) en deux passages avec repères de temps.',
      duracion: '30\u201340 min',
      consigna: `<p>Prends un set enregistré (si tu n’en as pas encore, utilise le dernier dont tu te souviennes pièce par pièce). Première écoute : marque les rires (R), les sourires (S) et les silences (—) avec des minutes approximatives. Deuxième écoute : pour chaque marque note la cause probable et l’action : protéger, raccourcir, réécrire ou retirer.</p>`,
      fields: [
        { key: 'marcas', label: 'Carte du set (minute + R/S/—)', ph: 'Ex. : 0:30 R grand / 2:10 S / 3:40 — …', tall: true },
        { key: 'causas', label: 'Cause probable de chaque marque', ph: '', tall: true },
        { key: 'acciones', label: 'Action par pièce : protéger / raccourcir / réécrire / retirer', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '0:00 ouverture S · 0:40 première blague R · 2:10 histoire familiale — · 3:00 chute nouvelle R · 4:30 tag S.\nCause du silence de 2:10 : setup de 45 secondes sans image.\nAction : raccourcir à 20 et ajouter un détail visuel.' }],
      consejos: ['Écoute le premier passage sans arrêter : si tu t’arrêtes pour éditer, la carte ment.', 'Écris la cause comme hypothèse, pas comme sentence : la salle du bas confirmera ou tuera la théorie.'],
      criterios: ['Y a-t-il des marques avec des minutes concrètes, pas des impressions ?', 'Chaque marque a-t-elle une action assignée ?'] },
    { id: 'm19-metricas', titulo: 'C · Tes chiffres réels',
      objetivo: 'Calculer pourcentage de succès, densité de rire et minute morte d’un set.',
      duracion: '20 min',
      consigna: `<p>Avec la carte de l’exercice B (ou du journal de mics), calcule : pièces que la salle a ri ÷ pièces totales ; gros rires ÷ minutes de set ; et le passage le plus long sans réaction. Compare avec ton set précédent, pas avec personne d’autre.</p>`,
      fields: [
        { key: 'porcentaje', label: 'Pourcentage de pièces qui ont fonctionné', ph: 'Ex. : 7 sur 12 = 58 %', tall: false },
        { key: 'densidad', label: 'Grands rires par minute', ph: 'Ex. : 3 rires en 8 min = 0,4/min', tall: false },
        { key: 'muerto', label: 'Ta minute morte (minute début–fin et ce qu’il y avait là)', ph: '', tall: true },
        { key: 'comparar', label: 'Comparé à ton set précédent : ce qui a monté et ce qui a baissé', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: '7 pièces sur 9 ont fait rire : 78 %.\nGros rires : 5 en 6 minutes (0,8 par minute ; le mois dernier, 0,5).\nMinute morte : 4:10–5:20, l’histoire de la salle de sport.\nComparé au set précédent, la densité monte et l’ouverture baisse.' }],
      consejos: ['Compare-toi à toi, pas à l’humoriste de la vidéo : publics et salles ne sont pas comparables.', 'Un seul chiffre ne décide rien : regarde la tendance de trois sets avant de réécrire une pièce.'],
      criterios: ['Les chiffres sortent-ils d’une carte avec des marques, pas de la mémoire ?', 'La minute morte est-elle localisée dans le temps ?'] },
    { id: 'm19-reescritura', titulo: 'D · Opération minute morte',
      objetivo: 'Réécrire le passage sans rires en utilisant un seul outil, pas cinq.',
      duracion: '25 min',
      consigna: `<p>Prends la minute morte identifiée. Choisis UNE opération : raccourcir le setup à la moitié, avancer la chute à la première phrase possible, changer l’ordre des pièces autour, ou retirer une pièce qui freine. Écris la version avant et la version après et compare-les dans l’éditeur de textes (garde la version).</p>`,
      fields: [
        { key: 'antes', label: 'Version actuelle du passage', ph: '', tall: true },
        { key: 'operacion', label: 'La seule opération choisie (et pourquoi celle-là)', ph: '', tall: true },
        { key: 'despues', label: 'Version réécrite', ph: '', tall: true },
        { key: 'prueba', label: 'Quand tu le testeras à nouveau (salle et date)', ph: '', tall: false }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Avant (70 s) : présentation de la salle de sport + trois motifs + chute.\nAprès (35 s) : motif absurde en premier, chute dans la deuxième phrase, le reste dehors.\nOpération choisie : avancer la chute.\nTest : open mic du jeudi.' }],
      consejos: ['Une opération par passe : si tu mélanges raccourcir, réordonner et réécrire, tu ne sauras jamais ce qui a fonctionné.', 'Garde la version précédente : les minutes mortes reviennent parfois avec un autre public.'],
      criterios: ['UNE seule opération a-t-elle été choisie et exécutée entièrement ?', 'La nouvelle version est-elle plus courte ou plus directe que la précédente ?'] }
  ],
  resultado: 'Un protocole d’enregistrement par écrit, un set analysé avec carte de marques et causes, tes trois métriques réelles calculées, et la minute morte réécrite avec une seule opération et une date de nouveau test. Plus l’habitude qui reste installée : chaque mic génère un enregistrement et chaque enregistrement génère une réécriture.'
},
{
  id: 'm20',
  slug: 'aprender-maestros',
  num: '20',
  titulo: 'Apprendre des maîtres : vision active des spéciaux classiques',
  sub: 'Regarder la comédie en fan, tu le fais déjà. Ce module apprend à la regarder en artisan : avec fiche, crayon et questions.',
  objetivo: 'Transformer les spéciaux classiques en matériel d’étude : analyser structure, personnage scénique, mécanismes et callbacks avec une fiche de visionnage actif, comparer les styles sur le même mécanisme et transposer ce qui est appris à ton propre matériel. Avec les grands référents du milieu : George Carlin, Richard Pryor, Bill Hicks et Hannah Gadsby.',
  comoUsarlo: 'Il faut du temps de visionnage réel : choisis un spécial par semaine. La fiche de l’exercice A est réutilisable pour n’importe quel spécial ; les exercices peuvent être répétés avec chaque maître. Règle d’or du module : on vole la structure, jamais la blague.',
  secciones: [
    { t: 'Voir en artisan, pas en fan', h: `
      <p>Il y a deux manières de regarder un spécial : se laisser porter (légitime, c’est son travail) ou <strong>regarder avec la question constante de « comment s’y prend-il ? »</strong>. La vision active change les questions : pas « est-ce drôle ? » mais « pourquoi la salle a-t-elle ri MAINTENANT et pas dix secondes avant ? », « qu’a-t-il raconté de lui avant de lâcher la première blague ? », « où garde-t-il l’information qu’utilisera le callback final ? ».</p>
      <p>Trois ajustements immédiats pour regarder comme un artisan :</p>
      <ul class="compact">
        <li><strong>Premier passage complet</strong> en spectateur (sans crayon). Si ça ne fonctionne pas comme spectacle, l’analyse est superflue.</li>
        <li><strong>Deuxième passage par blocs</strong> de 5–10 minutes, avec pause, en notant structure et mécanismes.</li>
        <li><strong>Une seule question par passage</strong> (aujourd’hui : uniquement les callbacks ; demain : uniquement les attitudes). Tout voir à la fois, c’est ne rien voir.</li>
      </ul>
` },
    { t: 'Les spéciaux de référence', h: `
      <p>Quatre spéciaux classiques et faciles à trouver, chacun enseigne une leçon différente :</p>
      <ul class="compact">
        <li><strong>Richard Pryor — Live in Concert (1979) :</strong> le personnage scénique total. Pryor ne raconte pas des blagues : il incarne des personnages, joue les scènes (act-out) et transforme sa propre vie — blessures comprises — en matériel. Regarde-le pour étudier <strong>l’act-out et la vérité personnelle</strong>.</li>
        <li><strong>George Carlin — Jammin’ in New York (1992) :</strong> l’écriture comme architecture. Carlin travaillait chaque mot pendant des années et montait ses spéciaux comme des pièces avec thème et variations. Regarde-le pour étudier <strong>la prémisse et la construction cumulative</strong> : comment une liste devient un édifice.</li>
        <li><strong>Bill Hicks — Relentless (1992) :</strong> l’attitude comme moteur. Hicks maintient une tension morale constante (colère, inconfort, prophétie) et la salle rit depuis le malaise. Regarde-le pour étudier <strong>l’attitude soutenue</strong> et le courage de ne pas chercher l’approbation.</li>
        <li><strong>Hannah Gadsby — Nanette (2018) :</strong> le retournement d’attentes à l’échelle du spectacle entier. Gadsby construit des blagues apparemment conventionnelles puis démonte le mécanisme lui-même. Regarde-la pour étudier <strong>l’attente du public</strong> : ce que promet un setup, et ce qui arrive quand tu décides de ne pas le payer.</li>
      </ul>
      <p>Ce ne sont pas les seuls ni les « meilleurs » : ce sont quatre fenêtres différentes sur le même métier. Ajoute ensuite les tiens — les humoristes de ta langue et de ta scène comptent double.</p>
` },
    { t: 'La fiche d’analyse : structure, personnage, mécanismes, écho', h: `
      <p>La fiche de visionnage a quatre rubriques, toujours dans cet ordre :</p>
      <ol class="compact">
        <li><strong>Structure :</strong> comment ouvre-t-il ? Où place-t-il le pic ? Comment clôt-il ? Combien de blocs thématiques a-t-il et comment a-t-il cousu les transitions (module 18) ?</li>
        <li><strong>Personnage scénique :</strong> comment se définit-il dans les deux premières minutes ? Quelle est sa contradiction centrale (module 07) ? Quelle attitude dominante soutient-il ?</li>
        <li><strong>Mécanismes :</strong> marque trois blagues concrètes et classe-les avec l’axe des mécanismes (exagération, règle de trois, double sens, retournement, act-out, listes…). Quel mécanisme domine le spécial ?</li>
        <li><strong>Écho :</strong> repère deux callbacks. Combien de minutes séparent l’original de l’écho ? Qu’a-t-il fait pour que tu te souviennes de l’original sans qu’il paraisse important ?</li>
      </ol>
      <p>Un spécial bien analysé avec cette fiche rapporte plus que vingt regardés d’un trait.</p>
` },
    { t: 'Voler la structure, pas la blague', h: `
      <p>Tout humoriste apprend en imitant — et la limite est nette : <strong>la technique est un héritage commun, la blague est une propriété</strong>. Copier la structure d’une grande blague (l’escalade, le retournement, le timing) et la remplir avec ta vérité est un hommage et une école ; copier la phrase, c’est du vol, et dans une petite salle ça se découvre en une soirée.</p>
      <p>Le test en deux questions avant de monter n’importe quel matériel né de l’analyse : 1) la blague raconte <strong>ta</strong> vécu ou le sien ? 2) si l’humoriste original écoutait ta version, reconnaîtrait-il la structure mais pas la blague ? Si les deux réponses sont oui, c’est de l’apprentissage.</p>
` }
  ],
  ejercicios: [
    { id: 'm20-ficha', titulo: 'A · Fiche de visionnage actif',
      objetivo: 'Analyser un spécial classique complet avec la fiche de quatre rubriques.',
      duracion: '90 min (avec visionnage)',
      consigna: `<p>Choisis un spécial (ou le fragment de 15 minutes que tu connais le mieux). Deux passages : un entier en spectateur, l’autre par blocs avec la fiche. Remplis les quatre rubriques avec des repères de temps concrets.</p>`,
      fields: [
        { key: 'especial', label: 'Spécial choisi et humoriste', ph: '', tall: false },
        { key: 'estructura', label: 'Structure : ouverture, blocs, pic, clôture (avec minutes)', ph: '', tall: true },
        { key: 'persona', label: 'Personnage scénique : définition, contradiction centrale, attitude', ph: '', tall: true },
        { key: 'mecanismos', label: 'Trois blagues classées par mécanisme', ph: '', tall: true },
        { key: 'eco', label: 'Deux callbacks : séparation en minutes et comment l’original a été planté', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Spécial classique choisi.\nOuverture 0:00–3:00 : présente son personnage et le pacte de la soirée.\nPic à la 22e minute : callback du deuxième bloc.\nPersonnage : pessimiste joyeux ; contradiction : il abandonne à la maison mais pas sur scène.\nBlagues : exagération à la minute 6, littéralité à la 12, act-out à la 18.\nCallbacks plantés à 14 et 24 minutes de distance.' }],
      consejos: ['Premier passage sans stylo : si tu analyses pendant que tu ris, tu perds les deux choses.', 'Si une rubrique résiste (les callbacks, presque toujours), baisse-la à un fragment de 15 minutes et regarde-la à nouveau.'],
      criterios: ['Y a-t-il des marques de temps concrètes ?', 'La deuxième passe a-t-elle été faite avec une seule question ?'] },
    { id: 'm20-comparar', titulo: 'B · Deux maîtres, un même mécanisme',
      objetivo: 'Comparer comment deux humoristes différents résolvent le même mécanisme.',
      duracion: '40 min',
      consigna: `<p>Choisis un mécanisme (par exemple exagération ou act-out) et deux maîtres. Trouve une blague de chacun qui l’utilise et compare : ce que fait le setup de chacun, où est la surprise, combien de temps ça prend. La conclusion doit être applicable à ton matériel.</p>`,
      fields: [
        { key: 'mecanismo', label: 'Mécanisme choisi', ph: '', tall: false },
        { key: 'a', label: 'Humoriste A : la blague et comment il la construit', ph: '', tall: true },
        { key: 'b', label: 'Humoriste B : la blague et comment il la construit', ph: '', tall: true },
        { key: 'conclusion', label: 'Ce que tu copies (la structure) pour ton matériel', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Mécanisme : exagération.\nLe maître A emmène la chute vers un objet domestique et coupe net ; le maître B enchaîne trois marches et chute vers la salle.\nJe copie de A la coupe sans explication et de B la dernière marche dirigée vers le public : dans mon bit de la salle de sport, je pose la troisième marche à la première rangée.' }],
      consejos: ['Choisis un mécanisme que tu utilises déjà : comparer ce que tu ne pratiques pas ne se traduit en rien.', 'Clore toujours avec la ligne « qu’est-ce que je copie » : si tu ne l’écris pas, l’exercice reste en fan.'],
      criterios: ['Les deux exemples sont-ils réels et citables (spécial et minute) ?', 'La conclusion est-elle applicable à l’une de tes blagues concrètes ?'] },
    { id: 'm20-homenaje', titulo: 'C · Hommage structurel',
      objetivo: 'Écrire une blague à toi en utilisant la structure exacte d’une blague classique.',
      duracion: '25 min',
      consigna: `<p>Prends une blague classique que tu admires. Démonte-la en squelette (prémisse, setup, surprise, tag) — par écrit. Ensuite écris une blague à toi qui respecte le squelette mais parle de TON vécu. Compare les deux dans l’éditeur de textes : si en lisant ta version tu te souviens de l’originale, c’est encore une copie ; si tu te souviens de ton histoire, c’est un hommage.</p>`,
      fields: [
        { key: 'original', label: 'Blague classique et son squelette démonté', ph: 'Prémisse : … / Setup : … / Surprise : … / Tag : …', tall: true },
        { key: 'tuyo', label: 'Ta blague sur le même squelette', ph: '', tall: true },
        { key: 'test', label: 'Test des deux questions : ton vécu ? structure oui, blague non ?', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Classique : une blague célèbre sur la belle-mère.\nSquelette : prémisse universelle, trois indices sérieux, retournement vers le monde petit.\nMa version avec le même squelette sur le syndic de mon immeuble.\nTest : ça parle de mon escalier (oui) et la structure est la sienne mais la blague non (conforme).' }],
      consejos: ['Démonte la blague par écrit, avec des phrases, pas de mémoire : la mémoire embellit.', 'Si ta version te fait rappeler l’originale en la lisant, change de sujet, pas de structure.'],
      criterios: ['Le squelette est-il écrit à part, pas déduit de mémoire ?', 'Ta version passe-t-elle les deux questions du test ?'] },
    { id: 'm20-ruta', titulo: 'D · Ma route de maîtres',
      objetivo: 'Planifier quels trois humoristes tu étudieras ce mois et avec quelle question chacun.',
      duracion: '15 min',
      consigna: `<p>Choisis trois humoristes (classiques, actuels ou de ta scène locale). Pour chacun décide : quel spécial ou quel matériel tu verras, et l’UNIQUE question d’analyse que tu emporteras (personnage, mécanisme, structure, écho, attitude…). Répartis les visionnages par semaines.</p>`,
      fields: [
        { key: 's1', label: 'Semaine 1 : qui, quel matériel, quelle question', ph: '', tall: true },
        { key: 's2', label: 'Semaine 2 : qui, quel matériel, quelle question', ph: '', tall: true },
        { key: 's3', label: 'Semaine 3 : qui, quel matériel, quelle question', ph: '', tall: true },
        { key: 'entrega', label: 'Comment tu livreras ce que tu as appris (fiche, nouvelle blague, réécriture…)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Semaine 1 : un classique des années quatre-vingt-dix, question : comment clôt-il les blocs ?\nSemaine 2 : une humoriste actuelle, question : où plante-t-elle les callbacks ?\nSemaine 3 : quelqu’un de ma scène locale, 10 minutes dans un open mic, question : comment sauve-t-il les silences ?\nLivraison : une fiche et une blague nouvelle par semaine.' }],
      consejos: ['Une question par visionnage : avec trois questions tu n’en verras aucune.', 'Mieux vaut trois fois de suite le même maître que trois maîtres différents : la deuxième et la troisième écoute sont celles qui enseignent.'],
      criterios: ['Chaque visionnage a-t-il UNE question ?', 'Y a-t-il une livraison concrète à la fin du mois ?'] }
  ],
  resultado: 'Un spécial analysé avec la fiche complète (structure, personnage, mécanismes et écho avec repères de temps), une comparaison de deux maîtres sur le même mécanisme, une blague à toi construite comme hommage structurel qui passe le test des deux questions, et une route de visionnage pour le mois prochain. Les maîtres cessent d’être des idoles et deviennent des professeurs.'
},
{
  id: 'm21',
  slug: 'tema-tesis-punto-vista',
  num: '21',
  titulo: 'Sujet, thèse et point de vue',
  sub: 'Un sujet, c’est de quoi tu parles. Une thèse, c’est ce que tu défends. Un monologue sans thèse est une liste de blagues ; avec thèse, c’est un point de vue avec des blagues dedans.',
  objetivo: 'Distinguer sujet, thèse et point de vue (la leçon centrale du monologue de stand-up), décider de quel camp du sujet tu es prêt à rester, et choisir consciemment entre comédie de mœurs et comédie d’actualité selon ton matériel. Renforce les modules 02 (angle) et 07 (style).',
  comoUsarlo: 'Travaille-le avec un sujet que tu aies déjà en développement. Le module est court mais exige de l’honnêteté : la thèse ne s’invente pas, elle se découvre en écrivant. Si à la fin tu ne peux pas dire ta thèse en une phrase avec verbe, tu ne l’as pas encore.',

  secciones: [
    { t: 'Sujet n’est pas thèse : la différence qui ordonne le monologue', h: `
      <p>Le <strong>sujet</strong> est le domaine dont tu parles : « les anniversaires de famille », « le travail de bureau », « ma mère et la technologie ». La <strong>thèse</strong> est ce que tu défends sur ce sujet, formulé comme un énoncé discutable : « dans cette famille, les anniversaires sont une formalité de loyauté, pas une fête », « le travail de bureau n’entraîne à rien : c’est la répétition générale d’une pièce qui ne se joue jamais », « ma mère n’utilise pas la technologie, elle la négocie ».</p>
      <p>La différence est opérationnelle. Le sujet organise les blocs ; la thèse décide <strong>quelles blagues entrent</strong> : si une blague ne défend pas (et n’attaque pas) ta thèse, elle est de trop même si elle est drôle. Dans le monologue classique en trois actes (cours de Tomàs Fuentes, voir bibliographie), la thèse est ce qui soutient le deuxième acte : quand les blagues faiblissent, c’est le point de vue qui maintient le public de ton côté.</p>
      <div class="inset"><strong>Test de la phrase avec verbe :</strong> « les anniversaires de ma famille » est un sujet. « Dans ma famille, les anniversaires sont des recensements avec gâteau » est une thèse : elle a un verbe, un jugement, et quelqu’un pourrait la discuter. Si ta phrase ne vexerait personne dans ta famille, c’est probablement encore un sujet.</div>
` },
    { t: 'Le point de vue fort : le camp où tu restes', h: `
      <p>Le point de vue, c’est la thèse dite avec ton caractère. Esther Gimeno le pose sans détour (voir bibliographie) : écris sur toi, avec ton opinion forte, et choisis d’être genuíno avant d’être original. Un point de vue fort a trois traits :</p>
      <ul class="compact">
        <li><strong>Il prend parti pour quelqu’un</strong> (toi, presque toujours) : il ne décrit pas le conflit, il a un gagnant.</li>
        <li><strong>Il peut être discuté</strong> : si personne du public ne penserait le contraire, ce n’est pas fort, c’est de l’ambiance.</li>
        <li><strong>Il survit à ses pires défenseurs</strong> : tu peux le dire mal, avec hâte et avec peur, et la phrase continue de soutenir le bit.</li>
      </ul>
      <p>Attention au piège de l’impopulaire de façade : l’opinion forte n’est pas la plus polémique, c’est la plus tienne. Une thèse modérée mais exacte gagne face à une polémique détruite par la fausseté.</p>
` },
    { t: 'Costumbrismo et actualité : deux calendriers distincts', h: `
      <p>La comédie <strong>de mœurs</strong> parle de coutumes qui changent à peine : le repas qui traîne, les groupes WhatsApp, les achats de Noël, le dentiste. Avantages : le matériel vieillit bien, le public le reconnaît toujours et tu peux le réutiliser pendant des années. Inconvénients : tu affronteras mille versions de la même observation, et la tienne a besoin d’un détail propre qui la distingue.</p>
      <p>La comédie d’<strong>actualité</strong> parle de ce qui s’est passé cette semaine. Avantages : l’urgence multiplie le rire (le public arrive déjà prédisposé) et la concurrence directe est moindre. Inconvénients : ça se périme vite, ça exige une réécriture constante, et parfois le sujet n’est pas drôle en soi — si l’actualité n’a pas laissé en toi de colère, de peur ou d’absurde, il n’y a pas d’angle : il y a une chronique.</p>
      <p>La question pratique n’est pas « lequel est meilleur » mais <strong>« quel calendrier je veux pour mon spectacle ? »</strong> : une heure de mœurs peut tourner des années ; une heure d’actualité impose un entretien continu. Beaucoup de monologuistes mélangent : un bloc de mœurs comme colonne vertébrale, un bloc d’actualité comme ouverture renouvelable.</p>
` }
  ],

  ejercicios: [
    { id: 'm21-tesis', titulo: 'A · Du sujet à la thèse (avec verbe et camp)',
      objetivo: 'Transformer trois sujets à toi en thèses discutables et choisir celle qui tient un bit complet.',
      duracion: '25–35 min',
      consigna: `<p>Prends trois sujets de ton inventaire (module 01). Pour chacun écris : le sujet en trois mots, la thèse en une phrase avec verbe et camp (que quelqu’un de ta vie pourrait discuter), ton point de vue en une phrase de plus (pourquoi toi, pourquoi maintenant) et trois blagues ou idées qui <strong>défendent</strong> cette thèse — pas qui parlent du sujet : qui défendent l’énoncé. Ensuite, le test : barre chaque idée qui fonctionnerait pareil avec une autre thèse ; ce qui survit est à toi.</p>`,
      fields: [
        { key: 't1', label: 'Sujet 1 : sujet / thèse / point de vue / trois blagues qui la défendent', ph: 'Sujet : …\nThèse : … (avec verbe et camp)\nPoint de vue : …\nBlagues : 1) 2) 3)', tall: true },
        { key: 't2', label: 'Sujet 2', ph: '', tall: true },
        { key: 't3', label: 'Sujet 3', ph: '', tall: true },
        { key: 'elegida', label: 'La thèse choisie et pourquoi (test du raturage inclus)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Sujet : les anniversaires de famille.\nThèse : dans ma famille, les anniversaires sont des recensements avec gâteau : personne ne célèbre, tout le monde enregistre.\nPoint de vue : je suis celui qui note, donc je suis complice et victime à la fois.\nBlagues : 1) « Ma tante m’interroge sur ma vie au format questionnaire : travail, couple, logement. Si je réponds vite, elle me laisse aller aux toilettes. » 2) « Ici le gâteau ne se coupe pas : il se distribue par ordre de mérite. » 3) « Ma grand-mère souffle les bougies en disant “au cas où” : c’est la seule du village avec une assurance vie rituelle. »\nTest : la 3 fonctionne pareil avec n’importe quelle famille à thèse différente ; je la barre. Survivent 1 et 2 : la thèse tient.' }],
      consejos: ['Si ta thèse ne dérange personne de concret, elle reste un sujet.', 'Les blagues de thèse discutent avec la réalité, elles ne décorent pas le sujet.'],
      criterios: ['Chaque thèse a-t-elle un verbe, un camp et quelqu’un de réel qui la contesterait ?', 'Au moins deux blagues survivent-elles au test du raturage ?'] },
    { id: 'm21-costumbre', titulo: 'B · Mœurs ou actualité : le calendrier de mon matériel',
      objetivo: 'Classer ton matériel par calendrier et décider consciemment ton mélange.',
      duracion: '20–30 min',
      consigna: `<p>Liste dix pièces à toi (blagues, bits, idées). Classe chacune : mœurs (fonctionnera pareil dans cinq ans), actualité (périme en mois) ou mixte. Pour celles d’actualité, note leur date de péremption estimée et ce qu’il faudrait pour les renouveler. Ensuite décide ton calendrier : colonne de mœurs avec ouverture renouvelable, heure d’actualité avec entretien continu, ou mœurs pures ? Écris la décision et la règle d’entretien qui en découle (combien de matériel nouveau par mois).</p>`,
      fields: [
        { key: 'clasificacion', label: 'Les dix pièces classées (mœurs / actualité / mixte + péremption)', ph: '', tall: true },
        { key: 'decision', label: 'Mon calendrier et sa règle d’entretien', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Mœurs (7) : le repas qui traîne, les groupes WhatsApp, le dentiste, les achats de Noël, les ascenseurs, le tonton des chutes, la sieste du dimanche.\nActualité (2) : l’app de la banque qui me bloque par sécurité (périme quand ils changeront l’app ; renouvelable en changeant le nom de l’obstacle), les appels commerciaux.\nMixte (1) : les anniversaires sur les réseaux.\nDécision : colonne de mœurs ; l’actualité uniquement comme ouverture renouvelable, 30 minutes le premier dimanche de chaque mois.' }],
      consejos: ['Une pièce d’actualité sans date de péremption écrite est une pièce oubliée qui reviendra mordre.', 'Le matériel mixte est de l’or : il vieillit à moitié et se renouvelle avec une phrase.'],
      criterios: ['Les dix pièces sont-elles classées avec une péremption réaliste ?', 'La décision de calendrier inclut-elle une règle d’entretien concrète ?'] }
  ],
  resultado: 'Trois sujets transformés en thèses discutables avec des blagues qui les défendent, une thèse choisie qui survit au test du barré, et ton calendrier décidé (mœurs, actualité ou mélange) avec une règle d’entretien par écrit. Ton monologue passe de liste de blagues à point de vue avec des blagues dedans.'
},

{
  id: 'm22',
  slug: 'historia-standup',
  num: '22',
  titulo: 'Une petite histoire du stand-up',
  sub: 'Du vaudeville à la comédie 2.0 : un siècle de gens qui font rire debout, raconté pour l’utiliser, pas pour le mémoriser.',
  objetivo: 'Parcourir les cinq étapes de l’histoire du stand-up (le programme d’écriture de monologues comiques de Pepe Macías, Fundación SGAE, voir bibliographie) et s’entraîner avec un exercice pratique par époque : rire sans mots, passer du dialogue au monologue, la comédie engagée, l’absurde et les limites du dicible.',
  comoUsarlo: 'Ce module se peut lire comme contexte ou travailler comme entraînement : chaque époque inclut son exercice pratique original. Ce n’est pas de l’histoire à citer en scène ; c’est de l’histoire pour comprendre d’où vient chaque outil que tu utilises déjà sans le savoir.',

  secciones: [
    { t: 'Le début : le vaudeville et raconter sans mots (Chaplin contre Keaton)', h: `
      <p>Le stand-up ne naît pas du microphone : il naît du vaudeville, le théâtre de variétés où chaque numéro devait se gagner une salle bruyante en quelques minutes. De là viennent deux traditions qui cohabitent encore : l’humoriste qui <strong>parle</strong> (l’anecdote, la blague de structure) et l’humoriste qui <strong>agit</strong> (le gag physique, la pantomime).</p>
      <p>Le cinéma muet a poussé la seconde à l’extrême : Charles Chaplin construisait la scène pour que le public sache ce que le personnage ressent, tandis que Buster Keaton gardait le visage imperturbable dans un monde qui s’effondrait — deux manières opposées et complémentaires de gérer la distance entre le personnage et le désastre.</p>
      <p>Ce qui reste pour toi : le rire sans mots existe et s’entraîne. Le corps raconte avant que la bouche ne s’ouvre (module 16), et un gag physique bien construit se comprend dans n’importe quelle langue et n’importe quelle décennie.</p>
` },
    { t: 'Les classiques : rythme, screwball et sitcom (Plaute inclus)', h: `
      <p>La comédie classique hollywoodienne — le screwball des années trente et quarante, l’escrime verbale d’Ernst Lubitsch, la construction chirurgicale de Billy Wilder — a fixé le modèle du dialogue comme combat : deux personnages aux intentions opposées échangeant des phrases à la vitesse du duel. Et le modèle est plus vieux qu’il n’y paraît : la comédie de situation descend directement de Plaute — personnages archétypaux, quiproquos accumulés et un dénouement qui ordonne tout.</p>
      <p>Ce qui reste pour toi : le rythme est structurel, pas décoratif. Et la sitcom enseigne la mécanique du personnage récurrent : un caractère fixe qui réagit toujours pareil devant des situations différentes. Cette formule (personnage fixe + situations changeantes) est celle de ton personnage scénique (module 06).</p>
` },
    { t: 'La nouvelle comédie : d’Allen à Pryor en passant par Lenny et Carlin', h: `
      <p>Dans les années soixante et soixante-dix, le stand-up a cessé d’être un numéro de music-hall et est devenu un point de vue. Lenny Bruce a parlé de ce dont on ne parlait pas et en a payé le prix juridique ; George Carlin a transformé la colère en architecture verbale ; Richard Pryor a mis sa vie entière — blessures comprises — sur la scène. En parallèle, Woody Allen a démontré que le névrosé urbain est aussi du matériel de premier ordre. La formule de la période se résume dans l’équation classique des ateliers : la comédie, c’est la tragédie plus le temps — la question est de savoir combien de temps.</p>
      <p>Ce qui reste pour toi : les sujets politiques, raciaux et d’humour sexuel ne sont pas des sujets interdits ; ce sont des sujets où la bonne cible et la distance (module 12) comptent le double. Et l’équation « tragédie plus temps » est littérale : le même fait, raconté trop tôt, fait mal ; raconté avec la juste distance, il fait rire (le recul du module 01, c’est exactement cela).</p>
` },
    { t: 'L’off comedy : l’absurde comme critique (Andy Kaufman et Gila)', h: `
      <p>Hors du circuit commercial est née une comédie qui ne demandait pas le rire immédiat : l’absurde comme forme de critique. Andy Kaufman défendait des personnages dont on ne savait pas s’ils étaient réels et transformait l’inconfort du public en spectacle ; Miguel Gila faisait de même depuis l’appel téléphonique le plus célèbre d’Espagne : c’est l’ennemi ? La tradition du naturalisme surréaliste — expliquer l’impossible avec tout le détail du quotidien — reste vivante dans une bonne partie de l’alternative comedy anglais et dans la moitié de la scène actuelle.</p>
      <p>Ce qui reste pour toi : le rire n’arrive pas toujours au moment exact. Un bit absurde bien construit soutient la tension et paie en retard ; le public qui te fait confiance t’accorde une logique interne même s’il ne la comprend pas encore.</p>
` },
    { t: 'La nouvelle comédie 2.0 : l’humour anglais, les USA contre-attaquent et le politiquement incorrect', h: `
      <p>Les années 2000 ont réordonné la carte. L’humour anglais (Ricky Gervais, Little Britain) a apporté la honte comme moteur et l’inconfort soutenu comme forme ; les USA ont contre-attaqué avec des séries d’auteur (Larry David et la conversation impossible, Louis C.K. et le monologue comme confession inconfortable). En parallèle, le débat sur l’humour politiquement incorrect — ce qu’on peut dire, qui peut le dire et ce qui arrive quand le public change — est devenu une partie du métier, pas un appendice.</p>
      <p>Ce qui reste pour toi : le test du temps (cours de Denny Horror, voir bibliographie) — avant de défendre une blague inconfortable, demande-toi si elle survivra au public d’ici dix ans. Et la règle de la bonne cible : le pouvoir, pas la vulnérabilité (module 12).</p>
` }
  ],

  ejercicios: [
    { id: 'm22-sinpalabras', titulo: 'A · Faire rire sans mots',
      objetivo: 'Construire un gag physique de trente secondes lisible sans un seul mot (vaudeville, Chaplin et Keaton).',
      duracion: '25–35 min',
      consigna: `<p>Choisis une tâche domestique concrète (ouvrir un paquet, faire le lit, trouver les clés) et écris son scénario d’action : pas à pas, sans mots, avec un seul désastre logique (quelque chose tourne mal de manière progressive et le personnage essaie de le résoudre avec plus de la même chose). Décide ton école : Chaplin (le public sait ce que tu ressens) ou Keaton (tu ne sais rien et le monde s’effondre). Enregistre-le en vidéo sans son et montre-le à trois personnes : si elles décrivent le désastre sans qu’on le leur dise, ça fonctionne.</p>`,
      fields: [
        { key: 'gag', label: 'Le script d’action du gag (pas à pas, sans mots)', ph: '', tall: true },
        { key: 'escuela', label: 'Mon école et pourquoi : Chaplin ou Keaton', ph: '', tall: true },
        { key: 'test', label: 'Résultat du test des trois personnes', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Tâche : ouvrir un paquet avec un couteau de cuisine.\nGag : il coupe le ruban (1), ouvre la boîte (2), la mousse de l’intérieur saute (3), il se bat avec la mousse (4), la mousse gagne (5), il prend un couteau plus grand (6), la boîte gagne (7), il s’assoit sur la boîte (8), appel au vendeur : « ça s’ouvre tout seul ? » (9).\nÉcole : Keaton — visage sérieux, le monde s’intensifie.\nTest : deux sur trois ont dit « c’est la boîte qui commande » ; le troisième a dit « la mousse est vivante ». Approuvé.' }],
      consejos: ['Un désastre qui escalade est plus drôle que cinq désastres distincts.', 'Le plan compte : filme-le en pied ou le gag n’existe pas.'],
      criterios: ['Le script est-il exécutable sans un mot ?', 'Le désastre escalade-t-il au lieu de se répéter ?', 'Deux des trois témoins décrivent-ils le gag ?'] },
    { id: 'm22-dialogo', titulo: 'B · Du dialogue au monologue',
      objetivo: 'Transformer une scène de dialogue classique (screwball ou sitcom) en monologue à la première personne.',
      duracion: '30–40 min',
      consigna: `<p>Prends une scène de dialogue comique que tu admires (une sitcom, un film classique) et extrais-en le squelette : qui veut quoi, qui s’y oppose, où est l’escalade. Réécris-la en monologue à la première personne : tu joues les deux personnages (act-out, module 05), l’escalade survit et la chute clôt. Règles : aucun dialogue narré (« et alors il a dit » ne vaut que dans l’act-out) et la scène doit finir avec une conclusion à toi — ce que tu as appris de manière absurde.</p>`,
      fields: [
        { key: 'escena', label: 'La scène choisie et son squelette (qui veut quoi, opposition, escalade)', ph: '', tall: true },
        { key: 'monologo', label: 'Ton monologue à la première personne', ph: '', tall: true },
        { key: 'cierre', label: 'La conclusion absurde (ce que j’ai appris)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Scène choisie : dispute de couple sur qui a laissé ouvert le frigo (sitcom générique). Squelette : elle veut une confession ; lui veut survivre ; escalade par les preuves (les traces sur le pot de cornichons).\nMonologue : « Mon partenaire et moi avons le système forensic le plus avancé du quartier… » — les deux personnages en act-out, l’escalade de preuves intacte.\nClôture : « J’ai appris que dans cette maison la vérité se sait, mais le pot de cornichons pèse plus lourd. »' }],
      consejos: ['L’escalade du dialogue original est la partie qui survit le mieux à la greffe : conserve-la entière.', 'Si le monologue a besoin des deux personnages dans chaque phrase, c’est une pièce de théâtre : laisse respirer ta version.'],
      criterios: ['Le squelette est-il écrit à part, avant la réécriture ?', 'L’escalade originale survit-elle et y a-t-il une conclusion à la première personne ?'] },
    { id: 'm22-comprometida', titulo: 'C · La comédie engagée',
      objetivo: 'Écrire un mini bit avec un sujet sérieux et une bonne cible (le pouvoir, pas la vulnérabilité).',
      duracion: '30–40 min',
      consigna: `<p>Choisis un sujet qui t’importe vraiment (quelque chose de politique, social ou de ta vie qui te met en colère). Écris un bit d’une minute avec les règles de la période de la nouvelle comédie : ton point de vue explicite (module 21), la cible de la blague est le pouvoir ou le système — jamais le plus vulnérable de la scène — et la juste distance : « tragédie plus temps », ton temps mesuré. Si le sujet fait encore mal, dis-le dans le bit : l’honnêteté aussi est structure.</p>`,
      fields: [
        { key: 'tema', label: 'Le sujet sérieux et pourquoi ça t’importe', ph: '', tall: true },
        { key: 'blanco', label: 'La cible du bit (pouvoir ou système) et la distance choisie', ph: '', tall: true },
        { key: 'bit', label: 'Le bit d’une minute', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Sujet : les loyers. Pourquoi : j’ai fait trois déménagements en deux ans et je déménage déjà avec méthode.\nCible : le marché et ses photos de « lumineux ». Distance : six ans (le premier ne me fait pas encore rire ; le dernier oui).\nBit : « Je cherchais un appart et “lumineux” signifie que la lumière entre : par le trou du plafond. L’agent m’a dit “on y respire la tranquillité”. Oui : personne n’y a jamais habité. »' }],
      consejos: ['Si ta cible est un groupe et pas un système, réécris : le système donne toujours plus de jeu et moins de dégâts.', 'La colère soutient le camp si elle est écrite ; elle le brûle si elle est improvisée.'],
      criterios: ['La cible est-elle le pouvoir ou le système, pas la vulnérabilité ?', 'La distance est-elle mesurée et dite dans le bit ?'] },
    { id: 'm22-sinsentido', titulo: 'D · Le non-sens du rire',
      objetivo: 'Construire un bit absurde avec une logique interne complète (off comedy : Kaufman et Gila).',
      duracion: '25–35 min',
      consigna: `<p>Invente une prémisse impossible et traite-la avec un naturalisme total : un appel à un service impossible (la ligne du service client du destin, le support technique du temps), une démarche absurde menée avec des papiers sérieux, une plainte formelle pour quelque chose qui n’existe pas. Règles du naturalisme surréaliste : aucun clin d’œil au public (« c’est une folie, non ? » est interdit), la logique interne se respecte du début à la fin et les détails sont du quotidien (horaires, frais, musique d’attente).</p>`,
      fields: [
        { key: 'premisa', label: 'La prémisse impossible', ph: '', tall: true },
        { key: 'bit', label: 'Le bit en naturalisme total (sans clins d’œil)', ph: '', tall: true },
        { key: 'logica', label: 'Les règles de ma logique interne (pourquoi tout fonctionne dans le bit)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Prémisse : la ligne du service client du lundi.\nBit : « J’ai appelé le lundi pour réclamer. Il m’a dit que les lundis nous ne répondons pas aux appels de personne sans rendez-vous. J’ai demandé un rendez-vous et il m’a dit que les rendez-vous du lundi se donnent le mardi, mais seulement le matin, quand le lundi n’est pas là. »\nLogique interne : le lundi est une personne avec des horaires de bureau ; personne ne l’admet et tout fonctionne avec des papiers.' }],
      consejos: ['La musique d’attente et les horaires sont l’uniforme de l’absurde : plus il y a de bureaucratie, plus il y a de naturalisme.', 'Si tu ris de ta propre prémisse en scène, le bit meurt : l’uniforme de l’absurde, c’est le visage sérieux.'],
      criterios: ['N’y a-t-il aucun clin d’œil au public ?', 'La logique interne est-elle respectée jusqu’au bout ?'] },
    { id: 'm22-limites', titulo: 'E · De quoi ne peut-on pas rire ?',
      objetivo: 'Écrire ton critère personnel de limites et le tester avec trois cas réels.',
      duracion: '25–35 min',
      consigna: `<p>À partir de l’étape 2.0 (l’humour politiquement incorrect comme partie du métier), écris ton critère : trois questions que tu poserais à n’importe laquelle de tes blagues avant de la défendre (par exemple : qui paie le prix de la blague ? resterait-elle vraie dans dix ans ? la raconterais-tu pareil devant celui qui y apparaît ?). Ensuite teste-le avec trois blagues : une à toi que tu as doutée, une d’un autre qui t’a mis mal à l’aise et une qui aujourd’hui te semblerait différente qu’il y a cinq ans. Écris le verdict de chacune avec ton critère — ni celui de la mode ni celui de la peur.</p>`,
      fields: [
        { key: 'criterio', label: 'Mes trois questions de limite', ph: '', tall: true },
        { key: 'casos', label: 'Les trois cas testés et leurs verdicts', ph: '', tall: true },
        { key: 'decision', label: 'Ce que je ferai de ce qui n’a pas passé le filtre (réécrire, retirer, reformuler)', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Critère : 1) qui paie la blague (moi, un système ou le plus faible de la scène) ? 2) reste-t-elle vraie avec le public qui n’a pas choisi de venir ? 3) la racontais-je pareil si la personne qui y apparaît était présente ?\nCas : ma blague de la salle de sport (je paie : passe) ; une blague d’un autre sur les licenciements (paie le licencié : ne passe pas, mais le système oui peut) ; une blague à moi de 2021 sur les masques (cessera d’être vraie : reformuler comme époque).\nDécision : celle des licenciements, je la réécris avec le système comme cible ; celle des masques part en retraite avec les honneurs.' }],
      consejos: ['Un critère écrit survit au trac du mic ; les réflexes de salle, non.', 'Ce qui ne passe pas le filtre ne se retire pas toujours : parfois il a juste besoin de changer de cible.'],
      criterios: ['Les trois questions sont-elles les tiennes (pas copiées de la peur ni de la mode) ?', 'Chaque cas a-t-il un verdict et une décision concrète ?'] }
  ],
  resultado: 'Un gag muet qui passe le test des trois personnes, une scène classique transformée en monologue avec son escalade intacte, un bit engagé avec bonne cible et distance mesurée, un bit de naturalisme surréaliste sans clin d’œil, et ton critère écrit de limites testé avec trois cas réels. L’histoire du stand-up cesse d’être un musée et devient une boîte à outils.'
}
);

