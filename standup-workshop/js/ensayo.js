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
        '<button type="button" class="btn btn-sm" data-ens-leer>\uD83D\uDCD6 Leer en grande</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-ens-memo>\uD83D\uDE35 Memorizar (ocultar palabras)</button>' +
        (soportaAudio ? '<button type="button" class="btn btn-sm btn-ghost" data-ens-grab>\uD83C\uDF99\uFE0F Grabar una toma</button>' : '') +
        '<span class="ensayo-grabando" data-ens-zona hidden>\uD83D\uDD34 Grabando\u2026 <strong data-ens-tiempo>0:00</strong> ' +
        '<button type="button" class="btn btn-sm btn-danger" data-ens-parar>Parar</button></span>' +
        '</div>' +
        (soportaAudio ? '' : '<p class="muted">Grabaci\u00f3n no disponible en este navegador (o IndexedDB desactivado): lectura y memorizaci\u00f3n funcionan igual.</p>') +
        '<p class="muted">Las tomas quedan solo en este navegador (IndexedDB): no van en los export .nrd y se borran si limpias los datos del sitio. La prueba real sigue siendo el mic.</p>' +
        (soportaAudio ? '<div class="ensayo-tomas"><h4>Tomas grabadas</h4><div class="ensayo-lista" data-ens-lista><p class="muted">Cargando tomas\u2026</p></div>' +
        '<div class="ab-compare"><div><h5>Toma A</h5><select data-ens-aba></select><audio controls class="ensayo-ab-audio" data-ens-aba-audio></audio></div>' +
        '<div><h5>Toma B</h5><select data-ens-abb></select><audio controls class="ensayo-ab-audio" data-ens-abb-audio></audio></div></div>' +
        '<p class="muted">Compara A y B: la misma toma y la de hoy. Escucha remates y silencios, no palabras.</p></div>' : '');

      function toastErr(msg) { UTIL.toast(msg, 'err'); }

      /* ---------- Tomas ---------- */
      function refrescarTomas() {
        var lista = wrap.querySelector('[data-ens-lista]');
        if (!lista) return Promise.resolve();
        return IDBTAKES.todas(textoId).then(function (tomas) {
          urls.forEach(function (u) { URL.revokeObjectURL(u); });
          urls = tomas.map(function (t) { return URL.createObjectURL(t.blob); });
          if (!tomas.length) {
            lista.innerHTML = '<p class="muted">A\u00fan no hay tomas. Graba la primera: l\u00e9elo entero en voz alta, sin parar, aunque te trabes.</p>';
          } else {
            lista.innerHTML = tomas.map(function (t, i) {
              return '<div class="ensayo-toma" data-toma="' + UTIL.esc(t.id) + '">' +
                '<strong>' + UTIL.esc(t.nombre) + '</strong>' +
                '<span class="muted">' + fmtDur(t.dur) + ' \u00b7 ' + UTIL.fmtDate(t.fecha) + '</span>' +
                '<audio controls src="' + urls[i] + '"></audio>' +
                '<button type="button" class="btn btn-sm btn-ghost" data-toma-ren>Renombrar</button>' +
                '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-toma-del>Eliminar</button>' +
                '</div>';
            }).join('');
          }
          lista.querySelectorAll('[data-toma-ren]').forEach(function (b) {
            b.addEventListener('click', function () {
              var id = b.closest('[data-toma]').getAttribute('data-toma');
              var toma = tomas.filter(function (x) { return x.id === id; })[0];
              var nombre = window.prompt('Nombre de la toma:', toma.nombre);
              if (nombre === null) return;
              toma.nombre = String(nombre).trim() || toma.nombre;
              IDBTAKES.guardar(toma).then(refrescarTomas);
            });
          });
          lista.querySelectorAll('[data-toma-del]').forEach(function (b) {
            b.addEventListener('click', function () {
              var id = b.closest('[data-toma]').getAttribute('data-toma');
              if (window.confirm('\u00bfEliminar esta toma? No se puede recuperar.')) {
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
          lista.innerHTML = '<p class="muted">No se pudieron leer las tomas (IndexedDB no disponible).</p>';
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
                nombre: 'Toma del ' + new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
                fecha: UTIL.nowISO(), dur: recSeg, tipo: rec.mimeType || 'audio/webm', blob: blob
              };
              recSeg = 0;
              IDBTAKES.guardar(toma).then(function () {
                refrescarTomas();
                UTIL.toast('Toma guardada. Esc\u00fachate: donde te trabes hay que cortar.');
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
          }).catch(function () { toastErr('No se pudo acceder al micr\u00f3fono (permiso denegado o no hay mic).'); });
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
          '<button type="button" class="btn btn-sm btn-ghost" data-ens-auto>\u23EC Desfile: off</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-ens-vel>\u26A1 x1</button>' +
          (soportaAudio ? '<button type="button" class="btn btn-sm btn-ghost" data-ens-recov>\uD83C\uDF99\uFE0F Grabar</button>' +
          '<span class="ensayo-grabando" data-ens-zonaov hidden>\uD83D\uDD34 <strong data-ens-tiempoov>0:00</strong> ' +
          '<button type="button" class="btn btn-sm btn-danger" data-ens-pararov>Parar</button></span>' : '') +
          (ocultar ? '<span class="ensayo-niveles">' + [0, 25, 50, 75, 100].map(function (n) {
            return '<button type="button" class="btn btn-sm btn-ghost" data-ens-nivel="' + n + '"' + (n === 0 ? ' data-on' : '') + '>' + n + ' %</button>';
          }).join('') + '</span>' : '') +
          '<button type="button" class="btn btn-sm" data-ens-cerrar>Cerrar \u2715</button>' +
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
                nombre: 'Toma del ' + new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
                fecha: UTIL.nowISO(), dur: ovSeg, tipo: ovRec.mimeType || 'audio/webm', blob: blob
              };
              ovSeg = 0;
              IDBTAKES.guardar(toma).then(function () {
                refrescarTomas();
                UTIL.toast('Toma guardada desde el teleprompter. Esc\u00fachate: ritmo, silencios y remates.');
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
          }).catch(function () { UTIL.toast('No se pudo acceder al micr\u00f3fono (permiso denegado o no hay mic).', 'err'); });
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
            if (desfile) { clearInterval(desfile); desfile = null; b.textContent = '\u23EC Desfile: off'; }
            else { arrancarDesfile(); b.textContent = '\u23F8 Desfile: on'; }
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
          if (el) el.textContent = total + ' palabras \u00b7 ' + ocultas + ' ocultas \u00b7 ' + reveladas + ' reveladas de proposito. Clic en una palabra oculta para revelarla; los remates se ocultan al final.';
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
        out.push({ tipo: 'texto', id: t.id, titulo: t.titulo || 'Texto sin titulo', contenido: t.contenido || '', estructura: t.estructura || [], link: '#/texto/' + t.id });
      });
      (d.bits || []).forEach(function (b) {
        out.push({ tipo: 'bit', id: b.id, titulo: b.titulo || 'Bit sin titulo', contenido: b.texto || '', estructura: [], link: '#/bits' });
      });
      (d.chistes || []).forEach(function (c) {
        out.push({ tipo: 'chiste', id: c.id, titulo: (c.premisa || c.punchline || 'Chiste').slice(0, 70), contenido: [c.setup, c.punchline].filter(Boolean).join('\n\n'), estructura: [], link: '#/chistes' });
      });
      (d.ideas || []).forEach(function (i) {
        out.push({ tipo: 'idea', id: i.id, titulo: i.titulo || 'Idea sin titulo', contenido: [i.idea, i.opinion].filter(Boolean).join('\n\n'), estructura: [], link: '#/ideas' });
      });
      return out.filter(function (x) { return String(x.contenido || '').trim(); });
    }

    var NOMBRE_TIPO = { texto: 'Texto', bit: 'Bit', chiste: 'Chiste', idea: 'Idea' };

    window.ENSAYO.renderSeccion = function (viewEl, actionsEl, arg) {
      if (!viewEl) return;
      if (window.EXPORTER && actionsEl) window.EXPORTER.mount(actionsEl, { type: 'ensayo', titulo: 'Script de ensayo' });
      var items = material();
      var grupos = ['texto', 'bit', 'chiste', 'idea'];
      viewEl.innerHTML =
        '<header class="page-head"><p class="page-kicker">Ensayo</p><h2>Aprende tu material de memoria</h2>' +
        '<p class="page-sub">Elige una pieza del cuaderno, leela en grande, ocultala palabra a palabra y grabate: comparar tomas es tu progreso real.</p></header>' +
        '<section class="section"><h3>\uD83C\uDFA4 Pieza a ensayar</h3><div class="section-body">' +
        (items.length
          ? '<label>Pieza del cuaderno (textos, bits, chistes e ideas)<select id="ensayo-pick">' +
            grupos.map(function (tipo) {
              var delTipo = items.filter(function (x) { return x.tipo === tipo; });
              return delTipo.length ? '<optgroup label="' + NOMBRE_TIPO[tipo] + 's">' + delTipo.map(function (x) {
                var gi = items.indexOf(x);
                return '<option value="' + gi + '">' + UTIL.esc(x.titulo) + '</option>';
              }).join('') + '</optgroup>' : '';
            }).join('') + '</select></label>' +
            '<p class="muted" id="ensayo-pick-info"></p>'
          : '<p class="muted">Todavia no hay material con contenido. Escribe una idea, un chiste, un bit o un texto en el cuaderno y vuelve aqui.</p>') +
        '</div></section>' +
        '<section class="section ensayo-seccion"><h3>Herramientas de ensayo</h3><div class="section-body" id="ensayo-work"></div></section>';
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
        if (info) info.innerHTML = NOMBRE_TIPO[it.tipo] + ' \u00b7 ' + UTIL.words(it.contenido) + ' palabras \u00b7 <a href="' + it.link + '">Abrir en su pagina</a>';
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
