/* Glosario técnico del taller: términos de stand-up con definición breve,
   agrupados por categoría. Fuente de las definiciones: Judy Carter (The New
   Comedy Bible), Greg Dean (Step by Step to Stand-Up Comedy), Sally Holloway
   (The Serious Guide to Joke Writing), Kristof Micholt (Manual de Stand Up),
   David Nihill (Do You Talk Funny) y el curso Referentes del Stand Up
   (Pugliese/D'Agostino). Redacción original en español. */
(function () {
  'use strict';

  var G = [];
  window.GLOSARIO = [
    { cat: 'Matière première', t: 'Matière première', def: 'Ta vie réelle comme carrière de matériel : souvenirs, frustrations, peurs, opinions. Tout ce qui t’est spécifiquement propre avant de le convertir en comédie (Carter).' },
    { cat: 'Matière première', t: 'Observation', def: 'Note sur un comportement réel que tous répètent et que personne ne nomme. Base de l’humour d’observation : d’abord on fixe le fait, ensuite on lui cherche l’angle.' },
    { cat: 'Matière première', t: 'Raye', def: 'Ton sujet personnel récurrent : l’obsession qui traverse ta comédie et fait que le public te reconnaît (Valderrama). Elle se nourrit de ton inventaire de matière première.' },
    { cat: 'Matière première', t: 'Angle', def: 'Le point de vue spécifique et inattendu que tu prends sur un sujet. Même sujet, angles différents : la plainte, la défense, l’éloge absurde, le futur.' },
    { cat: 'Matière première', t: 'Opinion', def: 'La position personnelle sur le sujet. Sans opinion, pas de comédie : seulement de l’information. Carter : \"arrête de raconter ce qui s’est passé et dis ce que tu en penses\".' },
    { cat: 'Écriture', t: 'Prémisse', def: 'La phrase sérieuse qui lance une blague : un fait plus une opinion avec tension. Si la prémisse ne génère ni désaccord ni curiosité, la blague ne décolle pas (Dean).' },
    { cat: 'Écriture', t: 'Setup', def: 'Préparation : la partie de la blague qui crée une attente chez le public. Elle ne doit contenir que le nécessaire : chaque mot superflu affaiblit la chute (Dean).' },
    { cat: 'Écriture', t: 'Target', def: 'Dans la méthode de Dean, ce que le public suppose en entendant le setup : l’interprétation \"évidente\" que la chute brisera. Écrire le target explicite est la clé pour réparer les blagues molles.' },
    { cat: 'Écriture', t: 'Chute', def: 'Punchline : la surprise qui brise l’attente du setup au dernier mot possible. S’il faut l’expliquer, ça ne fonctionne pas.' },
    { cat: 'Écriture', t: 'Tag', def: 'Chute supplémentaire sur la même surprise : deuxième, troisième apport sur la même blague sans nouveau setup. Rire gratuit : le setup est déjà payé.' },
    { cat: 'Écriture', t: 'Topper', def: 'Dernière chute d’une chaîne de tags, la plus forte ou la plus absurde. Clore au sommet, pas après.' },
    { cat: 'Écriture', t: 'Attitude', def: 'Émotion qui traverse la prémisse (énervé, effrayé, amoureux, étonné...). Le cours de Pugliese : sujet → attitude → prémisse. L’attitude se voit avant la blague.' },
    { cat: 'Écriture', t: 'Mécanisme', def: 'L’opération qui produit la surprise : exagération, ironie, absurde, autodérision, misdirection, analogie... La liste de 31 du module 03 est ta boîte à outils.' },
    { cat: 'Écriture', t: 'Règle de trois', def: 'Deux éléments normaux et le troisième cassé par le mécanisme. Le cerveau attend le schéma ; le rire vit dans la rupture.' },
    { cat: 'Écriture', t: 'Double sens', def: 'Mot ou phrase à deux interprétations : le setup active l’une, la chute révèle l’autre. Écrire la blague en évitant, dans le setup, le mot du second sens.' },
    { cat: 'Écriture', t: 'Renversement', def: 'Changement d’axe : la blague semble aller vers A et atterrit en B par une relecture légitime de ce qui a déjà été dit (mécanisme du one liner).' },
    { cat: 'Écriture', t: 'One liner', def: 'Blague d’une seule phrase : setup et chute compressés. Son écriture entraîne l’économie : chaque mot est de trop ou apporte.' },
    { cat: 'Écriture', t: 'Extrapolation', def: 'Pousser une prémisse jusqu’à sa conséquence logique extrême : \"si ça continue ainsi, tu finiras par...\" L’humour réside dans la logique impeccable de l’absurdité.' },
    { cat: 'Écriture', t: 'Listes', def: 'Mécanisme en chaîne : énumérer des éléments qui montent du normal à l’absurde, en gardant le meilleur pour la fin.' },
    { cat: 'Écriture', t: 'Callback', def: 'Référence à une blague antérieure dans le même set : le public récompense la mémoire partagée. Ils se chassent, ne s’improvisent pas (Nihill) : note les phrases qui ont fonctionné.' },
    { cat: 'Scène', t: 'Bit', def: 'Bloc de matériel de 1 à 5 minutes avec un sujet et plusieurs blagues enchaînées. L’unité intermédiaire entre la blague isolée et le show.' },
    { cat: 'Scène', t: 'Set', def: 'Ensemble de bits ordonné pour un passage concret, avec ouverture, corps et clôture. Sa longueur se mesure en minutes réelles, pas en pages.' },
    { cat: 'Scène', t: 'Set list', def: 'L’ordre de show écrit : quel bit entre après lequel et pourquoi (énergie, sujet, callbacks). Il se travaille en réordonnant les bits dans Mes textes.' },
    { cat: 'Scène', t: 'Ouverture', def: 'Première minute du set : elle présente qui tu es et gagne la confiance du public. Mémorisée, répétée, immuable jusqu’à fonctionner 90 % du temps.' },
    { cat: 'Scène', t: 'Clôture', def: 'Dernier élément du set : le matériel avec le meilleur pourcentage de rire. On le choisit selon les données du journal des mics, pas par sympathie.' },
    { cat: 'Scène', t: 'Transition', def: 'Phrase pont entre deux bits : elle connecte des sujets ou contraste des énergies. Un set sans transitions est une liste de blagues ; avec elles, c’est un show.' },
    { cat: 'Scène', t: 'Personnage scénique', def: 'La version de toi que voit le public : cohérente, amplifiée, avec sa logique. Ce n’est pas un faux personnage : c’est toi avec le volume monté (Carter, module 06).' },
    { cat: 'Scène', t: 'Act-out', def: 'Jouer (et non raconter) un personnage de la blague : changer de voix et de corps un instant. Dean : montrer la scène au lieu de la décrire.' },
    { cat: 'Scène', t: 'Pause', def: 'Silence mesuré avant la chute : il crée l’attente et donne au public le temps de rire ensuite. Le rythme de la blague est la musique de la parole (module 15).' },
    { cat: 'Scène', t: 'Timing', def: 'La colocación exacta de palabras, pausas y respiración. No es rapidez: es precisión.' },
    { cat: 'Scène', t: 'Crowd work', def: 'Interaction improvisée avec le public. Ça s’entraîne (module 11) et ça se protège : jamais au prix d’humilier qui que ce soit.' },
    { cat: 'Scène', t: 'Heckler', def: 'Personne du public qui interrompt. Protocole de base : ignorer la première, répondre court à la deuxième, clore la troisième. Jamais plus de trois phrases.' },
    { cat: 'Progression', t: 'Open mic', def: 'Micro ouvert : l’école du circuit. Sets courts, public varié, zéro exigence de qualité : le lieu où le matériel se teste (module 14).' },
    { cat: 'Progression', t: 'MC', def: 'Maître de cérémonie : il présente les autres comédiens, chauffe le public et soutient le show entre les passages. Le premier travail payé du circuit.' },
    { cat: 'Progression', t: 'Showcase', def: 'Format de 5 à 10 minutes devant des programmeurs ou des salles : vitrine pour décrocher des dates. Matériel de densité maximale, sans remplissage.' },
    { cat: 'Progression', t: 'Headliner', def: 'Tête d’affiche : 45 à 60 minutes de matériel personnel. L’objectif de long terme du parcours de l’app (niveau Headliner).' },
    { cat: 'Progression', t: 'Journal des mics', def: 'Registre par passage : quelles blagues ont fonctionné (pourcentage de rire), ce qui a été dit différemment, ce qui se répète. La boussole du matériel (module 14).' },
    { cat: 'Progression', t: 'Série', def: 'Jours consécutifs de pratique enregistrée. Nihill : la régularité quotidienne l’emporte sur le talent sporadique ; l’habitude se protège en baissant le niveau d’exigence, pas en brisant la chaîne.' },
    { cat: 'Progression', t: 'Réécriture', def: 'La vraie écriture : une blague s’améliore à la quatrième version, pas à la première. Le cahier de textes garde les versions pour comparer et restaurer (module 08).' },
    { cat: 'Progression', t: 'Chute émotionnelle', def: 'Moment du set où tu laisses tomber le masque : une phrase honnête sur les raisons pour lesquelles ce sujet t’importe. Il élève la comédie à quelque chose de mémorable (module 12, dosage).' },
    { cat: 'Progression', t: 'Densité de rire', def: 'Rires par minute du matériel. Métrique honnête pour décider ce qui entre dans un showcase : mieux vaut 5 minutes denses que 10 avec des trous.' },
    { cat: 'Matière première', t: 'Sujet', def: 'Le domaine général dont tu parles (les anniversaires, le travail, la technologie). Le sujet organise les blocs ; il ne défend rien par lui-même.' },
    { cat: 'Matière première', t: 'Point de vue', def: 'La thèse dite avec ton caractère : pour quel camp tu es et pourquoi toi. Gimeno : écris sur toi et choisis d’être authentique avant d’être original.' },
    { cat: 'Matière première', t: 'Costumbrisme', def: 'Comédie de mœurs qui changent à peine (fin de repas, groupes WhatsApp, dentiste). Elle vieillit bien et rivalise avec mille versions : le détail personnel gagne.' },
    { cat: 'Écriture', t: 'Thèse', def: 'Ce que tu défends sur ton sujet, énoncé avec verbe et camp : quelqu’un pourrait le contester. Sans thèse, le monologue est une liste de blagues (module 21).' },
    { cat: 'Écriture', t: 'Misdirection', def: 'Détourner l’attention du public pendant le setup pour que la chute frappe là où personne ne regardait. Deux types : de contexte et d’action. École Jeselnik : le ton sérieux fait partie du détour.' },
    { cat: 'Écriture', t: 'Pullback and reveal', def: 'Commencer par le plan innocent et ouvrir le cadre à la fin : apparaît le détail qui était à côté. Le recadrage complète, il ne dément jamais.' },
    { cat: 'Écriture', t: 'Antonomase', def: 'Remplacer le nom par le trait qui définit (\"celui qui répond à tout\") ou utiliser un nom propre comme catégorie. L’épithète ne décrit pas : elle juge.' },
    { cat: 'Écriture', t: 'Calembour', def: 'Réunir ou séparer des syllabes pour qu’une phrase sonne comme une autre. Ça fonctionne au début, dans la chute ou comme clôture ; au milieu, ça gêne.' },
    { cat: 'Écriture', t: 'Paronomase', def: 'Rapproche deux mots différents par le son et laisse la moindre différence faire la blague. Sœur germaine du calembour.' },
    { cat: 'Écriture', t: 'Euphémisme', def: 'Adoucir le dur avec un langage élégant (\"séparation des chemins\"). La blague le démontre en prenant le voile au pied de la lettre.' },
    { cat: 'Écriture', t: 'Dysphémisme', def: 'Le contraire de l’euphémisme : choisir le mot le plus brut disponible pour un fait minuscule. La distance entre le fait et le mot fait le rire.' },
    { cat: 'Écriture', t: 'Oxymore', def: 'Deux contraires mariés dans la même phrase (\"solitude partagée\"). Ça ne fonctionne que si la contradiction est une vérité reconnaissable, pas seulement verbale.' },
    { cat: 'Écriture', t: 'Paradoxe', def: 'Une logique impeccable avec une conclusion impossible, développée en une phrase ou plus. Version étendue de l’oxymore.' },
    { cat: 'Scène', t: 'Autofiction', def: 'Le stand-up ne représente pas un personnage : il expose une version accentuée de toi, ordonnée avec un critère dramatique. On joue l’attitude, pas l’émotion (module 16).' },
    { cat: 'Scène', t: 'Quatrième mur', def: 'Le mur imaginaire entre la scène et le public. Le briser (regarder de face, commenter la salle) fonctionne de façon délibérée et rare : un clin d’œil par bit.' },
    { cat: 'Scène', t: 'Running gag', def: 'Une blague qui revient plusieurs fois pendant le show avec des variations. Parent du callback : le premier répète le sujet, le second ressuscite un original ponctuel.' },
    { cat: 'Scène', t: 'Silence gag', def: 'Une pause sans texte utilisée comme blague (deux secondes à regarder le public). Une par bit, deux au maximum : la rareté fait l’effet.' }
  ];

  var V = {};

  V.render = function (view, actions) {
    var terms = window.GLOSARIO || [];
    var cats = [];
    terms.forEach(function (x) { if (cats.indexOf(x.cat) < 0) cats.push(x.cat); });
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'glosario', titulo: 'Glossaire du stand-up' });

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Apprendre</p><h2>Glossaire du stand-up</h2>' +
      '<p class="page-sub">' + terms.length + ' termes avec définition courte et source. Reviens ici chaque fois qu’un module utilise un mot nouveau : le vocabulaire partagé, c’est la moitié de la conversation.</p></header>' +
      '<section class="section"><div class="section-body"><input id="gl-buscar" class="in" type="search" placeholder="Filtre les termes (ex. : chute, callback, prémisse…)" autocomplete="off"></div></section>' +
      cats.map(function (c) {
        return '<section class="section" data-gl-cat="' + c + '"><h3>' + c + '</h3><div class="section-body"><dl class="gl-lista">' +
          terms.filter(function (x) { return x.cat === c; }).map(function (x, i) {
            return '<div class="gl-term" id="gl-' + c.toLowerCase() + '-' + i + '"><dt>' + UTIL.esc(x.t) + '</dt><dd>' + UTIL.esc(x.def) + '</dd></div>';
          }).join('') + '</dl></div></section>';
      }).join('');

    function resaltar(texto, q) {
      if (!q) return UTIL.esc(texto);
      var e = UTIL.esc(texto);
      var qe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try {
        return e.replace(new RegExp('(' + qe + ')', 'gi'), '<mark class="gl-hl">$1</mark>');
      } catch (err) { return e; }
    }

    var input = view.querySelector('#gl-buscar');
    input.addEventListener('input', UTIL.debounce(function () {
      var q = input.value.trim().toLowerCase();
      var secciones = view.querySelectorAll('[data-gl-cat]');
      secciones.forEach(function (sec) {
        var visibles = 0;
        sec.querySelectorAll('.gl-term').forEach(function (el, i) {
          var cat = sec.getAttribute('data-gl-cat');
          var idx = terms.map(function (x) { return x.cat; }).indexOf(cat);
          var x = terms.filter(function (t2) { return t2.cat === cat; })[i];
          var hit = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
          el.hidden = !hit;
          if (hit) {
            visibles++;
            if (q) el.innerHTML = '<dt>' + resaltar(x.t, q) + '</dt><dd>' + resaltar(x.def, q) + '</dd>';
          }
        });
        sec.hidden = visibles === 0;
      });
    }, 150));
  };

  window.GLOSARIOVIEW = V;
})();
