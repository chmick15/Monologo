/* ============================================================
   DATOS PEDAGÓGICOS — Módulos 11 a 14 (extensión)
   Improvisación, humor negro, comedia de situación y circuito
   en vivo (open mics). Contenido original inspirado en los
   enfoques de Judy Carter, Greg Dean, Gene Perret, Steve Kaplan
   y la práctica de los open mics (ver bibliografía).
   ============================================================ */
window.DATA = window.DATA || {};
window.DATA.modulos = window.DATA.modulos || [];

window.DATA.modulos.push(
{
  id: 'm11',
  slug: 'improvisacion',
  num: '11',
  titulo: 'Improvisation pour monologuistes',
  sub: 'Le texte est la carte ; l’improvisation, c’est savoir conduire quand la carte ne sert plus.',
  objetivo: 'Développer la spontanéité entraînable : répondre à l’inattendu, jouer avec le public, générer des tags et des act-outs sur le moment et convertir les erreurs en matériel.',
  comoUsarlo: 'Fais les exercices à voix haute chaque fois que tu peux : l’improvisation est un muscle oral, pas de bureau. Enregistre-toi (portable, sans plus) et écoute après : le bon matériel spontané se fige par écrit dans le carnet.',
  secciones: [
    { t: 'Pourquoi l’improvisation importe (même avec du texte écrit)', h: `
      <p>Le stand-up avec texte écrit et l’improvisation ne sont pas des ennemis : ce sont deux couches du même muscle. Le texte écrit te donne structure et sécurité ; l’improvisation te donne de la <strong>présence</strong>. Quand quelque chose d’inattendu arrive — un téléphone sonne, quelqu’un t’interrompt, un verre tombe —, le public n’évalue pas ce qui se passe : il évalue <em>ta réaction</em>.</p>
      <p>Les monologuistes au texte fermé qui improvisent mal ont deux options laides : ignorer l’incident (le public sent que l’air se coupe) ou se battre avec lui. Celui qui improvise bien le convertit en un moment unique : <em>cette nuit-là ne pourra pas se répéter</em>, et le public le sait.</p>
      <div class="inset"><strong>Principe :</strong> chaque incident dans la salle est un cadeau que toi seul peux ouvrir. Personne d’autre dans le public ne peut faire une blague sur ce qui vient d’arriver <em>depuis le microphone</em>.</div>
    ` },
    { t: '« Oui, et… » : accepter et construire', h: `
      <p>La règle de base de l’improvisation moderne (formalisée par le théâtre d’improvisation de Chicago) est <strong>accepter l’offre de l’autre et ajouter quelque chose</strong>. Si quelqu’un dit « il fait froid ici », le nier (« non, ça va ») tue la scène ; dire « oui, et le serveur nous facture la climatisation à part » la construit.</p>
      <p>En stand-up, cela a deux applications immédiates :</p>
      <ol class="compact">
        <li><strong>Avec le public :</strong> n’importe quelle phrase d’une personne de la salle est une offre. Tu acceptes (tu la reconnais) et tu ajoutes (une conséquence absurde, une étiquette, un tournant).</li>
        <li><strong>Avec toi-même en écrivant :</strong> au lieu de rejeter tes premières idées « parce qu’elles ne sont pas drôles », accepte chacune et <em>ajoute</em> : « oui, et si en plus… ». Tu génères beaucoup et tu filtres après (module 08).</li>
      </ol>
      <p>Le blocage d’écriture est presque toujours un « oui, mais… » constant : tu juges avant de construire. Dix minutes de « oui, et… » sans filtre produisent plus de matière qu’une heure de perfectionnisme.</p>
    ` },
    { t: 'Improviser avec le public : paris sûrs et jeu', h: `
      <p>Parler avec le public est la forme d’improvisation la plus redoutée et la plus rentable. La clé est de distinguer les <strong>paris sûrs</strong> (questions génériques à faible risque) et le <strong>jeu</strong> (le développement comique à partir de la réponse).</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Pari sûr</th><th>Pourquoi ça marche</th></tr></thead>
        <tbody>
          <tr><td>« Quel est ton métier ? »</td><td>N’importe quelle réponse sert : il y a un cliché professionnel pour chaque métier.</td></tr>
          <tr><td>« Tu viens d’où / depuis combien de temps avec cette personne ? »</td><td>Ça active des relations reconnaissables (couples, amis, beaux-frères).</td></tr>
          <tr><td>« Et toi, tu en penses quoi [du sujet de la blague que tu viens de faire] ? »</td><td>Ça te ramène au matériel que tu sais déjà manier.</td></tr>
        </tbody>
      </table></div>
      <p>Après la réponse vient le jeu, avec trois directions universelles : <strong>exagérer</strong> ce qu’elle a dit, <strong>comparer</strong> avec ta propre vie (« moi je suis pire : moi… ») et <strong>généraliser</strong> (« ça arrive partout, ma mère fait exactement ça mais avec… »). Si la réponse est difficile (« je travaille dans un truc ennuyeux »), la difficulté elle-même est du matériel : « parfait, tu es le public idéal pour ma blague sur… ».</p>
      <p>Règle d’or : <strong>ne jamais utiliser le public comme cible d’attaque</strong>. Le jeu avec une personne de la salle doit la faire voir comme l’hôte de la blague, pas comme la victime (on approfondit les cibles légitimes au module 12).</p>
    ` },
    { t: 'Tags et act-outs improvisés', h: `
      <p>Un <strong>tag</strong> est une chute supplémentaire sur la même blague ; un <strong>act-out</strong> consiste à interpréter brièvement l’un des personnages du récit. L’improvisation nourrit les deux : après une chute qui fonctionne, le moment de rire est la marge de sécurité parfaite pour essayer une improvisation.</p>
      <p>Protocole du tag improvisé : garde le contact avec la prémisse (ne change pas de sujet), demande en silence « qu’est-ce qui est encore vrai ici et absurde ? » et lâche la première réponse en une phrase courte. Si ça marche, il y a de la place pour un autre. Si ça échoue, la blague originale a déjà fait son travail : tu reprends le texte sans drame.</p>
      <p>L’act-out improvisé fonctionne à l’inverse : <em>moins</em> c’est plus. Trois phrases en voix de personnage valent plus qu’une minute d’imitation. Steve Kaplan insiste sur le fait que la comédie du personnage naît de sa carence (voir la bibliographie) : improvise l’act-out depuis <em>ce qui lui manque</em> au personnage, pas depuis sa voix.</p>
    ` },
    { t: 'De l’erreur au cadeau', h: `
      <p>Oublier le texte, faire tomber le microphone, se tromper de blague : les erreurs de scène sont l’improvisation la plus facile de toutes, parce que le contexte est déjà donné. La formule minimale : <strong>reconnaître + exagérer + rendre au matériel</strong>.</p>
      <ol class="compact">
        <li>Reconnaître à voix haute (« je viens d’oublier la blague que j’avais préparée pour ça »).</li>
        <li>Exagérer la conséquence (« que ce soit dit, je l’ai répétée dans la douche ce matin, avec public »).</li>
        <li>Rendre au matériel (« c’est exactement ce qui m’arrive quand ma mère me demande de lui expliquer le téléphone : je sais quoi faire et ça ne sort pas »).</li>
      </ol>
      <p>Ce qu’on ne fait jamais : s’excuser longuement, expliquer que tu es nerveux ou répéter la blague ratée. Le silence post-erreur se coupe avec la première nouvelle phrase, pas avec la révision de l’erreur.</p>
    ` }
  ],
  ejercicios: [
    {
      id: 'm11-siy',
      titulo: 'La chaîne de « Oui, et… »',
      objetivo: 'Entraîner l’acceptation et la construction immédiate d’idées sans filtre interne.',
      duracion: '10 min',
      consigna: '<p>Écris une phrase initiale quelconque (un fait quotidien). En dessous, enchaîne dix réponses qui commencent littéralement par « Oui, et… », chacune construisant sur la précédente. Interdit de nier, corriger ou juger : seulement accepter et ajouter. La chaîne peut devenir absurde : plus tôt, mieux c’est.</p>',
      fields: [
        { key: 'inicio', label: 'Phrase initiale', ph: 'Un fait quotidien…' },
        { key: 'cadena', label: 'Dix maillons « Oui, et… »', ph: '1. Oui, et…\n2. Oui, et…', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Départ : « L’ascenseur de mon immeuble est encore en panne. »\n1. Oui, et l’affiche d’avertissement a déjà trois couches de scotch.\n2. Oui, et le voisin du troisième a commencé à facturer le portage des valises.\n3. Oui, et le syndic répond aux e-mails en majesté plurielle.\n4. Oui, et nous avons formé une file avec sa propre hiérarchie…' }],
      consejos: ['Si tu te bloques, répète la phrase précédente à voix haute et demande-toi « et quel est le pire/l’absurde/le suivant ? ».', 'Fais-le contre la montre : un maillon toutes les 30 secondes.', 'Garde les deux ou trois maillons avec le plus d’avenir dans la banque d’idées.'],
      criterios: ['Dix maillons sans négations ?', 'Au moins trois seraient-elles utilisables dans un texte ?', 'La chaîne a-t-elle escaladé (chaque maillon est plus grand que le précédent) ?']
    },
    {
      id: 'm11-publico',
      titulo: 'Le jeu avec le public, à sec',
      objetivo: 'Pratiquer les trois directions du jeu (exagérer, comparer, généraliser) sur des réponses imaginaires.',
      duracion: '15 min',
      consigna: '<p>Invente trois réponses plausibles de public à « Quel est ton métier ? » (une ennuyeuse, une bizarre, une difficile). Pour chacune écris les trois directions du jeu : exagération, comparaison avec toi et généralisation. Neuf phrases en tout : tu auras un mini-réfrigérateur de jeu avec le public.</p>',
      fields: [
        { key: 'r1', label: 'Réponse ennuyeuse → tes trois directions', ph: 'Exagérer : … / Comparer : … / Généraliser : …', tall: true },
        { key: 'r2', label: 'Réponse bizarre → tes trois directions', ph: 'Exagérer : … / Comparer : … / Généraliser : …', tall: true },
        { key: 'r3', label: 'Réponse difficile → tes trois directions', ph: 'Exagérer : … / Comparer : … / Généraliser : …', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Réponse : « Je suis notaire. »\nExagérer : « Ah, tu signes des contrats sans les lire ? Ça fait quoi d’être la personne finale de toute la paperasse ? »\nComparer : « Moi aussi j’ai un travail comme ça : ma famille me fait signer le groupe WhatsApp des dîners. »\nGénéraliser : « Au fond nous sommes tous notaires : nous attestons des choses que personne ne lit. »' }],
      consejos: ['Écris les réponses du public sans grâce exprès : le jeu sort mieux depuis des réponses normales.', 'Emmène une des neuf phrases à ton prochain mic et essaie-la vraiment.'],
      criterios: ['Neuf phrases, trois par réponse ?', 'Aucune n’attaque-t-elle la personne qui répond ?', 'Est-ce que l’une te donne envie de l’essayer en direct ?']
    },
    {
      id: 'm11-tags',
      titulo: 'Fabrique de tags improvisés',
      objetivo: 'Générer trois chutes supplémentaires sur une même blague sans sortir de sa prémisse.',
      duracion: '10 min',
      consigna: '<p>Choisis une blague à toi qui fonctionne déjà (du carnet). Demande en silence « qu’est-ce qui est encore vrai ici et absurde ? » et écris trois tags : phrases courtes, même sujet, sans introductions. Chaque tag doit pouvoir se dire juste après le rire.</p>',
      fields: [
        { key: 'chiste', label: 'La blague de base', ph: 'Colle ici la blague…', tall: true },
        { key: 'tags', label: 'Trois tags', ph: '1. …\n2. …\n3. …', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Blague : « Ma montre intelligente m’avertit que je suis assis depuis une heure. Moi aussi, je l’avertis que je lui paie quarante euros par mois. »\nTag 1 : « C’est le seul qui se soucie de ma posture. Ni ma mère. »\nTag 2 : « Et je lui obéis : je me lève et je vais vers une autre chaise. »\nTag 3 : « Je lui ai donné un nom. Il s’excuse moins que mon médecin. »' }],
      consejos: ['Les tags qui commencent par « et » ou par « aussi » s’enchaînent mieux avec le rire.', 'Si un tag a besoin d’une explication, ce n’est pas un tag : c’est une autre blague à faire.'],
      criterios: ['Les trois tags vivent-ils dans la même prémisse ?', 'Chacun tient-il dans une phrase ?', 'Fonctionneraient-elles immédiatement après le rire ?']
    },
    {
      id: 'm11-error',
      titulo: 'La répétition du désastre',
      objetivo: 'Préparer la formule reconnaître + exagérer + rendre pour trois incidents typiques.',
      duracion: '15 min',
      consigna: '<p>Choisis trois incidents plausibles (oublier le texte, un téléphone qui sonne, une plaisanterie hors du temps du public). Pour chacun, écris ta formule complète : reconnaissance à voix haute, exagération de la conséquence et phrase de retour à ton matériel. Puis récite-les : ils doivent sonner spontanés, c’est le paradoxe du métier.</p>',
      fields: [
        { key: 'i1', label: 'Incident 1 → ta formule', ph: 'Je reconnais : … / J’exagère : … / Je rends : …', tall: true },
        { key: 'i2', label: 'Incident 2 → ta formule', ph: 'Je reconnais : … / J’exagère : … / Je rends : …', tall: true },
        { key: 'i3', label: 'Incident 3 → ta formule', ph: 'Je reconnais : … / J’exagère : … / Je rends : …', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Incident : un téléphone sonne.\nJe reconnais : « Tranquille, réponds, moi aussi je fuis cette blague. »\nJ’exagère : « Dis-lui qu’on traite des sujets importants : ma mère et le groupe de la famille. »\nJe rends : « En plus maintenant j’ai quelqu’un du public plus attentif à son portable que moi à mes chutes, donc la pression baisse. »' }],
      consejos: ['Enregistre-toi en récitant les formules et cherche le ton détendu, pas celui de l’urgence.', 'Change les détails de ton matériel pour que la réponse vaille pour plusieurs textes.'],
      criterios: ['Les trois formules suivent-elles reconnaître + exagérer + rendre ?', 'Les retours se connectent-ils à TON matériel réel ?', 'Aucune formule ne blâme-t-elle le public ?']
    }
  ],
  resultado: 'Une chaîne de « Oui, et… » de dix maillons, neuf phrases de jeu avec le public prêtes à utiliser, trois tags sur une blague réelle et trois protocoles de désastre répétés à voix haute. Plus une habitude : tout matériel spontané qui marche en direct se fige par écrit le jour même.'
},

{
  id: 'm12',
  slug: 'humor-negro',
  num: '12',
  titulo: 'Humour noir : technique, éthique et dosage',
  sub: 'Le territoire difficile n’est pas interdit : il est sans signature. Ce module est le topographe.',
  objetivo: 'Apprendre à travailler des sujets sombres ou tabous avec un contrôle technique et responsable : choisir la bonne cible, construire la distance comique, doser et se remettre quand une blague tombe.',
  comoUsarlo: 'Ce module demande de la maturité plus que de la technique. Lis les sections dans l’ordre : l’éthique ici n’est pas un frein décoratif, elle fait partie de la mécanique de la blague. Les exercices sont d’écriture privée : tu peux être aussi honnête que tu veux avec toi-même.',
  secciones: [
    { t: 'Ce qu’est (et ce qu’n’est pas) l’humour noir', h: `
      <p>L’humour noir n’est pas « dire quelque chose d’interdit » : c’est <strong>regarder de front ce que le regard normal évite</strong> — la mort, la maladie, le malheur, la peur — et trouver dans ce regard une vérité reconnaissable. Le rire qu’il produit est un rire de décharge : le public rit parce qu’il reconnaît quelque chose qu’il pense aussi et qu’il ne savait pas qu’on pouvait dire.</p>
      <p>Ce qui n’est PAS de l’humour noir : insulter, humilier quelqu’un de concret qui n’a pas demandé à être en scène, ou provoquer pour provoquer. Cela génère de la tension sans décharge : la salle rit par nervosité ou se tait, et le monologuiste confond les deux avec du succès.</p>
      <div class="inset"><strong>Test rapide :</strong> après ta blague, la salle rit puis réfléchit (« c’est vrai, comme c’est sombre et comme c’est vrai »), ou elle rit et regarde si quelqu’un s’offusque ? Dans le second cas, ce n’est pas encore de l’humour : c’est un test de limites sans contenu.</div>
    ` },
    { t: 'La bonne cible : du pouvoir, pas de la vulnérabilité', h: `
      <p>La règle la plus constante de la comédie dans tous les contextes : <strong>la cible de la blague doit avoir plus de pouvoir que la vraie victime du sujet</strong>. L’humour noir sur la mort fonctionne quand la mort est la cible (cette bureaucratie absurde, ce destin arbitraire) ; il ne fonctionne pas quand la cible est la personne qui souffre.</p>
      <p>Questions opérationnelles avant de raconter une blague sombre :</p>
      <ol class="compact">
        <li>De qui est-ce que je ris exactement ? (Sois capable de le nommer en une phrase.)</li>
        <li>Cette personne a-t-elle moins de voix que moi dans cette salle ? Si oui, je change de cible.</li>
        <li>Ma blague accompagne-t-elle qui vit ce sujet ou lui tourne-t-elle le dos ?</li>
      </ol>
      <p>Ce n’est pas de la censure : c’est de la précision. La blague à la mauvaise cible échoue <em>techniquement</em>, pas seulement éthiquement : la salle ne décharge pas, elle se met sur la défensive. La bonne cible est aussi la blague qui marche.</p>
    ` },
    { t: 'La distance comique : comment s’approcher sans se brûler', h: `
      <p>Dans les sujets durs, le rire vit dans une distance concrète : trop loin, la blague est froide et cruelle ; trop près, elle est insoutenable. La distance se construit avec des outils techniques :</p>
      <ul class="compact">
        <li><strong>Le moi impliqué :</strong> si le sujet te touche (une perte, une maladie), dis qu’il te touche. Le « ça m’est arrivé à moi » légitime la blague la plus sombre : tu ne ris pas d’eux, tu ris avec toi.</li>
        <li><strong>Le détail absurde, pas la douleur :</strong> cherche l’incongruité dans le drame (le faire-part du funérailles, le petit message d’encouragement avec des fautes d’orthographe), jamais la douleur en soi.</li>
        <li><strong>Le langage :</strong> euphémismes, bureaucratie et formalité sont des alliés de l’humour noir : le registre solennel appliqué au sujet tabou crée une distance instantanée.</li>
        <li><strong>Le ton :</strong> plus le sujet est sombre, plus la voix est calme. Crier une blague noire, c’est demander la permission à grands cris.</li>
      </ul>
    ` },
    { t: 'Dosage et contexte', h: `
      <p>Une blague noire dans un set est un plat fort : elle fonctionne après une entrée de confiance. Trois d’affilée sans d’air entre elles ne sont plus un set sombre, c’est un examen à la salle. Le dosage dépend de :</p>
      <ol class="compact">
        <li><strong>La salle :</strong> un open mic de mardi n’est pas une salle vendue un samedi. Ton matériel le plus sombre fait sa première dans des salles où on te connaît déjà ou où le public vient pour découvrir.</li>
        <li><strong>L’ordre :</strong> la blague noire a besoin que la salle ait déjà ri avec toi. D’abord la confiance, puis la décharge.</li>
        <li><strong>L’air :</strong> après une chute sombre qui marche, laisse le rire se terminer entièrement et donne une phrase neutre avant le bloc suivant. La salle a besoin de se réasseoir.</li>
      </ol>
      <p>Gene Perret disait que la comédie est générosité : dans l’humour noir, cela signifie que la blague doit laisser la salle mieux qu’elle n’était — avec la tension déchargée —, pas seulement toi soulagé de l’avoir provoquée.</p>
    ` },
    { t: 'Quand la blague tombe : silence et récupération', h: `
      <p>Tout monologuiste d’humour noir a une blague qui un jour n’est pas sortie. Le silence après une blague sombre ne signifie pas nécessairement un rejet : parfois cela signifie un <em>traitement</em>. Protocole :</p>
      <ul class="compact">
        <li><strong>Attends deux secondes réelles</strong> avant de la déclarer échouée : les sujets durs ont un temps de compréhension plus long (voir module 09, le rire différé).</li>
        <li><strong>Ne l’explique pas.</strong> Expliquer une blague sombre la convertit en thèse. Si elle a besoin d’une explication, elle était mal construite : retourne à l’atelier.</li>
        <li><strong>Phrase-pont préparée :</strong> aie une transition neutre répétée pour cette blague concrète (« Bon, ça c’était ma partie optimiste… »). Rompre ton propre silence avec un humour sobre rend le contrôle.</li>
        <li><strong>Diagnostic honnête dans le journal de mic :</strong> la cible a-t-elle échoué, la distance, le moment du set ou la salle ? Quatre causes distinctes, quatre solutions distinctes.</li>
      </ul>
    ` },
    { t: 'Le roast et la blague d’attaque : on attaque celui qu’on aime', h: `
      <p>Le roast est la forme disciplinée de l’humour d’attaque : des blagues dirigées vers une personne concrète, avec son consentement, dans un contexte convenu. La règle d’or de la culture du roast battle est résumée par Standup France : <strong>« on ne roast que celui qu’on aime »</strong> — l’attaque est un jeu qui ne fonctionne qu’entre personnes (ou avec des institutions) qui peuvent répondre et savent que c’est un jeu.</p>
      <p>Les cinq qualités d’une bonne blague de roast (selon la fiche de Standup France, adaptée ici) :</p>
      <ol class="compact">
        <li><strong>Concrète :</strong> elle attaque un trait exact et reconnaissable, pas une catégorie. « Tu es radin » est une accusation ; « tu as demandé à partager le dessert du café » est un roast.</li>
        <li><strong>Vraie :</strong> la blague doit être reconnaissable comme vraie par celui qui la reçoit. Le roast ment mal : si l’attaqué ne se sent pas décrit, la salle ressent de la cruauté.</li>
        <li><strong>Sans avantage réel :</strong> tu attaques depuis le même niveau. Si tu as un pouvoir réel sur la personne (patron, aîné, célèbre dans la salle), le roast devient du harcèlement avec rire en fond sonore.</li>
        <li><strong>Avec tendresse structurelle :</strong> la blague dit « je te connais et je t’aime quand même ». Le détail révèle l’attention : on roast celui qu’on regarde de près.</li>
        <li><strong>Soutenable :</strong> le roast vit de l’échange : l’autre personne peut te rendre le coup. Si elle ne peut pas répondre, ce n’est pas un roast : c’est du tir sur cible.</li>
      </ol>
      <div class="inset"><strong>L’autoroast comme entraînement :</strong> la cible la plus sûre de toute la comédie (module 06) est aussi le meilleur gymnase du roast : si tu peux écrire cinq blagues acérées sur toi-même, tu as l’œil du détail que le roast exige — et aucune cible qui s’en aille blessée.</div>
    ` }
  ],
  ejercicios: [
    {
      id: 'm12-distancia',
      titulo: 'Trois distances d’un même sujet',
      objetivo: 'Trouver le point exact de distance comique dans un sujet sombre personnel.',
      duracion: '20 min',
      consigna: '<p>Choisis un sujet sombre qui te touche de près (tu peux le prendre de l’inventaire du module 01). Écris trois versions de la même blague : trop loin (froide, cruelle, sans moi), trop près (la douleur sans incongruité) et à distance comique (avec le moi impliqué, le détail absurde et le registre solennel). Compare les trois et garde la troisième : maintenant tu sais construire la distance, pas seulement la trouver.</p>',
      fields: [
        { key: 'tema', label: 'Sujet et pourquoi ça te touche', ph: 'Le sujet et sa relation avec toi…', tall: true },
        { key: 'lejos', label: 'Version trop loin', ph: 'La blague sans moi, avec la mauvaise cible…', tall: true },
        { key: 'cerca', label: 'Version trop près', ph: 'La douleur telle quelle, sans incongruité…', tall: true },
        { key: 'punto', label: 'Version à distance comique', ph: 'Moi impliqué + détail absurde + registre…', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Sujet : la perte d’un proche et ses démarches.\nTrop loin : une blague sur « les vieux meurent et laissent des dettes » — cruelle et sans moi.\nTrop près : raconter la douleur directement sans aucun détail absurde — décharge zéro.\nDistance comique : « Quand mon grand-père est mort, j’ai découvert que laisser un enterrement organisé est le dernier acte d’amour : ma grand-mère l’a gagné à la force du poignet en gérant trois pompes funèbres à la fois comme si c’était une vente aux enchères. Elle nous a sauvés ; l’argent, non. »' }],
      consejos: ['Écris les deux versions ratées pour de vrai, pas pour décorer : tu dois les voir pour les reconnaître en direct.', 'Le détail absurde est presque toujours dans la logistique ou la bureaucratie du drame, jamais dans le drame.'],
      criterios: ['Les trois versions existent-elles et sont-elles vraiment distinctes ?', 'La troisième a-t-elle le moi impliqué + détail absurde + registre contrôlé ?', 'La cible finale est-elle le sujet/la bureaucratie/l’absurde et pas la personne qui souffre ?']
    },
    {
      id: 'm12-blanco',
      titulo: 'L’interrogatoire de la cible',
      objetivo: 'Vérifier la cible de chaque blague sombre avant de l’emmener en scène.',
      duracion: '10 min',
      consigna: '<p>Prends trois de tes blagues les plus sombres et fais passer chacune par les trois questions du module : de qui est-ce que je ris (nommé en une phrase) ?, a-t-elle moins de voix que moi dans cette salle ?, ma blague accompagne-t-elle ou tourne-t-elle le dos ? Si une blague ne passe pas l’examen, ne la supprime pas : réécris-la avec la cible corrigée et écris la nouvelle version en dessous.</p>',
      fields: [
        { key: 'c1', label: 'Blague 1 → examen et (le cas échéant) réécriture', ph: 'De qui je ris : … / Moins de voix : … / Accompagne : … / Réécriture : …', tall: 'huge' },
        { key: 'c2', label: 'Blague 2 → examen et (le cas échéant) réécriture', ph: '…', tall: 'huge' },
        { key: 'c3', label: 'Blague 3 → examen et (le cas échéant) réécriture', ph: '…', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Blague : « Les stagiaires de mon entreprise gagnent moins que la machine à café : c’est normal, la machine ne demande pas d’avantage. »\nExamen : je ris du stagiaire, qui a moins de voix que moi dans la salle → mauvaise cible.\nRéécriture : « Mon entreprise achète des machines à café plus chères que les stagiaires. Ce n’est pas de la malice : c’est que la machine apporte une facture et le stagiaire apporte de l’espoir, et l’espoir ne peut pas être amorti. » → la cible est l’entreprise.' }],
      consejos: ['L’examen se fait avec la version écrite devant toi, jamais de mémoire sur scène.', 'Une blague peut avoir une double cible (critique et victime) : assure-toi que la salle voie la bonne.'],
      criterios: ['Les trois blagues sont-elles passées par les trois questions par écrit ?', 'Les réécritures changent-elles la cible, pas seulement le maquillage ?', 'Une réécriture est-elle une meilleure blague en plus d’une meilleure cible ?']
    },
    {
      id: 'm12-linea',
      titulo: 'Ma ligne personnelle',
      objetivo: 'Écrire ton manifeste de limites : quel humour noir tu fais, lequel non et pourquoi.',
      duracion: '15 min',
      consigna: '<p>Définis par écrit ta ligne : deux sujets sur lesquels tu fais de l’humour noir (et pourquoi : quelle vérité tu en sors), deux que tu ne toucheras jamais (et pourquoi), et ta règle de contexte (dans quelles salles oui, dans lesquelles non). Ce n’est pas un document moral : c’est ton critère professionnel, et il t’évitera d’improviser des limites sous pression avec la salle qui regarde.</p>',
      fields: [
        { key: 'si', label: 'Deux sujets que OUI je traite (et la vérité que j’en sors de chacun)', ph: 'Sujet 1 : … / Sujet 2 : …', tall: true },
        { key: 'no', label: 'Deux sujets que je NE traite pas (et pourquoi)', ph: '…', tall: true },
        { key: 'regla', label: 'Ma règle de contexte', ph: 'Dans quelles salles et moments oui, lesquels non…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'OUI : la maladie de mon père (ça me touche, moi impliqué, la vérité c’est la bureaucratie du soin). OUI : la mort vue depuis sa logistique absurde.\nNON : les malheurs d’autrui actuels (je n’ai rien à ajouter sauf du voyeurisme). NON : le corps d’autres personnes (la cible tombe toujours sur qui n’est pas en scène).\nRègle : matériel noir seulement après deux blagues de confiance ; jamais en ouverture ; dans un open mic nouveau, au maximum une.' }],
      consejos: ['Relis ta ligne chaque fois que tu feras découvrir du matériel sombre : elle se met à jour avec l’expérience et c’est très bien.', 'Ta ligne est à toi : ne copie pas celle de ton monologuiste favori, la salle en a déjà un.'],
      criterios: ['Les quatre sujets sont-ils justifiés en une phrase chacun ?', 'La règle de contexte est-elle opérationnelle (applicable dans une loge) ?', 'Le document sonne-t-il comme toi et pas comme un manuel ?']
    },
        { id: 'm12-roast', titulo: 'Ton premier roast amical',
      objetivo: 'Écrire cinq blagues de roast sur une cible consentante et les vérifier contre les cinq qualités.',
      duracion: '20–30 min',
      consigna: `<p>Choisis une cible sûre : un ami avec de l’humour, ton frère, ou toi-même (l’option recommandée). Écris cinq blagues de roast. Puis, la vérification : pour chacune, marque les cinq qualités (concrète, vraie, sans avantage réel, avec tendresse structurelle, soutenable) et barre celles qui en violent une. Les survivantes se lisent à voix haute : l’épreuve finale est si toi tu rirais en les recevant.</p>`,
      fields: [
        { key: 'blanco', label: 'La cible (et pourquoi elle est en jeu)', ph: '' },
        { key: 'bromas', label: 'Les cinq blagues', ph: '1) …', tall: true },
        { key: 'verificacion', label: 'Vérification par qualité (ce qui survit)', ph: '', tall: true },
        { key: 'respuesta', label: 'La réplique qui te rendrait la cible', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Cible : mon frère (autoproclamé expert en vin).\n1) « Tu t’appelles expert en vin avec la même facilité avec laquelle tu appelles un taxi pour ta belle-mère. » Concrète ✓ Vraie ✓\n2) « Tes accords mets-vins sont si précis que le fromage a demandé à changer de table. » Concrète ✓ Avec tendresse ✓ (le détail est domestique, pas cruel)\n3) « Tu as demandé le vin le plus cher pour ensuite dire « ça n’est pas mal » — ta seule cohérence. » ✓\nVérification finale : la 1 et la 3 survivent ; la 2 barrée (exagérée, pas vraie).\nRéplique attendue : « Et toi, tu demandes de l’eau du robinet au restaurant. » Soutenable ✓' }],
      consejos: ['Si tu doutes entre deux versions, la plus concrète gagne : le vague est la cruauté du roast.', 'La cible qui ne peut pas te répondre aujourd’hui n’est pas une cible : c’est une agenda en attente.'],
      criterios: ['Les cinq blagues attaquent-elles un trait exact et reconnaissable ?', 'La vérification barre-t-elle au moins une pour avoir rompu une qualité ?', 'La réplique attendue démontre-t-elle que la cible peut rendre le jeu ?'] }
  ],
  resultado: 'Un sujet sombre travaillé en trois distances avec sa version finale, trois blagues avec la cible vérifiée par écrit et un manifeste personnel de limites avec règle de contexte. Plus une compétence : reconnaître en direct si un silence est un traitement ou un rejet, et quoi faire dans chaque cas.'
},

{
  id: 'm13',
  slug: 'comedia-situacion',
  num: '13',
  titulo: 'Comédie de situation : sketch et personnages',
  sub: 'Quand le rire n’est pas dans la chute mais dans le monde qui se dérègle.',
  objetivo: 'Construire des situations comiques complètes : prémisse de situation, structure de sketch en quatre temps, personnages récurrents et dialogue avec sous-texte. Et savoir intégrer ces outils dans un monologue.',
  comoUsarlo: 'Ce module alterne écriture de genre (sketch) et écriture de monologue. Les exercices produisent des pièces courtes ; la section finale explique comment les recycler dans tes sets. Il te faut les modules 02 (angles) et 04 (blagues) travaillés : une situation comique est une prémisse avec des conséquences.',
  secciones: [
    { t: 'De la prémisse à la situation', h: `
      <p>Une blague est une surprise en une phrase ; une <strong>situation comique</strong> est un monde où la surprise peut se répéter, s’escalader et s’habiter. La transformation est simple à énoncer et exigeante à exécuter : prends ta prémisse (« dans ma famille, l’affection se mesure en mégas », module 01) et demande-toi <em>où cette prémisse se joue jusqu’au bout ?</em> Un groupe WhatsApp familial comme institution, avec ses règles, sa hiérarchie et ses rituels : c’est déjà une situation.</p>
      <p>Trois questions convertissent n’importe quelle prémisse en situation viable :</p>
      <ol class="compact">
        <li><strong>Qui a intérêt à maintenir l’absurde ?</strong> (Une situation comique a besoin de quelqu’un qui défend le monde cassé comme s’il était normal.)</li>
        <li><strong>Quelle règle non écrite le gouverne ?</strong> (Les situations comiques ont des constitutions ridicules mais respectées.)</li>
        <li><strong>Comment ça escalade ?</strong> (Si ça marche une fois, quelle version plus grande existe ? L’escalade est le moteur du module 05 appliqué à un monde entier.)</li>
      </ol>
    ` },
    { t: 'Structure du sketch : normalité, rupture, escalade, chute', h: `
      <p>Presque tout sketch qui fonctionne parcourt quatre temps :</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Temps</th><th>Fonction</th><th>Signe que ça marche</th></tr></thead>
        <tbody>
          <tr><td><strong>1. Normalité</strong></td><td>Un monde reconnaissable s’installe vite (une scène, une règle, un désir).</td><td>Le public sait où il est en quinze secondes.</td></tr>
          <tr><td><strong>2. Rupture</strong></td><td>Un détail rompt la normalité : le premier signe que ce monde a une fissure.</td><td>Premier rire ou premier « attends, quoi ? ».</td></tr>
          <tr><td><strong>3. Escalade</strong></td><td>La fissure emporte le monde, toujours <em>par la logique interne</em>, jamais par hasard.</td><td>Chaque beat est plus grand que le précédent et tous sont « logiques ».</td></tr>
          <tr><td><strong>4. Chute</strong></td><td>Le coup final : la version maximale de l’absurde, dite avec une totale normalité.</td><td>Rire fort + sensation que ça ne pouvait pas être une autre phrase.</td></tr>
        </tbody>
      </table></div>
      <p>L’erreur classique : rompre la normalité trop tôt (le public ne sait pas ce qui s’est rompu) ou escalader par hasard (« et soudain arrive un alien »), ce qui éteint le rire parce que le public cesse d’anticiper. L’escalade comique est une <em>conséquence</em>, pas une surprise.</p>
    ` },
    { t: 'Personnages récurrents : le moteur de la comédie de situation', h: `
      <p>La comédie de situation professionnelle vit de personnages dont <strong>la carence génère des situations sans fin</strong>. Steve Kaplan l’appelle le paradoxe du personnage : le personnage ne voit pas en lui le défaut que tout le monde voit, et de cette cécité naît chaque scène (voir la bibliographie).</p>
      <p>Pour construire un personnage récurrent, il te faut quatre pièces :</p>
      <ul class="compact">
        <li><strong>La carence :</strong> ce qui lui manque et qu’il ne voit pas (vanité, peur, besoin d’approbation…).</li>
        <li><strong>La stratégie :</strong> comment il essaie de couvrir la carence (elle échoue toujours pareil : c’est pour ça qu’il est récurrent).</li>
        <li><strong>La voix :</strong> 2–3 tics de langage qui le rendent reconnaissable en une phrase.</li>
        <li><strong>Le contrepoids :</strong> l’autre personnage (ou le monde) qui lui réagit. Un personnage sans contrepoids ne génère pas de conflit, et sans conflit il n’y a pas de comédie.</li>
      </ul>
      <p>Un bon test : si tu lui poses dix situations distinctes, le personnage tombe-t-il dans sa carence de dix manières distinctes ? S’il n’a qu’une seule blague, c’est une blague déguisée en personnage.</p>
    ` },
    { t: 'Dialogue comique : le sous-texte fait le travail', h: `
      <p>En comédie de situation, les personnages ne disent presque jamais ce qu’ils veulent. Le rire vit dans la distance entre <strong>ce qu’on dit</strong> (poli, ridicule, protocolaire) et <strong>ce qu’on veut</strong> (le sous-texte). Le spectateur décode la distance et ce décodage est le rire.</p>
      <p>Techniques immédiates de dialogue comique :</p>
      <ul class="compact">
        <li><strong>La question du sous-texte :</strong> avant d’écrire chaque réplique, note ce que le personnage veut avec elle. S’il le dit directement, remplace-la par la version indirecte.</li>
        <li><strong>La réponse à côté, par-dessus :</strong> le personnage répond à ce qui l’arrange, pas à ce qu’on lui a dit. Trois tours de cela sont une scène entière.</li>
        <li><strong>Le langage inadéquat au contexte :</strong> jargon juridique pour un dîner, tendresse pour une facture, langage de crise pour les broutilles (le contraste de registres du module 03).</li>
      </ul>
    ` },
    { t: 'Du sketch au monologue (et retour)', h: `
      <p>Rien de tout cela n’est un genre fermé : les outils de la situation enrichissent le stand-up direct. Trois ponts pratiques :</p>
      <ol class="compact">
        <li><strong>Le mini-monde dans le monologue :</strong> dans un récit à toi, déduis une règle absurde du monde et fais-en une constitution (« dans mon bureau il y a une loi non écrite : le dernier à utiliser la cafetière hérite du filtre sale »). Tu fais de la comédie de situation en 20 secondes.</li>
        <li><strong>Le personnage comme act-out :</strong> le personnage récurrent du module peut vivre dans ton monologue comme un act-out qui réapparaît dans plusieurs bits (et génère des callbacks gratuits, module 10).</li>
        <li><strong>Le sketch comme banque de prémisses :</strong> chaque sketch raté laisse des prémisses et des escalades réutilisables. Archive les beats qui ont marché même si l’ensemble n’a pas marché (bibliothèque de bits, carnet).</li>
      </ol>
    ` }
  ],
  ejercicios: [
    {
      id: 'm13-situacion',
      titulo: 'De prémisse à situation en trois questions',
      objetivo: 'Convertir une prémisse à toi en situation comique viable avec des règles et une escalade.',
      duracion: '15 min',
      consigna: '<p>Choisis une prémisse à toi (de la banque d’idées ou du module 04). Réponds aux trois questions : qui défend l’absurde ?, quelle règle non écrite le gouverne ?, comment ça escalade ? Puis écris la définition de ta situation en deux phrases, comme si tu étais l’argument de vente de la série.</p>',
      fields: [
        { key: 'premisa', label: 'La prémisse de départ', ph: 'Colle ta prémisse…', tall: true },
        { key: 'quien', label: 'Qui défend l’absurde ?', ph: 'Le personnage et son intérêt…' },
        { key: 'norma', label: 'La règle non écrite', ph: 'La constitution ridicule du monde…' },
        { key: 'escala', label: 'Comment ça escalade', ph: 'Trois versions croissantes de l’absurde…', tall: true },
        { key: 'def', label: 'La situation en deux phrases', ph: 'Argument de vente…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Prémisse : « Dans ma famille, l’affection se mesure en mégas. »\nQui défend : la grand-mère, présidente à vie du groupe WhatsApp.\nRègle : personne ne peut sortir du groupe ni le mettre en silence ; le silence est une trahison.\nÉchelle : 1) réenvois matinaux de roses, 2) audit de qui n’a pas mis de like à l’anniversaire, 3) procès familial pour avoir laissé le groupe en silence une semaine.\nDéfinition : « Une famille où la tendresse est auditée par activité numérique, présidée par une grand-mère au temps infini et au statut de tribunal suprême. »' }],
      consejos: ['Si ta situation n’escalade pas en trois niveaux, c’est encore une blague : retourne à la prémisse.', 'Celui qui défend l’absurde doit avoir un intérêt légitime (tendresse, ordre, tradition) : les purs méchants n’escaladent pas.'],
      criterios: ['Les trois questions sont-elles répondues et connectées entre elles ?', 'La définition en deux phrases fait-elle comprendre le monde sans autre contexte ?', 'L’escalade a-t-elle trois niveaux croissants et logiques ?']
    },
    {
      id: 'm13-sketch',
      titulo: 'Mini-sketch en quatre temps',
      objetivo: 'Écrire un sketch complet et court en respectant normalité → rupture → escalade → chute.',
      duracion: '25 min',
      consigna: '<p>Prends la situation de l’exercice précédent (ou une autre) et écris un sketch en quatre blocs étiquetés : normalité (3 lignes maximum), rupture (1 à 2 lignes), escalade (3 beats croissants) et chute (1 phrase dite avec une totale normalité). Sois sec : un sketch court qui fonctionne vaut dix longs qui promettent.</p>',
      fields: [
        { key: 'normalidad', label: '1 · Normalité (≤ 3 lignes)', ph: 'Le monde et sa règle…', tall: true },
        { key: 'ruptura', label: '2 · Rupture (1 à 2 lignes)', ph: 'La première fissure…', tall: true },
        { key: 'escalada', label: '3 · Escalade (3 beats)', ph: 'Beat 1 → Beat 2 → Beat 3, chacun plus grand…', tall: 'huge' },
        { key: 'remate', label: '4 · Chute (1 phrase)', ph: 'La version maximale, dite avec calme…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Normalité : dîner familial de dimanche ; la grand-mère préside le groupe WhatsApp depuis la tête de table.\nRupture : l’oncle annonce qu’il a mis le groupe en silence « seulement pour cette semaine ».\nEscalade : la grand-mère convoque une lecture publique des messages non lus ; l’oncle s’excuse avec un poème ; la famille exige une compensation en likes ; un dossier s’ouvre contre le cousin qui réagit avec un mauvais emoji.\nChute : la grand-mère, sereine : « Avec cette famille, qui aura besoin de silence déménagera sur une autre planète. Ici même les morts reçoivent des chaînes de bonjour. »' }],
      consejos: ['Chronomètre : si tu lis le sketch à voix haute et qu’il dépasse deux minutes, coupe l’escalade (module 08).', 'La chute doit être dite par le personnage le plus sérieux du sketch : le calme multiplie l’absurde.'],
      criterios: ['Les quatre temps existent-ils et sont-ils étiquetés ?', 'L’escalade grandit-elle par logique interne et non par hasard ?', 'La chute est-elle la phrase la plus maximale possible de l’absurde ?']
    },
    {
      id: 'm13-personaje',
      titulo: 'Fiche de personnage récurrent',
      objetivo: 'Construire un personnage avec carence, stratégie, voix et contrepoids, capable de soutenir beaucoup de situations.',
      duracion: '20 min',
      consigna: '<p>Remplis la fiche complète d’un personnage : carence (ce qui lui manque et qu’il ne voit pas), stratégie pour la couvrir (elle échoue toujours pareil), trois tics de voix, contrepoids (qui lui réagit) et l’épreuve des dix à moitié : cinq situations où il tombe dans sa carence. Si les cinq chutes sont la même blague, le personnage n’existe pas encore.</p>',
      fields: [
        { key: 'carencia', label: 'La carence (ce qu’il ne voit pas de lui)', ph: '…', tall: true },
        { key: 'estrategia', label: 'Sa stratégie pour la couvrir (et pourquoi elle échoue pareil)', ph: '…', tall: true },
        { key: 'voz', label: 'Trois tics de voix', ph: '1. …\n2. …\n3. …', tall: true },
        { key: 'contrapeso', label: 'Le contrepoids', ph: 'Qui réagit et comment…', tall: true },
        { key: 'prueba', label: 'Cinq chutes (l’épreuve des dix, à moitié)', ph: '1. Dans une réunion… 2. Dans un rendez-vous… 3. Dans un hôpital… 4. … 5. …', tall: 'huge' }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Carence : il croit être l’ami pratique et désintéressé du groupe ; en réalité il a besoin d’être indispensable.\nStratégie : résoudre des problèmes que personne ne lui a demandés, avec des factures en retard de services rendus.\nVoix : « moi je répare », il parle de lui-même à la troisième personne quand il se vante, il convertit n’importe quel sujet en son curriculum.\nContrepoids : l’amie qui lui facture les services en actes de tendresse publique.\nChutes : 1) il organise un déménagement que personne n’avait demandé, 2) il se présente comme responsable du groupe de voisins, 3) il commente le mariage d’autrui avec un PowerPoint, 4) il propose d’apprendre à conduire à la petite amie d’un autre, 5) quand quelqu’un a vraiment besoin d’aide, il n’apparaît pas.' }],
      consejos: ['Le contrepoids ne doit pas être un méchant : il suffit que ce soit quelqu’un qui connaît déjà la carence et la nomme avec fatigue.', 'Écris les chutes dans des domaines distincts (travail, amour, famille, santé, loisirs) pour forcer la variété.'],
      criterios: ['Les quatre pièces sont-elles complètes et cohérentes entre elles ?', 'Les cinq chutes sont-elles cinq blagues distinctes ?', 'Avec la fiche lue, pourrais-tu improviser une réplique de lui ?']
    },
    {
      id: 'm13-dialogo',
      titulo: 'Dialogue avec sous-texte',
      objetivo: 'Écrire une scène courte où aucun personnage ne dit ce qu’il veut, et où le rire vit dans la distance.',
      duracion: '15 min',
      consigna: '<p>Situation : un personnage veut demander quelque chose d’inconfortable (de l’argent, un service, un changement de plan) à l’autre. Écris 6 à 8 répliques où la demande directe n’est jamais prononcée : celui qui demande tourne autour, l’autre fait l’imbécile ou facture le service à l’avance. Avant chaque réplique, note entre parenthèses le sous-texte (ce qu’il veut vraiment). Puis essaie de le lire sans les parenthèses : si ça marche sans elles, c’est fait.</p>',
      fields: [
        { key: 'quieren', label: 'Ce que chacun veut vraiment', ph: 'A veut : … / B veut : …', tall: true },
        { key: 'dialogo', label: 'La scène (6 à 8 répliques avec sous-texte noté)', ph: 'A (sous-texte) : réplique…\nB (sous-texte) : réplique…', tall: 'huge' },
        { key: 'lectura', label: 'Notes de la lecture à voix haute', ph: 'Quelles répliques ont sonné trop directes ? Où le sous-texte s’est-il perdu ?', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'A (il veut 50 €) : « Ça sent bon chez toi. Un nouveau diffuseur ? Cher, sûrement. »\nB (il sait ce qui vient) : « C’est le d’habitude. Écoute, tu sais que ma banque maintenant rembourse le double aux distributeurs ? »\nA (il presse) : « Quelle bonne banque. Les miens me facturent même la carte de fidélité. Enfin… fidélité, il y en a peu pour douze euros par mois. »\nB (il facture à l’avance) : « Douze… Et qu’est-ce qu’un homme ferait sans toi ? »' }],
      consejos: ['Si une réplique sonne comme une demande directe, éloigne-la d’un registre : métaphore, protocole, compliment.', 'Le personnage B est le contrepoids : sa manière de ne pas ouvrir la porte est aussi comique que la demande.'],
      criterios: ['La demande directe n’est-elle jamais prononcée ?', 'Chaque réplique a-t-elle un sous-texte noté et cohérent ?', 'La lecture à voix haute fonctionne-t-elle sans les parenthèses ?']
    }
  ],
  resultado: 'Une prémisse convertie en situation avec des règles et une escalade, un mini-sketch de quatre temps, une fiche de personnage récurrent avec l’épreuve des dix réussie et une scène de dialogue avec sous-texte. Plus trois ponts vers le monologue : mini-mondes, act-outs récurrents et une banque de prémisses de sketches tombés.'
},

{
  id: 'm14',
  slug: 'open-mics',
  num: '14',
  titulo: 'Open mics et vie dans le circuit',
  sub: 'Le texte s’écrit seul ; le monologuiste s’écrit dans la salle.',
  objetivo: 'Préparer ton entrée dans le circuit en direct : choisir le premier open mic, préparer les cinq premières minutes, survivre à l’échec avec méthode, grandir de microphone en microphone et te déplacer avec étiquette dans la scène.',
  comoUsarlo: 'Ce module est opérationnel : les exercices produisent des documents réels (plan de mic, journal de set, page de cinq minutes). Complète-le quand tu auras déjà du matériel des modules 01 à 05 et au moins un texte de deux minutes du module 10. Le reste du cours se réécrit mieux après les premiers mics.',
  secciones: [
    { t: 'Qu’est-ce qu’un open mic et comment choisir le premier', h: `
      <p>Un open mic (« micro ouvert ») est une salle qui cède la scène à quiconque veut tester du matériel, en général en tours de 3 à 7 minutes. C’est la vraie université du stand-up : bon marché, impitoyable et parfaite. Trois critères pour choisir le premier :</p>
      <ol class="compact">
        <li><strong>Une salle de vrais débutants :</strong> cherche des mics où montent des gens qui essaient des choses nouvelles, pas des soirées de galas. Si l’affiche annonce « professionnels de la comédie », ce n’est pas ton premier mic.</li>
        <li><strong>Tours courts et petite salle :</strong> 3 à 5 minutes devant vingt personnes est le meilleur laboratoire possible. Vingt minutes devant cent, c’est un examen qui ne te concerne pas encore.</li>
        <li><strong>Fréquence :</strong> mieux vaut un mic hebdomadaire petit qu’une grande soirée mensuelle : la progression a besoin de répétition, pas de spectacle (module 09 : la scène est un entraînement).</li>
      </ol>
      <div class="inset"><strong>Honnêteté de contexte :</strong> les circuits changent selon la ville et l’époque. Les détails opérationnels (où sont annoncés les mics, comment demander un tour, ce qu’on paye le cas échéant) s’apprennent dans la scène locale elle-même : groupes et réseaux de comédiens de ta ville, affiches dans les bars de comédie, en demandant après n’importe quel spectacle. Ce que ce module te donne, c’est la méthode, qui ne se périme pas.</div>
    ` },
    { t: 'Préparer le premier mic : les cinq minutes qui décident', h: `
      <p>Le premier mic ne se prépare pas pour triompher : il se prépare pour <strong>compléter les minutes</strong> et sortir avec des données. Structure recommandée d’un premier tour :</p>
      <ul class="compact">
        <li><strong>Première minute (entrée) :</strong> présentation minimale et la blague la plus fiable que tu aies. Pas de « bonjour, c’est ma première fois » en ouverture : la salle le sait déjà et n’a pas payé l’entrée pour ça. Si tu veux le dire, dis-le <em>après</em> le premier rire.</li>
        <li><strong>Minutes centrales (corps) :</strong> deux ou trois blocs brefs avec des transitions répétées (module 05). Ordonnés par fiabilité, pas par chronologie d’écriture : la blague la plus éprouvée d’abord.</li>
        <li><strong>Dernière minute (clôture) :</strong> une chute préparée même si le reste a échoué. La clôture est ce que la salle retient et ce que tu emportes à la maison.</li>
        <li><strong>Plan B (30 secondes) :</strong> une transition d’urgence pour n’importe quel silence : « bon, ça c’était la version noble, passons à celle que mon oncle m’a apprise… ». N’improvise jamais sous le panic ce que tu peux écrire calmement aujourd’hui.</li>
      </ul>
      <p>Et la règle d’or du premier mic : <strong>moins de matériel que ce qui tient dans ton temps</strong>. Un tour de cinq minutes avec quatre minutes de texte laisse de la place pour respirer ; cinq minutes exactes serrées ne laissent aucune marge et plus de nerfs.</p>
    ` },
    { t: 'Survivre à l’échec : la méthode du journal de mic', h: `
      <p>Dans les premiers mics il y aura de mauvaises soirées : c’est de la statistique, pas un verdict. Ce qui sépare celui qui grandit de celui qui abandonne n’est pas le talent du premier mois, c’est <strong>ce qu’il fait des mauvaises soirées</strong>. La méthode :</p>
      <ol class="compact">
        <li><strong>Pendant le tour :</strong> aucune négociation avec toi-même en scène. Termine le tour comme il est, salue et descends. La scène n’est pas le lieu de l’analyse.</li>
        <li><strong>Juste après (5 minutes) :</strong> note à froid, avant la première consommation sociale de la consolation : quelles blagues ont marché, lesquelles sont tombées, ce qui se passait dans la salle à chaque moment. Sans adjectifs sur toi (« je suis nul ») : seulement des faits.</li>
        <li><strong>Le lendemain :</strong> diagnostique avec le journal : le matériel a-t-il échoué, l’ordre, le temps de rire (module 09), la salle ou la dose ? Quatre causes, quatre remèdes distincts.</li>
        <li><strong>La semaine suivante :</strong> réécris seulement ce qui a été diagnostiqué et reviens. La constance est la seule variable que tu contrôles.</li>
      </ol>
    ` },
    { t: 'Progression dans le circuit : de 5 à 15 minutes', h: `
      <p>La progression classique du circuit (les noms exacts changent selon le pays ; la logique, non) : open mics → soirées d’acte nouveau → pages de 5 minutes → 10 → 15 → demies-heures. Chaque niveau a son exigence réelle :</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Niveau</th><th>Exigence</th><th>Signe que tu es prêt</th></tr></thead>
        <tbody>
          <tr><td>Open mic</td><td>Un texte fiable de 3–5 min</td><td>Tu complètes le tour même si des blagues tombent</td></tr>
          <tr><td>Page de 5</td><td>Set structuré avec ouverture et clôture</td><td>La salle rit à la première minute et à la dernière</td></tr>
          <tr><td>Page de 10</td><td>3–4 blocs avec des callbacks (module 10)</td><td>Tu soutiens l’attention sans dépendre d’une seule blague vedette</td></tr>
          <tr><td>Page de 15</td><td>Un arc avec variété de registres</td><td>Tu sais quel matériel va après quoi et pourquoi (module 10)</td></tr>
        </tbody>
      </table></div>
      <p>Règle d’honnêteté : ne monte pas à un niveau en payant la place d’un autre. Le circuit est petit et la mémoire des salles est longue ; demander 10 minutes avec 4 de fiable se paie en réputation, la seule monnaie stable du métier.</p>
    ` },
    { t: 'Étiquette du circuit : ce qui ouvre des portes', h: `
      <p>Le circuit est une petite communauté à mémoire généreuse si tu te comportes bien. Des règles non écrites que tout le monde apprécie :</p>
      <ul class="compact">
        <li><strong>Va aux autres mics et ris du reste :</strong> le public le plus précieux d’un open mic, ce sont les autres comédiens. En plus, on apprend plus en analysant en direct qu’en vidéo.</li>
        <li><strong>Respecte le temps :</strong> dépasser le tour qui t’est assigné, c’est voler des minutes au suivant. Le producteur le remarque toujours, la première fois.</li>
        <li><strong>Ne vole pas de matériel :</strong> la blague d’autrui racontée comme sienne est la faute capitale du circuit. T’inspirer d’une mécanique est légitime (module 03) ; copier la chute, non.</li>
        <li><strong>Remercie le producteur et le technicien,</strong> et demande comment fonctionne la salle avant de supposer. Les novices qui demandent avant la scène font rarement des premières désastreuses sur le plan logistique.</li>
        <li><strong>Prends soin de ceux qui viennent avec toi :</strong> les gens que tu emmènes à la salle sont ton premier public réel ; dans les mics durs, ils font la différence entre tester et arrêter.</li>
      </ul>
      <p>Judy Carter insiste sur le fait que la carrière de comédie se construit sur des relations répétées : les mêmes producteurs, les mêmes salles, les mêmes camarades. L’étiquette n’est pas de la morale : c’est de la stratégie à cinq ans (voir la bibliographie).</p>
    ` },
    { t: 'L’histoire d’abord et l’habitude des deux minutes', h: `
      <p>Deux idées de Nihill qui transforment la relation avec le circuit :</p>
      <p><strong>L’histoire d’abord.</strong> Nihill raconte que son meilleur matériel n’est pas né en cherchant à être drôle, mais en convertissant sa vie réelle (son bégaiement, ses voyages, ses hontes) en matière narrative et en laissant la comédie apparaître par-dessus. Dans le circuit, cela se traduit par une règle de sélection : avant d’accepter un tour, demande-toi « ai-je une histoire à raconter ou seulement des blagues à lâcher ? ». Les salles pardonnent à qui raconte quelque chose ; elles punissent qui récite.</p>
      <p><strong>L’habitude des deux minutes.</strong> Nihill attribue sa progression rapide à un engagement minimal et non négociable : deux minutes par jour à travailler la comédie, que ce soit en écrivant, en répétant, en regardant un set de façon analytique ou en éditant une blague. Deux minutes paraissent inoffensives, et c’est là le piège généreux de l’habitude : ce n’est presque jamais seulement deux, mais ce n’est jamais zéro. Le calendrier de la carte de circuit de ce module se nourrit de cette habitude : un mic toutes les deux semaines n’est réaliste que si les jours intermédiaires ont leurs deux minutes.</p>
      <p>Comment l’installer : même heure, même endroit, et une règle de départ ridiculement facile (ouvrir l’app et écrire une phrase). La chaîne de jours est le marqueur, pas la qualité de la séance : une séance faible protège la chaîne ; un jour blanc la rompt.</p>
    ` },
    { t: 'Incidents de salle : hecklers, public qui parle et nuits impossibles', h: `
      <p>L’incident n’est pas un échec de ton matériel : il fait partie du format. Trois familles et leur protocole :</p>
      <ul class="compact">
        <li><strong>Le heckler</strong> (quelqu’un t’interrompt pour te surpasser ou t’embêter) : la règle du circuit est de répondre une fois, court, sans cruauté, et de revenir à ton texte. S’il répète, le problème est celui de la salle et du lieu, pas le tien : demande de l’aide à l’organisateur naturellement. N’entre jamais dans un duel de secondes : le heckler répète chaque semaine et toi, pas cette nuit.</li>
        <li><strong>Le public qui parle</strong> (conversations croisées, bar active) : ce n’est pas contre toi tant que tu ne l’as pas prouvé. Baisse le volume de ta bagarre : rapproche-toi du bruit, baisse l’intensité, utilise une phrase directe (« c’est mieux si on entend ») et continue. Nommer le problème dépense moins de matériel que de le combattre.</li>
        <li><strong>La nuit impossible</strong> (rien ne marche, salle froide, format cassé) : souviens-toi de l’objectif réel d’un mic (module 14 : tester du matériel). Termine le set par le texte (ta clôture répétée), remercie et note les causes dans le journal. Descendre de scène est un droit extrême : on l’utilise quand la salle est hostile ou dangereuse, pas quand le matériel ne rend pas.</li>
      </ul>
      <div class="inset"><strong>Règle générale :</strong> l’incident se gère avec moins de mots que ta blague moyenne. Qui parle beaucoup dans un incident perd le set entier : le public se souvient de la bagarre, pas du matériel.</div>
    ` }
  ],

  ejercicios: [
    {
      id: 'm14-plan',
      titulo: 'Plan de mon premier (ou prochain) mic',
      objetivo: 'Convertir l’intention de monter sur une scène en un plan concret avec date, matériel et plan B.',
      duracion: '20 min',
      consigna: '<p>Choisis un mic réel de ta ville (ou le premier que tu trouves avec les trois critères de la section 1). Écris ton plan complet : salle et pourquoi, date objectif, tour attendu, structure minute par minute de ton set (ce qui entre et pourquoi), ta phrase d’entrée, ta clôture préparée et ton plan B de 30 secondes. Le plan doit tenir dans une page : s’il ne tient pas, tu n’as pas encore un set, tu as un dossier.</p>',
      fields: [
        { key: 'sala', label: 'Le mic choisi (lieu, jour, comment demander un tour) et pourquoi celui-ci', ph: '…', tall: true },
        { key: 'fecha', label: 'Date objectif et matériel que je dois avoir prêt d’ici là', ph: '…', tall: true },
        { key: 'estructura', label: 'Structure minute par minute (entrée, corps, clôture)', ph: 'Min 0–1 : … / Min 1–3 : … / Min 3–4 : … / Clôture : …', tall: 'huge' },
        { key: 'planb', label: 'Plan B (30 secondes de transition d’urgence)', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Mic : soirée ouverte des mardis à [salle] ; tour par liste à la porte à 20:00.\nDate : mardi prochain ; d’ici là, fermer le texte du risotto (module 01) et les trois versions de la blague de l’ascenseur.\nStructure : min 0–1 présentation + blague de la montre intelligente (la plus fiable) ; min 1–3 bloc du groupe WhatsApp avec transition répétée ; min 3–4 blague de l’aéroport + tag éprouvé ; clôture : phrase préparée « et si quelqu’un veut plus, je suis les mardis… ici même, sans permission ».\nPlan B : « Bon, ça c’était la version à fin heureuse ; la version réelle finit plus mal et dure moins… »' }],
      consejos: ['Si ta ville n’a pas de mics, cherche-les dans la ville la plus proche : le premier mic mérite un train.', 'Réserve le tour maintenant, pas quand le matériel « sera prêt » : le matériel se ferme avec une date, pas avec de la peur.'],
      criterios: ['Le plan tient-il dans une page et a-t-il une date réelle ?', 'La structure respecte-t-elle moins de matériel que de minutes ?', 'Un plan B existe-t-il écrit, pas imaginé ?']
    },
    {
      id: 'm14-diario',
      titulo: 'Le journal de mic (modèle de débrief)',
      objetivo: 'Installer l’habitude de l’analyse à froid après chaque set : faits, diagnostic et une correction.',
      duracion: '10 min par mic',
      consigna: '<p>Crée ton modèle de journal de mic et remplis-le avec le dernier set que tu aies vu ou fait (en direct ou en vidéo). Champs : rires par bloc (haut/moyen/tombé), le meilleur moment et pourquoi, le pire et pourquoi, diagnostic entre les quatre causes (matériel, ordre, temps de rire, salle/dose) et UNE correction pour le prochain mic. Une seule : la réécriture dispersée n’existe pas.</p>',
      fields: [
        { key: 'risas', label: 'Carte des rires par bloc', ph: 'Bloc 1 : haut/tombé… Bloc 2 : …', tall: true },
        { key: 'mejor', label: 'Le meilleur moment et pourquoi ça a marché', ph: '…', tall: true },
        { key: 'peor', label: 'Le pire moment et pourquoi ça a échoué', ph: 'Seulement des faits, sans adjectifs sur toi…', tall: true },
        { key: 'diag', label: 'Diagnostic (matériel / ordre / temps de rire / salle-dose)', ph: '…' },
        { key: 'fix', label: 'UNE correction pour le prochain mic', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Carte : ouverture haute, bloc central moyen (deux blagues d’affilée de la même famille), clôture haute.\nMieux : le tag de la montre — il venait après un rire complet, le public était réassis.\nPire : la blague de l’aéroport est tombée entièrement — elle venait au milieu de l’escalade du WhatsApp, changement de monde sans transition.\nDiagnostic : l’ordre (le matériel n’a pas échoué, l’enchaînement oui).\nCorrection : séparer l’aéroport du WhatsApp avec une transition de monde répétée (module 05) ou le sortir du set de cinq.' }],
      consejos: ['Remplis-le dans les 5 minutes après le set, jamais à la maison : la mémoire scénique s’évapore vite.', 'Les adjectifs sur toi (« nul », « brillant ») sont interdits dans ce journal : ils demandent des faits.'],
      criterios: ['Les faits sont-ils séparés des adjectifs ?', 'Le diagnostic nomme-t-il une des quatre causes ?', 'La correction est-elle unique, concrète et applicable au prochain mic ?']
    },
    {
      id: 'm14-set5',
      titulo: 'Ma page de cinq minutes pour le circuit',
      objetivo: 'Monter ta première page de 5 minutes avec une structure de circuit : ouverture fiable, corps, clôture, callbacks.',
      duracion: '40 min',
      consigna: '<p>Utilise l’organisateur de sets du module 10 pour monter ta page de 5 : ouverture avec ta blague la plus fiable, deux blocs de corps avec des transitions écrites, un callback et une clôture préparée. Puis, l’épreuve du papier : lis-la entière à voix haute chronométrée. Note le temps réel et le matériel en trop. La page doit rester à 4 minutes de texte : les rires paieront le reste.</p>',
      fields: [
        { key: 'apertura', label: 'Ouverture (la blague la plus fiable) et phrase d’entrée', ph: '…', tall: true },
        { key: 'cuerpo', label: 'Deux blocs de corps avec des transitions écrites', ph: 'Bloc A → transition : … / Bloc B → …', tall: 'huge' },
        { key: 'callback', label: 'Le callback et à quelle blague il renvoie', ph: '…', tall: true },
        { key: 'cierre', label: 'La clôture préparée', ph: '…', tall: true },
        { key: 'crono', label: 'Résultat de l’épreuve du papier (temps réel et ce qui est en trop)', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Ouverture : montre intelligente (fiabilité éprouvée en 3 mics) avec entrée « je ne me présente pas, ma montre l’a déjà fait : elle dit que je suis assis depuis trop longtemps et elle, elle est toute la journée à mon poignet ».\nCorps : bloc WhatsApp (avec la règle du silence comme transition de monde) → bloc ascenseur de l’immeuble (les voisins comme deuxième famille).\nCallback : la montre réapparaît dans la clôture : « ma montre dit que je m’assiérai pour attendre que la grand-mère me pardonne ; ça va durer ».\nChrono : 4:10 de texte ; la blague des escaliers est de trop, elle passe en réserve.' }],
      consejos: ['Le callback doit renvoyer à la blague que la salle a retenue (la meilleure), pas à celle que tu veux.', 'Si le papier marque plus de 4:30, tu es en train d’écrire une page de 7 à la hâte : coupe maintenant (module 08).'],
      criterios: ['Structure complète : ouverture, corps avec transitions, callback, clôture ?', 'Le texte chronométré reste-t-il à ~4 minutes ?', 'Le callback renvoie-t-il au matériel le plus mémorable ?']
    },
    {
      id: 'm14-red',
      titulo: 'Ma carte du circuit',
      objetivo: 'Documenter la scène locale : mics disponibles, contacts, règles de chaque salle et ton calendrier réel.',
      duracion: '15 min',
      consigna: '<p>Fais la carte honnête de ton circuit : quels mics tu connais ou as trouvés (salle, jour, comment on entre, quels tours il donne), qui tu as vu ou connu (producteurs, comédiens, techniciens) et ce qui a marché avec toi pour demander un tour. Termine avec ton calendrier : quel mic toutes les combien de semaines, et quel matériel tu fais découvrir à chacun. La carte se met à jour après chaque mic : c’est un document vivant, pas une liste.</p>',
      fields: [
        { key: 'mics', label: 'Les mics de ma zone (salle, jour, comment on entre, tours)', ph: '1. …\n2. …\n3. …', tall: 'huge' },
        { key: 'gente', label: 'Personnes du circuit (qui c’est et dans quel contexte)', ph: '…', tall: true },
        { key: 'reglas', label: 'Règles et astuces de chaque salle que j’ai apprises ou qu’on m’a racontées', ph: '…', tall: true },
        { key: 'calendario', label: 'Mon calendrier réel (fréquence et ce que je fais découvrir à chaque mic)', ph: '…', tall: true }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Mics : mic des mardis (liste à la porte, tours de 5), mic des dimanches (inscription en ligne le lundi, tours de 7), nouveau mic des jeudis (tours de 3, idéal pour faire des premières détachées).\nGens : le producteur des mardis apprécie que tu préviennes par message si tu annules ; deux comédiens du dimanche partagent un feedback après le set.\nRègles : dans la salle des mardis le microphone pend bas ; dans celle des dimanches il y a du bruit de cuisine après 22:00 (ne pas y mettre du matériel chuchoté).\nCalendrier : hebdomadaire les mardis ; une première de matériel neuf toutes les deux semaines ; quand la page de 5 tiendra trois semaines, demander 7 minutes.' }],
      consejos: ['L’information de salle se demande avec politesse et se remercie deux fois : la première, en demandant ; la seconde, après le set.', 'Révise la carte avant chaque mic, pas après : les astuces servent avant de monter.'],
      criterios: ['Au moins trois mics documentés avec leur forme d’entrée ?', 'Le calendrier a-t-il une fréquence concrète et du matériel assigné ?', 'La carte inclut-elle des règles de salle apprises, pas supposées ?']
    },
    {
      id: 'm14-habito',
      titulo: 'Histoire d’abord et habitude des deux minutes',
      objetivo: 'Appliquer Nihill : choisir le matériel pour son histoire avant ses blagues, et installer l’habitude quotidienne minimale de deux minutes.',
      duracion: '15 min + suivi',
      consigna: '<p>Deux parties. Première, l’épreuve d’histoire : révise tes trois meilleures pièces actuelles et pour chacune réponds quelle histoire suis-je en train de raconter (pas quelles blagues je suis en train de lâcher) ? Si une pièce n’a pas d’histoire, note ce qui lui manque (objectif, obstacle, changement). Seconde partie, la conception de l’habitude : définis tes deux minutes quotidiennes (ce que tu feras exactement, à quelle heure, avec quelle règle de départ ridiculement facile) et fixe comment tu marqueras la chaîne de jours. Engage-toi pour une semaine complète avant d’évaluer.</p>',
      fields: [
        { key: 'historia1', label: 'Pièce 1 : quelle histoire raconte-t-elle ? (si elle n’en a pas, qu’est-ce qui lui manque ?)', ph: 'Histoire : … / Il lui manque : …', tall: true },
        { key: 'historia2', label: 'Pièce 2 : quelle histoire raconte-t-elle ?', ph: '…', tall: true },
        { key: 'historia3', label: 'Pièce 3 : quelle histoire raconte-t-elle ?', ph: '…', tall: true },
        { key: 'habito', label: 'Mon habitude de deux minutes (quoi, quand, règle de départ facile)', ph: 'Quoi : … / Quand : … / Départ facile : ouvrir l’app et…', tall: true },
        { key: 'cadena', label: 'Comment je marquerai la chaîne de jours', ph: '…' }
      ],
      ejemplo: [{ label: 'Exemple développé', text: 'Histoire 1 (montre intelligente) : je raconte comment mon propre corps a cessé d’être fiable et un appareil a pris le commandement ; elle a un objectif (récupérer l’autonomie) et un obstacle (l’appareil a raison). Complète.\nHistoire 2 (l’ascenseur de l’immeuble) : pour l’instant ce sont trois blagues détachées sur des voisins ; manque l’objectif (être accepté dans la communauté) et un changement. Noté pour le module 05.\nHistoire 3 (dîner de Noël) : l’histoire existe mais je la raconte depuis la fin ; manque le contexte minimal.\nHabitude : deux minutes en fermant l’ordinateur du travail, avec le dîner encore sur la table ; départ facile : ouvrir l’app et écrire une phrase de n’importe quel champ.\nChaîne : X dans le calendrier du mur, à côté du café ; la semaine vaut si elle a cinq X, pas sept.' }],
      consejos: ['L’habitude se conçoit pour le pire jour, pas pour le meilleur : si ton plan a besoin de quarante minutes de paix, ce n’est pas une habitude, c’est un souhait.', 'Une pièce sans histoire ne se jette pas : on note ce qui lui manque, car c’est habituellement une séance de deux minutes, pas un problème de talent.'],
      criterios: ['Les trois pièces ont-elles une histoire identifiable ou le déficit documenté ?', 'L’habitude définit-elle quoi, quand et une règle de départ facile ?', 'Le marquage de la chaîne est-il visible et avec une tolérance réaliste ?']
    },

    { id: 'm14-incidentes', titulo: 'Mon protocole d’incidents',
      objetivo: 'Écrire à l’avance ta réponse aux trois incidents de salle, avec des phrases à toi répétées.',
      duracion: '20–30 min',
      consigna: `<p>Pour chaque incident (heckler, public qui parle, nuit impossible) écris : ta phrase de réponse préparée (une seule, courte, dans ton registre), le signal d’escalade (quand tu cesses de le gérer toi-même) et la règle de retour (ce que tu fais juste après pour revenir à ton texte). Puis répète-le à voix haute : les trois phrases dites à voix haute, calmement, deux fois chacune. Un protocole non répété est une idée, pas un protocole.</p>`,
      fields: [
        { key: 'heckler', label: 'Heckler : phrase, signal d’escalade et retour au texte', ph: '', tall: true },
        { key: 'ruido', label: 'Public qui parle : phrase, signal et retour', ph: '', tall: true },
        { key: 'noche', label: 'Nuit impossible : ma règle de clôture et ce que je note dans le journal', ph: '', tall: true }
      ],
      ejemplo: [{ label: 'Exemple (inventé pour ce cours)', text: 'Heckler : phrase « merci pour la répétition, moi aussi je répète, mais gratuitement ». Escalade : deuxième intervention de la même personne → organisateur. Retour : reprendre la dernière phrase de mon texte avant l’interruption.\nPublic qui parle : phrase « c’est mieux si on entend : je le répète une fois ». Escalade : si ça continue après deux phrases → me rapprocher du bruit et baisser l’intensité. Retour : la blague suivante la plus forte du set.\nNuit impossible : règle de clôture « je termine avec la clôture répétée, je remercie, je note les causes ». Dans le journal : cause (format / salle / matériel), une chose apprise, date du prochain mic.' }],
      consejos: ['La phrase de réponse doit sonner comme toi, pas comme un manuel : si tu ne la dirais pas, ne la répète pas.', 'Le protocole se révise après chaque mic réel : chaque incident enseigne une phrase meilleure.'],
      criterios: ['Chaque incident a-t-il sa phrase propre, son signal d’escalade et son retour ?', 'Les phrases sont-elles répétées à voix haute ?'] }
  ],

  resultado: 'Un plan de mic avec une date réelle, le modèle de journal installé comme habitude, une page de 5 minutes chronométrée et une carte vivante de ton circuit avec calendrier. Plus le changement de régime : le matériel s’écrit à la maison, mais il se termine dans la salle — et chaque mic rend au carnet plus de matériel qu’il n’en a emporté.'
}
);
