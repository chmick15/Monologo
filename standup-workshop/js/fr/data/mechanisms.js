/* ============================================================
   MÓDULO 03 — Mecanismos del humor
   24 técnicas prácticas de escritura. Ejemplos originales de
   este curso. No son "teorías del humor": son herramientas.
   ============================================================ */
window.MECHANISMS = window.MECHANISMS || [];

function mech(n, nombre, resumen, explicacion, ejemplo, descomposicion, variaciones, ejercicio, error) {
  window.MECHANISMS.push({ n, nombre, resumen, explicacion, ejemplo, descomposicion, variaciones, ejercicio, error });
}

/* ---------- Grupo 1: la sorpresa ---------- */

mech(1, 'Incongruité',
  'Deux réalités qui ne devraient pas cohabiter apparaissent ensemble.',
  'L’incongruité place côte à côte deux éléments d’univers différents (un registre solennel avec un sujet dérisoire, un objet quotidien avec un comportement humain). Le public détecte le choc et rit pour le résoudre. C’est la base de presque tous les autres mécanismes : presque toute technique est une forme dirigée de provoquer de l’incongruité.',
  '« Ma grand-mère a 91 ans et une colonie WhatsApp : la gèrent trois de ses oncles qui ne se croisent qu’aux mariages. »',
  'Univers A : le troisième âge, avec son rythme lent et ses rituels. Univers B : la gestion frénétique des groupes de messagerie. Le mélange fonctionne parce que les deux mondes sont reconnaissables et qu’aucun n’appartiendrait à l’autre.',
  'Applique-le en mélangeant : professions anciennes avec technologie moderne ; langage légal avec repas ; jargon ado avec personnes âgées ; rythme religieux avec démarches administratives.',
  'Prends un titre de journal et raconte la même information comme si elle arrivait dans un petit village où tout le monde se connaît.',
  'Forcer l’incongruité alors qu’aucun des deux mondes n’est reconnaissable : si le public ne connaît pas les deux univers, il ne peut pas mesurer la distance entre eux. Choisir deux choses rares au lieu de deux choses connues et opposées.');

mech(2, 'Attente et surprise (rupture des attentes)',
  'Le texte construit une prédiction ; la chute la rompt par la tangente.',
  'Le moteur de la blague classique : la préparation fait que le public complète mentalement un motif (principe de clôture), et la chute livre autre chose mais avec du sens. Le rire arrive quand le cerveau recadre tout ce qui précède en un instant. Greg Dean modélise ce processus avec les « suppositions » que le public fait en écoutant la préparation.',
  '« Mon médecin m’a dit que pour mieux dormir je devrais compter des moutons. C’était clair : c’était la dernière fois que je confiais mes problèmes à un voisin éleveur. »',
  'La préparation active la supposition « compter les moutons = astuce pour dormir ». La chute révèle un second sens de « compter les moutons » (des personnes réelles, propriétaires de moutons) qui convertit le conseil médical en un drame rural.',
  'Change l’endroit où tu caches la surprise : à la fin d’une phrase longue, à la fin d’une liste, après une pause. Mesure si l’attente est forte : si personne ne « tombe » dans la supposition, il n’y a pas de blague.',
  'Écris trois phrases qui commencent pareil et finissent autrement que ce que dicte le motif (« Quand j’arrive à la maison, la première chose que je fais c’est… / …voir que personne d’autre n’a fait la lessive »).',
  'Briser l’attente avec quelque chose qui ne colle pas du tout : la surprise doit avoir une logique a posteriori. L’aléatoire ne fait pas rire deux fois.');

mech(3, 'Contradiction',
  'Deux affirmations ou comportements incompatibles chez le même sujet.',
  'À la différence de l’incongruité (entre mondes), la contradiction arrive dans une même personne ou un même système : il dit une chose et en fait une autre, il se croit X et démontre Y. Ça marche parce que le personnage reste pris dans son propre piège. C’est le mécanisme favori pour peindre les membres de la famille, les institutions et soi-même.',
  '« Je prêche la déconnexion numérique depuis un compte que je gère pour prêcher la déconnexion numérique. »',
  'Le message (déconnexion) contredit le canal (connexion constante). Il y a en plus une contradiction de second niveau : être influenceur de l’antiquité numérique exige d’être influenceur.',
  'Contredis les intentions avec les résultats, les mots avec les faits, la théorie avec la pratique, le discours public avec le message privé.',
  'Écris trois portraits d’une seule phrase : personne + croyance + comportement opposé.',
  'Contredire sans qu’aucune des deux parties soit crédible : la grâce exige que les deux vérités soient plausibles séparément.');

mech(4, 'Exagération (hyperbole)',
  'Amplifier un trait réel jusqu’à ce que la disproportion soit visible.',
  'L’hyperbole ne ment pas : elle détruit l’échelle. Tu prends quelque chose de vrai et de petit et tu le multiplies jusqu’à ce que la logique interne se maintienne mais plus la taille. La clé est la <strong>cohérence interne</strong> : dans le monde exagéré, tout doit fonctionner. Steve Kaplan le décrit comme le territoire où le personnage comique poursuit son objectif avec démesure.',
  '« Chez moi l’hiver se mesure en couvertures. Aujourd’hui il faisait une température de « trois couvertures et le chat avec permission de rester ». »',
  'L’unité de mesure réelle (degrés) est remplacée par une absurde mais précise (couvertures + un chat négociateur). L’exagération fonctionne parce que tout le monde a vécu ce froid : on a seulement changé l’instrument de mesure.',
  'Exagère la quantité, le temps, la taille, l’émotion, le protocole, le châtiment. Vérifie toujours : qu’est-ce qui se casserait si tu continuais d’exagérer ? Cette limite absurde est ta chute.',
  'Prends un problème quotidien et décris sa solution comme un plan militaire ou une mission spatiale.',
  'Exagérer le sujet entier au lieu d’un trait : si tout est énorme, rien ne l’est. Choisis un seul attribut et étire-le.');

mech(5, 'Sous-estimation (litote)',
  'Décrire quelque chose d’énorme avec un calme ou une précision ridiculement petits.',
  'L’inverse de l’hyperbole. Face à une catastrophe ou une émotion gigantesque, le narrateur répond avec un langage de ticket de caisse. Le contraste entre la taille du fait et la froideur du récit génère le rire, et en plus peint un personnage (imperturbable, nul ou cyniquement pragmatique).',
  '« La réunion a duré trois heures. Zéro décisions ont été prises. Un des participants a appris à mettre son micro en silencieux et le compte déjà comme un succès personnel. »',
  'Trois heures et aucune décision : la proportion est cassée vers le bas. Le « succès personnel » ajoute une seconde couche : convertir une défaite collective en un petit succès individuel.',
  'Résume un événement dramatique comme une formalité ; célèbre un détail dérisoire d’un désastre ; mesure l’important avec des unités de rien.',
  'Décris le pire jour de travail de ta vie avec le ton d’un ticket de caisse.',
  'Confondre sous-estimation et indifférence : le public doit percevoir qu’en dessous il y a une émotion contenue, pas une absence de sujet.');

/* ---------- Grupo 2: los giros de sentido ---------- */

mech(6, 'Inversion',
  'Changer qui a le pouvoir, le rôle ou la direction de l’action.',
  'Au lieu de changer le contenu, tu changes la structure : l’élève punit le professeur, le chien promène le maître, le client interviewe l’entreprise. Il suffit d’inverser une relation pour que tous les détails du monde réel se relisent d’une façon nouvelle.',
  '« Je suis allé me plaindre à la salle de sport. La salle de sport m’a souhaité la bienvenue, m’a félicité de continuer à payer et m’a proposé un plan d’entretien de la cotisation. »',
  'La relation attendue (j’exige, ils répondent) s’inverse : la salle de sport agit comme une relation toxique qui ne valorise que les paiements, pas la présence.',
  'Inverse le point de vue (victime↔responsable), la direction du temps (commencer par la fin), le rôle (celui qui enseigne apprend) ou la conséquence (récompenser l’erreur).',
  'Prends un service que tu utilises tous les jours et écris ce que ça serait s’il te facturait à toi pour l’utiliser.',
  'Inverser seulement le vocabulaire sans inverser la structure : si le pouvoir réel ne change pas, il n’y a pas d’inversion, il y a changement de mots.');

mech(7, 'Ironie',
  'Dire le contraire de ce qu’on pense, en comptant que ça se remarque.',
  'L’ironie exige un pacte avec le public : tous deux savent que ce qui est dit n’est pas littéral. Sa force est dans la précision : mieux on feint l’enthousiasme, plus la critique est aiguisée. C’est un mécanisme de ton, pas de contenu : la même phrase peut être littérale ou ironique selon le contexte qui l’entoure.',
  '« J’adore le courrier d’entreprise. Hier quelqu’un a répondu « merci à tous ! » à une chaîne de 47 messages. Merci à tous, oui : au spam aussi. »',
  'La première phrase feint l’admiration. L’exemple postérieur révèle la réalité (bruit, chaîne infinie) et la chute étend la « gratitude » jusqu’à l’absurde logique.',
  'Fais l’éloge formel de ce qui t’irrite ; remercie ce qui t’ennuie comme si c’était un privilège ; décris un désastre comme une amélioration du service.',
  'Écris trois « éloges » à des choses de ta vie quotidienne qui te désespèrent.',
  'Aller trop loin dans l’imitation de l’enthousiasme : si le public ne détecte pas la couche ironique, tu lis comme si tu y croyais vraiment.');

mech(8, 'Double sens',
  'Un mot ou une phrase avec deux sens valides ; la chute active l’inattendu.',
  'Tu travailles avec des mots polysémiques, homophones ou des expressions qu’on peut prendre littéralement. La préparation active le sens évident et la chute active le second. C’est un mécanisme compact et portable, idéal pour les tags.',
  '« Mon père dit que sa génération n’avait pas besoin d’apps pour se reposer. Il avait le canapé. Et une épouse qui ne le laissait pas l’utiliser. »',
  '« Se reposer » a deux voies : se reposer du travail et se reposer de la cohabitation. La chute active la seconde et démonte la nostalgie du père.',
  'Cherche les mots à double vie (banque, pointe, chat, effectif, support, arrêt, copie) et les expressions qu’on peut prendre au pied de la lettre.',
  'Fais une liste de 10 expressions toutes faites et écris pour chacune sa version littérale.',
  'Forcer le double sens avec un mot qui ne l’a pas vraiment : s’il faut l’expliquer, il n’existe pas.');

mech(9, 'Littéralité',
  'Prendre au pied de la lettre ce que tout le monde comprend comme métaphore ou politesse.',
  'Cousine germaine du double sens : ici le personnage (toi ou un autre) traite une expression figurée comme si c’était un manuel d’instructions. Ça fonctionne spécialement avec le langage bureaucratique, publicitaire et de politesse sociale, qui est plein de phrases qui littéralement ne signifient rien.',
  '« Sur l’avis il était écrit « ponctualité priée ». Priée. Personne ne priait. J’arriverais à l’heure à un mariage si on me le suppliait à genoux. »',
  'L’expression rituelle (« il est prié ») est interprétée comme une requête littérale et émotive, et comparée à un scénario où la supplication fonctionnerait.',
  'Littéralise les phrases de politesse, les avis légaux, les slogans, les horaires commerciaux et les promesses politiques.',
  'Prends cinq avis publics (« merci de votre compréhension », « appel enregistré pour qualité ») et complète-les littéralement.',
  'Choisir des expressions tellement usées que le public ne les perçoit plus : il faut d’abord réactiver l’existence d’une phrase, pour ensuite la briser.');

mech(10, 'Fausse logique',
  'Un raisonnement impeccable dans sa forme et désastreux dans son contenu.',
  'Tu construis un syllogisme ou une chaîne de causes où chaque pas semble solide mais le point de départ ou le lien sont illégaux. Le comique vient de la cohérence : le personnage n’est pas bête, il est trop logique avec des prémisses erronées. C’est le mécanisme central de « l’opinion disproportionnée » et de « l’avocat du diable ».',
  '« Je n’utilise pas de listes de courses parce que la spontanéité est la seule défense réelle contre le supermarché. »',
  'Le raisonnement a la forme d’un principe philosophique (la spontanéité comme stratégie) mais s’applique à un champ absurde (les courses hebdomadaires comme champ de bataille).',
  'Applique la logique d’un champ à un autre ; défends l’utilité de ce qui nuit ; déduis des conclusions énormes de données minimales.',
  'Écris un « règlement domestique » de cinq articles où chaque norme se justifie avec une logique impeccable et farfelue.',
  'Briser la logique au milieu du raisonnement : chaque pas doit être défendable par soi-même, même si l’ensemble est une folie.');

mech(11, 'Analogie',
  'Comparer deux domaines différents en utilisant la structure de l’un comme carte de l’autre.',
  'Tu prends le vocabulaire et les règles d’un monde (le sport, le droit, la biologie) et tu les appliques littéralement à un autre (une relation, un travail, l’usage du téléphone). L’analogie révèle des vérités cachées du sujet parce qu’elle oblige à le décrire avec d’autres mots.',
  '« Mon groupe d’amis fonctionne comme une association de voisins : il y a un conseil d’administration, des cotisations en retard et un monsieur qui veut changer le nom de la terrasse commune. »',
  'La structure de la communauté de voisins (charges, dette, débats frivoles) se transporte dans l’amitié adulte, et chaque terme éclairé (« cotisations en retard » = réponses tardives) génère un rire reconnaissable.',
  'Mappe : couples↔contrats, bureaux↔documentaires animaliers, familles↔dictatures bienveillantes, apps↔religions.',
  'Explique ton travail avec la métaphore d’un écosystème animal : qui es-tu, qui sont les autres.',
  'Utiliser des analogies que le public ne peut pas compléter : les deux mondes doivent être de domaine commun ou la carte ne se lit pas.');

mech(12, 'Association d’idées',
  'Un saut latéral : d’un élément tu passes à un autre par le son, l’image ou la circonstance.',
  'C’est le mécanisme générateur par excellence (le « laboratoire » de ce module l’entraîne) : tu pars d’un mot ou d’une image et tu laisses l’esprit enchaîner des connexions libres. Dans le texte final, l’association apparaît déguisée : elle semble un détour spontané de la pensée, mais elle est calibrée.',
  '« Je me suis acheté une plante pour le salon par bienséance. Maintenant c’est un employé : je l’arrose, je la tourne vers le soleil et je me sens coupable quand elle devient triste. »',
  'L’association saute de « plante de salon » à « colocataire exigeant » : une relation domestique qui partage routines et culpabilité avec la plante.',
  'Associe par la forme (deux objets semblables), par le nom (deux mots qui sonnent pareil), par l’habitude (deux routines jumelles) ou par l’émotion (deux peurs sœurs).',
  'Écris dix lignes qui commencent par « je me suis acheté X pour Y. Maintenant c’est Z ».',
  'Enchaîner des associations sans retour au sujet : chaque détour doit revenir chargé de matériel, pas se perdre.');

/* ---------- Grupo 3: ritmo y estructura ---------- */

mech(13, 'Répétition',
  'Revenir à une phrase, un geste ou une idée avec un contexte nouveau.',
  'La répétition fonctionne par la reconnaissance : la première fois établit le motif, les suivantes le paient. Plus la phrase passe de mode, plus elle revient fort. C’est aussi la base du callback (module 04) et de la « run » (série de chutes sur le même thème).',
  '« Mon voisin joue de la batterie les dimanches à huit heures. Le premier dimanche je me suis levé. Le deuxième, j’ai mis des plantes à la fenêtre. Aujourd’hui, quatrième dimanche, c’est moi qui joue : je lui ai donné un plastique et on a déjà un duo. »',
  'La structure de trois répétitions avec escalade de réponse : plainte, négociation, reddition (et collaboration). La répétition marque le passage du temps et convertit une nuisance en bit.',
  'Répète une phrase de politesse, une erreur à toi, une promesse non tenue ou un détail physique ; change seulement le contexte.',
  'Écris un texte de six phrases où la même phrase apparaît trois fois avec des sens différents.',
  'Répéter sans variation : chaque retour doit apporter une information nouvelle ou un twist, sinon c’est de la pure redondance.');

mech(14, 'Règle de trois',
  'Deux éléments qui créent le motif, un troisième qui le rompt.',
  'Le cerveau attend la séquence après deux exemples (A, A, → A). La règle de trois livre A, A, B : le troisième doit être d’une autre famille mais du même gabarit rythmique. C’est la structure de blague la plus compacte et elle enseigne beaucoup sur l’économie du langage. Voir l’exercice complet dans le module 04.',
  '« Pour préparer un déménagement il te faut trois choses : des cartons, du scotch et la révélation que tu possèdes trop. »',
  'Les deux premiers éléments appartiennent à la liste matérielle attendue ; le troisième est existentiel. La surprise fonctionne parce que le gabarit rythmique se maintient (une phrase courte) mais la famille change.',
  'Trois adjectifs, trois pas, trois plaintes, trois candidats : romps toujours le dernier.',
  'Écris dix « listes de trois » sur des sujets différents de ton inventaire.',
  'Faire le troisième élément trop long : ça rompt le rythme et le public perd le motif avant le coup.');

mech(15, 'Escalade',
  'Chaque pas aggrave ou agrandit le précédent de façon logique mais démesurée.',
  'À partir d’un fait banal, chaque phrase ajoute une conséquence plus grande. La logique interne continue de fonctionner (chaque pas se déduit du précédent) mais la magnitude s’envole. C’est le moteur des bits narratifs et de l’exercice « L’escalade » du module 05.',
  '« J’ai commencé par mettre un chat en silencieux. Puis j’ai mis la conversation du bureau en silencieux. Ensuite j’ai mis le mot « réunion » en silencieux. Aujourd’hui je mets les gens en silencieux en passant dans la rue. »',
  'Chaque maillon aggrave l’isolement numérique avec une logique impeccable, jusqu’à passer au monde physique où il n’a plus de sens : c’est là qu’est la chute.',
  'Étage par la quantité, par la gravité, par la stupidité ou par la solennité ; maintiens toujours la déduction pas à pas.',
  'Prends une petite habitude à toi et écris sa version extrême en cinq pas.',
  'Sauter deux pas d’un coup : le public doit pouvoir suivre le raisonnement à chaque maillon.');

mech(16, 'Absurde',
  'Accepter une prémisse impossible et la développer avec tout le sérieux du monde.',
  'L’absurde n’est pas le chaos : c’est un monde avec des règles différentes appliquées avec rigueur. On établit une prémisse impossible (« les murs écoutent », « les transports publics font payer pour penser ») et on en déduit toutes les conséquences avec une logique sérieuse. Le contraste entre la rigueur de la méthode et la folie du point de départ génère le rire.',
  '« Si le mobilier urbain faisait payer l’usage, les bancs du parc seraient un business : tu paierais pour t’asseoir et on te facturerait un extra pour la pause prolongée. »',
  'La prémisse impossible (du mobilier avec tarifs) se développe avec du vocabulaire d’entreprise (« business », « extra », « service étendu ») qui lui donne de la consistance.',
  'Déclare la règle absurde et déduis trois conséquences sérieuses ; applique la logique d’entreprise au domestique ou la physique de laboratoire à l’émotionnel.',
  'Écris le « manuel d’utilisation » d’un objet de ta maison comme s’il avait une conscience et des avis.',
  'Briser les règles du monde absurde lui-même : dans l’univers inventé, tout doit être cohérent, sinon l’effet s’écroule.');

mech(17, 'Spécificité',
  'Remplacer les catégories génériques par des noms, des chiffres et des marques concrètes.',
  'Ce n’est pas un « mécanisme » de surprise, mais un multiplicateur de tous les autres : les détails concrets (« l’aspirateur Roomba 606 », « les 3:47 du matin ») donnent de l’autorité, génèrent une image et activent des souvenirs du public. La généricité (« un appareil », « une nuit ») tue la blague par manque de chair.',
  '« À 3:47 du matin, mon frigo a fait un bruit de marguerite industrielle. Je ne l’ai pas vérifié : il y a des choses qu’on préfère ne pas officialiser. »',
  'L’heure exacte et le son décrit (« marguerite industrielle ») créent une scène visuelle précise ; le verbe « officialiser » convertit l’évasion en acte administratif.',
  'Remplace : « beaucoup de temps » → chiffre exact ; « un ami » → nom et métier ; « un endroit » → lieu concret ; « quelque chose de bizarre » → description sensorielle.',
  'Prends trois phrases à toi et remplace chaque mot générique par un détail concret.',
  'Accumuler des détails sans fonction : chaque spécification doit travailler pour la blague, pas la décorer.');

mech(18, 'Contraste',
  'Placer deux extrêmes côte à côte pour qu’ils se mesurent.',
  'À la différence de l’incongruité (deux univers), le contraste opère sur la même ligne : grand/petit, avant/après, ce qu’on promet/ce qui arrive, moi à 20 ans/moi aujourd’hui. Le public rit de la distance mesurée en un seul coup.',
  '« Adolescent je voulais changer le monde. Maintenant je change les piles de la télécommande et je le célèbre avec une pause. »',
  'Le contraste monte l’ambition (changer le monde) contre la gestion domestique minimale (les piles de la télécommande) et ajoute un détail de rite (la pause) qui souligne la petite victoire.',
  'Contraste : promesses et résultats, plans et réalité, versions de toi à différents moments, photos et miroirs.',
  'Écris trois paires « moi idéal / moi réel » sur des sujets différents de ton inventaire.',
  'Contraster des choses qui ne se ressemblent en rien : les deux pôles doivent partager une structure pour que la distance se mesure.');

mech(19, 'Observation sociale',
  'Signaler un comportement collectif que tout le monde vit et que personne ne nomme.',
  'C’est le mécanisme de l’humour « de mœurs » : tu n’inventes rien, tu dis tout haut ce que le public pensait tout bas. Sa force est dans le « mais comment je n’y avais pas pensé ! » : la surprise ne vient pas de la fiction, mais de la nomination. Elle exige une précision chirurgicale : si tu généralises trop, ça cesse d’être reconnaissable.',
  '« Personne ne sait fermer un groupe WhatsApp de fête. Il existe, il fonctionne, personne ne sait qui l’a créé et en deux semaines il devient un musée de vidéos que personne ne regarde. »',
  'Le comportement universel (les groupes qui ne meurent pas) est décrit avec une précision de muséologue : personne ne l’a créé, personne ne le regarde, tous le nourrissent. La nomination exacte génère la reconnaissance.',
  'Observe les rituels non écrits : les files d’attente, les ascenseurs, les saluts, les photos de nourriture, les excuses pour arriver en retard, les excuses pour demander.',
  'Écris trois observations sociales qui commencent par « Personne n’admet que… » ou « On fait tous… ».',
  'Décrire le comportement sans la posture : sans ton jugement ou ton lien personnel, c’est un reportage, pas de la comédie.');

mech(20, 'Autodérision',
  'Signaler tes propres défauts avant que le public le fasse.',
  'C’est la forme la plus directe de complicité : confesser une faiblesse avec une précision technique. Ça marche parce que ça désarme le public et t’autorise à juger tout le reste. C’est aussi un mécanisme délicat : il doit être exact et digne, jamais une humiliation ni une simple bagarre de griefs.',
  '« J’ai un talent bizarre : je sais exactement combien d’argent j’ai, mais jamais au moment utile. »',
  'La confession est concrète (une compétence inutile et très reconnaissable) et se chute avec la conséquence pratique (le savoir arrive tard). Pas d’autocompassion : de la précision.',
  'Confesse des compétences inutiles, des petites peurs, des habitudes ridicules, des contradictions domestiques. Évite les griefs génériques (« je suis une catastrophe »).',
  'Écris trois phrases « J’ai le talent bizarre de… » et termine chacune avec sa conséquence pratique.',
  'Tomber dans la pitié ou dans l’autoboycott : le mépris de soi comique exige de l’estime de soi ; ris-toi de toi, ne te blesse pas.');

mech(21, 'One liner',
  'Une blague complète compressée en une seule phrase.',
  'Le one liner est la forme la plus dense du stand-up : prémisse, tension et chute tiennent dans une respiration. Ce n’est pas une blague courte : c’est une blague où chaque mot travaille et où aucun ne négocie. Sa force est la vitesse du coup ; son risque, qu’il n’y a ni seconde chance ni contexte pour le soutenir. Stewart Francis, Milton Jones et le one liner anglo-saxon sont l’école : piliers de la phrase, silence juste, et une chute qui réordonne tout ce qui précède à la dernière seconde possible.',
  '« Enfant je rêvais d’être archéologue. Aujourd’hui je fouille dans mon sac à la recherche des clés pendant que les gens me regardent : les rêves se réalisent, seul le public change. »',
  'La phrase s’ouvre sur le rêve (prémisse sérieuse), introduit la scène minuscule (le sac, les clés) et chute en réordonnant : l’archéologue existe, seul le gisement et les spectateurs ont changé. Trois actes en une respiration.',
  'Convertis n’importe laquelle de tes blagues en one liner : garde la chute et la prémisse, coupe le chemin. Écris des phrases qui commencent par une déclaration sérieuse et finissent par une évidence domestique.',
  'Écris cinq one liners sur ton inventaire : quinze mots maximum chacun.',
  'Mettre la chute au milieu : dans le one liner, le dernier mot est sacré ; si la phrase continue de sonner après le coup, il y a un mot de trop.');

mech(22, 'Extrapolation',
  'Mener une logique vraie jusqu’à sa conséquence extrême.',
  'Au lieu d’inventer un absurde de zéro, tu prends une règle réelle (un slogan publicitaire, une norme, un conseil de ta mère) et tu l’appliques avec plus de rigueur que personne n’ose. Le public rit parce que la logique est impeccable : le seul piège est la dose. C’est le mécanisme des analyses de mœurs et d’une bonne partie de l’humour noir bien construit : la conclusion, tu ne l’inventes pas, c’est le système qui la signe.',
  '« À la salle de sport ils disent qu’il n’y a pas d’excuses. Maintenant je m’entraîne les jours où je suis malade, les jours où je suis en voyage et les jours où la salle de sport est fermée : la constance n’est plus un muscle, c’est une foi. »',
  'La règle réelle (pas d’excuses) s’applique là où résonnent ses limites (malade, fermé) et la chute renomme la conséquence avec un mot qui ne lui correspondait pas (foi au lieu de muscle).',
  'Extrapole : les leçons qu’on te répétait enfant, les conditions générales, les conseils de productivité, les règles de convivialité. Demande-toi « et si quelqu’un les respectait vraiment ? ».',
  'Choisis deux normes réelles de ta vie et écris le paragraphe du jour où quelqu’un les a respectées au pied de la lettre.',
  'Extrapolation sans règle préalable : si la logique de départ n’est pas reconnaissable pour le public, l’absurde semble être le tien et cesse d’être comique.');

mech(23, 'Listes et chiffres',
  'Utiliser la précision numérique et la dernière place de la liste pour chuter.',
  'Deux outils jumeaux. La liste fonctionne par le rythme : les premiers éléments créent le motif, le dernier le rompt, et l’ordre des mots commande (ne mets jamais la meilleure chute au milieu). Le chiffre fonctionne par l’autorité : « beaucoup de temps » ne veut rien dire, « six ans et quatre mois » est déjà un rapport ; la précision inventée est plus crédible que le flou réel.',
  '« Voilà six ans et quatre mois que je paie une salle de sport où je suis allé neuf fois. Oui : neuf. Je les compte comme quelqu’un qui compte parce que si je ne le fais pas, ça aura été en vain. »',
  'La liste ici est implicite (les jours non partis) et le chiffre double (six ans et quatre mois / neuf) charge l’autorité ; la chute nomme le vrai moteur : compter pour que ça n’ait pas été en vain.',
  'Convertis les imprécisions en chiffres absurdes mais plausibles. Construis des listes de trois à cinq éléments et essaie tous les ordres : la chute toujours à la fin.',
  'Écris trois listes sur tes sujets avec l’élément le plus fort déplacé en dernière position, et trois phrases où un chiffre exact remplace une quantité vague.',
  'Le chiffre tellement absurde que personne ne le croit : la précision doit être inventée, pas impossible ; et la liste avec la chute en avant-dernière position, qui est là où elle meurt.');

mech(24, 'Le revers (changement d’axe)',
  'Raconter la blague depuis le point de vue que personne n’a choisi.',
  'Toute situation a deux (ou plus) points de vue et la blague officielle se trouve généralement dans le plus évident. Le revers change l’axe : le voleur qui se plaint du client maladroit, l’examen qui évalue le professeur, le cadeau qui donne son avis sur qui le reçoit. Ça marche aussi dans la même phrase : nier l’attente que tu viens de créer. C’est un mécanisme frère du retournement et du paradoxe : ils partagent le principe que le public doit d’abord croire à la version évidente.',
  '« Je suis allé réclamer mon colis perdu. Le colis avait réclamé avant moi : ça faisait trois jours qu’il était au bureau à demander que quelqu’un vienne le chercher, ce monsieur. »',
  'L’axe change de sujet au milieu de la phrase : le réclamant est le colis et l’objet réclamé est le narrateur. La scène est la même, la distribution des rôles est inversée, et la chute s’appuie sur cet échange.',
  'Réécris une scène à toi depuis le point de vue de l’objet, de l’autre, du témoin silencieux. Essaie le revers intra-phrase : déclare quelque chose et nie sa prémisse dans la même ligne.',
  'Prends trois anecdotes à toi et raconte chacune depuis le point de vue de l’élément qui n’avait pas de voix.',
  'Le revers sans inversion réelle : si le nouveau point de vue finit par penser comme l’original, il n’y a pas de revers, il y a une phrase plus longue.');

/* ---------- Grupo añadido (Turno 65): mecanismos del misdirection y de las figuras retóricas ----------
   Redacciones originales; inspiración documentada en la bibliografía:
   Las fórmulas del chiste, con David Martos (La Llama School), lecciones 2, 3, 5, 6 y 8. */

mech(25, 'Misdirection',
  'Dévier l’attention pendant le setup pour que la chute frappe là où personne ne regardait.',
  'Le misdirection est le tour de caméra du prestidigitateur appliqué à la phrase : celui qui parle dirige le regard du public vers un détail innocent pendant qu’il prépare, hors champ, la vraie chute. Ce n’est pas la surprise générique du mécanisme 02 : ici le détour est le métier. Il y a deux types classiques : celui de contexte (la situation que tu décris induit une supposition erronée) et celui d’action (c’est le verbe ou le geste qui emmène le regard ailleurs). Dans l’école d’Anthony Jeselnik, le détour s’appuie sur le ton : plus la voix sonne grave, plus le public regarde loin.',
  '« Aux funérailles de mon oncle, ma cousine m’a serré dans ses bras et m’a dit : « il est dans un endroit meilleur ». Je lui ai demandé lequel. « Dans le testament », a-t-elle répondu : apparemment il a laissé la maison aux neveux qui ne posent pas de questions. »',
  'La phrase « il est dans un endroit meilleur » active la supposition religieuse (le ciel). La chute replace le « lieu » dans un document légal et ajoute une seconde surprise gratuite : les héritiers récompensés sont ceux qui ne posent pas de questions. Le détour est de contexte : l’enterrement induit le mauvais cadre.',
  'Pratique les deux types : de contexte (change la situation qui induit la supposition) et d’action (change le verbe qui porte le regard). Étudie la valeur du ton sérieux : le calme du narrateur fait partie du détour.',
  'Écris trois phrases où la première moitié induit une supposition évidente et la chute la replace dans un autre domaine (argent, bureaucratie, famille). Souligne le mot exact qui fait le détour.',
  'Télégraphier le détour : si le setup sourit avant l’heure ou si la chute tarde plus d’une respiration à arriver, le public est déjà ailleurs et le coup ne trouve personne.');

mech(26, 'Pullback and reveal',
  'Raconter d’abord le plan innocent et ouvrir le cadre à la fin pour révéler ce qui était à côté.',
  'Ressource venue du cinéma (la Llama School l’étudie aussi dans la comédie) : la caméra commence collée à un détail inoffensif et, en s’éloignant, découvre que la scène en était une autre. En stand-up, la phrase décrit d’abord une image tranquille et la dernière partie change d’échelle : apparaît le détail absurde, scabreux ou inconfortable qui était là tout le temps dans le même plan. Le rire vient du recadrage : rien de ce qui était dit n’était faux, il manquait seulement de voir l’ensemble.',
  '« Ma grand-mère nous lisait des contes chaque soir avec une voix magnifique. Des années après j’ai compris pourquoi les histoires finissaient si vite : elle lisait la première page et la dernière. L’intrigue courait sur notre compte. »',
  'Le plan initial (la belle voix, le rituel nocturne) est vrai et ne se contredit jamais : le recadrage ne fait qu’ajouter de l’information (première et dernière page). La chute traduit l’économie en langue domestique : l’intrigue comme dépense.',
  'Entraîne-le en deux temps : trois détails innocents réels d’abord et le quatrième gardé pour la fin. Le même recadrage sert vers l’émotion (la chuta émotionnelle du module 16) : ouvre sur le rire et clôture en silence.',
  'Écris deux scènes avec une structure de plan et recadrage : trois phrases sérieuses de description et une dernière qui change l’échelle de tout ce qui précède.',
  'Révéler quelque chose qui contredit ce qui précède au lieu de le compléter : le pullback ne dément pas le plan innocent, il l’agrandit. Si le public sent qu’on lui a menti, le recadrage devient un piège.');

mech(27, 'Antonomase',
  'Remplacer un nom par son trait le plus célèbre (ou un nom propre par une catégorie) pour baptiser avec un jugement.',
  'Figure rhétorique classique convertie en étiquette comique : appeler quelqu’un par ce qui le définit (« celui qui répond à tout », « la LeBron du bureau ») ou utiliser un nom propre comme catégorie universelle (« ne fais pas l’Alberto de la réunion »). La force est dans le jugement caché dans le surnom : l’antonomase ne décrit pas, elle prononce un verdict. C’est l’outil naturel pour les personnages récurrents de ton matériel : un bon épithète économise dix phrases de présentation et garantit que le public compte les points.',
  '« Dans ma famille on ne donne pas de noms : il y a celui de l’examen repassé, celle qui éteint les bougies des autres et moi, celui qui rentre à dix heures. Aucune charge publique n’a autant de stabilité : ces titres ne s’élisent pas, ils se héritent. »',
  'Chaque épithète cache une sentence : « celui de l’examen repassé » raconte un historique, « celle qui éteint les bougies des autres » dénonce une conduite, « celui qui rentre à dix heures » signe un verdict. La chute monte l’échelle (charges publiques) pour mesurer le poids des titres.',
  'Baptise les personnages de tes anecdotes avec leur antonomase et réécris-les en l’utilisant dès la première apparition. Essaie la version inverse : des noms propres employés comme catégorie générale.',
  'Écris cinq antonomases de gens de ton entourage (sans noms réels), choisis celle qui condense le plus de jugement et écris une scène de trois lignes où le surnom fait le travail de la présentation.',
  'Le surnom sans jugement : si l’épithète décrit seulement (« celui aux lunettes ») il n’y a pas d’antonomase comique, il y a du relevé de données. L’épithète doit avoir un avis.');

mech(28, 'Calambour et paronomase',
  'Jouer avec la frontière des syllabes ou avec des mots presque jumeaux pour que l’oreille entende une autre phrase.',
  'Deux sœurs à mauvaise réputation. Le calambour réunit ou sépare des syllabes pour qu’une phrase sonne comme une autre : le mot se casse là où il ne devait pas et un second sens apparaît. La paronomase rapproche deux mots différents par le son et laisse la moindre différence faire la blague. Elles ont la réputation de jeu facile parce qu’on les utilise souvent seules ; bien placées (au début, dans la chute ou comme clôture de bloc), elles fonctionnent comme un tour de magie verbale : le public voit la couture et applaudit l’audace.',
  '« Ma grand-mère terminait les discussions avec un « bref » sec. Moi, enfant, j’entendais « chez Brève » et je croyais que chez Brève était le lieu où les conversations allaient mourir. Adulte, je comprends que je n’étais pas loin : ma famille a un chez Brève particulier et ça s’appelle groupe WhatsApp. »',
  'Le calambour divise « bref » en « chez Brève » et transforme la cheville en lieu géographique fictif. La chute soutient le baptême avec un monde propre : le groupe WhatsApp comme province de destination finale.',
  'Chasse la paronomase dans les titres et la publicité (où on les utilise tous les jours). Essaie le calambour pour baptiser des personnages, la tradition de l’albur. Et rappelle-toi la règle de placement : au début ça gagne l’attention, dans la chute ça clôt, au milieu ça gêne.',
  'Écris trois paires de phrases qui ne se distinguent que par la frontière d’une syllabe ou d’une lettre, et convertis la meilleure paire en blague de deux lignes.',
  'Le jeu de mots pour le jeu de mots : si la blague s’épuise dans la trouvaille sonore et ne dit rien du monde, c’est une devinette. La deuxième phrase doit avoir un avis.');

mech(29, 'Euphémisme et dysphémisme',
  'Adoucir le dur jusqu’au ridicule (euphémisme) ou l’aggraver jusqu’au comique (dysphémisme).',
  'Deux directions contraires sur le même fait. L’euphémisme tend un voile élégant sur l’inconfortable ; le dysphémisme choisit le mot le plus brutal disponible. La comédie vit dans la distance entre le fait et le mot choisi : si le langage officiel maquille trop, nomme le fait entier ; s’il est déjà brutal, habille-le de velours. L’euphémisme poussé jusqu’à l’absurde déclaré est une des écoles les plus rentables : citer le voile avec un respect bureaucratique puis le prendre au pied de la lettre.',
  '« Dans mon entreprise on ne licencie plus : il se produit une séparation de chemins. Ma séparation est arrivée avec indemnité et escorte. Chemins différents, horaire de sortie identique, et apparemment la porte était aussi un chemin. »',
  'L’euphémisme officiel (« séparation de chemins ») est cité avec un respect bureaucratique puis pris littéralement : l’indemnité, l’escorte et la porte. La littéralité démonte le voile et expose le maquillage.',
  'Traduis le langage institutionnel dans sa version franche (annonces, manuels, bulletins médicaux). Et inversement : prends un fait domestique insignifiant et donne-lui un traitement dysphémistique de catastrophe nationale.',
  'Écris deux versions de la même mauvaise nouvelle : une en langage institutionnel maximum et l’autre en langage franc maximum. Termine la scène avec la réaction du public qui écoute chaque version.',
  'Confondre euphémisme et mensonge : le public sait ce qui s’est passé ; la blague ne consiste pas à dissimuler le fait, mais à exposer le maquillage qu’on a mis dessus.');

mech(30, 'Oxymore et paradoxe',
  'Unir deux contraires dans une phrase (oxymore) ou suivre une logique qui se mord la queue (paradoxe).',
  'La contradiction compressée. L’oxymore réunit deux mots qui ne peuvent pas cohabiter (« silence assourdissant », « solitude partagée ») et laisse le choc résumer un monde entier. Le paradoxe développe cette contradiction en une phrase complète avec une logique impeccable et une conclusion impossible. C’est une ressource presque infaillible quand la contradiction est réelle et pas seulement verbale : le public reconnaît sa propre vie dans la phrase. Elle est sœur du mécanisme 18 (contraste) : là les opposés se comparent à distance ; ici ils se marient dans le même mot.',
  '« Je suis une personne très constante dans mon inconstance : voilà huit ans que j’abandonne des passions avec une ponctualité suisse. Janvier est mon mois de salle de sport, février mon mois de nostalgie du canapé et mars, les archives historiques. »',
  'La formule oxymore (« constant dans mon inconstance ») ouvre le contrat. Le paradoxe le développe avec un calendrier qui respecte scrupuleusement l’unique règle : abandonner à temps. La chute bureaucratique (archives historiques) maintient le registre formel jusqu’au bout.',
  'Extrais des oxymores de ta vie réelle (routines contradictoires, croyances en dispute) au lieu de les chercher dans le dictionnaire. Essaie le paradoxe en trois pas : règle, respect exact, conséquence impossible.',
  'Écris trois oxymores autobiographiques (« mon X partagée », « mon Y organisée ») et développe le meilleur en un paradoxe de deux phrases.',
  'La contradiction seulement verbale : « le silence le plus bruyant » sonne comme une blague mais ne raconte rien. Les contraires doivent décrire une vérité reconnaissable.');

mech(31, 'Le « qu’est-ce qui viendra ensuite »',
  'Raconter le futur d’une tendance comme si elle était déjà signée et livrer l’étape suivante.',
  'Ressource d’interview et de monologue (la Llama School la compte parmi les structures utiles) : tu prends quelque chose qui vient de se passer, tu acceptes sa logique avec tout le sérieux du monde et tu annonces l’étape suivante avec l’assurance d’un chef de produit. Le public rit parce que la prédiction est absurde et, en même temps, parfaitement raisonnable : personne ne peut prouver que ça n’arrivera pas. C’est le cousin du mécanisme 22 (extrapolation) : là la conséquence est extrême ; ici elle est imminente.',
  '« Mon frigo envoie déjà la liste de courses au téléphone. L’étape suivante est évidente : le frigo viendra aux mariages, fera son discours et pleurera pendant le toast. Je sais de quoi je parle : mon frigo me rature déjà du planning de la semaine. »',
  'Le fait présent (la liste sur le téléphone) est accepté sans discussion. L’avenir annoncé (le frigo social) exagère une seule dimension : l’intimité domestique. La chute apporte des « preuves » qui confirment la prédiction au présent.',
  'Applique-le à la technologie, aux normes et aux coutumes de bureau ou d’école : tout ce qui change chaque année. Essaie la chaîne de trois futurs : le prévisible, l’absurde et celui qui est déjà arrivé à ta famille.',
  'Choisis trois nouveautés de ta vie quotidienne et écris pour chacune son « prochain pas » annoncé avec une sécurité totale. Le meilleur devient la chute d’un mini bit de trente secondes.',
  'Prédire ce qui existe déjà : si l’étape suivante est réelle, c’est une information, pas une blague. La prédiction doit rester impossible (pour l’instant).');
