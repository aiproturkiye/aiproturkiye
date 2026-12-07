/* AI Pro Kamera: HD / Full HD / 2K / 4K foto ve video çekimi, otomatik logo, şablon, kurgu ve paylaş. Hiçbir şey sunucuya yüklenmez. */
(function () {
  'use strict';
  var Q = { hd: [1280, 720, 'HD 720p', 6e6], fhd: [1920, 1080, 'Full HD 1080p', 12e6], k2: [2560, 1440, '2K 1440p', 20e6], k4: [3840, 2160, '4K 2160p', 45e6] };
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function yukle(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  function tarih() { var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()); }
  function mimeSec() { var L = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']; for (var i = 0; i < L.length; i++) { try { if (window.MediaRecorder && MediaRecorder.isTypeSupported(L[i])) return L[i]; } catch (e) {} } return ''; }
  function blobDosya(b, ad) { try { return new File([b], ad, { type: b.type }); } catch (e) { b.name = ad; return b; } }
  /* Logoyu çerçevenin köşesine yerleştirir */
  function logoCiz(ctx2, W, H, logo, poz) {
    if (!logo) return; var w = Math.round(W * (W > H ? 0.16 : 0.24)), h = Math.round(w * logo.height / logo.width), m = Math.round(Math.min(W, H) * 0.035);
    var x = poz === 'sd' || poz === 'ud' ? W - w - m : m, y = poz === 'sd' || poz === 'sl' ? H - h - m : m;
    ctx2.drawImage(logo, x, y, w, h);
  }
  var POZ = { sd: 'right:3.5%;bottom:3.5%', sl: 'left:3.5%;bottom:3.5%', ud: 'right:3.5%;top:3.5%', ul: 'left:3.5%;top:3.5%' };

  window.Kamera = { render: function (root, ctx) {
    ctx = ctx || {};
    var S = { q: 'fhd', mod: 'foto', yuz: 'environment', stream: null, logo: null, logoOn: true, poz: 'sd', kayit: null, parcalar: [], sure: 0, zamanci: null, rafId: 0, sonuc: null };
    try { var kq = localStorage.getItem('aipro_kam_q'); if (kq && Q[kq]) S.q = kq; } catch (e) {}
    root.innerHTML = '<div class="kmHost"><div class="head"><h1>Kamera</h1><p class="muted">Foto ve videoyu doğrudan çek. Logon otomatik üstüne gelsin, şablona koy, kurgula ya da hemen paylaş.</p></div><div class="kmKart" id="kmKart"></div></div>';
    var kart = $('#kmKart', root);

    function logoYukle() {
      return (async function () {
        try { var u = ctx.logoUrl ? await ctx.logoUrl() : null; if (u) S.logo = await yukle(u); } catch (e) {}
        if (!S.logo) { try { var d = localStorage.getItem('aipro_logo'); if (d) S.logo = await yukle(d); } catch (e) {} }
      })();
    }
    function durdurAkis() { cancelAnimationFrame(S.rafId); if (S.stream) { S.stream.getTracks().forEach(function (t) { t.stop(); }); S.stream = null; } }
    async function akisAc() {
      durdurAkis(); var q = Q[S.q], v = $('#kmV', root), msg = $('#kmDurum', root); if (!v) return;
      var ses = S.mod === 'video';
      var dene = [{ video: { facingMode: { ideal: S.yuz }, width: { ideal: q[0] }, height: { ideal: q[1] }, frameRate: { ideal: 30 } }, audio: ses }, { video: { facingMode: { ideal: S.yuz } }, audio: ses }, { video: true, audio: false }];
      var hata = null;
      for (var i = 0; i < dene.length; i++) { try { S.stream = await navigator.mediaDevices.getUserMedia(dene[i]); hata = null; break; } catch (e) { hata = e; } }
      if (!S.stream) { msg.innerHTML = '<span class="kmHata">' + esc(hata && hata.name === 'NotAllowedError' ? 'Kamera izni verilmedi. Tarayıcı ayarlarından bu site için kamerayı aç.' : 'Kamera açılamadı. Başka bir uygulama kullanıyor olabilir.') + '</span>'; return; }
      v.srcObject = S.stream; v.muted = true; try { await v.play(); } catch (e) {}
      v.classList.toggle('on', S.yuz === 'user');
      var tr = S.stream.getVideoTracks()[0], st = tr && tr.getSettings ? tr.getSettings() : {}; var w = st.width || v.videoWidth, h = st.height || v.videoHeight;
      var kisa = Math.min(w || 0, h || 0), ist = Math.min(q[0], q[1]);
      msg.textContent = (w && h ? 'Çekim: ' + w + ' × ' + h : '') + (kisa && kisa < ist * 0.95 ? ' · Bu cihaz ' + q[2] + ' vermedi, en yüksek desteklenen çözünürlük kullanılıyor.' : '');
    }

    function cekimEkrani() {
      kart.innerHTML = '<div class="kmSahne"><video id="kmV" playsinline autoplay muted></video><div class="kmKayit" id="kmKayit" hidden><i></i><b id="kmSure">0:00</b></div></div>' +
        '<div class="kmDurum" id="kmDurum"></div>' +
        '<div class="kmAraclar"><div class="kmSeg" id="kmMod"><button data-m="foto" class="on" type="button">Fotoğraf</button><button data-m="video" type="button">Video</button></div>' +
        '<label class="kmSel">Kalite<select id="kmQ">' + Object.keys(Q).map(function (k) { return '<option value="' + k + '"' + (k === S.q ? ' selected' : '') + '>' + Q[k][2] + '</option>'; }).join('') + '</select></label>' +
        '<button class="btn sm" id="kmCevir" type="button">Kamerayı çevir</button></div>' +
        '<div class="kmDeklansor"><button class="kmCek" id="kmCek" type="button" aria-label="Çek"><i></i></button></div>';
      sekmeMod();
      akisAc();
    }
    function sekmeMod() { var d = $('#kmCek', root); if (d) d.className = 'kmCek' + (S.mod === 'video' ? ' vid' : '') + (S.kayit ? ' kayit' : ''); }

    async function fotoCek() {
      var v = $('#kmV', root); if (!v || !v.videoWidth) return;
      var c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
      var orig = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.93); });
      S.sonuc = { tur: 'foto', orig: orig, w: c.width, h: c.height, logoOn: false }; durdurAkis(); sonucEkrani();
    }
    function sureYaz() { var e = $('#kmSure', root); if (e) e.textContent = Math.floor(S.sure / 60) + ':' + String(S.sure % 60).padStart(2, '0'); }
    function kayitBasla() {
      var v = $('#kmV', root); if (!v || !v.videoWidth || !window.MediaRecorder) return alert('Bu tarayıcı video kaydını desteklemiyor. Telefonunda güncel Chrome ya da Safari kullan.');
      var mime = mimeSec(), q = Q[S.q], akis = S.stream, logoOn = false;
      if (logoOn) {
        var c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; var x = c.getContext('2d');
        var ciz = function () { x.drawImage(v, 0, 0, c.width, c.height); logoCiz(x, c.width, c.height, S.logo, S.poz); S.rafId = requestAnimationFrame(ciz); }; ciz();
        akis = c.captureStream(30); S.stream.getAudioTracks().forEach(function (t) { akis.addTrack(t); });
      }
      S.parcalar = []; var o = { videoBitsPerSecond: q[3] }; if (mime) o.mimeType = mime;
      try { S.kayit = new MediaRecorder(akis, o); } catch (e) { try { S.kayit = new MediaRecorder(akis); } catch (e2) { return alert('Video kaydı başlatılamadı.'); } }
      S.kayit.ondataavailable = function (e) { if (e.data && e.data.size) S.parcalar.push(e.data); };
      S.kayit.onstop = function () { cancelAnimationFrame(S.rafId); var tip = (S.kayit && S.kayit.mimeType) || mime || 'video/webm'; var b = new Blob(S.parcalar, { type: tip.split(';')[0] }); S.sonuc = { tur: 'video', orig: b, w: v.videoWidth, h: v.videoHeight, logoOn: false, sure: S.sure }; clearInterval(S.zamanci); S.kayit = null; durdurAkis(); sonucEkrani(); };
      S.kayit.start(1000); S.sure = 0; sureYaz(); $('#kmKayit', root).hidden = false; S.zamanci = setInterval(function () { S.sure++; sureYaz(); }, 1000); sekmeMod();
      ['kmMod', 'kmQ', 'kmCevir'].forEach(function (id) { var e = $('#' + id, root); if (e) { e.style.pointerEvents = 'none'; e.style.opacity = '.45'; } });
    }
    function kayitBitir() { if (S.kayit && S.kayit.state !== 'inactive') S.kayit.stop(); }

    /* Fotoğrafa logoyu sonradan ekler / çıkarır */
    async function fotoLogolu(orig, logoOn) {
      if (!(logoOn && S.logo)) return orig;
      var im = await yukle(URL.createObjectURL(orig)), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; var x = c.getContext('2d'); x.drawImage(im, 0, 0); logoCiz(x, c.width, c.height, S.logo, S.poz);
      return new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.93); });
    }
    function videoLogolu(b, sure, ilerle) {
      return new Promise(function (ok, no) {
        var v = document.createElement('video'); v.playsInline = true; v.src = URL.createObjectURL(b);
        v.onerror = function () { no(new Error('video')); };
        v.onloadedmetadata = function () {
          try {
            var c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; var x = c.getContext('2d');
            var AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), src = ac.createMediaElementSource(v), dest = ac.createMediaStreamDestination(); src.connect(dest);
            var st = c.captureStream(30); dest.stream.getAudioTracks().forEach(function (t) { st.addTrack(t); });
            var mime = mimeSec(), o = { videoBitsPerSecond: Q[S.q][3] }; if (mime) o.mimeType = mime; var rec = new MediaRecorder(st, o), parca = [], raf = 0;
            rec.ondataavailable = function (e) { if (e.data && e.data.size) parca.push(e.data); };
            rec.onstop = function () { cancelAnimationFrame(raf); try { ac.close(); } catch (e) {} ok(new Blob(parca, { type: ((rec.mimeType || mime || 'video/webm').split(';')[0]) })); };
            var ciz = function () { x.drawImage(v, 0, 0, c.width, c.height); logoCiz(x, c.width, c.height, S.logo, S.poz); if (ilerle && sure) ilerle(Math.min(99, Math.round(100 * v.currentTime / sure))); raf = requestAnimationFrame(ciz); };
            v.onended = function () { if (rec.state !== 'inactive') rec.stop(); };
            ciz(); rec.start(1000); var pr = v.play(); if (pr && pr.catch) pr.catch(function () { no(new Error('oynat')); });
          } catch (e) { no(e); }
        };
      });
    }
    async function sonucEkrani() {
      var r = S.sonuc, foto = r.tur === 'foto';
      var meşgul = false;
      var goster = async function () {
        var b = r.orig;
        if (r.logoOn && S.logo) { if (foto) b = await fotoLogolu(r.orig, true); else { if (!r.videoLogolu || r.videoLogoPoz !== S.poz) { var is = $('#kmIs', root); try { r.videoLogolu = await videoLogolu(r.orig, r.sure, function (n) { if (is) is.textContent = 'Logo ekleniyor… %' + n + ' (videonun süresi kadar sürer, sayfadan ayrılma)'; }); r.videoLogoPoz = S.poz; } catch (e) { r.logoOn = false; if (is) is.textContent = 'Logo bu cihazda videoya eklenemedi. Video logosuz kaldı.'; b = r.orig; } if (is && r.logoOn) is.textContent = ''; } if (r.logoOn) b = r.videoLogolu; } }
        r.cikti = b; if (r.url) URL.revokeObjectURL(r.url); r.url = URL.createObjectURL(b);
        var pv = $('#kmOn', root); if (pv) pv.innerHTML = foto ? '<img src="' + r.url + '" alt="Çekilen fotoğraf">' : '<video src="' + r.url + '" controls playsinline></video>';
        var ek = $('#kmLogoEkle', root), yk = $('#kmLogoYok', root), lb = $('#kmLogoBilgi', root); if (ek) ek.hidden = !!r.logoOn; if (yk) yk.hidden = !r.logoOn; if (lb) lb.textContent = r.logoOn ? ' · logolu' : '';
      };
      var uzn = foto ? 'jpg' : ((r.orig.type || '').indexOf('mp4') >= 0 ? 'mp4' : 'webm');
      var boyut = r.orig.size < 1048576 ? Math.max(1, Math.round(r.orig.size / 1024)) + ' KB' : (r.orig.size / 1048576).toFixed(1) + ' MB';
      kart.innerHTML = '<div class="kmSonuc"><div class="kmOn" id="kmOn"></div><div class="kmDurum">' + (foto ? 'Fotoğraf' : 'Video · ' + Math.floor(r.sure / 60) + ':' + String(r.sure % 60).padStart(2, '0')) + ' · ' + r.w + ' × ' + r.h + ' · ' + boyut + '<span id="kmLogoBilgi"></span></div>' +
        '<div class="kmLogoK"><b>Logonu ekleyelim mi?</b>' + (S.logo ?
          '<div class="kmAraclar"><label class="kmSel">Yeri<select id="kmPoz"><option value="sd">Sağ alt</option><option value="sl">Sol alt</option><option value="ud">Sağ üst</option><option value="ul">Sol üst</option></select></label><button class="btn pri" id="kmLogoEkle" type="button">Evet, logomu ekle</button><button class="btn" id="kmLogoYok" type="button" hidden>Logoyu kaldır</button></div>' :
          '<div class="kmAraclar"><label class="btn pri" style="cursor:pointer">Logo yükle ve ekle<input type="file" id="kmLogoF" accept="image/*" hidden></label><span class="muted small">Logo yüklemezsen olduğu gibi kalır.</span></div>') +
          '<div class="kmDurum" id="kmIs"></div></div>' +
        '<div class="kmEylem"><button class="btn pri" id="kmPaylas" type="button">Paylaş</button><button class="btn" id="kmIndir" type="button">Telefona indir</button><button class="btn" id="kmYeni" type="button">Yeniden çek</button></div>' +
        '<div class="kmAlt"><h3>' + (foto ? 'Şablona koy' : 'Kurgu') + '</h3>' +
        (foto ? '<p class="muted small">Fotoğrafın otomatik yerleşir. Yazını girip Tasarımı hazırla de, 3 farklı tasarım çıkar.</p><div class="kmEylem"><button class="btn" data-t="post" type="button">Instagram gönderisi</button><button class="btn" data-t="hikaye" type="button">Hikaye</button><button class="btn" data-t="kare" type="button">Kare gönderi</button><button class="btn" data-t="fbpost" type="button">Facebook gönderisi</button></div>' :
          '<p class="muted small">Videon kurgu stüdyosuna açılır; kes, müzik ve yazı ekle.</p><div class="kmEylem"><button class="btn" id="kmKurgu" type="button">Kurgu yapayım</button></div>') + '</div>' +
        '<div class="kmPaylasNot muted small" id="kmNot">Paylaş\'a basınca telefonundaki uygulamalar açılır: Instagram, WhatsApp, Facebook, TikTok, e-posta… Hangisini seçersen orada paylaşırsın.</div></div>';
      var pz = $('#kmPoz', root); if (pz) pz.value = S.poz;
      await goster();
      var dosya = function () { return blobDosya(r.cikti, 'AIPro-' + tarih() + '.' + uzn); };
      var yap = async function (fn) { if (meşgul) return; meşgul = true; root.querySelectorAll('.kmSonuc button').forEach(function (b) { b.disabled = true; }); try { await fn(); } finally { meşgul = false; root.querySelectorAll('.kmSonuc button').forEach(function (b) { b.disabled = false; }); } };
      var le = $('#kmLogoEkle', root); if (le) le.onclick = function () { yap(async function () { r.logoOn = true; await goster(); }); };
      var ly = $('#kmLogoYok', root); if (ly) ly.onclick = function () { r.logoOn = false; goster(); };
      if (pz) pz.onchange = function () { S.poz = pz.value; if (r.logoOn) yap(goster); };
      var lf = $('#kmLogoF', root); if (lf) lf.onchange = function () { var f0 = lf.files[0]; if (!f0) return; var rd = new FileReader(); rd.onload = async function () { try { S.logo = await yukle(rd.result); try { localStorage.setItem('aipro_logo', rd.result); } catch (x) {} if (ctx.logoKaydet) ctx.logoKaydet(f0); r.logoOn = true; await sonucEkrani(); } catch (x) {} }; rd.readAsDataURL(f0); };
      $('#kmYeni', root).onclick = function () { S.sonuc = null; cekimEkrani(); };
      $('#kmIndir', root).onclick = function () { var f = dosya(), a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); };
      $('#kmPaylas', root).onclick = async function () {
        var f = dosya(); try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'AI Pro Türkiye' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        $('#kmIndir', root).click(); $('#kmNot', root).textContent = 'Bu cihaz doğrudan paylaşmayı desteklemiyor, dosya indirildi. İndirilen dosyayı paylaşmak istediğin uygulamadan seçebilirsin.';
      };
      root.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { if (ctx.tasarla) ctx.tasarla(blobDosya(r.orig, 'AIPro-' + tarih() + '.jpg'), b.dataset.t); }; });
      var kg = $('#kmKurgu', root); if (kg) kg.onclick = function () { if (ctx.kurgula) ctx.kurgula(dosya()); };
    }

    root.addEventListener('click', function (e) {
      var t = e.target.closest('button,input'); if (!t) return;
      if (t.dataset.m && t.parentNode.id === 'kmMod') { S.mod = t.dataset.m; root.querySelectorAll('#kmMod button').forEach(function (b) { b.classList.toggle('on', b === t); }); sekmeMod(); akisAc(); return; }
      if (t.id === 'kmCevir') { S.yuz = S.yuz === 'user' ? 'environment' : 'user'; akisAc(); return; }
      if (t.id === 'kmCek') { if (S.mod === 'foto') fotoCek(); else if (S.kayit) kayitBitir(); else kayitBasla(); return; }
    });
    root.addEventListener('change', function (e) {
      var t = e.target;
      if (t.id === 'kmQ') { S.q = t.value; try { localStorage.setItem('aipro_kam_q', S.q); } catch (x) {} akisAc(); }
        });
    logoYukle().then(cekimEkrani);
    window.KAMERA_KAPAT = function () { durdurAkis(); clearInterval(S.zamanci); window.KAMERA_KAPAT = null; };
    return { kapat: window.KAMERA_KAPAT };
  } };
})();
