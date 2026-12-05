/* Nanard: compañero de taller. Consejos contextuales por página, panel flotante
   y caja de consejo reutilizable (.nanard-tip) para insertar en páginas concretas.
   Personalidad: veterano del stand-up, directo y cálido, tutea. */
(function () {
  'use strict';

  function beretSVG(size) {
    return '<svg class="beret-svg" width="' + (size || 26) + '" height="' + Math.round((size || 26) * 0.72) + '" viewBox="0 0 64 46" aria-hidden="true">' +
      '<path d="M7 34 C3 20 15 8 32 8 C49 8 61 20 57 34 Z" fill="#6b7a4f"/>' +
      '<path d="M7 34 C3 20 15 8 32 8 C22 12 12 22 10 34 Z" fill="#7d8b5a"/>' +
      '<rect x="4" y="32" width="56" height="7" rx="3.5" fill="#57643f"/>' +
      '<circle cx="32" cy="7" r="3.2" fill="#4a5535"/>' +
      '</svg>';
  }

  var TIPS = {
    inicio: [
      'Règle de la maison : quinze minutes par jour valent plus que trois heures le dimanche. Commence par "Écris aujourd’hui" et ne réfléchis pas trop.',
      'Si tu ne sais pas quoi écrire, appuie sur 🎤 Surprends-moi. Le muscle s’entraîne avec des sujets inconfortables, pas avec ceux qui te réussissent.',
      'Ton cahier n’est pas un journal intime : c’est un atelier. Écrire mal aujourd’hui est le prix du bon matériel de dans un mois.',
      'Ci-dessous tu as « Comment l’atelier est organisé ? » : quatre façons de travailler (cours, parcours, exercices libres et recherche), la présentation complète dans le bouton « Présentation de l’atelier », et quand utiliser chacune.'
    ],
    recorrido: [
      'Cette page est ta carte : chaque ligne est un module ou une séance. La barre montre les sections lues ; le texte à droite, les exercices avec réponse enregistrée.',
      'Pas besoin d’aller dans l’ordre, mais l’ordre est pensé : les modules des phases 1 et 2 nourrissent ceux des phases 3 et 4.',
      'Un module est marqué comme étudié quand tu as lu TOUTES ses sections. Les exercices sont là où tu apprends vraiment : les chiffres à droite ne mentent pas.'
    ],
    curso: [
      'Le cours a 4 phases : d’abord ton matériel (qui tu es), ensuite la technique, puis la scène et enfin le show. Regarde ton pourcentage de phase au-dessus de chaque bloc.',
      'Les exercices sont répétables : chaque réponse est enregistrée avec sa date et tu peux les comparer à nouveau. Personne n’évalue ceci sauf toi.',
      'Chaque leçon (section de théorie) liste ses exercices associés avec des liens, et chaque exercice indique sa leçon : lis une leçon et pratique ses exercices avant de passer à la suivante.'
    ],
    glosario: [
      'Cherche ici n’importe quel mot technique avant de supposer que tu le connais : "prémisse", "attitude", "chute"… le vocabulaire exact t’épargne des mois de confusion.'
    ],
    sesiones: [
      'Les séances guidées combinent théorie et exercices avec minuteur. Parfaites pour les jours où la motivation ne suffit plus.'
    ],
    creatividad: [
      'Le générateur ne cherche pas que tu écrives quelque chose de drôle : il cherche que tu écrives quelque chose à toi. Le drôle arrive en réécrivant.',
      'Un exercice de créativité par jour maintient le muscle. Marque tes favoris : ce sont tes sujets phares.'
    ],
    ideas: [
      'Enregistre l’idée même si elle te semble bête. Les idées ne sont pas jugées à l’entrée : elles sont jugées à la réécriture.',
      'Utilise des étiquettes (famille, travail, transport…). Quand tu montes un bit, filtrer par étiquette t’économise une demi-heure.'
    ],
    chistes: [
      'Écris la chute d’abord et la préparation ensuite : tu sais exactement ce dont la blague a besoin et ce qui est de trop.',
      'Si une blague ne fonctionne pas, c’est souvent la prémisse, pas la chute. Change l’angle, pas la drôlerie.'
    ],
    bits: [
      'Un bit est une blague longue avec une structure. Sépare-le en pas (attitude → préparation → chutes enchaînées) et répète les ponts autant que les gags.'
    ],
    personaje: [
      'Ton personnage scénique n’est pas un masque : c’est ta contradiction centrale amplifiée. Tu peux en créer plusieurs (moi en club, alter ego…) et les comparer.',
      'La colonne "réalité intérieure" est une mine d’or. Le public rit de la vérité, pas du personnage.'
    ],
    textos: [
      'Chaque enregistrement crée une version. Compare les versions avec le bouton comparer : tu verras mot à mot ce que tu as changé.',
      'Lis ton texte à voix haute avec le minuteur : 140 mots font une minute de scène. Ce qui se lit vite mais se dit lentement est de trop.'
    ],
    analisis: [
      'Analyse un passage réel à toi, pas un exemple idéal : l’analyseur travaille sur tes mots et te signale structure, chutes et rythme.'
    ],
    jokeweb: [
      'La toile fonctionne en deux temps : d’abord des associations honnêtes (ennuyeuses, vraies), ensuite des collisions entre branches. La blague ne vit presque jamais dans une branche : elle vit dans le croisement.',
      'Exemple de collision : "il arrive en retard" × "je paie les réparations" → "on partage la voiture : lui partage la voiture, moi je partage les frais et la thérapeute". Croise deux vérités sèches et laisse faire l’étincelle.'
    ],
    rutas: [
      'Les parcours sont des itinéraires alternatifs au cours : depuis zéro, premier micro, surmonter un blocage… choisis celui qui ressemble à ta semaine, pas à ton ego.',
      'Tu peux suivre plusieurs parcours à la fois avec « + Suivre ce parcours » : leurs barres de progression apparaissent en haut et dans Mon parcours. Le bouton devient « Suivi » quand tu le suis déjà.'
    ],
    evolucion: [
      'La moyenne d’autoévaluation est ta perception, pas un verdict. Mesure-la par tendance : si elle monte de 0,2 en un mois, tu vas vraiment bien.',
      'La chaîne de pratique style Seinfeld est accrocheuse par conception : ne romps pas la série avec des excuses, romps-la seulement avec du repos choisi.'
    ],
    estadisticas: [
      'Les chiffres ne jugent pas : ils diagnostiquent. Si les mots écrits montent mais pas les exercices, tu polis au lieu de créer ; dans l’autre sens, tu commences beaucoup et tu termines peu.'
    ],
    bibliografia: [
      'Tout le cours est construit sur des sources vérifiées. Si un livre de la liste t’accroche, achète-le : cet atelier est l’antichambre, pas le substitut.'
    ],
    ajustes: [
      'Exporte une copie .nrd chaque semaine. Si le navigateur efface les données, tout l’atelier disparaît : la copie est ton assurance.',
      'Le profil .nrd sert à emmener l’atelier dans un autre navigateur : exporte avec une phrase secrète, importe ailleurs, et tu continues où tu t’es arrêté.'
    ],
    modulo: [
      'Marque les sections comme lues au fur et à mesure : le pourcentage de phase et ton diplôme se calculent avec ça.'
    ],
    sesion: [
      'Fais les exercices avec le minuteur et sans effacer. Ce qui sort en quinze minutes sale est plus à toi que ce que tu polirais en deux heures propres.'
    ],
    texto: [
      'Utilise les blocs du cahier pour glisser blagues et bits dans le texte, et les étiquettes pour les retrouver ensuite.'
    ]
  };

  var GENERICOS = [
    'Écris aujourd’hui même mal. Demain, toi, qui seras plus reposé, tu réécriras mieux.',
    'Le public pardonne une phrase faible, il ne pardonne pas de ne rien dire. Que chaque minute ait une idée.',
    'L’humour noir, la comédie de situation, le one liner : ce sont des instruments distincts, pas des niveaux. Essaie-les tous.',
    'Si tu as honte de l’écrire, écris-le. Ce frisson est la carte au trésor.',
    'Enregistre tes répétitions avec le portable. Ton oreille détecte ce que ton œil pardonne.'
  ];

  var panel = null, tipIdx = 0, rutaActual = 'inicio', ocultoSesion = false;

  function textoTip(clave, texto) {
    try {
      var textos = window.GUIA_FR && window.GUIA_FR.textos;
      if (textos && textos[clave]) return textos[clave];
    } catch (e) {}
    return texto;
  }

  function tipsDeRuta() {
    var propios = TIPS[rutaActual] || [];
    var pool = propios.map(function (t, i) { return textoTip('nano.' + rutaActual + '.' + i, t); })
      .concat(GENERICOS.map(function (t, i) { return textoTip('nano.generico.' + i, t); }));
    return pool;
  }

  function tipHTML() {
    var pool = tipsDeRuta();
    var t = pool[tipIdx % pool.length];
    return '<p class="nanard-dicho">' + t + '</p>';
  }

  function visibleEnAjustes() {
    try { return (window.STORE.data.ajustes.nanard || 'on') !== 'off'; } catch (e) { return true; }
  }

  function montar() {
    if (document.getElementById('nanard-root')) return;
    var root = document.createElement('div');
    root.id = 'nanard-root';
    root.className = 'nanard-root no-print';
    root.innerHTML =
      '<button type="button" class="nanard-bubble" id="nanard-bubble" aria-label="Conseil de Nanard" title="Conseil de Nanard">' +
      beretSVG(30) + '</button>' +
      '<div class="nanard-panel" id="nanard-panel" hidden role="status">' +
      '<header class="nanard-head">' + beretSVG(24) +
      '<div class="nanard-quien"><strong>Nanard</strong><span>ton compagnon d’atelier</span></div>' +
      '<button type="button" class="nanard-x" id="nanard-x" aria-label="Fermer le conseil">✕</button></header>' +
      '<div id="nanard-cuerpo">' + tipHTML() + '</div>' +
      '<footer class="nanard-foot">' +
      '<button type="button" class="btn btn-sm btn-ghost" id="nanard-otro">Un autre conseil</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" id="nanard-silencio">Se taire aujourd’hui</button>' +
      '</footer></div>';
    document.body.appendChild(root);
    panel = root;
    root.querySelector('#nanard-bubble').addEventListener('click', function () {
      var p = root.querySelector('#nanard-panel');
      p.hidden = !p.hidden;
      if (!p.hidden) pintar();
    });
    root.querySelector('#nanard-x').addEventListener('click', function () {
      root.querySelector('#nanard-panel').hidden = true;
    });
    root.querySelector('#nanard-otro').addEventListener('click', function () {
      tipIdx++;
      pintar();
    });
    root.querySelector('#nanard-silencio').addEventListener('click', function () {
      ocultoSesion = true;
      root.querySelector('#nanard-panel').hidden = true;
      root.querySelector('#nanard-bubble').hidden = true;
      try {
        window.STORE.data.ajustes.nanard = 'off';
        window.STORE.scheduleSave();
      } catch (e) { /* sin store no pasa nada */ }
      if (window.UTIL) window.UTIL.toast('Nanard se tait. Tu peux le réactiver dans Réglages.');
    });
    window.addEventListener('hashchange', function () {
      var r = window.location.hash.replace(/^#\//, '').split('/')[0] || 'inicio';
      setRuta(r);
    });
    setRuta(window.location.hash.replace(/^#\//, '').split('/')[0] || 'inicio');
  }

  function pintar() {
    if (!panel) return;
    panel.querySelector('#nanard-cuerpo').innerHTML = tipHTML();
  }

  function setRuta(r) {
    rutaActual = TIPS[r] ? r : 'inicio';
    tipIdx = 0;
    if (panel && visibleEnAjustes() && !ocultoSesion) pintar();
  }

  function sugerencias() {
    var out = [];
    try {
      var d = window.STORE && window.STORE.data;
      if (!d) return out;
      var ajE = d.ajustes || {};
      var diasCop = ajE.ultimoExportNrd ? Math.floor((Date.now() - new Date(ajE.ultimoExportNrd).getTime()) / 86400000) : -1;
      var hayMaterial = ((d.ideas || []).length + (d.chistes || []).length + (d.bits || []).length + (d.textos || []).length) > 0;
      if (hayMaterial && diasCop < 0) {
        out.push('Tu n’as jamais exporté de copie .nrd : dans Réglages, télécharge ton profil pour que rien ne se perde si on nettoie le navigateur.');
      } else if (hayMaterial && diasCop >= 30) {
        out.push('Ta dernière copie .nrd date de ' + diasCop + ' jours : exporte une copie fraîche depuis Réglages.');
      }
      var ideasLibres = (d.ideas || []).filter(function (i) { return window.STORE.usoDe('idea', i.id).enChistes === 0 && window.STORE.usoDe('idea', i.id).enTextos === 0; });
      if ((d.ideas || []).length && ideasLibres.length) {
        out.push('Tu as ' + ideasLibres.length + ' idée(s) inutilisée(s). Prends-en une dans la banque et convertis-la en blague : dans « Mes blagues » choisis « Née de l’idée ».');
      }
      var chistesSueltos = (d.chistes || []).filter(function (c) {
        var u = window.STORE.usoDe('chiste', c.id);
        return u.enBits === 0 && u.enTextos === 0;
      });
      if ((d.chistes || []).length && chistesSueltos.length) {
        out.push(chistesSueltos.length + ' blague(s) ne nourrissent encore rien : convertis-les en bit pour ne pas les perdre.');
      }
      var bitsSueltos = (d.bits || []).filter(function (b) {
        var u = window.STORE.usoDe('bit', b.id);
        return u.enTextos === 0;
      });
      if ((d.bits || []).length && bitsSueltos.length) {
        out.push(bitsSueltos.length + ' bit(s) encore sans texte : un bit qui ne s’écrit pas ne se répète pas. Convertis-le en texte dans Mes textes.');
      }
      var sinEstructura = (d.textos || []).filter(function (t) { return !(t.estructura || []).filter(Boolean).length && t.contenido; });
      if (sinEstructura.length) {
        out.push(sinEstructura.length + ' texte(s) sans structure marquée : dans l’éditeur, marque Préparation / Chute / Acting et regarde la version finale avec les chutes en gras.');
      }
      var personas = window.STORE.getPersonas ? window.STORE.getPersonas() : [];
      var usadas = {};
      (d.chistes || []).concat(d.bits || [], d.textos || []).forEach(function (x) { if (x.personaId) usadas[x.personaId] = true; });
      var sinMaterial = personas.filter(function (p) { return !usadas[p.id]; });
      if (personas.length > 1 && sinMaterial.length) {
        out.push('Le personnage scénique «' + sinMaterial[0].nombre + '» ne dit encore rien de toi : assigne des blagues ou des bits à un personnage pour lui donner voix.');
      }
      if (!out.length) out.push('Ton matériel est bien enchaîné (idées → blagues → bits → textes). Maintenant, répète : lis un texte à voix haute avec le minuteur.');
    } catch (e) { /* sin sugerencias si algo falla */ }
    return out;
  }

  window.NANARD = {
    beretSVG: beretSVG,
    box: function (texto) {
      return '<div class="nanard-tip nanard-box">' + beretSVG(20) + '<div><strong>Nanard:</strong> ' + texto + '</div></div>';
    },
    sugerencias: sugerencias,
    setRuta: setRuta,
    init: function () {
      if (!visibleEnAjustes() || ocultoSesion) return;
      montar();
    }
  };
})();
