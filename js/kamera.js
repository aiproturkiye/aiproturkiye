/* AI Pro Kamera: HD / Full HD / 2K / 4K foto ve video çekimi, otomatik logo, şablon, kurgu ve paylaş. Hiçbir şey sunucuya yüklenmez. */
(function () {
  'use strict';
  var Q = { hd: [1280, 720, 'HD 720p', 6e6], fhd: [1920, 1080, 'Full HD 1080p', 12e6], k2: [2560, 1440, '2K 1440p', 20e6], k4: [3840, 2160, '4K 2160p', 45e6] };
  var $ = function (s) { return document.querySelector(s); };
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
    function durdurAkis() { cancelAnimationFrame(S.rafId); if (S.stream) { S.stream.getTracks().forEach(function (t) { t.stop(); }); S.stream = null; } }
    async function akisAc() {
      durdurAkis(); var q = Q[S.q], v = $('#kmV'), pv = $('#kmPv'), msg = $('#kmDurum'); if (!v) return;
      var ses = S.mod === 'video';
      var sesAyar = ses ? { noiseSuppression: true, echoCancellation: true, autoGainControl: false, channelCount: 1 } : false; var dene = [{ video: { facingMode: { ideal: S.yuz }, width: { ideal: q[0] }, height: { ideal: q[1] }, frameRate: { ideal: 30 } }, audio: sesAyar }, { video: { facingMode: { ideal: S.yuz } }, audio: ses }, { video: true, audio: false }];
      var hata = null;
      for (var i = 0; i < dene.length; i++) { try { S.stream = await navigator.mediaDevices.getUserMedia(dene[i]); hata = null; break; } catch (e) { hata = e; } }
      if (!S.stream) { msg.innerHTML = '<span class="kmHata">' + esc(hata && hata.name === 'NotAllowedError' ? 'Kamera izni verilmedi. Tarayıcı ayarlarından bu site için kamerayı aç.' : 'Kamera açılamadı. Başka bir uygulama kullanıyor olabilir.') + '</span>'; return; }
      v.srcObject = S.stream; v.muted = true; try { await v.play(); } catch (e) {}
      var ayna = S.yuz === 'user'; v.classList.toggle('on', ayna); if (pv) pv.classList.toggle('on', ayna);
      var por = S.mod === 'portre'; v.classList.toggle('gizli', por); if (pv) pv.hidden = !por;
      var tr = S.stream.getVideoTracks()[0], st = tr && tr.getSettings ? tr.getSettings() : {}; var w = st.width || v.videoWidth, h = st.height || v.videoHeight;
      var kisa = Math.min(w || 0, h || 0), ist = Math.min(q[0], q[1]);
      msg.textContent = por ? 'Portre: arka plan flulaşır. Nesne çekiyorsan ekrana dokunup netlenecek yeri seç.' : (w && h ? w + ' × ' + h : '') + (kisa && kisa < ist * 0.95 ? ' · Bu cihaz ' + q[2] + ' vermedi, en yüksek desteklenen kalite kullanılıyor.' : '');
      if (por) portreDongu();
    }

    /* ---- Portre: arka planı flulaştırır (alan derinliği). Kişi bulunursa kişi net kalır, bulunmazsa dokunulan yer net kalır ---- */
    function segYukle() {
      if (S.segSoz) return S.segSoz;
      S.segSoz = new Promise(function (ok) {
        var done = function (v) { ok(v); };
        var kur = function () { try { var sg = new window.SelfieSegmentation({ locateFile: function (f) { return 'js/mp/' + f; } }); sg.setOptions({ modelSelection: 0 }); sg.onResults(maskeAl); sg.initialize().then(function () { done(sg); }).catch(function (e) { done(null); }); } catch (e) { done(null); } };
        if (window.SelfieSegmentation) return kur();
        var s = document.createElement('script'); s.src = 'js/mp/selfie_segmentation.js'; s.onload = kur; s.onerror = function () { done(null); }; document.head.appendChild(s);
      });
      return S.segSoz;
    }
    function maskeAl(r) {
      try {
        var m = r.segmentationMask, w = 160, h = Math.max(8, Math.round(160 * m.height / m.width));
        var t = S.maskeT || (S.maskeT = document.createElement('canvas')); t.width = w; t.height = h; var tx = t.getContext('2d', { willReadFrequently: true }); tx.clearRect(0, 0, w, h); tx.drawImage(m, 0, 0, w, h);
        var d = tx.getImageData(0, 0, w, h).data, n = w * h, ilk = S.tekKare || !S.mf || S.mf.length !== n; if (ilk) S.mf = new Float32Array(n);
        var top = 0; for (var i = 0; i < n; i++) { var a = d[i * 4 + 3] / 255; S.mf[i] = ilk ? a : S.mf[i] * 0.55 + a * 0.45; top += S.mf[i]; }
        var oran = top / n; if (S.tekKare) S.kisi = oran > 0.02 && oran < 0.97; else { S.kisiSay = oran > 0.03 && oran < 0.97 ? Math.min(6, (S.kisiSay || 0) + 1) : Math.max(-6, (S.kisiSay || 0) - 1);
        if (S.kisiSay >= 2) S.kisi = true; else if (S.kisiSay <= -3) S.kisi = false; }
        var c = S.maske || (S.maske = document.createElement('canvas')); c.width = w; c.height = h; var cx = c.getContext('2d'), im = cx.createImageData(w, h), o = im.data;
        for (var j = 0; j < n; j++) { var v = S.mf[j], k = v < 0.25 ? 0 : v > 0.75 ? 1 : (v - 0.25) / 0.5; k = k * k * (3 - 2 * k); o[j * 4] = o[j * 4 + 1] = o[j * 4 + 2] = 255; o[j * 4 + 3] = Math.round(k * 255); }
        cx.putImageData(im, 0, 0);
      } catch (e) { S.kisi = false; }
    }
    function elipsMaske(W, H) {
      var e = S.elipK; if (!e) { e = S.elipK = document.createElement('canvas'); e.width = e.height = 128; var x = e.getContext('2d'), g = x.createRadialGradient(64, 64, 6, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
      var o = S.odak || { x: 0.5, y: 0.5 }, w = W * 0.78, h = H * 0.62; return { c: e, x: o.x * W - w / 2, y: o.y * H - h / 2, w: w, h: h };
    }
    /* Kutu bulanıklığı (3 geçişle gauss'a yakın). Küçük görüntüde çalışır, bu yüzden hızlı ve titremez. */
    function kutuBulan(d, w, h, r) {
      var t = S.blT; if (!t || t.length !== d.length) t = S.blT = new Uint8ClampedArray(d.length);
      var y, x, c, s, k, a, b, q = 2 * r + 1;
      for (y = 0; y < h; y++) for (c = 0; c < 3; c++) { s = 0; for (k = -r; k <= r; k++) s += d[(y * w + Math.min(w - 1, Math.max(0, k))) * 4 + c]; for (x = 0; x < w; x++) { t[(y * w + x) * 4 + c] = s / q; a = Math.min(w - 1, x + r + 1); b = Math.max(0, x - r); s += d[(y * w + a) * 4 + c] - d[(y * w + b) * 4 + c]; } }
      for (x = 0; x < w; x++) for (c = 0; c < 3; c++) { s = 0; for (k = -r; k <= r; k++) s += t[(Math.min(h - 1, Math.max(0, k)) * w + x) * 4 + c]; for (y = 0; y < h; y++) { d[(y * w + x) * 4 + c] = s / q; a = Math.min(h - 1, y + r + 1); b = Math.max(0, y - r); s += t[(a * w + x) * 4 + c] - t[(b * w + x) * 4 + c]; } }
    }
    function bulanikArka(kaynak, W, H, onizleme) {
      var bw = 96, bh = Math.max(8, Math.round(96 * H / W)), mw = 384, mh = Math.max(8, Math.round(384 * H / W));
      var m = S.blM || (S.blM = document.createElement('canvas')); if (m.width !== mw || m.height !== mh) { m.width = mw; m.height = mh; } var mx = m.getContext('2d'); mx.imageSmoothingQuality = 'high'; mx.drawImage(kaynak, 0, 0, mw, mh);
      var c = S.blC || (S.blC = document.createElement('canvas')); if (c.width !== bw || c.height !== bh) { c.width = bw; c.height = bh; S.blPrev = null; } var x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, bw, bh);
      var im = x.getImageData(0, 0, bw, bh), d = im.data; kutuBulan(d, bw, bh, 5); kutuBulan(d, bw, bh, 5); kutuBulan(d, bw, bh, 5);
      if (onizleme) { var p = S.blPrev; if (p && p.length === d.length) for (var i = 0; i < d.length; i++) d[i] = p[i] * 0.6 + d[i] * 0.4; S.blPrev = new Uint8ClampedArray(d); }
      x.putImageData(im, 0, 0); return c;
    }
    /* Bir kareyi flulaştırıp net konuyu üstüne koyar */
    function portreKare(x, kaynak, W, H, onizleme) {
      var f = S.pvF || (S.pvF = document.createElement('canvas')); if (f.width !== W || f.height !== H) { f.width = W; f.height = H; }
      var bl = bulanikArka(kaynak, W, H, onizleme);
      x.globalCompositeOperation = 'source-over'; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(bl, 0, 0, W, H);
      var fx = f.getContext('2d'); fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, W, H); fx.drawImage(kaynak, 0, 0, W, H);
      fx.globalCompositeOperation = 'destination-in'; fx.imageSmoothingEnabled = true; fx.imageSmoothingQuality = 'high';
      if (S.kisi && S.maske) fx.drawImage(S.maske, 0, 0, W, H); else { var el = elipsMaske(W, H); fx.drawImage(el.c, el.x, el.y, el.w, el.h); }
      x.drawImage(f, 0, 0);
    }
    function portreDongu() {
      cancelAnimationFrame(S.rafId); var v = $('#kmV'), pv = $('#kmPv'); if (!v || !pv) return; S.kisi = false; S.kisiSay = 0; S.mf = null; S.blPrev = null;
      segYukle().then(function (sg) { S.seg = sg; }); var son = 0, mes = false, sonCiz = 0;
      var ciz = function (t) {
        S.rafId = requestAnimationFrame(ciz); if (!v.videoWidth || t - sonCiz < 30) return; sonCiz = t;
        var k = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight)), W = Math.round(v.videoWidth * k), H = Math.round(v.videoHeight * k); if (pv.width !== W || pv.height !== H) { pv.width = W; pv.height = H; }
        portreKare(pv.getContext('2d'), v, W, H, true);
        if (S.seg && !mes && t - son > 90) { son = t; mes = true; var sc = S.segC || (S.segC = document.createElement('canvas')); var sw = 256, sh = Math.max(8, Math.round(256 * v.videoHeight / v.videoWidth)); if (sc.width !== sw || sc.height !== sh) { sc.width = sw; sc.height = sh; } sc.getContext('2d').drawImage(v, 0, 0, sw, sh); S.seg.send({ image: sc }).then(function () { mes = false; }, function (e) { mes = false; S.seg = null; }); }
      };
      S.rafId = requestAnimationFrame(ciz);
    }
    function odakSec(e) {
      var pv = $('#kmPv'); if (!pv || pv.hidden) return; var r = pv.getBoundingClientRect(), s = Math.max(r.width / pv.width, r.height / pv.height), ox = (pv.width * s - r.width) / 2, oy = (pv.height * s - r.height) / 2;
      var px = (e.clientX - r.left + ox) / s / pv.width, py = (e.clientY - r.top + oy) / s / pv.height; if (S.yuz === 'user') px = 1 - px;
      S.odak = { x: Math.max(0, Math.min(1, px)), y: Math.max(0, Math.min(1, py)) };
      var o = $('#kmOdak'); if (o) { o.style.left = (e.clientX - r.left) + 'px'; o.style.top = (e.clientY - r.top) + 'px'; o.hidden = false; o.classList.remove('git'); void o.offsetWidth; o.classList.add('git'); }
    }

    function bip(f1, f2) {
      try { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; var ac = S.ac || (S.ac = new AC()); if (ac.state === 'suspended') ac.resume();
        var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.setValueAtTime(f2, t + 0.11); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.26); } catch (e) {}
    }
    function deklansorSesi() {
      try {
        var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; var ac = S.ac || (S.ac = new AC()); if (ac.state === 'suspended') ac.resume();
        var tik = function (t0, f) { var n = Math.floor(ac.sampleRate * 0.05), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
          var s = ac.createBufferSource(); s.buffer = buf; var bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 0.9; var g = ac.createGain(); g.gain.value = 0.9; s.connect(bp); bp.connect(g); g.connect(ac.destination); s.start(t0); };
        var t = ac.currentTime; tik(t, 2400); tik(t + 0.07, 1500);
      } catch (e) {}
    }
    function tamKapat() { var t = document.getElementById('kmTam'); if (t) t.remove(); document.documentElement.classList.remove('kmAcik'); try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (e) {} }
    function geri() { try { history.back(); } catch (e) { kapaliEkran(); } }
    function kapaliEkran() { S.ekran = 'kapali'; if (S.kayit) { S.kayit.onstop = null; try { S.kayit.stop(); } catch (x) {} } durdurAkis(); clearInterval(S.zamanci); S.kayit = null; tamKapat(); kart.innerHTML = '<div class="kmKr"><p class="muted">Kamera kapalı.</p><button class="btn pri" id="kmAc" type="button">Kamerayı aç</button></div>'; var b = $('#kmAc'); if (b) b.onclick = function () { cekimEkrani(); }; }
    function cekimEkrani(itme) {
      tamKapat(); if (!itme) { try { history.pushState({ kam: 1 }, ''); } catch (e) {} } S.ekran = 'cekim'; kart.innerHTML = '<div class="kmKr"><p class="muted">Kamera açık.</p></div>';
      var d = document.createElement('div'); d.id = 'kmTam'; d.className = 'kmTam';
      d.innerHTML = '<div class="kmGor"><video id="kmV" playsinline autoplay muted></video><canvas id="kmPv" hidden></canvas><div class="kmOdak" id="kmOdak" hidden></div></div>' +
        '<div class="kmUst"><button class="kmIc" id="kmKapat" type="button" aria-label="Geri"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div class="kmKayit" id="kmKayit" hidden><i></i><b id="kmSure">0:00</b></div>' +
        '<select id="kmQ" aria-label="Kalite">' + Object.keys(Q).map(function (k) { return '<option value="' + k + '"' + (k === S.q ? ' selected' : '') + '>' + Q[k][2] + '</option>'; }).join('') + '</select></div>' +
        '<div class="kmAlt2"><div class="kmDurum" id="kmDurum"></div><div class="kmModlar" id="kmMod"><button data-m="foto" type="button">Fotoğraf</button><button data-m="video" type="button">Video</button></div>' +
        '<div class="kmSira"><span></span><button class="kmCek" id="kmCek" type="button" aria-label="Çek"><i></i></button><button class="kmIc" id="kmCevir" type="button" aria-label="Kamerayı çevir"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/></svg></button></div></div>';
      document.body.appendChild(d); document.documentElement.classList.add('kmAcik');
      try { if (window.matchMedia('(pointer:coarse)').matches && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(function () {}); } catch (e) {}
      d.addEventListener('click', function (e) {
        var t = e.target.closest('button,canvas'); if (!t) return;
        if (t.id === 'kmKapat') { geri(); return; }
        if (t.dataset.m && t.parentNode.id === 'kmMod') { if (S.kayit) return; S.mod = t.dataset.m; sekmeMod(); akisAc(); return; }
        if (t.id === 'kmCevir') { if (S.kayit) return; S.yuz = S.yuz === 'user' ? 'environment' : 'user'; akisAc(); return; }
        if (t.id === 'kmCek') { if (S.mod === 'video') { if (S.kayit) { kayitBitir(); bip(1100, 700); } else { bip(700, 1100); setTimeout(kayitBasla, 300); } } else { deklansorSesi(); fotoCek(); } return; }
        if (t.id === 'kmPv') odakSec(e);
      });
      $('#kmQ').addEventListener('change', function (e) { S.q = e.target.value; try { localStorage.setItem('aipro_kam_q', S.q); } catch (x) {} akisAc(); });
      sekmeMod(); akisAc();
    }
    function sekmeMod() { var d = $('#kmCek'); if (d) d.className = 'kmCek' + (S.mod === 'video' ? ' vid' : '') + (S.kayit ? ' kayit' : ''); document.querySelectorAll('#kmMod button').forEach(function (b) { b.classList.toggle('on', b.dataset.m === S.mod); }); }

    async function fotoCek() {
      var v = $('#kmV'); if (!v || !v.videoWidth) return;
      S.odak = null; S.blurKisi = false;
      var c = document.createElement('canvas'), W = v.videoWidth, H = v.videoHeight; c.width = W; c.height = H;
      if (S.mod === 'portre') portreKare(c.getContext('2d'), v, W, H); else c.getContext('2d').drawImage(v, 0, 0, W, H);
      var orig = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.93); });
      S.sonuc = { tur: 'foto', orig: orig, w: c.width, h: c.height, logoOn: false, portre: S.mod === 'portre' }; durdurAkis(); sonucEkrani();
    }
    function sureYaz() { var e = $('#kmSure'); if (e) e.textContent = Math.floor(S.sure / 60) + ':' + String(S.sure % 60).padStart(2, '0'); }

    function kayitBasla() {
      var v = $('#kmV'); if (!v || !v.videoWidth || !window.MediaRecorder) return alert('Bu tarayıcı video kaydını desteklemiyor. Telefonunda güncel Chrome ya da Safari kullan.');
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
      S.kayit.start(1000); S.sure = 0; sureYaz(); $('#kmKayit').hidden = false; S.zamanci = setInterval(function () { S.sure++; sureYaz(); }, 1000); sekmeMod();
      ['kmMod', 'kmQ', 'kmCevir'].forEach(function (id) { var e = $('#' + id); if (e) { e.style.pointerEvents = 'none'; e.style.opacity = '.45'; } });
    }
    function kayitBitir() { if (S.kayit && S.kayit.state !== 'inactive') S.kayit.stop(); }


    /* ---- Otomatik kurgu: renk, hız, hareket, geçiş, logo. Hepsi bu ekranda, kurgu stüdyosuna gitmeden ---- */
    var RENK = [['dogal', 'Doğal'], ['sinematik', 'Sinematik'], ['sicak', 'Sıcak'], ['soguk', 'Soğuk'], ['sb', 'Siyah-beyaz'], ['canli', 'Canlı']];
    var RENKF = [['dogal', 'Doğal'], ['sicak', 'Sıcak'], ['soguk', 'Soğuk'], ['sb', 'Siyah-beyaz'], ['sinematik', 'Sinematik'], ['sepya', 'Sepya']];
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
      else if (renk === 'sepya') { x.globalCompositeOperation = 'saturation'; x.fillStyle = '#808080'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.85; x.fillStyle = 'rgb(226,190,140)'; x.fillRect(0, 0, W, H); }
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
    async function segTek(im) {
      S.tekKare = true; S.kisi = false;
      try { var sg = await segYukle(); if (sg) { S.seg = sg; var sc = document.createElement('canvas'), k = 256 / Math.max(im.width, im.height); sc.width = Math.max(8, Math.round(im.width * k)); sc.height = Math.max(8, Math.round(im.height * k)); sc.getContext('2d').drawImage(im, 0, 0, sc.width, sc.height); await sg.send({ image: sc }); } } catch (e) { S.kisi = false; S.seg = null; }
      S.tekKare = false;
    }
    async function fotoIsle(orig, ay, logoOn) {
      var im = await yukle(URL.createObjectURL(orig)), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; var kaynak = im;
      if (ay.blur) { await segTek(im); var bc = document.createElement('canvas'); bc.width = im.width; bc.height = im.height; portreKare(bc.getContext('2d'), im, bc.width, bc.height, false); kaynak = bc; S.blurKisi = S.kisi; }
      kareCiz(c.getContext('2d'), kaynak, c.width, c.height, 0, 1, { renk: ay.renk, zoom: false, gecis: false }, logoOn);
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
      tamKapat(); if (S.ekran !== 'sonuc') { try { history.pushState({ kam: 2 }, ''); } catch (e) {} } S.ekran = 'sonuc'; var r = S.sonuc, foto = r.tur === 'foto';
      var meşgul = false;
      r.ayar = r.ayar || { renk: 'dogal', hiz: 1, zoom: false, gecis: false, blur: false };
      var efektli = function () { var a = r.ayar; return a.renk !== 'dogal' || a.hiz !== 1 || a.zoom || a.gecis || a.blur; };
      var goster = async function () {
        var b = r.orig, tur = r.tur, logo = !!(r.logoOn && S.logo), is = $('#kmIs', root);
        if (efektli() || logo) {
          var key = JSON.stringify([r.ayar, logo, S.poz, S.odak]);
          if (r.onbellek && r.onbellekKey === key) { b = r.onbellek; tur = r.onbellekTur; }
          else {
            var pv0 = $('#kmOn'), ov = null; if (pv0) { ov = document.createElement('div'); ov.className = 'kmPrg'; ov.innerHTML = '<b>Hazırlanıyor…</b><span id="kmPrgN">%0</span><small>' + (foto && !r.ayar.zoom ? 'Birkaç saniye sürer' : 'Videonun süresi kadar sürer, sayfadan ayrılma') + '</small>'; pv0.appendChild(ov); }
            var ilerle = function (n) { if (is) is.textContent = 'Hazırlanıyor… %' + n; var e = $('#kmPrgN'); if (e) e.textContent = '%' + n; };
            try {
              if (foto) { if (r.ayar.zoom) { b = await fotoVideo(r.orig, r.ayar, logo, ilerle); tur = 'video'; } else { b = await fotoIsle(r.orig, r.ayar, logo); tur = 'foto'; } }
              else { b = await videoIsle(r.orig, r.sure, r.ayar, logo, ilerle); tur = 'video'; }
              r.onbellek = b; r.onbellekKey = key; r.onbellekTur = tur; r.blurKisi = S.blurKisi; if (is) is.textContent = ''; if (ov) ov.remove();
            } catch (e) { b = r.orig; tur = r.tur; if (ov) ov.remove(); if (is) is.textContent = 'Bu cihazda uygulanamadı. Orijinal duruyor.'; }
          }
        }
        if (is && foto && r.ayar.blur) is.textContent = r.blurKisi ? 'Kişi net, arka plan flu.' : 'Kişi bulunamadı, ortadaki alan net bırakıldı. Netlenecek yere fotoğrafa dokun.';
        r.cikti = b; r.cikTur = tur; if (r.url) URL.revokeObjectURL(r.url); r.url = URL.createObjectURL(b);
        var pv = $('#kmOn', root); if (pv) pv.innerHTML = tur === 'foto' ? '<img src="' + r.url + '" alt="Çekilen fotoğraf">' : '<video src="' + r.url + '" controls playsinline autoplay></video>';
        var ek = $('#kmLogoEkle', root), yk = $('#kmLogoYok', root), lb = $('#kmLogoBilgi', root); if (ek) ek.hidden = !!r.logoOn; if (yk) yk.hidden = !r.logoOn; if (lb) lb.textContent = (r.logoOn ? ' · logolu' : '') + (efektli() ? ' · kurgulu' : '');
      };
      var uzun = function () { var t = (r.cikti && r.cikti.type) || r.orig.type || ''; return t.indexOf('mp4') >= 0 ? 'mp4' : t.indexOf('webm') >= 0 ? 'webm' : 'jpg'; };
      var boyut = r.orig.size < 1048576 ? Math.max(1, Math.round(r.orig.size / 1024)) + ' KB' : (r.orig.size / 1048576).toFixed(1) + ' MB';
      var A = r.ayar;
      var logoK = '<div class="kmKr"><h3>Logonu ekleyelim mi?</h3>' + (S.logo ?
          '<div class="kmGrid"><label class="kmSel">Yeri<select id="kmPoz"><option value="sd">Sağ alt</option><option value="sl">Sol alt</option><option value="ud">Sağ üst</option><option value="ul">Sol üst</option></select></label><button class="btn pri" id="kmLogoEkle" type="button">Evet, ekle</button><button class="btn kmGenis" id="kmLogoYok" type="button" hidden>Logoyu kaldır</button></div>' :
          '<div class="kmGrid"><label class="btn pri kmGenis" style="cursor:pointer">Logo yükle ve ekle<input type="file" id="kmLogoF" accept="image/*" hidden></label></div><p class="muted small">Logo yüklemezsen olduğu gibi kalır.</p>') + '</div>';
      var kurguK = '<div class="kmKr"><h3>Otomatik kurgu</h3><p class="muted small">Tek dokunuşla ben hazırlayayım. Beğenmezsen başka bir kurgu dene.</p>' +
        '<button class="btn pri kmGenis kmBuyuk" id="kmOto" type="button">Otomatik kurgu yap</button>' +
        '<div class="kmGrid"><button class="btn" id="kmBaska" type="button">Başka bir kurgu yap</button><button class="btn" id="kmOrj" type="button">Orijinale dön</button></div>' +
        '<details class="kmDet"><summary>Kendim seçeyim</summary>' +
        (foto ? '' : '<div class="kmGrp"><b>Hız</b><div class="kmChs">' + HIZ.map(function (h) { return chip('hiz', h[0], h[1], A.hiz === h[0]); }).join('') + '</div></div>') +
        '<div class="kmGrp"><b>Renk</b><div class="kmChs">' + RENK.map(function (h) { return chip('renk', h[0], h[1], A.renk === h[0]); }).join('') + '</div></div>' +
        '<div class="kmGrp"><b>Hareket</b><div class="kmChs">' + chip('zoom', 'false', foto ? 'Sabit fotoğraf' : 'Sabit', !A.zoom) + chip('zoom', 'true', foto ? 'Hareketli video yap' : 'Yavaş yaklaşma', A.zoom) + '</div></div>' +
        '<div class="kmGrp"><b>Geçiş</b><div class="kmChs">' + chip('gecis', 'false', 'Yok', !A.gecis) + chip('gecis', 'true', 'Yumuşak geçişli' + (foto ? ' (videoda)' : ''), A.gecis) + '</div></div>' +
        '<button class="btn kmGenis" id="kmUygula" type="button">Seçtiklerimi uygula</button></details>' +
        '<div class="kmDurum" id="kmIs"></div></div>';
      var sablonK = foto ? '<div class="kmKr"><h3>Şablona koy</h3><p class="muted small">Fotoğrafın otomatik yerleşir. Yazını girip Tasarımı hazırla de, 3 farklı tasarım çıkar.</p><div class="kmGrid"><button class="btn" data-t="post" type="button">Instagram gönderisi</button><button class="btn" data-t="hikaye" type="button">Hikaye</button><button class="btn" data-t="kare" type="button">Kare gönderi</button><button class="btn" data-t="fbpost" type="button">Facebook gönderisi</button></div></div>' : '';
      if (foto) {
        kurguK = '<div class="kmKr"><h3>Renk</h3><div class="kmChs kmChs2">' + RENKF.map(function (h) { return chip('renk', h[0], h[1], A.renk === h[0]); }).join('') + '</div></div>' +
          '<div class="kmKr"><h3>Arka plan</h3><p class="muted small">Öndeki kişiyi ya da nesneyi net bırakır, arkasını flulaştırır.</p><div class="kmChs kmChs2">' + chip('blur', 'false', 'Net', !A.blur) + chip('blur', 'true', 'Arkayı flulaştır', !!A.blur) + '</div><div class="kmDurum" id="kmIs"></div></div>'; sablonK = '';
      }
      kart.innerHTML = '<div class="kmSonuc"><div class="kmOn" id="kmOn"></div><div class="kmDurum">' + (foto ? (r.portre ? 'Portre' : 'Fotoğraf') : 'Video · ' + Math.floor(r.sure / 60) + ':' + String(r.sure % 60).padStart(2, '0')) + ' · ' + r.w + ' × ' + r.h + ' · ' + boyut + '<span id="kmLogoBilgi"></span></div>' +
        '<div class="kmGrid"><button class="btn pri kmGenis kmBuyuk" id="kmPaylas" type="button">Paylaş</button><button class="btn" id="kmIndir" type="button">Telefona indir</button><button class="btn" id="kmYeni" type="button">Yeniden çek</button>' + '<button class="btn kmGenis" id="kmOrjPaylas" type="button">Orijinalini paylaş</button>' + '</div>' +
        '<div class="kmPaylasNot muted small" id="kmNot">Paylaş\'a basınca telefonundaki uygulamalar açılır: Instagram, WhatsApp, Facebook, TikTok…</div>' +
        logoK + kurguK + sablonK + '</div>';
      var pz = $('#kmPoz', root); if (pz) pz.value = S.poz;
      await goster();
      var dosya = function () { return blobDosya(r.cikti, 'AIPro-' + tarih() + '.' + uzun()); };
      var yap = async function (fn) { if (meşgul) return; meşgul = true; root.querySelectorAll('.kmSonuc button').forEach(function (b) { b.disabled = true; }); try { await fn(); } finally { meşgul = false; root.querySelectorAll('.kmSonuc button').forEach(function (b) { b.disabled = false; }); } };
      var chipYaz = function () { root.querySelectorAll('.kmCh').forEach(function (b) { var k = b.dataset.k, v = b.dataset.v, a = r.ayar[k]; b.classList.toggle('on', String(a) === String(v)); }); };
      var onayla = function (pr) { r.ayar = { blur: false, renk: pr.renk, hiz: foto ? 1 : pr.hiz, zoom: foto ? false : pr.zoom, gecis: foto ? false : pr.gecis }; chipYaz(); var is = $('#kmIs', root); if (is) is.textContent = 'Uygulanıyor: ' + pr.ad; };
      root.querySelectorAll('.kmCh').forEach(function (b) { b.onclick = function () { var k = b.dataset.k, v = b.dataset.v; r.ayar[k] = k === 'renk' ? v : k === 'hiz' ? parseFloat(v) : v === 'true'; chipYaz(); if (foto) yap(goster); }; });
      if ($('#kmOto')) $('#kmOto').onclick = function () { r.preI = 0; onayla(PRE[0]); yap(goster); };
      if ($('#kmBaska')) $('#kmBaska').onclick = function () { r.preI = r.preI == null ? 0 : (r.preI + 1) % PRE.length; onayla(PRE[r.preI]); yap(goster); };
      if ($('#kmUygula')) $('#kmUygula').onclick = function () { yap(goster); };
      if ($('#kmOrj')) $('#kmOrj').onclick = function () { r.ayar = { renk: 'dogal', hiz: 1, zoom: false, gecis: false, blur: false }; r.preI = null; chipYaz(); yap(goster); };
      var le = $('#kmLogoEkle', root); if (le) le.onclick = function () { r.logoOn = true; yap(goster); };
      var ly = $('#kmLogoYok', root); if (ly) ly.onclick = function () { r.logoOn = false; yap(goster); };
      if (pz) pz.onchange = function () { S.poz = pz.value; if (r.logoOn) yap(goster); };
      var lf = $('#kmLogoF', root); if (lf) lf.onchange = function () { var f0 = lf.files[0]; if (!f0) return; var rd = new FileReader(); rd.onload = async function () { try { S.logo = await yukle(rd.result); try { localStorage.setItem('aipro_logo', rd.result); } catch (x) {} if (ctx.logoKaydet) ctx.logoKaydet(f0); r.logoOn = true; await sonucEkrani(); } catch (x) {} }; rd.readAsDataURL(f0); };
      $('#kmYeni', root).onclick = function () { S.sonuc = null; geri(); };
      $('#kmIndir', root).onclick = function () { var f = dosya(), a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); };
      var op = $('#kmOrjPaylas'); if (op) op.onclick = async function () {
        var ot = r.orig.type || '', ox = ot.indexOf('mp4') >= 0 ? 'mp4' : ot.indexOf('webm') >= 0 ? 'webm' : 'jpg'; var f = blobDosya(r.orig, 'AIPro-' + tarih() + '.' + ox); try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'AI Pro Türkiye' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); $('#kmNot', root).textContent = 'Bu cihaz doğrudan paylaşmayı desteklemiyor, orijinal dosya indirildi.';
      };
      $('#kmPaylas', root).onclick = async function () {
        var f = dosya(); try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'AI Pro Türkiye' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        $('#kmIndir', root).click(); $('#kmNot', root).textContent = 'Bu cihaz doğrudan paylaşmayı desteklemiyor, dosya indirildi. İndirilen dosyayı paylaşmak istediğin uygulamadan seçebilirsin.';
      };
      var onm = $('#kmOn'); if (onm && foto) onm.onclick = function (e) { var im = e.target.closest('img'); if (!im || !r.ayar.blur || r.blurKisi) return; var rc = im.getBoundingClientRect(); S.odak = { x: (e.clientX - rc.left) / rc.width, y: (e.clientY - rc.top) / rc.height }; yap(goster); };
      root.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { if (ctx.tasarla) ctx.tasarla(blobDosya(r.orig, 'AIPro-' + tarih() + '.jpg'), b.dataset.t); }; });
    }

    var popH = function () { if (S.ekran === 'sonuc') cekimEkrani(true); else if (S.ekran === 'cekim') kapaliEkran(); };
    window.addEventListener('popstate', popH);
    logoYukle().then(function () { cekimEkrani(); });
    window.KAMERA_KAPAT = function () { window.removeEventListener('popstate', popH); S.ekran = null; durdurAkis(); clearInterval(S.zamanci); tamKapat(); window.KAMERA_KAPAT = null; };
    return { kapat: window.KAMERA_KAPAT };
  } };
})();
