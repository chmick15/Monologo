/* Joke Web: herramienta interactiva basada en el método de Sally Holloway
   (The Serious Guide to Joke Writing, 2010). Telaña de asociaciones sobre
   un tema, colisiones entre ramas (el "Hadron Joke Collider") y envío de
   resultados al banco de ideas. Redacción original en español.
   Persistencia: STORE.data.jokewebs[{ id, tema, ramas, colisiones }]. */
(function () {
  'use strict';

  var J = {};

  function renderLista(view, actions) {
    var lista = STORE.data.jokewebs;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Outils</p><h2>Joke Web</h2>' +
      '<p class="page-sub">La méthode de Sally Holloway (The Serious Guide to Joke Writing) pour écrire des blagues « à la demande » sur n’importe quel sujet : une toile d’associations autour de ton sujet, puis des collisions entre branches pour trouver la blague. Tout est enregistré et peut être envoyé vers la banque d’idées.</p></header>' +
      '<section class="section"><h3>Nouvelle toile</h3><div class="section-body">' +
      '<form id="jw-nueva" class="jw-nueva"><label class="jw-campo">Sujet de la toile (un sujet qui t’obsède, pas un sujet « drôle »)' +
      '<input class="in" id="jw-tema" list="jw-temas-ej" placeholder="Ex. : la voiture partagée avec mon frère" autocomplete="off">' +
      '</label>' +
      '<datalist id="jw-temas-ej">' +
      ['La voiture partagée avec mon frère', 'Mon raye : ce qu’on me reproche toujours', 'Les réunions de travail', 'Faire les courses avec ma mère', 'La salle de sport en janvier'].map(function (t) { return '<option value="' + t + '"></option>'; }).join('') +
      '</datalist>' +
      '<button type="submit" class="btn">Créer la toile</button></form>' +
      '<div class="inset jw-ejemplo"><strong>Comment ça marche (4 étapes) :</strong> 1) écris ton sujet au centre ; 2) remplis les branches avec des associations <em>honnêtes</em> (pas encore drôles) : qui apparaît, qu’est-ce qui cloche, qu’est-ce qui se répète, de quoi as-tu peur, qu’est-ce qui te gêne ; 3) approfondis chaque branche avec ses propres associations dans la note de la branche ; 4) fais entrer les branches en collision : croise deux associations et cherche la blague dans la zone d’impact. La blague n’est presque jamais dans une branche : elle apparaît en en percutant deux l’une contre l’autre.</div>' +
      '<div class="inset jw-ejemplo"><strong>Exemple travaillé — sujet : « la voiture partagée avec mon frère ».</strong> Branches honnêtes : <em>lui</em> (il arrive en retard, demande des services, ne met jamais d’essence), <em>moi</em> (taxi gratuit, nerveux, je paie les réparations), <em>la voiture</em> (ça sent le kebab, radio kidnappée, jante de secours sur le siège). Je fais entrer en collision « il arrive en retard » × « je paie les réparations » et ça donne : « Mon frère et moi on partage la voiture : lui partage la voiture, moi je partage les dépenses, les assurances et la thérapeute. » Remarque : aucune branche n’était drôle en soi ; la blague est apparue en croisant deux vérités ennuyeuses.</div>' +
      '<button type="button" class="btn btn-ghost" data-jw-demo>Essayer avec cet exemple</button></div></section>' +
      '<section class="section"><h3>Mes toiles (' + lista.length + ')</h3><div class="section-body">' +
      (lista.length ? lista.map(function (w) {
        return '<article class="item-row"><span class="item-main"><a href="#/jokeweb/' + w.id + '">' + UTIL.esc(w.tema) + '</a>' +
          '<span class="muted"> · ' + w.ramas.length + ' branches · ' + w.colisiones.length + ' collisions · ' + UTIL.fmtDate(w.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-del-jw="' + w.id + '">Supprimer</button></article>';
      }).join('') : '<p class="muted">Pas encore de toiles. Commence par un sujet qui t’obsède (ton raye du module 01 fonctionne très bien comme centre).</p>') +
      '</div></section>';

    view.querySelector('#jw-nueva').addEventListener('submit', function (e) {
      e.preventDefault();
      var w = STORE.addJokeweb({ tema: view.querySelector('#jw-tema').value.trim() });
      window.location.hash = '#/jokeweb/' + w.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    view.querySelector('[data-jw-demo]').addEventListener('click', function () {
      var w = STORE.addJokeweb({
        tema: 'La voiture partagée avec mon frère',
        ramas: [
          { texto: 'Lui : il arrive toujours en retard', sub: 'minutes, excuses, appels depuis le porche' },
          { texto: 'Lui : il demande des services', sub: 'transporter des meubles, chercher les cousins, déménagements express' },
          { texto: 'Lui : il ne met jamais d’essence', sub: 'laisse le réservoir en réserve sacrée' },
          { texto: 'Moi : taxi gratuit', sub: 'tours de conduite, pourboires qui n’arrivent jamais' },
          { texto: 'Moi : je paie les réparations', sub: 'factures, pneus, le garagiste me salue déjà' },
          { texto: 'La voiture : ça sent le kebab', sub: 'restes, emballages, archéologie urbaine' },
          { texto: 'La voiture : radio kidnappée', sub: 'une seule station, volume négocié par lui' }
        ],
        colisiones: [
          { a: 0, b: 4, texto: 'Mon frère dit qu’on partage tout : lui partage la voiture, moi je partage les dépenses, les assurances et la thérapeute.' },
          { a: 3, b: 5, texto: 'Je suis taxi sans compteur : on me paie en emballages de kebab.' }
        ]
      });
      window.location.hash = '#/jokeweb/' + w.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    view.querySelectorAll('[data-del-jw]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!window.confirm('Supprimer cette toile ?')) return;
        STORE.deleteJokeweb(btn.getAttribute('data-del-jw'));
        J.render(view, actions, '');
      });
    });
  }

  J.render = function (view, actions, arg) {
    if (!arg) { renderLista(view, actions); return; }
    var w = STORE.data.jokewebs.find(function (x) { return x.id === arg; });
    if (!w) {
      view.innerHTML = '<header class="page-head"><h2>Toile introuvable</h2></header>';
      return;
    }
    renderTelarana(view, actions, w);
  };

  function canvasHTML(w) {
    var Wd = 760, Hd = 400, cx = Wd / 2, cy = Hd / 2;
    var n = w.ramas.length;
    var rx = 295, ry = 148;
    var pts = w.ramas.map(function (r, i) {
      var ang = (2 * Math.PI * i) / Math.max(n, 1) - Math.PI / 2;
      return { x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang), t: (r.texto || 'branche ' + (i + 1)).slice(0, 30) };
    });
    var lineas = pts.map(function (p) {
      var dx = cx - p.x, dy = cy - p.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ex = p.x + (dx / len) * 118, ey = p.y + (dy / len) * 40;
      return '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#94a0b0" stroke-width="1.4" marker-end="url(#jw-arrow)"/>';
    }).join('');
    var nodos = pts.map(function (p, i) {
      return '<g><title>' + UTIL.esc((w.ramas[i] || {}).texto || '') + '</title><circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="10" style="fill:var(--accent)"/>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 18).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">' + UTIL.esc(p.t) + '</text></g>';
    }).join('');
    return '<svg class="jw-canvas" viewBox="0 0 ' + Wd + ' ' + Hd + '" role="img" aria-label="Toile : sujet au centre et branches autour">' +
      '<defs><marker id="jw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#94a0b0"/></marker></defs>' +
      lineas + nodos +
      '<rect x="' + (cx - 115) + '" y="' + (cy - 24) + '" width="230" height="48" rx="24" style="fill:var(--accent-soft, #eee)" stroke="#94a0b0" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + UTIL.esc(w.tema.slice(0, 32)) + '</text>' +
      '</svg>';
  }

  function renderTelarana(view, actions, w) {
    var html =
      '<header class="page-head"><p class="page-kicker">Joke Web</p><h2>' + UTIL.esc(w.tema) + '</h2>' +
      '<p class="page-sub">Travaille dans l’ordre : centre → branches → profondeur → collisions. Le canvas montre ta toile actuelle.</p></header>' +
      '<section class="section"><h3>Étape 1 · Le centre</h3><div class="section-body">' +
      '<input class="in" id="jw-tema-edit" value="' + UTIL.esc(w.tema) + '">' +
      '<button type="button" class="btn btn-ghost" id="jw-guardar-tema">Renommer le sujet</button></div></section>' +

      '<section class="section"><h3>Étape 2 · Branches d’association (' + w.ramas.length + '/10)</h3><div class="section-body">' +
      (w.ramas.length ? canvasHTML(w) : '') +
      '<div class="jw-web">' +
      '<div class="jw-centro">' + UTIL.esc(w.tema) + '</div>' +
      (w.ramas.length ? w.ramas.map(function (r, i) {
        return '<div class="jw-rama" data-i="' + i + '" draggable="true">' +
          '<div class="jw-rama-head"><span class="jw-rama-num">' + (i + 1) + '</span>' +
          '<span class="jw-rama-drag" title="Glisse la carte pour réordonner">☰</span>' +
          '<button type="button" class="btn btn-ghost btn-sm jw-rama-del" data-borrar-rama="' + i + '" title="Supprimer la branche">✕</button></div>' +
          '<input class="in jw-texto" data-i="' + i + '" value="' + UTIL.esc(r.texto) + '" placeholder="Association ' + (i + 1) + '">' +
          '<textarea class="in jw-sub" data-i="' + i + '" rows="3" placeholder="Approfondis (optionnel) : qui apparaît, qu’est-ce qui cloche, qu’est-ce qui se répète, qu’est-ce qui te gêne…">' + UTIL.esc(r.sub || '') + '</textarea>' +
          '</div>';
      }).join('') : '<p class="muted">Pas encore de branches.</p>') +
      '</div>' +
      '<button type="button" class="btn" id="jw-add-rama" ' + (w.ramas.length >= 10 ? 'disabled' : '') + '>+ Ajouter une branche</button>' +
      '</div></section>' +
      '<section class="section"><h3>Étape 3 · Collisions : le Hadron Joke Collider (' + w.colisiones.length + ')</h3><div class="section-body">' +

      '<div class="inset jw-ejemplo"><strong>Comment entrer en collision (méthode Holloway) :</strong> choisis deux branches et pose-toi ces quatre questions, dans l’ordre :<br>' +
      '1) Que se passe-t-il quand le monde de la branche A envahit celui de la branche B ? (imagine la scène, pas le rire)<br>' +
      '2) Qui commande dans cette collision ? Le déséquilibre de pouvoir est comique : l’un perd toujours.<br>' +
      '3) Quelle est la PIRE version possible du croisement ? (exercice « la pire version » du module 08)<br>' +
      '4) Qu’est-ce que j’exagère jusqu’à l’absurde et qu’est-ce que je laisse littéral ?<br>' +
      '<strong>Exemples authentiques</strong> (de la toile « la voiture partagée avec mon frère ») :<br>' +
      '« il arrive en retard » × « je paie les réparations » → « Mon frère dit qu’on partage tout : lui partage la voiture, moi je partage les dépenses, les assurances et la thérapeute. » (question 1 : le monde de lui envahit mon portefeuille ; question 2 : c’est moi qui perds)<br>' +
      '« moi taxi gratuit » × « la voiture sent le kebab » → « Je suis taxi sans tarif : on me paie en emballages de kebab. » (question 3 : la pire version de mon « métier »)<br>' +
      'Si le croisement ne produit qu’une observation pas encore drôle, enregistre-la quand même : une observation honnête est une prémisse qui attend sa chute (module 08).</div>' +
      '<div class="jw-colision-form">' +
      '<label class="jw-campo">Branche A<select id="jw-col-a" class="in">' + w.ramas.map(function (r, i) { return '<option value="' + i + '">' + UTIL.esc(r.texto || 'branche ' + (i + 1)) + '</option>'; }).join('') + '</select></label>' +
      '<span class="jw-x">✕</span>' +
      '<label class="jw-campo">Branche B<select id="jw-col-b" class="in">' + w.ramas.map(function (r, i) { return '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + UTIL.esc(r.texto || 'branche ' + (i + 1)) + '</option>'; }).join('') + '</select></label>' +
      '</div>' +
      '<label class="jw-campo">La blague (ou l’observation pas encore drôle) qui naît du croisement<textarea id="jw-col-texto" class="in" rows="3" placeholder="Imagine la scène et écris-la telle quelle ; la chute se polit après…"></textarea></label>' +
      '<button type="button" class="btn" id="jw-add-col" ' + (w.ramas.length < 2 ? 'disabled' : '') + '>Enregistrer la collision</button>' +
      (w.colisiones.length ? '<div class="jw-colisiones">' + w.colisiones.map(function (c, i) {
        return '<div class="jw-colision"><header><span class="jw-col-cruce">' + UTIL.esc((w.ramas[c.a] || {}).texto || '?') + ' ✕ ' + UTIL.esc((w.ramas[c.b] || {}).texto || '?') + '</span>' +
          '<span class="jw-col-btns"><button type="button" class="btn btn-ghost btn-sm" data-col-idea="' + i + '" title="Envoyer vers la banque d’idées">→ idée</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-col-borrar="' + i + '" title="Supprimer la collision">✕</button></span></header>' +
          '<p class="jw-col-texto">' + UTIL.esc(c.texto) + '</p></div>';
      }).join('') + '</div>' : '<p class="muted">Pas encore de collisions.</p>') +
      '</div></section>';

    view.innerHTML = html;

    function persistir(campos) {
      STORE.updateJokeweb(w.id, campos);
    }
    function recargar() { J.render(view, actions, w.id); }

    view.querySelector('#jw-guardar-tema').addEventListener('click', function () {
      persistir({ tema: view.querySelector('#jw-tema-edit').value.trim() || w.tema });
      recargar();
    });
    view.querySelector('#jw-add-rama').addEventListener('click', function () {
      var ramas = w.ramas.concat([{ texto: '', sub: '' }]);
      persistir({ ramas: ramas });
      recargar();
    });
    view.querySelectorAll('.jw-texto').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var i = parseInt(inp.getAttribute('data-i'), 10);
        w.ramas[i].texto = inp.value;
        persistir({ ramas: w.ramas });
      });
    });
    view.querySelectorAll('.jw-sub').forEach(function (ta) {
      ta.addEventListener('change', function () {
        var i = parseInt(ta.getAttribute('data-i'), 10);
        w.ramas[i].sub = ta.value;
        persistir({ ramas: w.ramas });
      });
    });
    view.querySelectorAll('[data-borrar-rama]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        w.ramas.splice(parseInt(btn.getAttribute('data-borrar-rama'), 10), 1);
        persistir({ ramas: w.ramas });
        recargar();
      });
    });
    view.querySelector('#jw-add-col').addEventListener('click', function () {
      var a = parseInt(view.querySelector('#jw-col-a').value, 10);
      var b = parseInt(view.querySelector('#jw-col-b').value, 10);
      var texto = view.querySelector('#jw-col-texto').value.trim();
      if (isNaN(a) || isNaN(b) || !texto) { UTIL.toast('Choisis deux branches et écris la blague.', 'err'); return; }
      w.colisiones.push({ a: a, b: b, texto: texto, fecha: UTIL.nowISO() });
      persistir({ colisiones: w.colisiones });
      recargar();
    });
    view.querySelectorAll('[data-col-borrar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        w.colisiones.splice(parseInt(btn.getAttribute('data-col-borrar'), 10), 1);
        persistir({ colisiones: w.colisiones });
        recargar();
      });
    });
    (function () {
      var origen = null;
      view.querySelectorAll('.jw-rama').forEach(function (r) {
        r.addEventListener('dragstart', function (e) {
          origen = parseInt(r.getAttribute('data-i'), 10);
          r.classList.add('jw-drag');
          e.dataTransfer.effectAllowed = 'move';
          try { e.dataTransfer.setData('text/plain', String(origen)); } catch (err) { }
        });
        r.addEventListener('dragend', function () { r.classList.remove('jw-drag'); });
        r.addEventListener('dragover', function (e) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; r.classList.add('jw-over'); });
        r.addEventListener('dragleave', function () { r.classList.remove('jw-over'); });
        r.addEventListener('drop', function (e) {
          e.preventDefault();
          r.classList.remove('jw-over');
          var d = parseInt(r.getAttribute('data-i'), 10);
          if (isNaN(origen) || isNaN(d) || origen === d) return;
          var arr = w.ramas.slice();
          var mov = arr.splice(origen, 1)[0];
          arr.splice(d, 0, mov);
          persistir({ ramas: arr });
          recargar();
        });
      });
    })();

    view.querySelectorAll('[data-col-idea]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var c = w.colisiones[parseInt(btn.getAttribute('data-col-idea'), 10)];
        if (!c) return;
        STORE.addIdea({
          titulo: 'Colision : ' + ((w.ramas[c.a] || {}).texto || '?') + ' ✕ ' + ((w.ramas[c.b] || {}).texto || '?'),
          idea: c.texto,
          tema: w.tema,
          estado: 'Idée',
          etiquetas: ['joke-web']
        });
        UTIL.toast('Envoyée vers la banque d’idées.');
      });
    });
  }

  window.JOKEWEB = J;
})();
