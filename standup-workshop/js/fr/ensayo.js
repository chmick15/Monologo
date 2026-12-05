/* ENSAYO — aprender el monólogo: lectura en grande, occlusion progresiva y tomas grabadas.
   Todo local: pantalla completa nativa, palabras ocultas al clic, audio en IndexedDB (IDBTAKES). */
(function () {
  'use strict';

  function partirParrafos(txt) {
    var ps = String(txt || '').split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (ps.length <= 1) ps = String(txt || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    return ps;
  }

  function fmtDur(seg) {
    seg = Math.max(0, Math.round(seg || 0));
    return Math.floor(seg / 60) + ':' + (seg % 60 < 10 ? '0' : '') + (seg % 60);
  }

  window.ENSAYO = {
    render: function (wrap, live, idTomas) {
      if (!wrap) return;
      var textoId = idTomas || (live() || {}).id;
      var soportaAudio = window.IDBTAKES && IDBTAKES.disponible() &&
        !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
      var urls = [];

      wrap.innerHTML =
        '<div class="ensayo-actions">' +
        '📖 Lire en grand' +
        '😵 Mémoriser (cacher les mots)' +
        (soportaAudio ? '🎙️ Enregistrer une prise' : '') +
        '🔴 Enregistrement… <strong data-ens-tiempo>0:00</strong> ' +
        '<button type="button" class="btn btn-sm btn-danger" data-ens-parar>Stop</button></span>' +
        '</div>' +
        (soportaAudio ? '' : '<p class="muted">Enregistrement non disponible dans ce navigateur (ou IndexedDB désactivé) : lecture et mémorisation fonctionnent quand même.</p>') +
        '<p class="muted">Les prises restent uniquement dans ce navigateur (IndexedDB) : elles ne partent pas dans les export .nrd et s’effacent si tu nettoies les données du site. Le vrai test reste le mic.</p>' +
        (soportaAudio ? '<div class="ensayo-tomas"><h4>Prises enregistrées</h4><div class="ensayo-lista" data-ens-lista><p class="muted">Chargement des prises…</p></div>' +
        '<div class="ab-compare"><div><h5>Prise A</h5><select data-ens-aba></select><audio controls class="ensayo-ab-audio" data-ens-aba-audio></audio></div>' +
        '<div><h5>Prise B</h5><select data-ens-abb></select><audio controls class="ensayo-ab-audio" data-ens-abb-audio></audio></div></div>' +
        'Compare A et B : la même prise et celle d’aujourd’hui. Écoute les chutes et les silences, pas les mots.' : '');

      function toastErr(msg) { UTIL.toast(msg, 'err'); }

      /* ---------- Tomas ---------- */
      function refrescarTomas() {
        var lista = wrap.querySelector('[data-ens-lista]');
        if (!lista) return Promise.resolve();
        return IDBTAKES.todas(textoId).then(function (tomas) {
          urls.forEach(function (u) { URL.revokeObjectURL(u); });
          urls = tomas.map(function (t) { return URL.createObjectURL(t.blob); });
          if (!tomas.length) {
            lista.innerHTML = 'Il n’y a pas encore de prises. Enregistre la première : lis-la en entier à voix haute, sans t’arrêter, même si tu bafouilles.';
          } else {
            lista.innerHTML = tomas.map(function (t, i) {
              return '<div class="ensayo-toma" data-toma="' + UTIL.esc(t.id) + '">' +
                '<strong>' + UTIL.esc(t.nombre) + '</strong>' +
                '<span class="muted">' + fmtDur(t.dur) + ' \u00b7 ' + UTIL.fmtDate(t.fecha) + '</span>' +
                '<audio controls src="' + urls[i] + '"></audio>' +
                '<button type="button" class="btn btn-sm btn-ghost" data-toma-ren>Renommer</button>' +
                '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-toma-del>Supprimer</button>' +
                '</div>';
            }).join('');
          }
          lista.querySelectorAll('[data-toma-ren]').forEach(function (b) {
            b.addEventListener('click', function () {
              var id = b.closest('[data-toma]').getAttribute('data-toma');
              var toma = tomas.filter(function (x) { return x.id === id; })[0];
              var nombre = window.prompt('Nom de la prise :', toma.nombre);
              if (nombre === null) return;
              toma.nombre = String(nombre).trim() || toma.nombre;
              IDBTAKES.guardar(toma).then(refrescarTomas);
            });
          });
          lista.querySelectorAll('[data-toma-del]').forEach(function (b) {
            b.addEventListener('click', function () {
              var id = b.closest('[data-toma]').getAttribute('data-toma');
              if (window.confirm('Supprimer cette prise ? Impossible de la récupérer.')) {
                IDBTAKES.borrar(id).then(refrescarTomas);
              }
            });
          });
          var selA = wrap.querySelector('[data-ens-aba]'), selB = wrap.querySelector('[data-ens-abb]');
          var audA = wrap.querySelector('[data-ens-aba-audio]'), audB = wrap.querySelector('[data-ens-abb-audio]');
          if (selA && selB) {
            var opciones = tomas.map(function (t, i) {
              return '<option value="' + i + '">' + UTIL.esc(t.nombre) + ' \u00b7 ' + fmtDur(t.dur) + '</option>';
            }).join('');
            selA.innerHTML = opciones; selB.innerHTML = opciones;
            if (tomas.length > 1) selB.value = '1';
            function enlazar(sel, aud) {
              function aplicar() { var t = tomas[parseInt(sel.value, 10)]; if (t) aud.src = urls[parseInt(sel.value, 10)]; }
              sel.addEventListener('change', aplicar);
              aplicar();
            }
            enlazar(selA, audA); enlazar(selB, audB);
          }
        }).catch(function () {
          lista.innerHTML = 'Impossible de lire les prises (IndexedDB non disponible).';
        });
      }
      if (soportaAudio) refrescarTomas();

      /* ---------- Grabación ---------- */
      var rec = null, recT = null, recSeg = 0;
      function zona() { return wrap.querySelector('[data-ens-zona]'); }
      function pararRec() {
        if (rec && rec.state === 'recording') rec.stop();
      }
      wrap.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('button') : null;
        if (!b) return;
        if (b.hasAttribute('data-ens-grab')) {
          navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
            var opts = MediaRecorder.isTypeSupported('audio/webm') ? { mimeType: 'audio/webm' } : undefined;
            rec = new MediaRecorder(stream, opts);
            var trozos = [];
            rec.ondataavailable = function (e) { if (e.data && e.data.size) trozos.push(e.data); };
            rec.onstop = function () {
              stream.getTracks().forEach(function (t) { t.stop(); });
              clearInterval(recT);
              zona().hidden = true;
              var blob = new Blob(trozos, { type: rec.mimeType || 'audio/webm' });
              var t = live() || {};
              var toma = {
                id: 'take-' + Date.now(), textoId: textoId, titulo: t.titulo || '',
                nombre: 'Prise du ' + new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
                fecha: UTIL.nowISO(), dur: recSeg, tipo: rec.mimeType || 'audio/webm', blob: blob
              };
              recSeg = 0;
              IDBTAKES.guardar(toma).then(function () {
                refrescarTomas();
                UTIL.toast('Prise enregistrée. Écoute-toi : là où tu bafouilles, il faut couper.');
              });
            };
            recSeg = 0;
            wrap.querySelector('[data-ens-tiempo]').textContent = '0:00';
            zona().hidden = false;
            rec.start();
            recT = setInterval(function () {
              recSeg++;
              var el = wrap.querySelector('[data-ens-tiempo]');
              if (el) el.textContent = fmtDur(recSeg);
            }, 1000);
          }).catch(function () { toastErr('Impossible d’accéder au micro (permission refusée ou pas de mic).'); });
        } else if (b.hasAttribute('data-ens-parar')) {
          pararRec();
        } else if (b.hasAttribute('data-ens-leer')) {
          abrirLectura(false);
        } else if (b.hasAttribute('data-ens-memo')) {
          abrirLectura(true);
        }
      });

      /* ---------- Lectura / memorización (pantalla completa) ---------- */
      function abrirLectura(ocultar) {
        var viejo = document.getElementById('ensayo-lectura');
        if (viejo) viejo.remove();
        var t = live() || {};
        var est = t.estructura || [];
        var paras = partirParrafos(t.contenido);
        var cuerpo = paras.map(function (p, i) {
          var rol = est[i] || '';
          var palabras = p.split(/(\s+)/).map(function (chunk) {
            return /^\s+$/.test(chunk) || chunk === '' ? chunk : '<span class="w">' + UTIL.esc(chunk) + '</span>';
          }).join('');
          return '<p data-rol="' + UTIL.esc(rol) + '">' + palabras + '</p>';
        }).join('');
        var ov = document.createElement('div');
        ov.id = 'ensayo-lectura';
        ov.innerHTML =
          '<div class="ensayo-barra">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-ens-menos>A \u2212</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-ens-mas>A +</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-ens-auto>⏬ Défilé : off</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-ens-vel>\u26A1 x1</button>' +
          (soportaAudio ? '🎙️ Enregistrer' +
          '<span class="ensayo-grabando" data-ens-zonaov hidden>\uD83D\uDD34 <strong data-ens-tiempoov>0:00</strong> ' +
          '<button type="button" class="btn btn-sm btn-danger" data-ens-pararov>Stop</button></span>' : '') +
          (ocultar ? '<span class="ensayo-niveles">' + [0, 25, 50, 75, 100].map(function (n) {
            return '<button type="button" class="btn btn-sm btn-ghost" data-ens-nivel="' + n + '"' + (n === 0 ? ' data-on' : '') + '>' + n + ' %</button>';
          }).join('') + '</span>' : '') +
          '<button type="button" class="btn btn-sm" data-ens-cerrar>Fermer ✕</button>' +
          '</div>' +
          '<div class="ensayo-texta" data-ens-texta>' + cuerpo + '</div>' +
          (ocultar ? '<p class="ensayo-contador" data-ens-contador></p>' : '');
        document.body.appendChild(ov);
        if (ov.requestFullscreen) { try { ov.requestFullscreen().catch(function () {}); } catch (e) {} }
        var texta = ov.querySelector('[data-ens-texta]');
        var base = 100, desfile = null, vel = 1, ovRec = null, ovT = null, ovSeg = 0;
        var VELOCIDADES = [0.5, 1, 2, 3, 5];
        function arrancarDesfile() {
          if (desfile) clearInterval(desfile);
          desfile = setInterval(function () { ov.scrollTop += vel; }, 33);
        }
        function grabarOv() {
          navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
            var opts = MediaRecorder.isTypeSupported('audio/webm') ? { mimeType: 'audio/webm' } : undefined;
            ovRec = new MediaRecorder(stream, opts);
            var trozos = [];
            ovRec.ondataavailable = function (e) { if (e.data && e.data.size) trozos.push(e.data); };
            ovRec.onstop = function () {
              stream.getTracks().forEach(function (tr) { tr.stop(); });
              clearInterval(ovT);
              var z = ov.querySelector('[data-ens-zonaov]');
              if (z) z.hidden = true;
              var blob = new Blob(trozos, { type: ovRec.mimeType || 'audio/webm' });
              var toma = {
                id: 'take-' + Date.now(), textoId: textoId, titulo: t.titulo || '',
                nombre: 'Prise du ' + new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
                fecha: UTIL.nowISO(), dur: ovSeg, tipo: ovRec.mimeType || 'audio/webm', blob: blob
              };
              ovSeg = 0;
              IDBTAKES.guardar(toma).then(function () {
                refrescarTomas();
                UTIL.toast('Prise enregistrée depuis le téléprompteur. Écoute-toi : rythme, silences et chutes.');
              });
            };
            ovSeg = 0;
            var tEl = ov.querySelector('[data-ens-tiempoov]');
            if (tEl) tEl.textContent = '0:00';
            var z = ov.querySelector('[data-ens-zonaov]');
            if (z) z.hidden = false;
            ovRec.start();
            ovT = setInterval(function () {
              ovSeg++;
              var el = ov.querySelector('[data-ens-tiempoov]');
              if (el) el.textContent = fmtDur(ovSeg);
            }, 1000);
          }).catch(function () { UTIL.toast('Impossible d’accéder au micro (permission refusée ou pas de mic).', 'err'); });
        }
        function pintarTam() {
          texta.style.fontSize = (base / 100 * 2.4) + 'em';
        }
        function cerrar() {
          if (desfile) clearInterval(desfile);
          if (ovRec && ovRec.state === 'recording') ovRec.stop();
          document.removeEventListener('keydown', enEsc);
          if (document.fullscreenElement) { try { document.exitFullscreen().catch(function () {}); } catch (e) {} }
          ov.remove();
        }
        function enEsc(e) { if (e.key === 'Escape') { e.preventDefault(); cerrar(); } }
        document.addEventListener('keydown', enEsc);
        ov.addEventListener('click', function (ev) {
          var b = ev.target.closest ? ev.target.closest('button') : null;
          if (b && b.hasAttribute('data-ens-cerrar')) { cerrar(); return; }
          if (b && b.hasAttribute('data-ens-mas')) { base = Math.min(300, base + 15); pintarTam(); return; }
          if (b && b.hasAttribute('data-ens-menos')) { base = Math.max(40, base - 15); pintarTam(); return; }
          if (b && b.hasAttribute('data-ens-auto')) {
            if (desfile) { clearInterval(desfile); desfile = null; b.textContent = '⏬ Défilé : off'; }
            else { arrancarDesfile(); b.textContent = '⏸ Défilé : on'; }
            return;
          }
          if (b && b.hasAttribute('data-ens-vel')) {
            var vi = VELOCIDADES.indexOf(vel);
            vel = VELOCIDADES[(vi + 1) % VELOCIDADES.length];
            b.textContent = '\u26A1 x' + vel;
            if (desfile) arrancarDesfile();
            return;
          }
          if (b && b.hasAttribute('data-ens-recov')) { grabarOv(); return; }
          if (b && b.hasAttribute('data-ens-pararov')) { if (ovRec && ovRec.state === 'recording') ovRec.stop(); return; }
          if (b && b.hasAttribute('data-ens-nivel')) {
            aplicarNivel(parseInt(b.getAttribute('data-ens-nivel'), 10));
            ov.querySelectorAll('[data-ens-nivel]').forEach(function (x) { x.removeAttribute('data-on'); });
            b.setAttribute('data-on', '');
            return;
          }
          var w = ev.target.closest ? ev.target.closest('.w-oculta') : null;
          if (w) { w.classList.remove('w-oculta'); w.classList.add('w-revelada'); pintarContador(); }
        });
        pintarTam();

        if (!ocultar) return;
        var palabras = Array.prototype.slice.call(ov.querySelectorAll('.w'));
        var total = palabras.length;
        var esRemate = palabras.map(function (w) { return (w.parentNode.getAttribute('data-rol') || '') === 'Remate'; });
        var orden = palabras.map(function (w, i) { return i; }).sort(function (a, b) {
          if (esRemate[a] !== esRemate[b]) return esRemate[a] ? 1 : -1;
          return ((a * 7919) % Math.max(1, total)) - ((b * 7919) % Math.max(1, total));
        });
        function pintarContador() {
          var ocultas = palabras.filter(function (w) { return w.classList.contains('w-oculta'); }).length;
          var reveladas = palabras.filter(function (w) { return w.classList.contains('w-revelada'); }).length;
          var el = ov.querySelector('[data-ens-contador]');
          if (el) el.textContent = total + ' mots \u00b7 ' + ocultas + ' cachés \u00b7 ' + reveladas + ' révélés exprès. Clique sur un mot caché pour le révéler ; les chutes se cachent à la fin.';
        }
        function aplicarNivel(pct) {
          var objetivo = Math.round(total * pct / 100);
          orden.forEach(function (idx, i) {
            var w = palabras[idx];
            if (w.classList.contains('w-revelada')) return;
            if (i < objetivo) { w.classList.add('w-oculta'); w.classList.remove('w-revelada'); }
            else { w.classList.remove('w-oculta'); }
          });
          pintarContador();
        }
        aplicarNivel(0);
      }
    }
  };
    /* ---------- Seccion completa: elegir material del cuaderno y ensayarlo ---------- */
    function material() {
      var d = STORE.data, out = [];
      (d.textos || []).forEach(function (t) {
        out.push({ tipo: 'texto', id: t.id, titulo: t.titulo || 'Texte sans titre', contenido: t.contenido || '', estructura: t.estructura || [], link: '#/texto/' + t.id });
      });
      (d.bits || []).forEach(function (b) {
        out.push({ tipo: 'bit', id: b.id, titulo: b.titulo || 'Bit sans titre', contenido: b.texto || '', estructura: [], link: '#/bits' });
      });
      (d.chistes || []).forEach(function (c) {
        out.push({ tipo: 'chiste', id: c.id, titulo: (c.premisa || c.punchline || 'Blague').slice(0, 70), contenido: [c.setup, c.punchline].filter(Boolean).join('\n\n'), estructura: [], link: '#/chistes' });
      });
      (d.ideas || []).forEach(function (i) {
        out.push({ tipo: 'idea', id: i.id, titulo: i.titulo || 'Idée sans titre', contenido: [i.idea, i.opinion].filter(Boolean).join('\n\n'), estructura: [], link: '#/ideas' });
      });
      return out.filter(function (x) { return String(x.contenido || '').trim(); });
    }

    var NOMBRE_TIPO = { texto: 'Texte', bit: 'Bit', chiste: 'Blague', idea: 'Idée' };

    window.ENSAYO.renderSeccion = function (viewEl, actionsEl, arg) {
      if (!viewEl) return;
      if (window.EXPORTER && actionsEl) window.EXPORTER.mount(actionsEl, { type: 'ensayo', titulo: 'Script de répétition' });
      var items = material();
      var grupos = ['texto', 'bit', 'chiste', 'idea'];
      viewEl.innerHTML =
        '<header class="page-head"><p class="page-kicker">Répétition</p><h2>Apprends ton matériel par cœur</h2>' +
        '<p class="page-sub">Choisis une pièce du cahier, lis-la en grand, cache-la mot à mot et enregistre-toi : comparer les prises, c’est ton vrai progrès.</p></header>' +
        '<section class="section"><h3>🎙️ Pièce à répéter</h3><div class="section-body">' +
        (items.length
          ? '<label>Pièce du cahier (textes, bits, blagues et idées)<select id="ensayo-pick">' +
            grupos.map(function (tipo) {
              var delTipo = items.filter(function (x) { return x.tipo === tipo; });
              return delTipo.length ? '<optgroup label="' + NOMBRE_TIPO[tipo] + 's">' + delTipo.map(function (x) {
                var gi = items.indexOf(x);
                return '<option value="' + gi + '">' + UTIL.esc(x.titulo) + '</option>';
              }).join('') + '</optgroup>' : '';
            }).join('') + '</select></label>' +
            '<p class="muted" id="ensayo-pick-info"></p>'
          : 'Il n’y a pas encore de matériel avec du contenu. Écris une idée, une blague, un bit ou un texte dans le cahier et reviens ici.') +
        '</div></section>' +
        '<section class="section ensayo-seccion"><h3>Outils de répétition</h3><div class="section-body" id="ensayo-work"></div></section>';
      var pick = viewEl.querySelector('#ensayo-pick');
      if (!pick) return;
      var guardada = STORE.data.ensayoSel;
      var inicial = -1;
      if (guardada) {
        items.forEach(function (x, i) { if (x.tipo === guardada.tipo && x.id === guardada.id) inicial = i; });
      }
      var mEns = /^(texto|bit|chiste|idea)-(.+)$/.exec(arg || '');
      if (mEns) {
        items.forEach(function (x, i) { if (x.tipo === mEns[1] && x.id === mEns[2]) inicial = i; });
      }
      if (inicial < 0) inicial = 0;
      pick.value = String(inicial);
      function aplicar() {
        var it = items[parseInt(pick.value, 10)];
        if (!it) return;
        STORE.data.ensayoSel = { tipo: it.tipo, id: it.id };
        STORE.scheduleSave();
        var info = viewEl.querySelector('#ensayo-pick-info');
        if (info) info.innerHTML = NOMBRE_TIPO[it.tipo] + ' \u00b7 ' + UTIL.words(it.contenido) + ' mots \u00b7 <a href="' + it.link + '">Ouvrir dans sa page</a>';
        var work = viewEl.querySelector('#ensayo-work');
        if (work) {
          var idTomas = it.tipo === 'texto' ? it.id : it.tipo + ':' + it.id;
          ENSAYO.render(work, function () {
            var vivo = material().filter(function (x) { return x.tipo === it.tipo && x.id === it.id; })[0] || it;
            return { id: vivo.id, titulo: vivo.titulo, contenido: vivo.contenido, estructura: vivo.estructura || [] };
          }, idTomas);
        }
      }
      pick.addEventListener('change', aplicar);
      aplicar();
    }

})();
