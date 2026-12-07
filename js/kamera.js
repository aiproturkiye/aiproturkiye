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
      var sesAyar = ses ? { noiseSuppression: true, echoCancellation: true, autoGainControl: false, channelCount: 1 } : false; var dene = [{ video: { facingMode: { ideal: S.yuz }, width: { ideal: q[0] }, height: { ideal: q[1] }, frameRate: { ideal: 30 } }, audio: sesAyar }, { video: { facingMode: { ideal: S.yuz } }, audio: ses }, { video: true, audio: false }];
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
      S.parcalar = []; var o = { videoBitsPerSecond: q[3], audioBitsPerSecond: 192000 }; if (mime) o.mimeType = mime;
      try { S.kayit = new MediaRecorder(akis, o); } catch (e) { try { S.kayit = new MediaRecorder(akis); } catch (e2) { return alert('Video kaydı başlatılamadı.'); } }
      S.kayit.ondataavailable = function (e) { if (e.data && e.data.size) S.parcalar.push(e.data); };
      S.kayit.onstop = function () { cancelAnimationFrame(S.rafId); var tip = (S.kayit && S.kayit.mimeType) || mime || 'video/webm'; var b = new Blob(S.parcalar, { type: tip.split(';')[0] }); S.sonuc = { tur: 'video', orig: b, w: v.videoWidth, h: v.videoHeight, logoOn: false, sure: S.sure }; clearInterval(S.zamanci); S.kayit = null; durdurAkis(); sonucEkrani(); };
      S.kayit.start(1000); S.sure = 0; sureYaz(); $('#kmKayit', root).hidden = false; S.zamanci = setInterval(function () { S.sure++; sureYaz(); }, 1000); sekmeMod();
      ['kmMod', 'kmQ', 'kmCevir'].forEach(function (id) { var e = $('#' + id, root); if (e) { e.style.pointerEvents = 'none'; e.style.opacity = '.45'; } });
    }
    function kayitBitir() { if (S.kayit && S.kayit.state !== 'inactive') S.kayit.stop(); }

    /* ---- Otomatik kurgu: renk, hız, hareket, geçiş, logo. Hepsi bu ekranda, kurgu stüdyosuna gitmeden ---- */
    var RENK = [['dogal', 'Doğal'], ['sinematik', 'Sinematik'], ['sicak', 'Sıcak'], ['soguk', 'Soğuk'], ['sb', 'Siyah-beyaz'], ['canli', 'Canlı']];
    var HIZ = [[1, 'Normal'], [0.8, 'Yavaş'], [1.2, 'Hareketli']];
    var PRE = [
      { ad: 'Sinematik', renk: 'sinematik', hiz: 1, zoom: true, gecis: true },
      { ad: 'Hareketli ve canlı', renk: 'canli', hiz: 1.2, zoom: true, gecis: false },
      { ad: 'Sakin ve sıcak', renk: 'sicak', hiz: 0.8, zoom: true, gecis: true },
      { ad: 'Soğuk ve modern', renk: 'soguk', hiz: 1, zoom: false, gecis: true },
      { ad: 'Siyah beyaz', renk: 'sb', hiz: 1, zoom: true, gecis: true }
    ];
    function renkVer(x, W, H, renk) {
      if (!renk || renk === 'dogal') return;
      x.save();
      if (renk === 'sinematik') {
        x.globalCompositeOperation = 'soft-light'; x.globalAlpha = 0.6; x.drawImage(x.canvas, 0, 0);
        x.globalCompositeOperation = 'overlay'; x.globalAlpha = 0.22; x.fillStyle = '#0e7490'; x.fillRect(0, 0, W, H);
        x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
        var g = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      } else if (renk === 'sicak') { x.globalCompositeOperation = 'soft-light'; x.globalAlpha = 0.5; x.fillStyle = '#ff9a2e'; x.fillRect(0, 0, W, H); }
      else if (renk === 'soguk') { x.globalCompositeOperation = 'soft-light'; x.globalAlpha = 0.5; x.fillStyle = '#3b82f6'; x.fillRect(0, 0, W, H); }
      else if (renk === 'sb') { x.globalCompositeOperation = 'saturation'; x.fillStyle = '#808080'; x.fillRect(0, 0, W, H); }
      else if (renk === 'canli') { x.globalCompositeOperation = 'soft-light'; x.globalAlpha = 0.5; x.drawImage(x.canvas, 0, 0); x.globalCompositeOperation = 'saturation'; x.globalAlpha = 0.3; x.fillStyle = '#ff3366'; x.fillRect(0, 0, W, H); }
      x.restore();
    }
    /* Tek kareyi hazırlar: yakınlaşma, renk, logo, açılış/kapanış geçişi. Geçişin ses payını (0-1) döner. */
    function kareCiz(x, kaynak, W, H, t, dur, ay, logoOn) {
      var z = ay.zoom ? 1 + 0.1 * Math.max(0, Math.min(1, t / Math.max(0.1, dur))) : 1;
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
      x.drawImage(kaynak, -(W * (z - 1)) / 2, -(H * (z - 1)) / 2, W * z, H * z);
      renkVer(x, W, H, ay.renk);
      if (logoOn && S.logo) logoCiz(x, W, H, S.logo, S.poz);
      var f = 1; if (ay.gecis) { f = Math.max(0, Math.min(1, t / 0.7, (dur - t) / 0.7)); if (f < 1) { x.fillStyle = 'rgba(0,0,0,' + (1 - f) + ')'; x.fillRect(0, 0, W, H); } }
      return f;
    }
    async function fotoIsle(orig, ay, logoOn) {
      var im = await yukle(URL.createObjectURL(orig)), c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      kareCiz(c.getContext('2d'), im, c.width, c.height, 0, 1, { renk: ay.renk, zoom: false, gecis: false }, logoOn);
      return new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.93); });
    }
    async function fotoVideo(orig, ay, logoOn, ilerle) {
      var im = await yukle(URL.createObjectURL(orig)), k = Math.min(1, 1920 / Math.max(im.width, im.height)), W = Math.round(im.width * k / 2) * 2, H = Math.round(im.height * k / 2) * 2;
      var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'), DUR = 6;
      return new Promise(function (ok, no) {
        try {
          var st = c.captureStream(30), mime = mimeSec(), o = { videoBitsPerSecond: Q[S.q][3] }; if (mime) o.mimeType = mime; var rec = new MediaRecorder(st, o), parca = [], t0 = performance.now(), raf = 0;
          rec.ondataavailable = function (e) { if (e.data && e.data.size) parca.push(e.data); };
          rec.onstop = function () { cancelAnimationFrame(raf); ok(new Blob(parca, { type: ((rec.mimeType || mime || 'video/webm').split(';')[0]) })); };
          var ciz = function () { var t = (performance.now() - t0) / 1000; kareCiz(x, im, W, H, Math.min(t, DUR), DUR, ay, logoOn); if (ilerle) ilerle(Math.min(99, Math.round(100 * t / DUR))); if (t >= DUR) { if (rec.state !== 'inactive') rec.stop(); return; } raf = requestAnimationFrame(ciz); };
          ciz(); rec.start(500);
        } catch (e) { no(e); }
      });
    }
    function videoIsle(b, sure, ay, logoOn, ilerle) {
      return new Promise(function (ok, no) {
        var v = document.createElement('video'); v.playsInline = true; v.src = URL.createObjectURL(b);
        v.onerror = function () { no(new Error('video')); };
        v.onloadedmetadata = function () {
          try {
            var c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; var x = c.getContext('2d');
            var AC = window.AudioContext || window.webkitAudioContext, ac; try { ac = new AC({ sampleRate: 48000 }); } catch (e0) { ac = new AC(); }
            var src = ac.createMediaElementSource(v), gain = ac.createGain(), dest = ac.createMediaStreamDestination(); src.connect(gain); gain.connect(dest);
            var st = c.captureStream(30); dest.stream.getAudioTracks().forEach(function (t) { st.addTrack(t); });
            v.playbackRate = ay.hiz || 1;
            var mime = mimeSec(), o = { videoBitsPerSecond: Q[S.q][3], audioBitsPerSecond: 192000 }; if (mime) o.mimeType = mime; var rec = new MediaRecorder(st, o), parca = [], raf = 0;
            rec.ondataavailable = function (e) { if (e.data && e.data.size) parca.push(e.data); };
            rec.onstop = function () { cancelAnimationFrame(raf); try { ac.close(); } catch (e) {} ok(new Blob(parca, { type: ((rec.mimeType || mime || 'video/webm').split(';')[0]) })); };
            var ciz = function () { var dur = isFinite(v.duration) && v.duration > 0 ? v.duration : sure; var f = kareCiz(x, v, c.width, c.height, v.currentTime, dur, ay, logoOn); try { gain.gain.value = f; } catch (e) {} if (ilerle && dur) ilerle(Math.min(99, Math.round(100 * v.currentTime / dur))); raf = requestAnimationFrame(ciz); };
            v.onended = function () { if (rec.state !== 'inactive') rec.stop(); };
            ciz(); rec.start(1000); try { ac.resume(); } catch (e) {} var pr = v.play(); if (pr && pr.catch) pr.catch(function () { no(new Error('oynat')); });
          } catch (e) { no(e); }
        };
      });
    }
    function chip(k, v, ad, on) { return '<button type="button" class="kmCh' + (on ? ' on' : '') + '" data-k="' + k + '" data-v="' + v + '">' + ad + '</button>'; }
    async function sonucEkrani() {
      var r = S.sonuc, foto = r.tur === 'foto';
      var meşgul = false;
      r.ayar = r.ayar || { renk: 'dogal', hiz: 1, zoom: false, gecis: false };
      var efektli = function () { var a = r.ayar; return a.renk !== 'dogal' || a.hiz !== 1 || a.zoom || a.gecis; };
      var goster = async function () {
        var b = r.orig, tur = r.tur, logo = !!(r.logoOn && S.logo), is = $('#kmIs', root);
        if (efektli() || logo) {
          var key = JSON.stringify([r.ayar, logo, S.poz]);
          if (r.onbellek && r.onbellekKey === key) { b = r.onbellek; tur = r.onbellekTur; }
          else {
            var ilerle = function (n) { if (is) is.textContent = 'Hazırlanıyor… %' + n + (foto && !r.ayar.zoom ? '' : ' (videonun süresi kadar sürer, sayfadan ayrılma)'); };
            try {
              if (foto) { if (r.ayar.zoom) { b = await fotoVideo(r.orig, r.ayar, logo, ilerle); tur = 'video'; } else { b = await fotoIsle(r.orig, r.ayar, logo); tur = 'foto'; } }
              else { b = await videoIsle(r.orig, r.sure, r.ayar, logo, ilerle); tur = 'video'; }
              r.onbellek = b; r.onbellekKey = key; r.onbellekTur = tur; if (is) is.textContent = '';
            } catch (e) { b = r.orig; tur = r.tur; if (is) is.textContent = 'Bu cihazda uygulanamadı. Orijinal duruyor.'; }
          }
        }
        r.cikti = b; r.cikTur = tur; if (r.url) URL.revokeObjectURL(r.url); r.url = URL.createObjectURL(b);
        var pv = $('#kmOn', root); if (pv) pv.innerHTML = tur === 'foto' ? '<img src="' + r.url + '" alt="Çekilen fotoğraf">' : '<video src="' + r.url + '" controls playsinline autoplay loop></video>';
        var ek = $('#kmLogoEkle', root), yk = $('#kmLogoYok', root), lb = $('#kmLogoBilgi', root); if (ek) ek.hidden = !!r.logoOn; if (yk) yk.hidden = !r.logoOn; if (lb) lb.textContent = (r.logoOn ? ' · logolu' : '') + (efektli() ? ' · kurgulu' : '');
      };
      var uzun = function () { var t = (r.cikti && r.cikti.type) || r.orig.type || ''; return t.indexOf('mp4') >= 0 ? 'mp4' : t.indexOf('webm') >= 0 ? 'webm' : 'jpg'; };
      var boyut = r.orig.size < 1048576 ? Math.max(1, Math.round(r.orig.size / 1024)) + ' KB' : (r.orig.size / 1048576).toFixed(1) + ' MB';
      var A = r.ayar;
      kart.innerHTML = '<div class="kmSonuc"><div class="kmOn" id="kmOn"></div><div class="kmDurum">' + (foto ? 'Fotoğraf' : 'Video · ' + Math.floor(r.sure / 60) + ':' + String(r.sure % 60).padStart(2, '0')) + ' · ' + r.w + ' × ' + r.h + ' · ' + boyut + '<span id="kmLogoBilgi"></span></div>' +
        '<div class="kmLogoK"><b>Logonu ekleyelim mi?</b>' + (S.logo ?
          '<div class="kmAraclar"><label class="kmSel">Yeri<select id="kmPoz"><option value="sd">Sağ alt</option><option value="sl">Sol alt</option><option value="ud">Sağ üst</option><option value="ul">Sol üst</option></select></label><button class="btn pri" id="kmLogoEkle" type="button">Evet, logomu ekle</button><button class="btn" id="kmLogoYok" type="button" hidden>Logoyu kaldır</button></div>' :
          '<div class="kmAraclar"><label class="btn pri" style="cursor:pointer">Logo yükle ve ekle<input type="file" id="kmLogoF" accept="image/*" hidden></label><span class="muted small">Logo yüklemezsen olduğu gibi kalır.</span></div>') + '</div>' +
        '<div class="kmAlt"><h3>Otomatik kurgu</h3><p class="muted small">Seçimini yap, ben hazırlayayım. Beğenmezsen "Başka bir kurgu yap" de. Kurgu istemezsen aşağıdan direkt paylaş.</p>' +
        (foto ? '' : '<div class="kmSor"><b>Hız</b>' + HIZ.map(function (h) { return chip('hiz', h[0], h[1], A.hiz === h[0]); }).join('') + '</div>') +
        '<div class="kmSor"><b>Renk</b>' + RENK.map(function (h) { return chip('renk', h[0], h[1], A.renk === h[0]); }).join('') + '</div>' +
        '<div class="kmSor"><b>Hareket</b>' + chip('zoom', 'false', foto ? 'Sabit fotoğraf' : 'Sabit', !A.zoom) + chip('zoom', 'true', foto ? 'Hareketli video yap' : 'Yavaş yaklaşma', A.zoom) + '</div>' +
        '<div class="kmSor"><b>Geçiş</b>' + chip('gecis', 'false', 'Yok', !A.gecis) + chip('gecis', 'true', 'Yumuşak geçişli' + (foto ? ' (videoda)' : ''), A.gecis) + '</div>' +
        '<div class="kmEylem"><button class="btn pri" id="kmOto" type="button">Otomatik kurgu yap</button><button class="btn" id="kmBaska" type="button">Başka bir kurgu yap</button><button class="btn" id="kmUygula" type="button">Seçtiklerimi uygula</button><button class="btn" id="kmOrj" type="button">Orijinale dön</button></div>' +
        '<div class="kmDurum" id="kmIs"></div></div>' +
        '<div class="kmEylem"><button class="btn pri" id="kmPaylas" type="button">Paylaş</button><button class="btn" id="kmIndir" type="button">Telefona indir</button><button class="btn" id="kmYeni" type="button">Yeniden çek</button></div>' +
        (foto ? '<div class="kmAlt"><h3>Şablona koy</h3><p class="muted small">Fotoğrafın otomatik yerleşir. Yazını girip Tasarımı hazırla de, 3 farklı tasarım çıkar.</p><div class="kmEylem"><button class="btn" data-t="post" type="button">Instagram gönderisi</button><button class="btn" data-t="hikaye" type="button">Hikaye</button><button class="btn" data-t="kare" type="button">Kare gönderi</button><button class="btn" data-t="fbpost" type="button">Facebook gönderisi</button></div></div>' : '') +
        '<div class="kmPaylasNot muted small" id="kmNot">Paylaş\'a basınca telefonundaki uygulamalar açılır: Instagram, WhatsApp, Facebook, TikTok, e-posta… Hangisini seçersen orada paylaşırsın.</div></div>';
      var pz = $('#kmPoz', root); if (pz) pz.value = S.poz;
      await goster();
      var dosya = function () { return blobDosya(r.cikti, 'AIPro-' + tarih() + '.' + uzun()); };
      var yap = async function (fn) { if (meşgul) return; meşgul = true; root.querySelectorAll('.kmSonuc button').forEach(function (b) { b.disabled = true; }); try { await fn(); } finally { meşgul = false; root.querySelectorAll('.kmSonuc button').forEach(function (b) { b.disabled = false; }); } };
      var chipYaz = function () { root.querySelectorAll('.kmCh').forEach(function (b) { var k = b.dataset.k, v = b.dataset.v, a = r.ayar[k]; b.classList.toggle('on', String(a) === String(v)); }); };
      var onayla = function (pr) { r.ayar = { renk: pr.renk, hiz: foto ? 1 : pr.hiz, zoom: foto ? false : pr.zoom, gecis: foto ? false : pr.gecis }; chipYaz(); var is = $('#kmIs', root); if (is) is.textContent = 'Uygulanıyor: ' + pr.ad; };
      root.querySelectorAll('.kmCh').forEach(function (b) { b.onclick = function () { var k = b.dataset.k, v = b.dataset.v; r.ayar[k] = k === 'renk' ? v : k === 'hiz' ? parseFloat(v) : v === 'true'; chipYaz(); }; });
      $('#kmOto', root).onclick = function () { r.preI = 0; onayla(PRE[0]); yap(goster); };
      $('#kmBaska', root).onclick = function () { r.preI = r.preI == null ? 0 : (r.preI + 1) % PRE.length; onayla(PRE[r.preI]); yap(goster); };
      $('#kmUygula', root).onclick = function () { yap(goster); };
      $('#kmOrj', root).onclick = function () { r.ayar = { renk: 'dogal', hiz: 1, zoom: false, gecis: false }; r.preI = null; chipYaz(); yap(goster); };
      var le = $('#kmLogoEkle', root); if (le) le.onclick = function () { r.logoOn = true; yap(goster); };
      var ly = $('#kmLogoYok', root); if (ly) ly.onclick = function () { r.logoOn = false; yap(goster); };
      if (pz) pz.onchange = function () { S.poz = pz.value; if (r.logoOn) yap(goster); };
      var lf = $('#kmLogoF', root); if (lf) lf.onchange = function () { var f0 = lf.files[0]; if (!f0) return; var rd = new FileReader(); rd.onload = async function () { try { S.logo = await yukle(rd.result); try { localStorage.setItem('aipro_logo', rd.result); } catch (x) {} if (ctx.logoKaydet) ctx.logoKaydet(f0); r.logoOn = true; await sonucEkrani(); } catch (x) {} }; rd.readAsDataURL(f0); };
      $('#kmYeni', root).onclick = function () { S.sonuc = null; cekimEkrani(); };
      $('#kmIndir', root).onclick = function () { var f = dosya(), a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); };
      $('#kmPaylas', root).onclick = async function () {
        var f = dosya(); try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'AI Pro Türkiye' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        $('#kmIndir', root).click(); $('#kmNot', root).textContent = 'Bu cihaz doğrudan paylaşmayı desteklemiyor, dosya indirildi. İndirilen dosyayı paylaşmak istediğin uygulamadan seçebilirsin.';
      };
      root.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { if (ctx.tasarla) ctx.tasarla(blobDosya(r.orig, 'AIPro-' + tarih() + '.jpg'), b.dataset.t); }; });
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
