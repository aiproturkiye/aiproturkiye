/* AI Pro — Asistan Sorbi (firma paneli + yönetim özeti + hatırlatma)
   Firma, müşterilerine cevap veren asistanın bilgilerini burada girer. Sorbi sayfası (asistan/) bu bilgileri okur.
   Kullanım: Sorbi.render(root, ctx)  ctx = { sb, esc, toast, hata, go, P }                                          */
(function () {
  'use strict';

  /* ---------------- sabitler ---------------- */
  var SEK = {
    'dugun-mekani': {
      ad: 'Düğün mekânı',
      sss: ['Otopark var mı?', 'Kapasite kaç kişi?', 'Alkol servisi var mı?', 'Nikâh yapılır mı?', 'Kapora ve ödeme nasıl?', 'İptal ve iade koşulları neler?', 'Menü seçenekleri neler?', 'Süsleme dahil mi?', 'Gelin odası var mı?', 'Ses ve ışık sistemi dahil mi?', 'Dış catering getirilebilir mi?', 'Düğün saati ne kadar sürer?'],
      gez: 'Mekânın', paketBirim: 'kişi başı'
    },
    'gelinlikci': {
      ad: 'Gelinlikçi',
      sss: ['Deneme için randevu gerekli mi?', 'Gelinlik ne kadar sürede hazır olur?', 'Özel dikim yapıyor musunuz?', 'Alterasyon fiyata dahil mi?', 'Yanımda kaç kişi gelebilir?', 'Kiralık gelinlik var mı?', 'Duvak ve aksesuar var mı?', 'Beden değişimi yapılıyor mu?', 'Kapora ve ödeme nasıl?', 'İptal ve iade koşulları neler?'],
      gez: 'Mağazanın', paketBirim: 'başlangıç'
    }
  };
  var TUR = { randevu: 'Randevu', gorusme: 'Görüşme', goruntulu: 'Görüntülü konuşma', teklif: 'Fiyat teklifi', talep: 'Talep', soru: 'Soru' };
  var DURUM = { yeni: 'Yeni', goruldu: 'Görüldü', tamam: 'Tamamlandı' };
  var BIRIMLER = ['kişi başı', 'başlangıç', 'sabit fiyat'];
  var HAZIR_ESIK = 80;

  /* ---------------- küçük yardımcılar ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sade(s) {
    return String(s || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function slugla(s) { return sade(s).replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'firma'; }
  function rastgele(n) { var a = 'abcdefghijklmnopqrstuvwxyz0123456789', r = ''; for (var i = 0; i < n; i++) r += a[Math.floor(Math.random() * a.length)]; return r; }
  function ytId(u) {
    u = String(u || '').trim(); if (!u) return '';
    var m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }
  function tarihYaz(d) { if (!d) return '-'; var x = new Date(d); return isNaN(x) ? '-' : x.toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  function gunYaz(d) { if (!d) return '-'; var p = String(d).slice(0, 10).split('-'); return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : d; }
  function telWa(t) { var d = String(t || '').replace(/\D/g, ''); if (!d) return ''; if (d.indexOf('00') === 0) d = d.slice(2); else if (d[0] === '0') d = '90' + d.slice(1); else if (d.length === 10) d = '90' + d; return d; }
  function pasteLink(slug) { try { return new URL('asistan/?f=' + encodeURIComponent(slug), location.href).href; } catch (e) { return 'asistan/?f=' + slug; } }
  function indir(ad, blobParts, tip) {
    var b = new Blob(blobParts, { type: tip }), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = ad; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }
  function kopyala(t, bitti) {
    function yedek() { var i = document.createElement('input'); i.value = t; document.body.appendChild(i); i.select(); try { document.execCommand('copy'); } catch (e) {} i.remove(); bitti(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(bitti, yedek); else yedek();
  }
  /* Soru metninden otomatik anahtar kelime üretir (firma ayrıca elle de yazabilir) */
  var DUR = ['nasil', 'neden', 'nedir', 'neler', 'var', 'yok', 'midir', 'musunuz', 'misiniz', 'mi', 'mu', 'mı', 'mü', 'icin', 'kac', 'kadar', 'olur', 'yapilir', 'yapiliyor', 'yapiyor', 'dahil', 'bir', 'ile', 'veya', 'sizde', 'bizde'];
  function otoAnahtar(soru) {
    var t = sade(soru).split(' ').filter(function (w) { return w.length >= 4 && DUR.indexOf(w) < 0; });
    t.sort(function (a, b) { return b.length - a.length; });
    return t.slice(0, 3).map(function (w) { return w.length > 6 ? w.slice(0, w.length - 1) : w; });
  }

  /* ---------------- doluluk ---------------- */
  function kontrol(f, n) {
    f = f || {}; n = n || {};
    var sssN = n.sss || 0, fotoN = n.foto || 0, paketN = n.paket || 0;
    return [
      { id: 'tanitim', t: 'Firma adı, kısa tanıtım ve hakkımızda yazısı', w: 10, o: (f.ad && f.slogan && f.hakkimizda) ? 1 : 0, tab: 'bilgi' },
      { id: 'tel', t: 'Telefon (ya da randevu telefonu)', w: 10, o: (f.tel || f.randevu_tel) ? 1 : 0, tab: 'bilgi' },
      { id: 'wa', t: 'WhatsApp numarası', w: 5, o: f.whatsapp ? 1 : 0, tab: 'bilgi' },
      { id: 'adres', t: 'Adres ve çalışma saatleri', w: 10, o: (f.adres && f.saatler) ? 1 : 0, tab: 'bilgi' },
      { id: 'sss', t: 'En az 8 sık sorulan soru ve cevabı (şu an ' + sssN + ')', w: 30, o: Math.min(sssN / 8, 1), tab: 'sss' },
      { id: 'foto', t: 'En az 4 fotoğraf (şu an ' + fotoN + ')', w: 15, o: Math.min(fotoN / 4, 1), tab: 'medya' },
      { id: 'paket', t: 'En az 1 paket ya da fiyat', w: 15, o: paketN > 0 ? 1 : 0, tab: 'paket' },
      { id: 'video', t: 'Tanıtım videosu (YouTube linki)', w: 5, o: f.video_url ? 1 : 0, tab: 'medya' }
    ];
  }
  function yuzde(f, n) {
    var k = kontrol(f, n), p = 0;
    k.forEach(function (x) { p += x.w * x.o; });
    return Math.round(p);
  }

  /* ---------------- stil (bir kez eklenir) ---------------- */
  var CSS = [
    '.sbW{max-width:1180px}',
    '.sbBar{display:flex;align-items:center;gap:14px;background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:12px 16px;box-shadow:var(--shadow);margin-bottom:16px}',
    '.sbBar img{width:46px;height:46px;border-radius:14px;object-fit:cover;flex:none;background:#E3F2F2}',
    '.sbBar .sbBt{flex:1;min-width:0}.sbBar b{display:block;font-size:14px}',
    '.sbPg{height:9px;background:var(--chip);border-radius:99px;overflow:hidden;margin-top:6px}.sbPg i{display:block;height:100%;background:var(--warn);border-radius:99px;transition:width .4s}.sbPg.ok i{background:var(--good)}',
    '.sbBar .sbY{font-weight:800;font-size:20px;white-space:nowrap}',
    '.sbL{display:grid;grid-template-columns:230px minmax(0,1fr);gap:18px;align-items:start}',
    '.sbN{display:flex;flex-direction:column;gap:4px;position:sticky;top:12px}',
    '.sbN button{background:none;border:0;text-align:left;padding:11px 13px;border-radius:12px;font-weight:700;font-size:13.5px;color:var(--ink);display:flex;justify-content:space-between;align-items:center;gap:8px}',
    '.sbN button:hover{background:var(--chip)}.sbN button[aria-current=page]{background:var(--navy);color:#fff}',
    '.sbN .sbRz{min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:#ff5a36;color:#fff;font-size:11px;font-weight:800;display:inline-flex;align-items:center;justify-content:center}',
    '.sbN .sbSy{font-size:11px;font-weight:800;opacity:.7}',
    '.sbC{min-width:0;display:flex;flex-direction:column;gap:16px}',
    '.sbC h2{margin-bottom:4px}.sbC .sbNot{margin:0 0 12px;color:var(--muted);font-size:13px}',
    '.sbW label{display:block;font-weight:700;font-size:12.5px;margin:0 0 5px}',
    '.sbW input[type=text],.sbW input[type=url],.sbW input[type=tel],.sbW input[type=number],.sbW input[type=date],.sbW textarea,.sbW select{width:100%;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:10px 12px;font:inherit;font-size:14px;color:var(--ink)}',
    '.sbW textarea{min-height:92px;resize:vertical;line-height:1.5}',
    '.sbF{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.sbF .tam{grid-column:1/-1}',
    '.sbChk{display:flex;flex-direction:column}',
    '.sbChk>div{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--line)}.sbChk>div:last-child{border-bottom:0}',
    '.sbChk .nk{width:22px;height:22px;border-radius:50%;border:2px solid var(--line);flex:none;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800}',
    '.sbChk .ok .nk{background:var(--good);border-color:var(--good);color:#fff}',
    '.sbChk .kismi .nk{border-color:var(--warn);color:var(--warn)}',
    '.sbChk span.tx{flex:1;min-width:0}',
    '.sbSec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}',
    '.sbSec button{border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:16px;padding:16px;text-align:left}.sbSec button.on{border-color:var(--yellow);background:var(--chip)}.sbSec b{display:block;font-size:15px}',
    '.sbLink{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.sbLink input{flex:1;min-width:200px}',
    '.sbQR{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.sbQR img{width:132px;height:132px;border:1px solid var(--line);border-radius:12px;padding:6px;background:#fff}',
    '.sbItem{border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;gap:12px;justify-content:space-between;align-items:flex-start;background:var(--surface)}',
    '.sbItem+.sbItem{margin-top:10px}.sbItem .ic{min-width:0;flex:1}.sbItem p{margin:4px 0 0;color:var(--muted);font-size:13px;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.sbItem .ac{display:flex;gap:6px;flex:none;flex-wrap:wrap;justify-content:flex-end}',
    '.sbChip{display:inline-flex;align-items:center;gap:6px;background:var(--chip);border:1px solid var(--line);border-radius:99px;padding:6px 12px;font-size:12.5px;font-weight:700}',
    'button.sbChip:hover{border-color:var(--navy-2)}',
    '.sbChips{display:flex;gap:8px;flex-wrap:wrap}',
    '.sbFoto{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}',
    '.sbFoto>div{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--surface);display:flex;flex-direction:column}',
    '.sbFoto img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:var(--chip)}',
    '.sbFoto .fb{padding:8px;display:flex;gap:6px;align-items:center}.sbFoto .fb input{flex:1;min-width:0;padding:7px 9px;font-size:13px}',
    '.sbDrop{border:2px dashed var(--line);border-radius:16px;padding:22px;text-align:center;color:var(--muted);background:var(--surface)}',
    '.sbDrop.on{border-color:var(--navy);background:var(--chip)}',
    '.sbYt{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:12px}.sbYt img{width:160px;border-radius:10px;border:1px solid var(--line)}',
    '.sbTb{width:100%;border-collapse:collapse;font-size:13px}.sbTb th{text-align:left;font-size:12px;color:var(--muted);padding:8px 10px;border-bottom:1px solid var(--line);white-space:nowrap}.sbTb td{padding:10px;border-bottom:1px solid var(--line);vertical-align:top}',
    '.sbBos{padding:26px;text-align:center;color:var(--muted)}',
    '.sbKur{max-width:640px}',
    '.sbHatir{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));width:min(360px,calc(100vw - 32px));background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;box-shadow:0 18px 50px rgba(15,31,74,.22);padding:14px;z-index:45;display:flex;gap:12px}',
    '.sbHatir img{width:52px;height:52px;border-radius:14px;object-fit:cover;flex:none;background:#E3F2F2}',
    '.sbHatir b{display:block;font-size:14px;margin-bottom:2px}.sbHatir p{margin:0 0 10px;font-size:13px;color:var(--muted)}',
    '.sbHatir .sbHb{display:flex;gap:8px;flex-wrap:wrap}',
    '@media (max-width:900px){.sbL{grid-template-columns:minmax(0,1fr)}.sbN{flex-direction:row;overflow-x:auto;position:static;padding-bottom:4px;gap:6px}.sbN button{white-space:nowrap;background:var(--chip)}.sbF,.sbSec{grid-template-columns:minmax(0,1fr)}.sbItem{flex-direction:column}.sbItem .ac{justify-content:flex-start}.sbBar .sbY{font-size:17px}}'
  ].join('\n');
  function stilEkle() { if (document.getElementById('sbStil')) return; var s = document.createElement('style'); s.id = 'sbStil'; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------------- görsel işleme ---------------- */
  function kucult(file, maks, kalite) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var w = im.naturalWidth, h = im.naturalHeight, r = Math.min(1, maks / Math.max(w, h));
        var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * r)); c.height = Math.max(1, Math.round(h * r));
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? ok(b) : no(new Error('Fotoğraf küçültülemedi')); }, 'image/jpeg', kalite);
      };
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error('Bu dosya fotoğraf olarak açılamadı')); };
      im.src = url;
    });
  }
  function qrPng(metin, boyut) {
    if (typeof qrcode !== 'function') return '';
    try {
      var q = qrcode(0, 'M'); q.addData(metin); q.make();
      var n = q.getModuleCount(), m = 3, px = Math.floor(boyut / (n + m * 2)), tot = px * (n + m * 2);
      var c = document.createElement('canvas'); c.width = c.height = tot; var x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, tot, tot); x.fillStyle = '#0F1F4A';
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect((k + m) * px, (r + m) * px, px, px);
      return c.toDataURL('image/png');
    } catch (e) { return ''; }
  }

  /* =====================================================================
     FİRMA EKRANI
     ===================================================================== */
  async function render(root, ctx) {
    stilEkle();
    var sb = ctx.sb, P = ctx.P || {}, uid = P.id, toast = ctx.toast || function () {}, hataYaz = ctx.hata || function (e) { return (e && e.message) || String(e); };
    var S = { f: null, sss: [], foto: [], paket: [], dolu: [], talep: [], cevapsiz: [], tab: ctx.tab || 'genel', edSss: null, edPaket: null, formSoru: '', filtre: 'hepsi' };
    root.innerHTML = '<div class="sbW"><div class="head"><h1>Asistan Sorbi</h1></div><p class="muted">Yükleniyor...</p></div>';

    async function yukle() {
      var r = await Promise.all([
        sb.from('sorbi_firma').select('*').eq('uye_id', uid).maybeSingle(),
        sb.from('sorbi_sss').select('*').eq('uye_id', uid).order('siralama', { ascending: true }).order('id', { ascending: true }),
        sb.from('sorbi_foto').select('*').eq('uye_id', uid).order('siralama', { ascending: true }).order('id', { ascending: true }),
        sb.from('sorbi_paket').select('*').eq('uye_id', uid).order('siralama', { ascending: true }).order('id', { ascending: true }),
        sb.from('sorbi_dolu_tarih').select('*').eq('uye_id', uid).order('tarih', { ascending: true }),
        sb.from('sorbi_talep').select('*').eq('uye_id', uid).order('olusturma', { ascending: false }).limit(500),
        sb.from('sorbi_cevapsiz').select('*').eq('uye_id', uid).eq('durum', 'bekliyor').order('son', { ascending: false })
      ]);
      for (var i = 0; i < r.length; i++) if (r[i].error) throw r[i].error;
      S.f = r[0].data || null; S.sss = r[1].data || []; S.foto = r[2].data || []; S.paket = r[3].data || [];
      S.dolu = r[4].data || []; S.talep = r[5].data || []; S.cevapsiz = r[6].data || [];
    }
    function sayim() { return { sss: S.sss.length, foto: S.foto.length, paket: S.paket.length }; }
    function yeniTalep() { return S.talep.filter(function (t) { return t.durum === 'yeni'; }).length; }
    function link() { return S.f ? pasteLink(S.f.slug) : ''; }
    function bildir() { try { window.dispatchEvent(new CustomEvent('sorbi-degisti', { detail: { yuzde: S.f ? yuzde(S.f, sayim()) : 0, yeni: yeniTalep(), cevapsiz: S.cevapsiz.length } })); } catch (e) {} }

    /* ---------- iskelet ---------- */
    function iskelet() {
      var p = S.f ? yuzde(S.f, sayim()) : 0, hazir = p >= HAZIR_ESIK;
      var tabs = [['genel', 'Genel durum', hazir ? '' : '%' + p], ['bilgi', 'Firma bilgileri'], ['sss', 'Sık sorulan sorular', S.sss.length ? String(S.sss.length) : ''], ['medya', 'Fotoğraf ve video'], ['paket', 'Paketler ve kampanya'], ['talep', 'Gelen talepler', ''], ['cevapsiz', 'Cevaplayamadıklarım', '']];
      var nav = tabs.map(function (t) {
        var rz = '';
        if (t[0] === 'talep' && yeniTalep()) rz = '<span class="sbRz">' + yeniTalep() + '</span>';
        else if (t[0] === 'cevapsiz' && S.cevapsiz.length) rz = '<span class="sbRz">' + S.cevapsiz.length + '</span>';
        else if (t[2]) rz = '<span class="sbSy">' + esc(t[2]) + '</span>';
        return '<button type="button" data-t="' + t[0] + '"' + (S.tab === t[0] ? ' aria-current="page"' : '') + '>' + esc(t[1]) + rz + '</button>';
      }).join('');
      var bar = S.f ? '<div class="sbBar"><img src="img/sorbi-yuz.jpg" alt=""><div class="sbBt"><b>' + (hazir ? 'Sorbi hazır, müşterilerinize cevap veriyor' : 'Sorbi sizden bilgi bekliyor') + '</b><div class="sbPg' + (hazir ? ' ok' : '') + '"><i style="width:' + p + '%"></i></div></div><div class="sbY">%' + p + '</div></div>' : '';
      root.innerHTML = '<div class="sbW"><div class="head"><h1>Asistan Sorbi</h1><p class="muted">Müşterileriniz Sorbi\'ye sorar, Sorbi yalnızca sizin yazdığınız bilgilerden cevap verir. Bilmediği her şeyi size iletir.</p></div>'
        + (S.f ? bar + '<div class="sbL"><nav class="sbN" aria-label="Asistan Sorbi bölümleri">' + nav + '</nav><section class="sbC" id="sbC"></section></div>' : '<section class="sbC" id="sbC"></section>') + '</div>';
      bildir();
    }
    function ac(tab) { S.tab = tab; S.edSss = null; S.edPaket = null; ciz(); try { window.scrollTo(0, 0); } catch (e) {} }
    function ciz() {
      iskelet();
      var c = root.querySelector('#sbC');
      if (!S.f) { c.innerHTML = kurHtml(); return; }
      var f = { genel: genelHtml, bilgi: bilgiHtml, sss: sssHtml, medya: medyaHtml, paket: paketHtml, talep: talepHtml, cevapsiz: cevapsizHtml }[S.tab] || genelHtml;
      c.innerHTML = f();
      if (S.tab === 'genel') qrYaz();
    }

    /* ---------- ilk kurulum ---------- */
    function kurHtml() {
      return '<div class="card sbKur"><h2>Sorbi\'yi kuralım</h2><p class="sbNot">İşletme türünü seç. Sorbi buna göre hazır sorular ve düğmeler getirir. Sonra bilgilerini sen yazarsın.</p>'
        + '<label>İşletme türü</label><div class="sbSec" id="kSek"><button type="button" class="on" data-s="dugun-mekani"><b>Düğün mekânı</b><span class="muted small">Salon, bahçe, tarih ve paket soruları</span></button><button type="button" data-s="gelinlikci"><b>Gelinlikçi</b><span class="muted small">Deneme, dikim ve model soruları</span></button></div>'
        + '<div style="margin-top:14px"><label for="kAd">Firma adı</label><input type="text" id="kAd" maxlength="80" value="' + esc(P.firma_adi || '') + '" placeholder="Örn. Botanik Gardens"></div>'
        + '<div class="row" style="margin-top:16px"><button class="btn pri" type="button" data-a="kur">Sorbi\'yi oluştur</button></div></div>';
    }
    async function kur() {
      var ad = root.querySelector('#kAd').value.trim(); if (!ad) { toast('Firma adını yaz.'); return; }
      var on = root.querySelector('#kSek .on'), sektor = on ? on.dataset.s : 'dugun-mekani', deneme = 0, hata = null;
      while (deneme < 4) {
        var slug = slugla(ad) + '-' + rastgele(4);
        var r = await sb.from('sorbi_firma').insert({ uye_id: uid, slug: slug, sektor: sektor, ad: ad }).select().single();
        if (!r.error) { S.f = r.data; hata = null; break; }
        hata = r.error; if (!/duplicate|unique|23505/i.test(r.error.message || r.error.code || '')) break; deneme++;
      }
      if (hata) { toast(hataYaz(hata)); return; }
      await yukle(); S.tab = 'bilgi'; ciz(); toast('Sorbi oluşturuldu. Şimdi firma bilgilerini yaz.');
    }

    /* ---------- 1) genel durum ---------- */
    function genelHtml() {
      var f = S.f, p = yuzde(f, sayim()), k = kontrol(f, sayim()), l = link();
      var liste = k.map(function (x) {
        var cls = x.o >= 1 ? 'ok' : (x.o > 0 ? 'kismi' : '');
        return '<div class="' + cls + '"><span class="nk">' + (x.o >= 1 ? '✓' : '') + '</span><span class="tx">' + esc(x.t) + '</span>' + (x.o >= 1 ? '' : '<button type="button" class="btn sm" data-t="' + x.tab + '">Doldur</button>') + '</div>';
      }).join('');
      return '<div class="card"><h2>Hazırlık durumu</h2><p class="sbNot">' + (p >= HAZIR_ESIK ? 'Sorbi hazır. Linki müşterilerinizle paylaşabilirsiniz.' : 'Sorbi\'nin cevap verebilmesi için aşağıdaki eksikleri tamamlayın.') + '</p><div class="sbChk">' + liste + '</div></div>'
        + '<div class="card"><h2>Müşteri linkiniz</h2><p class="sbNot">Bu linki Instagram biyografinize, WhatsApp\'a ve broşürlerinize koyun. Müşteri giriş yapmadan Sorbi ile konuşur.</p>'
        + '<div class="sbLink"><input type="text" id="sbLk" readonly value="' + esc(l) + '" aria-label="Sorbi linki"><button class="btn pri" type="button" data-a="kopyala">Kopyala</button><a class="btn" href="' + esc(l) + '" target="_blank" rel="noopener">Sorbi\'yi aç</a></div>'
        + '<div class="sbQR" style="margin-top:16px"><img id="sbQr" alt="Sorbi QR kodu" width="132" height="132"><div><b>QR kod</b><p class="sbNot" style="margin:2px 0 8px">Masaya, vitrine ya da davetiyeye koyabilirsiniz.</p><button class="btn sm" type="button" data-a="qrindir">QR kodu indir</button></div></div></div>'
        + '<div class="card"><div class="row between"><div><h2>Asistan açık mı?</h2><p class="sbNot" style="margin:0">Kapatırsanız link açılır ama Sorbi cevap vermez.</p></div><label style="display:flex;gap:8px;align-items:center;margin:0;font-weight:700"><input type="checkbox" id="sbAkt" style="width:auto"' + (f.aktif ? ' checked' : '') + '> Açık</label></div></div>'
        + '<div class="grid g2"><div class="card"><h2>' + yeniTalep() + ' yeni talep</h2><p class="sbNot">Müşterilerin bıraktığı randevu ve görüşme talepleri.</p><button class="btn" type="button" data-t="talep">Talepleri gör</button></div>'
        + '<div class="card"><h2>' + S.cevapsiz.length + ' cevaplanamayan soru</h2><p class="sbNot">Sorbi\'nin bilemediği sorular. Cevap yazarsanız bir daha bilir.</p><button class="btn" type="button" data-t="cevapsiz">Sorulara bak</button></div></div>';
    }
    function qrYaz() { var i = root.querySelector('#sbQr'); if (!i) return; var u = qrPng(link(), 600); if (u) i.src = u; else i.hidden = true; }

    /* ---------- 2) firma bilgileri ---------- */
    function bilgiHtml() {
      var f = S.f, dm = f.sektor === 'dugun-mekani';
      function inp(id, lb, v, ph, tip, tam, max) { return '<div' + (tam ? ' class="tam"' : '') + '><label for="' + id + '">' + lb + '</label><input type="' + (tip || 'text') + '" id="' + id + '" value="' + esc(v) + '" maxlength="' + (max || 120) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '></div>'; }
      return '<form class="card" id="sbFB" autocomplete="off"><h2>Firma bilgileri</h2><p class="sbNot">Sorbi müşterilere bu bilgileri söyler. Bir web sitesi gibi düşünün: ne kadar eksiksiz, o kadar iyi.</p><div class="sbF">'
        + inp('bAd', 'Firma adı', f.ad, 'Örn. Botanik Gardens', 'text', 0, 80)
        + '<div><label for="bSek">İşletme türü</label><select id="bSek">' + Object.keys(SEK).map(function (k) { return '<option value="' + k + '"' + (f.sektor === k ? ' selected' : '') + '>' + SEK[k].ad + '</option>'; }).join('') + '</select></div>'
        + inp('bSl', 'Kısa tanıtım cümlesi', f.slogan, 'Örn. Bahçede açık hava düğünü ve kapalı salon', 'text', 1, 120)
        + '<div class="tam"><label for="bHk">Hakkımızda</label><textarea id="bHk" maxlength="1200" placeholder="Firmanızı, kuruluş yılınızı, farkınızı birkaç cümleyle anlatın.">' + esc(f.hakkimizda || '') + '</textarea></div>'
        + inp('bTel', 'Telefon', f.tel, '0 (312) 000 00 00', 'tel', 0, 30)
        + inp('bRt', 'Randevu telefonu', f.randevu_tel, 'Farklıysa yazın', 'tel', 0, 30)
        + inp('bWa', 'WhatsApp numarası', f.whatsapp, '0 5xx xxx xx xx', 'tel', 0, 30)
        + inp('bSa', 'Çalışma saatleri', f.saatler, 'Örn. Her gün 10.00 – 19.00 (randevu ile)', 'text', 0, 120)
        + inp('bAd2', 'Adres', f.adres, 'Mahalle, cadde, ilçe, şehir', 'text', 1, 200)
        + inp('bHr', 'Harita linki (isteğe bağlı)', f.harita_link, 'Google Haritalar\'dan paylaş linki', 'url', 1, 300)
        + (dm ? inp('bKs', 'Kapalı salon kapasitesi (kişi)', f.kapasite_salon, '400', 'number', 0, 6) + inp('bKb', 'Bahçe kapasitesi (kişi)', f.kapasite_bahce, '600', 'number', 0, 6) : '')
        + '</div><div class="row" style="margin-top:16px"><button class="btn pri" type="submit">Kaydet</button><span class="muted small" id="bDur"></span></div></form>';
    }
    async function bilgiKaydet() {
      var g = function (id) { var e = root.querySelector('#' + id); return e ? e.value.trim() : null; };
      var n = function (id) { var v = g(id); return v === null || v === '' ? null : Math.max(0, Math.min(999999, parseInt(v, 10) || 0)); };
      var ad = g('bAd'); if (!ad) { toast('Firma adı boş olamaz.'); return; }
      var u = { ad: ad, sektor: g('bSek'), slogan: g('bSl'), hakkimizda: g('bHk'), tel: g('bTel'), randevu_tel: g('bRt'), whatsapp: g('bWa'), saatler: g('bSa'), adres: g('bAd2'), harita_link: g('bHr'), guncelleme: new Date().toISOString() };
      if (root.querySelector('#bKs')) { u.kapasite_salon = n('bKs'); u.kapasite_bahce = n('bKb'); }
      var r = await sb.from('sorbi_firma').update(u).eq('uye_id', uid).select().single();
      if (r.error) { toast(hataYaz(r.error)); return; }
      S.f = r.data; toast('Kaydedildi.'); ciz();
    }

    /* ---------- 3) sık sorulan sorular ---------- */
    function sssHtml() {
      var sek = SEK[S.f.sektor] || SEK['dugun-mekani'], var_ = S.sss.map(function (x) { return sade(x.soru); });
      var oner = sek.sss.filter(function (q) { return var_.indexOf(sade(q)) < 0; });
      var ed = S.edSss ? S.sss.filter(function (x) { return x.id === S.edSss; })[0] : null;
      var soruV = ed ? ed.soru : S.formSoru;
      var liste = S.sss.length ? S.sss.map(function (x) {
        return '<div class="sbItem"><div class="ic"><b>' + esc(x.soru) + '</b><p>' + esc(x.cevap) + '</p>' + (x.anahtar ? '<p class="small">Anahtar kelimeler: ' + esc(x.anahtar) + '</p>' : '') + '</div><div class="ac"><button class="btn sm" type="button" data-a="sssEd" data-id="' + x.id + '">Düzenle</button><button class="btn sm bad" type="button" data-a="sssSil" data-id="' + x.id + '">Sil</button></div></div>';
      }).join('') : '<div class="sbBos">Henüz soru yok. Yukarıdaki önerilerden birini seçip cevabını yazın.</div>';
      return '<div class="card"><h2>' + (ed ? 'Soruyu düzenle' : 'Yeni soru ve cevap') + '</h2><p class="sbNot">Müşterilerin sık sorduğu soruları ve cevaplarınızı yazın. Sorbi aynen sizin cevabınızı verir.</p>'
        + (!ed && oner.length ? '<label>Önerilen sorular (tıklayın, cevabını yazın)</label><div class="sbChips" style="margin-bottom:14px">' + oner.map(function (q) { return '<button type="button" class="sbChip" data-a="oner" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') + '</div>' : '')
        + '<form id="sbSF" autocomplete="off"><div class="stack"><div><label for="sSo">Soru</label><input type="text" id="sSo" maxlength="200" required value="' + esc(soruV) + '" placeholder="Örn. Otopark var mı?"></div>'
        + '<div><label for="sCe">Cevap</label><textarea id="sCe" maxlength="1500" required placeholder="Müşteriye verilecek cevabı yazın.">' + esc(ed ? ed.cevap : '') + '</textarea></div>'
        + '<div><label for="sAn">Anahtar kelimeler (isteğe bağlı)</label><input type="text" id="sAn" maxlength="200" value="' + esc(ed ? (ed.anahtar || '') : '') + '" placeholder="Örn. otopark, park yeri, araç"><span class="muted small">Müşteri bu kelimelerden birini yazarsa bu cevap verilir. Boş bırakırsanız Sorbi soru cümlesinden kendisi çıkarır.</span></div>'
        + '<div class="row"><button class="btn pri" type="submit">' + (ed ? 'Güncelle' : 'Ekle') + '</button>' + (ed ? '<button class="btn" type="button" data-a="sssIptal">Vazgeç</button>' : '') + '</div></div></form></div>'
        + '<div class="card"><h2>Yazdığınız sorular (' + S.sss.length + ')</h2>' + liste + '</div>';
    }
    async function sssKaydet() {
      var so = root.querySelector('#sSo').value.trim(), ce = root.querySelector('#sCe').value.trim(), an = root.querySelector('#sAn').value.trim();
      if (!so || !ce) { toast('Soru ve cevabı yazın.'); return; }
      var r;
      if (S.edSss) r = await sb.from('sorbi_sss').update({ soru: so, cevap: ce, anahtar: an || null }).eq('id', S.edSss).eq('uye_id', uid);
      else r = await sb.from('sorbi_sss').insert({ uye_id: uid, soru: so, cevap: ce, anahtar: an || null, siralama: S.sss.length });
      if (r.error) { toast(hataYaz(r.error)); return; }
      var duzen = !!S.edSss; S.edSss = null; S.formSoru = ''; await yukle(); ciz(); toast(duzen ? 'Güncellendi.' : 'Eklendi. Sorbi artık bu soruyu biliyor.');
    }

    /* ---------- 4) fotoğraf ve video ---------- */
    function fotoUrl(yol) { try { return sb.storage.from('sorbi').getPublicUrl(yol).data.publicUrl; } catch (e) { return ''; } }
    function medyaHtml() {
      var f = S.f, id = ytId(f.video_url);
      var g = S.foto.length ? '<div class="sbFoto">' + S.foto.map(function (x) {
        return '<div><img src="' + esc(fotoUrl(x.yol)) + '" alt="" loading="lazy"><div class="fb"><input type="text" data-a="fBas" data-id="' + x.id + '" value="' + esc(x.baslik || '') + '" maxlength="60" placeholder="Başlık (örn. Bahçe)" aria-label="Fotoğraf başlığı"><button class="btn sm bad" type="button" data-a="fSil" data-id="' + x.id + '" aria-label="Fotoğrafı sil">Sil</button></div></div>';
      }).join('') + '</div>' : '<div class="sbBos">Henüz fotoğraf yok.</div>';
      return '<div class="card"><h2>Fotoğraflar (' + S.foto.length + ')</h2><p class="sbNot">' + ((SEK[f.sektor] || {}).gez || 'Mekânın') + ' en güzel fotoğraflarını ekleyin. Müşteri Sorbi\'den "fotoğrafları göster" deyince bunları görür. En çok 40 fotoğraf.</p>'
        + '<div class="sbDrop" id="sbDr"><input type="file" id="sbFi" accept="image/*" multiple hidden><button class="btn pri" type="button" data-a="fSec">Fotoğraf seç</button><p class="small" style="margin:8px 0 0">ya da fotoğrafları buraya sürükleyin. Büyük fotoğraflar otomatik küçültülür.</p><p class="small" id="sbUp" style="margin:6px 0 0"></p></div><div style="margin-top:14px">' + g + '</div></div>'
        + '<div class="card"><h2>Tanıtım videosu</h2><p class="sbNot">Videoyu YouTube\'a <b>"Listelenmeyen"</b> olarak yükleyin, linkini buraya yapıştırın. Video bizim sunucumuzda durmaz, bu yüzden hızlı açılır.</p>'
        + '<form id="sbVF" class="row" style="flex-wrap:nowrap"><input type="url" id="vUrl" style="flex:1;min-width:0" value="' + esc(f.video_url || '') + '" placeholder="https://www.youtube.com/watch?v=..." maxlength="300"><button class="btn pri" type="submit">Kaydet</button></form>'
        + (id ? '<div class="sbYt"><img src="https://img.youtube.com/vi/' + id + '/hqdefault.jpg" alt=""><div><b>Video bağlandı</b><p class="sbNot" style="margin:2px 0 8px">Müşteri "videoyu izle" deyince bu video açılır.</p><button class="btn sm bad" type="button" data-a="vSil">Videoyu kaldır</button></div></div>' : (f.video_url ? '<p class="msg err" style="margin-top:12px">Bu link bir YouTube linkine benzemiyor. Videonun adresini YouTube\'dan kopyalayın.</p>' : '')) + '</div>';
    }
    async function fotoYukle(dosyalar) {
      var d = Array.prototype.slice.call(dosyalar || []).filter(function (x) { return /^image\//.test(x.type); });
      var up = root.querySelector('#sbUp');
      if (!d.length) { toast('Fotoğraf dosyası seçin.'); return; }
      var kalan = 40 - S.foto.length; if (kalan <= 0) { toast('En fazla 40 fotoğraf eklenebilir.'); return; }
      d = d.slice(0, kalan); var ok = 0, hata = null;
      for (var i = 0; i < d.length; i++) {
        if (up) up.textContent = (i + 1) + ' / ' + d.length + ' yükleniyor...';
        try {
          var b = await kucult(d[i], 1600, 0.82), yol = uid + '/' + Date.now() + '-' + rastgele(5) + '.jpg';
          var u = await sb.storage.from('sorbi').upload(yol, b, { contentType: 'image/jpeg', cacheControl: '31536000', upsert: false });
          if (u.error) throw u.error;
          var r = await sb.from('sorbi_foto').insert({ uye_id: uid, yol: yol, baslik: '', siralama: S.foto.length + ok });
          if (r.error) { try { await sb.storage.from('sorbi').remove([yol]); } catch (e) {} throw r.error; }
          ok++;
        } catch (e) { hata = e; }
      }
      await yukle(); ciz();
      if (ok) toast(ok + ' fotoğraf eklendi.'); if (hata) toast(hataYaz(hata));
    }
    async function videoKaydet() {
      var v = root.querySelector('#vUrl').value.trim();
      if (v && !ytId(v)) { toast('Bu bir YouTube linki değil.'); return; }
      var r = await sb.from('sorbi_firma').update({ video_url: v || null, guncelleme: new Date().toISOString() }).eq('uye_id', uid).select().single();
      if (r.error) { toast(hataYaz(r.error)); return; }
      S.f = r.data; ciz(); toast(v ? 'Video kaydedildi.' : 'Video kaldırıldı.');
    }

    /* ---------- 5) paketler ve kampanya ---------- */
    function paketHtml() {
      var f = S.f, dm = f.sektor === 'dugun-mekani', ed = S.edPaket ? S.paket.filter(function (x) { return x.id === S.edPaket; })[0] : null;
      var liste = S.paket.length ? S.paket.map(function (x) {
        return '<div class="sbItem"><div class="ic"><b>' + esc(x.ad) + '</b> <span class="muted">· ' + (x.fiyat != null ? Number(x.fiyat).toLocaleString('tr-TR') + ' ₺ ' + esc(x.birim) : 'fiyat sorunuz') + '</span>' + (x.ozet ? '<p>' + esc(x.ozet) + '</p>' : '') + (x.icerik ? '<p class="small">' + esc(x.icerik) + '</p>' : '') + '</div><div class="ac"><button class="btn sm" type="button" data-a="pkEd" data-id="' + x.id + '">Düzenle</button><button class="btn sm bad" type="button" data-a="pkSil" data-id="' + x.id + '">Sil</button></div></div>';
      }).join('') : '<div class="sbBos">Henüz paket yok.</div>';
      var bs = (SEK[f.sektor] || {}).paketBirim || 'kişi başı';
      var dolu = dm ? '<div class="card"><h2>Dolu tarihler</h2><p class="sbNot">Dolu olduğunuz günleri ekleyin. Müşteri bir tarih sorunca Sorbi "bu tarih dolu" der ve yakın boş günleri önerir.</p><form id="sbDF" class="row" style="flex-wrap:nowrap"><input type="date" id="dTar" required style="flex:1;min-width:0"><button class="btn pri" type="submit">Ekle</button></form><div class="sbChips" style="margin-top:12px">'
        + (S.dolu.length ? S.dolu.map(function (x) { return '<span class="sbChip">' + esc(gunYaz(x.tarih)) + ' <button type="button" class="btn sm" style="padding:0 7px" data-a="dSil" data-id="' + x.id + '" aria-label="Tarihi sil">✕</button></span>'; }).join('') : '<span class="muted small">Henüz dolu tarih eklenmedi.</span>') + '</div></div>' : '';
      return '<div class="card"><h2>' + (ed ? 'Paketi düzenle' : 'Yeni paket') + '</h2><p class="sbNot">Müşteri "fiyatlar" ya da "paketler" deyince bu kartları görür. Fiyat boş bırakılırsa "fiyat için sorunuz" yazar.</p>'
        + '<form id="sbPF" autocomplete="off"><div class="sbF"><div><label for="pAd">Paket adı</label><input type="text" id="pAd" required maxlength="60" value="' + esc(ed ? ed.ad : '') + '" placeholder="Örn. Altın Paket"></div>'
        + '<div class="sbF" style="grid-template-columns:1fr 1fr;gap:10px"><div><label for="pFi">Fiyat (₺)</label><input type="number" id="pFi" min="0" step="1" value="' + (ed && ed.fiyat != null ? esc(ed.fiyat) : '') + '" placeholder="1850"></div><div><label for="pBi">Birim</label><select id="pBi">' + BIRIMLER.map(function (b) { return '<option' + ((ed ? ed.birim : bs) === b ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select></div></div>'
        + '<div class="tam"><label for="pOz">Kısa özet</label><input type="text" id="pOz" maxlength="120" value="' + esc(ed ? (ed.ozet || '') : '') + '" placeholder="Örn. Bahçe + salon, kokteyl, 5 saat"></div>'
        + '<div class="tam"><label for="pIc">Pakette neler var? (her satıra bir madde)</label><textarea id="pIc" maxlength="800" placeholder="Bahçe ve salon birlikte&#10;Kokteyl ikramı&#10;Akşam yemeği menüsü">' + esc(ed ? (ed.icerik || '') : '') + '</textarea></div></div>'
        + '<div class="row" style="margin-top:14px"><button class="btn pri" type="submit">' + (ed ? 'Güncelle' : 'Paketi ekle') + '</button>' + (ed ? '<button class="btn" type="button" data-a="pkIptal">Vazgeç</button>' : '') + '</div></form></div>'
        + '<div class="card"><h2>Paketleriniz (' + S.paket.length + ')</h2>' + liste + '</div>'
        + '<form class="card" id="sbKF"><h2>Fiyat notu ve kampanya</h2><p class="sbNot">Fiyat notu paketlerin altında görünür. Kampanya yazarsanız Sorbi\'nin "Kampanyamızı gör" düğmesi açılır.</p><div class="stack">'
        + '<div><label for="kNo">Fiyat notu</label><input type="text" id="kNo" maxlength="300" value="' + esc(f.fiyat_notu || '') + '" placeholder="Örn. Fiyatlar kişi başı, KDV dahildir."></div>'
        + '<div><label for="kBa">Kampanya başlığı</label><input type="text" id="kBa" maxlength="100" value="' + esc(f.kampanya_baslik || '') + '" placeholder="Örn. Hafta içi düğünlerde %15 indirim"></div>'
        + '<div><label for="kMe">Kampanya açıklaması</label><textarea id="kMe" maxlength="400">' + esc(f.kampanya_metin || '') + '</textarea></div>'
        + '<div class="row"><button class="btn pri" type="submit">Kaydet</button></div></div></form>' + dolu;
    }
    async function paketKaydet() {
      var ad = root.querySelector('#pAd').value.trim(); if (!ad) { toast('Paket adını yazın.'); return; }
      var fi = root.querySelector('#pFi').value.trim();
      var o = { ad: ad, fiyat: fi === '' ? null : Math.max(0, Number(fi) || 0), birim: root.querySelector('#pBi').value, ozet: root.querySelector('#pOz').value.trim() || null, icerik: root.querySelector('#pIc').value.trim() || null };
      var r = S.edPaket ? await sb.from('sorbi_paket').update(o).eq('id', S.edPaket).eq('uye_id', uid) : await sb.from('sorbi_paket').insert(Object.assign({ uye_id: uid, siralama: S.paket.length }, o));
      if (r.error) { toast(hataYaz(r.error)); return; }
      var d = !!S.edPaket; S.edPaket = null; await yukle(); ciz(); toast(d ? 'Paket güncellendi.' : 'Paket eklendi.');
    }
    async function kampanyaKaydet() {
      var u = { fiyat_notu: root.querySelector('#kNo').value.trim() || null, kampanya_baslik: root.querySelector('#kBa').value.trim() || null, kampanya_metin: root.querySelector('#kMe').value.trim() || null, guncelleme: new Date().toISOString() };
      var r = await sb.from('sorbi_firma').update(u).eq('uye_id', uid).select().single();
      if (r.error) { toast(hataYaz(r.error)); return; }
      S.f = r.data; toast('Kaydedildi.'); ciz();
    }
    async function doluEkle() {
      var t = root.querySelector('#dTar').value; if (!t) return;
      var r = await sb.from('sorbi_dolu_tarih').insert({ uye_id: uid, tarih: t });
      if (r.error) { toast(/duplicate|unique/i.test(r.error.message || '') ? 'Bu tarih zaten ekli.' : hataYaz(r.error)); return; }
      await yukle(); ciz();
    }

    /* ---------- 6) gelen talepler ---------- */
    function talepHtml() {
      var L = S.talep.filter(function (t) { return S.filtre === 'hepsi' || (S.filtre === 'yeni' ? t.durum === 'yeni' : t.kaynak === S.filtre); });
      var nL = S.talep.filter(function (t) { return t.kaynak === 'link'; }).length, nT = S.talep.length - nL;
      var chip = function (k, ad, n) { return '<button type="button" class="sbChip" data-a="filtre" data-k="' + k + '"' + (S.filtre === k ? ' style="background:var(--navy);color:#fff;border-color:var(--navy)"' : '') + '>' + ad + ' (' + n + ')</button>'; };
      var satir = L.map(function (t) {
        var wa = telWa(t.tel);
        return '<tr><td>' + esc(tarihYaz(t.olusturma)) + '</td><td><b>' + esc(TUR[t.tur] || t.tur) + '</b><br><span class="muted small">' + (t.kaynak === 'temsilci' ? 'AI Pro temsilcisinden' + (t.temsilci ? ' (' + esc(t.temsilci) + ')' : '') : 'Link üzerinden') + '</span></td>'
          + '<td><b>' + esc(t.ad) + '</b><br><a href="tel:' + esc(String(t.tel).replace(/[^\d+]/g, '')) + '">' + esc(t.tel) + '</a>' + (wa ? ' · <a href="https://wa.me/' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '</td>'
          + '<td>' + esc(t.tarih || '-') + (t.kisi ? '<br><span class="muted small">' + esc(t.kisi) + ' kişi</span>' : '') + '</td><td style="max-width:260px;overflow-wrap:anywhere">' + esc(t.nott || '') + '</td>'
          + '<td><select data-a="tDur" data-id="' + t.id + '" aria-label="Durum" style="padding:6px 8px;font-size:12.5px">' + Object.keys(DURUM).map(function (k) { return '<option value="' + k + '"' + (t.durum === k ? ' selected' : '') + '>' + DURUM[k] + '</option>'; }).join('') + '</select></td>'
          + '<td><button class="btn sm bad" type="button" data-a="tSil" data-id="' + t.id + '">Sil</button></td></tr>';
      }).join('');
      return '<div class="card"><div class="row between"><div><h2>Gelen talepler</h2><p class="sbNot" style="margin:0">Müşterilerin bıraktığı bilgiler yalnızca sizin panelinizde görünür.</p></div><button class="btn" type="button" data-a="csv"' + (S.talep.length ? '' : ' disabled') + '>Excel olarak indir</button></div>'
        + '<div class="sbChips" style="margin:14px 0">' + chip('hepsi', 'Hepsi', S.talep.length) + chip('yeni', 'Yeni', yeniTalep()) + chip('link', 'Link üzerinden', nL) + chip('temsilci', 'AI Pro temsilcisinden', nT) + '</div>'
        + (L.length ? '<div class="tw"><table class="sbTb"><thead><tr><th>Zaman</th><th>Tür</th><th>Müşteri</th><th>İstenen tarih</th><th>Not</th><th>Durum</th><th></th></tr></thead><tbody>' + satir + '</tbody></table></div>' : '<div class="sbBos">Burada gösterilecek talep yok.</div>') + '</div>';
    }
    function csvIndir() {
      var h = ['Zaman', 'Tür', 'Kaynak', 'Temsilci', 'Ad', 'Telefon', 'İstenen tarih', 'Kişi', 'Not', 'Durum'];
      var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
      var satir = S.talep.map(function (t) { return [tarihYaz(t.olusturma), TUR[t.tur] || t.tur, t.kaynak === 'temsilci' ? 'AI Pro temsilcisinden' : 'Link üzerinden', t.temsilci || '', t.ad, t.tel, t.tarih || '', t.kisi || '', t.nott || '', DURUM[t.durum] || t.durum].map(q).join(';'); });
      indir('sorbi-talepler.csv', ['﻿' + h.map(q).join(';') + '\r\n' + satir.join('\r\n')], 'text/csv;charset=utf-8');
    }

    /* ---------- 7) cevaplayamadıklarım ---------- */
    function cevapsizHtml() {
      var L = S.cevapsiz.length ? S.cevapsiz.map(function (x) {
        return '<div class="sbItem" style="flex-direction:column;align-items:stretch"><div class="row between"><b>' + esc(x.soru) + '</b><span class="pill">' + x.adet + ' kez soruldu</span></div><textarea data-cv="' + x.id + '" maxlength="1500" placeholder="Cevabınızı yazın. Sorbi bundan sonra bu soruyu bilir." style="margin-top:8px"></textarea><div class="row" style="margin-top:8px"><button class="btn pri sm" type="button" data-a="cvEkle" data-id="' + x.id + '">Cevabı kaydet</button><button class="btn sm" type="button" data-a="cvYok" data-id="' + x.id + '">Yoksay</button></div></div>';
      }).join('') : '<div class="sbBos">Sorbi\'nin cevaplayamadığı soru yok. Müşteriler bilinmeyen bir şey sorarsa burada görünür.</div>';
      return '<div class="card"><h2>Cevaplayamadıklarım</h2><p class="sbNot">Müşteriler Sorbi\'ye bilmediği bir şey sorduğunda soru buraya düşer. Cevabı yazın, "Sık sorulan sorular" listenize eklensin.</p>' + L + '</div>';
    }
    async function cevapla(id) {
      var x = S.cevapsiz.filter(function (z) { return String(z.id) === String(id); })[0]; if (!x) return;
      var ta = root.querySelector('[data-cv="' + id + '"]'), ce = ta ? ta.value.trim() : ''; if (!ce) { toast('Önce cevabı yazın.'); return; }
      var a = await sb.from('sorbi_sss').insert({ uye_id: uid, soru: x.soru, cevap: ce, siralama: S.sss.length });
      if (a.error) { toast(hataYaz(a.error)); return; }
      var b = await sb.from('sorbi_cevapsiz').update({ durum: 'cevaplandi' }).eq('id', x.id).eq('uye_id', uid);
      if (b.error) { toast(hataYaz(b.error)); return; }
      await yukle(); ciz(); toast('Kaydedildi. Sorbi artık bu soruyu biliyor.');
    }

    /* ---------- olaylar ---------- */
    root.onclick = async function (e) {
      var t = e.target.closest('[data-t]'); if (t && !t.dataset.a) { ac(t.dataset.t); return; }
      var s = e.target.closest('#kSek button'); if (s) { root.querySelectorAll('#kSek button').forEach(function (b) { b.classList.toggle('on', b === s); }); return; }
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.dataset.a, id = b.dataset.id;
      try {
        if (a === 'kur') await kur();
        else if (a === 'kopyala') { var i = root.querySelector('#sbLk'); kopyala(i.value, function () { toast('Link kopyalandı.'); }); }
        else if (a === 'qrindir') { var u = qrPng(link(), 900); if (!u) { toast('QR kod oluşturulamadı.'); return; } var an = document.createElement('a'); an.href = u; an.download = 'sorbi-qr-' + S.f.slug + '.png'; document.body.appendChild(an); an.click(); an.remove(); }
        else if (a === 'oner') { S.formSoru = b.dataset.q; S.edSss = null; ciz(); var ce = root.querySelector('#sCe'); if (ce) ce.focus(); }
        else if (a === 'sssEd') { S.edSss = Number(id); ciz(); window.scrollTo(0, 0); }
        else if (a === 'sssIptal') { S.edSss = null; ciz(); }
        else if (a === 'sssSil') { if (!confirm('Bu soru silinsin mi?')) return; var r1 = await sb.from('sorbi_sss').delete().eq('id', id).eq('uye_id', uid); if (r1.error) { toast(hataYaz(r1.error)); return; } await yukle(); ciz(); }
        else if (a === 'fSec') root.querySelector('#sbFi').click();
        else if (a === 'fSil') { if (!confirm('Bu fotoğraf silinsin mi?')) return; var ft = S.foto.filter(function (z) { return String(z.id) === String(id); })[0]; var r2 = await sb.from('sorbi_foto').delete().eq('id', id).eq('uye_id', uid); if (r2.error) { toast(hataYaz(r2.error)); return; } if (ft) { try { await sb.storage.from('sorbi').remove([ft.yol]); } catch (x) {} } await yukle(); ciz(); }
        else if (a === 'vSil') { root.querySelector('#vUrl').value = ''; await videoKaydet(); }
        else if (a === 'pkEd') { S.edPaket = Number(id); ciz(); window.scrollTo(0, 0); }
        else if (a === 'pkIptal') { S.edPaket = null; ciz(); }
        else if (a === 'pkSil') { if (!confirm('Bu paket silinsin mi?')) return; var r3 = await sb.from('sorbi_paket').delete().eq('id', id).eq('uye_id', uid); if (r3.error) { toast(hataYaz(r3.error)); return; } await yukle(); ciz(); }
        else if (a === 'dSil') { var r4 = await sb.from('sorbi_dolu_tarih').delete().eq('id', id).eq('uye_id', uid); if (r4.error) { toast(hataYaz(r4.error)); return; } await yukle(); ciz(); }
        else if (a === 'filtre') { S.filtre = b.dataset.k; ciz(); }
        else if (a === 'tSil') { if (!confirm('Bu talep silinsin mi?')) return; var r5 = await sb.from('sorbi_talep').delete().eq('id', id).eq('uye_id', uid); if (r5.error) { toast(hataYaz(r5.error)); return; } await yukle(); ciz(); }
        else if (a === 'csv') csvIndir();
        else if (a === 'cvEkle') await cevapla(id);
        else if (a === 'cvYok') { var r6 = await sb.from('sorbi_cevapsiz').update({ durum: 'yoksayildi' }).eq('id', id).eq('uye_id', uid); if (r6.error) { toast(hataYaz(r6.error)); return; } await yukle(); ciz(); }
      } catch (err) { toast(hataYaz(err)); }
    };
    root.onsubmit = async function (e) {
      e.preventDefault(); var id = e.target.id;
      try {
        if (id === 'sbFB') await bilgiKaydet(); else if (id === 'sbSF') await sssKaydet(); else if (id === 'sbVF') await videoKaydet();
        else if (id === 'sbPF') await paketKaydet(); else if (id === 'sbKF') await kampanyaKaydet(); else if (id === 'sbDF') await doluEkle();
      } catch (err) { toast(hataYaz(err)); }
    };
    root.onchange = async function (e) {
      var t = e.target;
      try {
        if (t.id === 'sbFi') { await fotoYukle(t.files); t.value = ''; }
        else if (t.id === 'sbAkt') { var r = await sb.from('sorbi_firma').update({ aktif: t.checked }).eq('uye_id', uid).select().single(); if (r.error) { toast(hataYaz(r.error)); t.checked = !t.checked; return; } S.f = r.data; toast(t.checked ? 'Asistan açıldı.' : 'Asistan kapatıldı.'); }
        else if (t.dataset && t.dataset.a === 'fBas') { var r2 = await sb.from('sorbi_foto').update({ baslik: t.value.trim() }).eq('id', t.dataset.id).eq('uye_id', uid); if (r2.error) toast(hataYaz(r2.error)); else toast('Başlık kaydedildi.'); }
        else if (t.dataset && t.dataset.a === 'tDur') { var r3 = await sb.from('sorbi_talep').update({ durum: t.value }).eq('id', t.dataset.id).eq('uye_id', uid); if (r3.error) { toast(hataYaz(r3.error)); return; } await yukle(); var y = S.talep.filter(function (z) { return String(z.id) === String(t.dataset.id); })[0]; ciz(); }
      } catch (err) { toast(hataYaz(err)); }
    };
    root.ondragover = function (e) { var d = e.target.closest('#sbDr'); if (d) { e.preventDefault(); d.classList.add('on'); } };
    root.ondragleave = function (e) { var d = e.target.closest('#sbDr'); if (d) d.classList.remove('on'); };
    root.ondrop = function (e) { var d = e.target.closest('#sbDr'); if (!d) return; e.preventDefault(); d.classList.remove('on'); fotoYukle(e.dataTransfer.files); };

    try { await yukle(); } catch (err) {
      root.innerHTML = '<div class="sbW"><div class="head"><h1>Asistan Sorbi</h1></div><div class="msg err">Bilgiler yüklenemedi: ' + esc(hataYaz(err)) + '</div></div>'; return;
    }
    ciz();
  }

  /* =====================================================================
     YÖNETİM ÖZETİ (yalnızca yönetici)
     ===================================================================== */
  async function renderAdmin(root, ctx) {
    stilEkle();
    var sb = ctx.sb, toast = ctx.toast || function () {}, hataYaz = ctx.hata || function (e) { return (e && e.message) || String(e); };
    root.innerHTML = '<div class="sbW"><div class="head"><h1>Asistan Sorbi</h1><p class="muted">Ticari Tam Paket firmalarının Sorbi durumu. Kim ne kadar doldurmuş, kaç talep gelmiş.</p></div><p class="muted">Yükleniyor...</p></div>';
    var r = await sb.rpc('sorbi_yonetim_ozet');
    if (r.error) { root.innerHTML = '<div class="sbW"><div class="head"><h1>Asistan Sorbi</h1></div><div class="msg err">' + esc(hataYaz(r.error)) + '</div></div>'; return; }
    var L = r.data || [], ad = (ctx.P && (ctx.P.yetkili || ctx.P.firma_adi)) || 'AI Pro';
    var satir = L.map(function (x, i) {
      var f = x.firma, p = f ? yuzde(f, x) : 0, l = f ? pasteLink(f.slug) : '';
      return '<tr><td><b>' + esc(x.firma_adi) + '</b><br><span class="muted small">' + esc(x.eposta || '') + '</span></td>'
        + '<td style="min-width:140px">' + (f ? '<b>%' + p + '</b>' + (f.aktif ? '' : ' <span class="pill warn">Kapalı</span>') + '<div class="sbPg' + (p >= HAZIR_ESIK ? ' ok' : '') + '"><i style="width:' + p + '%"></i></div>' : '<span class="pill warn">Hiç başlamamış</span>') + '</td>'
        + '<td>' + (x.sss || 0) + ' soru · ' + (x.foto || 0) + ' foto · ' + (x.paket || 0) + ' paket</td><td>' + (x.talep_yeni ? '<span class="sbRz" style="background:#ff5a36;color:#fff;border-radius:99px;padding:2px 8px;font-weight:800;font-size:12px">' + x.talep_yeni + ' yeni</span> ' : '') + (x.talep || 0) + ' toplam</td><td>' + (x.cevapsiz || 0) + '</td>'
        + '<td>' + (f ? '<a class="btn sm" href="' + esc(l) + '" target="_blank" rel="noopener">Aç</a> <button class="btn sm" type="button" data-k="' + i + '" data-a="lk">Linki kopyala</button> <button class="btn sm" type="button" data-k="' + i + '" data-a="tm">Temsilci linki</button>' : '') + '</td></tr>';
    }).join('');
    root.innerHTML = '<div class="sbW"><div class="head"><h1>Asistan Sorbi</h1><p class="muted">Ticari Tam Paket firmalarının Sorbi durumu. Kim ne kadar doldurmuş, kaç talep gelmiş.</p></div>'
      + '<div class="card" style="margin-bottom:16px"><div class="row between"><div><h2>Kendi demo asistanın</h2><p class="sbNot" style="margin:0">Firmalara göstermek için kendi Sorbi\'ni burada kurup düzenleyebilirsin.</p></div><button class="btn pri" type="button" data-a="kendi">Kendi asistanımı aç</button></div></div>'
      + '<div class="card"><h2>Firmalar (' + L.length + ')</h2>' + (L.length ? '<div class="tw"><table class="sbTb"><thead><tr><th>Firma</th><th>Doluluk</th><th>İçerik</th><th>Talep</th><th>Cevapsız</th><th></th></tr></thead><tbody>' + satir + '</tbody></table></div>' : '<div class="sbBos">Henüz Ticari Tam Paketli firma yok.</div>') + '</div></div>';
    root.onclick = function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'kendi') { render(root, ctx); return; }
      var x = L[Number(b.dataset.k)]; if (!x || !x.firma) return;
      var l = pasteLink(x.firma.slug); if (b.dataset.a === 'tm') l += '&k=temsilci&t=' + encodeURIComponent(ad);
      kopyala(l, function () { toast('Link kopyalandı.'); });
    };
  }

  /* =====================================================================
     HATIRLATMA: rozet + "Sorbi sizden bilgi bekliyor" kartı
     ===================================================================== */
  var HK = 'aipro_sorbi_ert', hatTimer = null, sonOzet = null;
  function hatBekle() { try { return Number(localStorage.getItem(HK) || 0); } catch (e) { return 0; } }
  function hatErtele(saat) { try { localStorage.setItem(HK, String(Date.now() + saat * 3600e3)); } catch (e) {} }
  function rozetYaz(o) {
    var b = document.querySelector('#nav [data-v="sorbi"]'); if (!b || !o) return;
    var e = b.querySelector('.nYeni'), n = Number((o.talep_yeni || 0)) + 0;
    if (n > 0) { if (!e) { e = document.createElement('span'); e.className = 'nYeni'; b.appendChild(e); } e.textContent = n; }
    else if (e) e.remove();
  }
  function ozetYuzde(o) { return o && o.firma ? yuzde(o.firma, o) : 0; }
  function hatirlatKart(ctx, o) {
    if (document.querySelector('.sbHatir')) return;
    var p = ozetYuzde(o), mesajlar = [
      ['Sorbi sizden bilgi bekliyor', 'Bilgilerim %' + p + ' hazır. Müşterilerinize şu an tam cevap veremiyorum.'],
      ['Sorbi müşterilerinize cevap veremiyor', 'Sık sorulan sorularınızı yazarsanız müşterilerinize ben cevap veririm.'],
      ['Sorbi hâlâ hazır değil', 'Fotoğraflarınızı, paketlerinizi ve telefonunuzu ekleyin, müşterilerinizi ben karşılayayım.']
    ], i = Number(sessionStorage.getItem('aipro_sorbi_i') || 0) % mesajlar.length, m = mesajlar[i];
    if (!o.firma) m = ['Sorbi henüz kurulmadı', 'Asistan Sorbi paketinize dahil. Birkaç dakikada kurup müşterilerinizi karşılatabilirsiniz.'];
    else if (o.cevapsiz > 0 && i === 1) m = ['Sorbi ' + o.cevapsiz + ' soruyu cevaplayamadı', 'Cevabını yazarsanız Sorbi bir dahaki sefere bilir.'];
    try { sessionStorage.setItem('aipro_sorbi_i', String(i + 1)); } catch (e) {}
    var d = document.createElement('div'); d.className = 'sbHatir'; d.setAttribute('role', 'status');
    d.innerHTML = '<img src="img/sorbi-yuz.jpg" alt=""><div><b>' + esc(m[0]) + '</b><p>' + esc(m[1]) + '</p><div class="sbHb"><button class="btn pri sm" type="button" data-h="git">Şimdi doldur</button><button class="btn sm" type="button" data-h="sonra">Sonra hatırlat</button></div></div>';
    d.onclick = function (e) {
      var b = e.target.closest('[data-h]'); if (!b) return; d.remove();
      if (b.dataset.h === 'git') { hatErtele(1); ctx.go('sorbi'); } else hatErtele(4);
    };
    document.body.appendChild(d);
  }
  async function hatKontrol(ctx) {
    try {
      var r = await ctx.sb.rpc('sorbi_ozet'); if (r.error || !r.data || !r.data.hak) return;
      var o = r.data; sonOzet = o; rozetYaz(o);
      var gorunum = document.querySelector('.sbW'), yeni = Number(o.talep_yeni || 0);
      if (yeni > 0 && !gorunum && !sessionStorage.getItem('aipro_sorbi_t' + yeni)) { try { sessionStorage.setItem('aipro_sorbi_t' + yeni, '1'); } catch (e) {} if (ctx.toast) ctx.toast('Asistan Sorbi\'ye ' + yeni + ' yeni talep geldi.'); }
      if (ozetYuzde(o) < HAZIR_ESIK && !gorunum && Date.now() > hatBekle()) hatirlatKart(ctx, o);
    } catch (e) {}
  }
  function baslat(ctx) {
    if (hatTimer) clearInterval(hatTimer);
    setTimeout(function () { hatKontrol(ctx); }, 3500);
    hatTimer = setInterval(function () { hatKontrol(ctx); }, 10 * 60 * 1000);
    window.addEventListener('sorbi-degisti', function (e) {
      var d = e.detail || {}; rozetYaz({ talep_yeni: d.yeni });
      if (d.yuzde >= HAZIR_ESIK) { var k = document.querySelector('.sbHatir'); if (k) k.remove(); }
    });
  }

  window.Sorbi = { render: render, renderAdmin: renderAdmin, baslat: baslat, yuzde: yuzde, kontrol: kontrol, otoAnahtar: otoAnahtar, ytId: ytId, telWa: telWa };
})();
