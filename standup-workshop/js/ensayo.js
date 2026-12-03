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
    render: function (wrap, live) {
      if (!wrap) return;
      var textoId = (live() || {}).id;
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
                id: 'take-' + Date.now(), textoId: t.id || '', titulo: t.titulo || '',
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
        var base = 100, desfile = null;
        function pintarTam() {
          texta.style.fontSize = (base / 100 * 2.4) + 'em';
        }
        function cerrar() {
          if (desfile) clearInterval(desfile);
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
            else { desfile = setInterval(function () { texta.scrollTop += 1; }, 33); b.textContent = '\u23F8 Desfile: on'; }
            return;
          }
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
})();
