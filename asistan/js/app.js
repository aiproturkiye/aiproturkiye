(function () {
  var F = window.FIRMA, C = window.ASISTAN_CONFIG || {};
  var SEK = (window.SEKTORLER || {})[F.sektor] || window.SEKTORLER["dugun-mekani"];
  var $ = function (id) { return document.getElementById(id); };
  var akis = $("akis"), soru = $("soru"), tel = $("telefon");
  var qs = new URLSearchParams(location.search);
  var kaynak = qs.get("k") === "temsilci" ? "temsilci" : "link";
  var temsilci = qs.get("t") || "";
  var gecmis = [];

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function ikon(ad, boy) { return '<svg viewBox="0 0 24 24" width="' + (boy || 19) + '" height="' + (boy || 19) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + window.IKONLAR[ad] + "</svg>"; }

  /* ---------- firma bilgisi ---------- */
  document.title = F.ad + " · AI Pro Asistan";
  $("firmaAd").textContent = F.ad; $("firmaSlogan").textContent = F.slogan;
  $("bAdres").textContent = F.adres || "—"; $("bSaat").textContent = F.saatler || "—"; $("bTel").textContent = F.tel || F.randevuTel || "—";
  $("firmaPill").textContent = F.ad;
  $("selam").textContent = F.karsilama;
  $("evIkon").innerHTML = window.IKONLAR.ev;
  $("mikIkon").innerHTML = window.IKONLAR.mikrofon;
  $("gonIkon").innerHTML = window.IKONLAR.gonder;

  /* ---------- ekran modları (telefonda: ana ekran / sohbet; masaüstünde ikisi birlikte) ---------- */
  function modSohbet() { tel.dataset.mod = "sohbet"; setTimeout(kaydir, 30); }
  function modAna() { tel.dataset.mod = "ana"; }
  $("anaDon").addEventListener("click", function (e) { e.stopPropagation(); modAna(); });

  /* ---------- Sorbi sahnesi: selam, düşünme ve işlem videoları ---------- */
  var V = { selam: $("v-selam"), dusun: $("v-dusun"), islem: $("v-islem") }, BEKLE = $("v-bekle");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dokundu = false, konusuyor = false, selamlandi = false, aktifAd = "selam", dusunT0 = 0;
  var ETKI = ["pointerup", "click", "keydown", "touchend"];
  ETKI.forEach(function (o) { window.addEventListener(o, function () { dokundu = true; }, { capture: true, passive: true }); });

  function sahne(ad, ses, dongu) {
    aktifAd = ad; BEKLE.classList.remove("aktif");
    Object.keys(V).forEach(function (k) {
      if (k !== ad) { try { V[k].pause(); } catch (e) {} }
      V[k].classList.toggle("aktif", k === ad);
    });
    var v = V[ad];
    v.loop = !!dongu; v.muted = !ses;
    try { v.currentTime = 0; } catch (e) {}
    var p = v.play();
    return (p && p.then) ? p : Promise.resolve();
  }
  /* bekleme hali: Sorbi sakin duruşta durur (selam videosunun son karesi), tekrar tekrar selam vermez */
  function bosta() {
    konusuyor = false; aktifAd = "bekle";
    Object.keys(V).forEach(function (k) { try { V[k].pause(); } catch (e) {} V[k].classList.remove("aktif"); });
    BEKLE.classList.add("aktif");
  }
  V.selam.addEventListener("ended", function () { if (aktifAd === "selam") bosta(); });
  V.islem.addEventListener("ended", function () { if (aktifAd === "islem") bosta(); });

  function selamVer() {
    konusuyor = true;
    return sahne("selam", true, false).catch(function (e) { bosta(); throw e; });
  }
  /* Açılır açılmaz konuşmayı dener. Tarayıcı izin vermezse sessiz el sallar,
     ekrana ilk dokunuş / tıklama / tuşta selamı başlatır. */
  function ilkEtkilesim() {
    ETKI.forEach(function (o) { window.removeEventListener(o, ilkEtkilesim, true); });
    if (!selamlandi) { selamlandi = true; selamVer().catch(function () {}); }
  }
  function beklemeyeAl() {
    bosta();
    ETKI.forEach(function (o) { window.addEventListener(o, ilkEtkilesim, true); });
  }
  function otomatikSelam() {
    if (reduce) return;
    selamVer().then(function () {
      selamlandi = true;
      setTimeout(function () { if (V.selam.paused && !V.selam.ended && konusuyor) { selamlandi = false; beklemeyeAl(); } }, 900);
    }).catch(beklemeyeAl);
  }
  if (V.selam.readyState >= 2) otomatikSelam();
  else V.selam.addEventListener("loadeddata", function () { if (!selamlandi && !konusuyor) otomatikSelam(); }, { once: true });

  /* düşünme: cevap hazırlanırken Sorbi düşünür (en az birkaç saniye, sesi duyulsun) */
  function dusunBasla() {
    dusunT0 = Date.now();
    if (konusuyor && aktifAd === "selam") return; /* selam sürerken kesme */
    sahne("dusun", dokundu, true).catch(function () { sahne("dusun", false, true).catch(function () {}); });
  }
  function dusunBitir(en, fn) {
    var kalan = Math.max(0, en - (Date.now() - dusunT0));
    setTimeout(function () { if (aktifAd === "dusun") bosta(); fn(); }, kalan);
  }
  /* bir yere dokununca kısa düşünme, sonra işlem */
  function kisaDusun(fn, ms) { dusunBasla(); dusunBitir(ms || 1200, fn); }
  /* talep gönderilince: "işlemlerinizi yerine getiriyorum" videosu */
  function islemVideosu() { konusuyor = false; sahne("islem", dokundu, false).catch(function () { sahne("islem", false, false).catch(function () {}); }); }

  /* ---------- sohbet yardımcıları ---------- */
  function kaydir() { akis.scrollTop = akis.scrollHeight; }
  function balon(metin, kim) {
    var d = el("div", "m " + kim, metin);
    akis.appendChild(d); kaydir(); return d;
  }
  function bildir(m) {
    var b = $("bildir"); b.textContent = m; b.hidden = false;
    clearTimeout(bildir.t); bildir.t = setTimeout(function () { b.hidden = true; }, 3500);
  }

  function kartPaket(p) {
    var k = el("div", "kart");
    if (p.img) { var im = el("img"); im.src = p.img; im.alt = ""; im.loading = "lazy"; k.appendChild(im); }
    var ic = el("div", "ic"); ic.appendChild(el("h3", "", p.ad));
    var fy;
    if (p.fiyat == null) fy = el("div", "fy", "Fiyat için sorunuz");
    else { fy = el("div", "fy", Motor.para(p.fiyat) + " "); fy.appendChild(el("small", "", p.birim || "kişi başı")); }
    ic.appendChild(fy);
    if (p.ozet) ic.appendChild(el("div", "oz", p.ozet));
    var ul = el("ul"); (p.icerik || []).forEach(function (x) { ul.appendChild(el("li", "", x)); }); ic.appendChild(ul);
    k.appendChild(ic); return k;
  }
  function kartMenu(m) {
    var k = el("div", "kart"), im = el("img"); im.src = m.img; im.alt = ""; im.loading = "lazy"; k.appendChild(im);
    var ic = el("div", "ic"); ic.appendChild(el("h3", "", m.ad));
    var ul = el("ul"); m.ogeler.forEach(function (x) { ul.appendChild(el("li", "", x)); }); ic.appendChild(ul);
    k.appendChild(ic); return k;
  }
  function galeri(liste) {
    var g = el("div", "galeri");
    liste.forEach(function (x) {
      var b = el("button"); b.type = "button";
      var im = el("img"); im.src = x.img; im.alt = x.ad; b.appendChild(im); b.appendChild(el("span", "", x.ad));
      b.addEventListener("click", function () { $("fImg").src = x.img; $("foto").hidden = false; });
      g.appendChild(b);
    });
    return g;
  }
  function aksiyonlar(liste) {
    var a = el("div", "aksiyon");
    liste.forEach(function (x, i) {
      var b = el(x.href ? "a" : "button", "btn" + (i ? " ikinci" : ""), x.label);
      if (x.href) { b.href = x.href; b.target = "_blank"; b.rel = "noopener"; }
      else { b.type = "button"; b.addEventListener("click", function () { kisaDusun(function () { talepAc(x.tur); }); }); }
      a.appendChild(b);
    });
    return a;
  }
  function ytId(u) {
    var m = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }
  function gezCevap() {
    var id = ytId(F.video);
    if (!id) {
      balon("Tanıtım videosu henüz eklenmemiş. Yerinde görmek için randevu bırakabilirsiniz.", "b");
      var ek = el("div", "ek"); ek.appendChild(aksiyonlar([{ label: "Randevu talebi bırak", tur: "randevu" }]));
      akis.appendChild(ek); kaydir(); return;
    }
    var ek2 = el("div", "ek"), v = el("div", "video"), f = el("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&playsinline=1";
    f.setAttribute("allow", "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen");
    f.setAttribute("allowfullscreen", ""); f.loading = "lazy";
    v.appendChild(f); ek2.appendChild(v);
    ek2.appendChild(aksiyonlar([{ label: "Randevu talebi bırak", tur: "randevu" }]));
    balon("Buyurun, tanıtım videomuz:", "b"); akis.appendChild(ek2); kaydir();
  }
  function sssListe() {
    var l = F.sss || [];
    if (!l.length) { balon("Henüz hazır soru yok. Sorunuzu yazabilirsiniz.", "b"); return; }
    balon("Sık sorulan sorular. Birine dokunun:", "b");
    var ek = el("div", "ek"), w = el("div", "sorular");
    l.forEach(function (x) {
      var b = el("button", "", x.q); b.type = "button";
      b.addEventListener("click", function () { balon(x.q, "k"); kisaDusun(function () { balon(x.c, "b"); }); });
      w.appendChild(b);
    });
    ek.appendChild(w); akis.appendChild(ek); kaydir();
  }
  function hakkindaCevap() {
    var t = F.ad + (F.slogan ? "\n" + F.slogan : "");
    if (F.hakkimizda) t += "\n\n" + F.hakkimizda;
    var b = [];
    if (F.adres) b.push("Adres: " + F.adres);
    if (F.saatler) b.push("Çalışma saatleri: " + F.saatler);
    if (F.tel) b.push("Telefon: " + F.tel);
    if (F.randevuTel && F.randevuTel !== F.tel) b.push("Randevu telefonu: " + F.randevuTel);
    if (b.length) t += "\n\n" + b.join("\n");
    var ak = [];
    if (F.waHref) ak.push({ label: "WhatsApp'tan yaz", href: F.waHref });
    if (F.haritaLink) ak.push({ label: "Haritada aç", href: F.haritaLink });
    ak.push({ label: "Görüşme talebi bırak", tur: "gorusme" });
    botCevap({ text: t, actions: ak });
  }

  function botCevap(r) {
    if (r.gez) { gezCevap(); return; }
    balon(r.text, "b");
    if (r.cards || r.actions) {
      var ek = el("div", "ek");
      if (r.cards) {
        if (r.cards[0].tip === "galeri") ek.appendChild(galeri(r.cards[0].g));
        else {
          var w = el("div", "kartlar");
          r.cards.forEach(function (c) { w.appendChild(c.tip === "paket" ? kartPaket(c.p) : kartMenu(c.m)); });
          ek.appendChild(w);
        }
      }
      if (r.actions) ek.appendChild(aksiyonlar(r.actions));
      akis.appendChild(ek); kaydir();
    }
    if (r.bilinmeyen) soruKaydet(gecmis[gecmis.length - 1]);
  }

  /* yazıyor… göstergesi + Sorbi düşünme videosu */
  function yaziyor(bitince, en) {
    var y = el("div", "m b yaz"); y.appendChild(el("i")); y.appendChild(el("i")); y.appendChild(el("i"));
    akis.appendChild(y); kaydir();
    dusunBasla();
    dusunBitir(en || 3000, function () { y.remove(); bitince(); });
  }

  function sor(metin) {
    metin = (metin || "").trim(); if (!metin) return;
    modSohbet();
    balon(metin, "k"); gecmis.push(metin); soru.value = "";
    if (C.API_URL) {
      var y = el("div", "m b yaz"); y.appendChild(el("i")); y.appendChild(el("i")); y.appendChild(el("i")); akis.appendChild(y); kaydir();
      dusunBasla();
      var son = function (r) { dusunBitir(3000, function () { y.remove(); botCevap(r); }); };
      fetch(C.API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ firma: F.slug, soru: metin, gecmis: gecmis.slice(-6) }) })
        .then(function (r) { return r.json(); })
        .then(function (j) { son({ text: j.text || "Şu an cevap veremiyorum.", bilinmeyen: !!j.bilinmeyen, actions: j.bilinmeyen ? [{ label: "Yetkiliye ilet", tur: "soru" }] : null }); })
        .catch(function () { son(Motor.cevapla(metin)); });
    } else yaziyor(function () { botCevap(Motor.cevapla(metin)); }, 3000);
  }
  $("form").addEventListener("submit", function (e) { e.preventDefault(); sor(soru.value); });

  /* ---------- sektöre göre düğmeler ---------- */
  function dugmeAd(d) {
    if (d.ad.charAt(0) === "@") return SEK[d.ad.slice(1)];
    return d.ad;
  }
  function dugmeEylem(id) {
    var D = window.DUGMELER[id];
    if (id === "randevu" || id === "gorusme" || id === "goruntulu" || id === "teklif" || id === "talep") { kisaDusun(function () { talepAc(id); }); return; }
    modSohbet();
    var etiket = dugmeAd(D);
    balon(etiket, "k");
    if (id === "tarih") { yaziyor(function () { balon("Hangi tarihi düşünüyorsunuz? Örneğin “19 Haziran 2027” yazabilirsiniz.", "b"); soru.focus(); }, 1500); return; }
    yaziyor(function () {
      if (id === "gez") gezCevap();
      else if (id === "goster") botCevap((F.galeri && F.galeri.length) ? { text: F.galeriBaslik, cards: [{ tip: "galeri", g: F.galeri }], actions: [{ label: "Randevu talebi bırak", tur: "randevu" }] } : { text: "Fotoğraflar henüz eklenmemiş. Yerinde görmek için randevu talebi bırakabilirsiniz.", actions: [{ label: "Randevu talebi bırak", tur: "randevu" }] });
      else if (id === "paket") botCevap((F.paketler && F.paketler.length) ? { text: (F.paketBaslik + " " + (F.fiyatNotu || "")).trim(), cards: F.paketler.map(function (p) { return { tip: "paket", p: p }; }), actions: [{ label: "Teklif iste", tur: "teklif" }] } : { text: "Fiyat bilgisi henüz eklenmemiş. İsterseniz size özel teklif için bilgilerinizi bırakın.", actions: [{ label: "Teklif iste", tur: "teklif" }] });
      else if (id === "kampanya") botCevap(F.kampanya ? { text: F.kampanya.baslik + ". " + F.kampanya.metin, actions: [{ label: "Randevu talebi bırak", tur: "randevu" }] } : { text: "Şu an aktif bir kampanya görünmüyor. Güncel fırsatlar için yetkilimize sorabilirsiniz.", actions: [{ label: "Görüşme talebi bırak", tur: "gorusme" }] });
      else if (id === "sss") sssListe();
      else if (id === "hakkinda") hakkindaCevap();
    }, 1500);
  }
  var grid = $("grid"), hizli = $("hizli");
  SEK.butonlar.forEach(function (id) {
    var D = window.DUGMELER[id]; if (!D) return;
    if (id === "tarih" && !F.tarihSorgu) return;
    var b = el("button", "dg" + (D.vurgu ? " vurgu" : "") + (D.sicak ? " sicak" : "") + (D.mobil ? " mobil" : "")); b.type = "button";
    var ik = el("span", "ik"); ik.innerHTML = ikon(D.ikon); b.appendChild(ik);
    b.appendChild(el("span", "", dugmeAd(D)));
    b.addEventListener("click", function () { dugmeEylem(id); });
    grid.appendChild(b);
    if (["gorusme", "goruntulu", "talep", "teklif"].indexOf(id) < 0) {
      var c = el("button", "chip", D.kisa); c.type = "button";
      c.addEventListener("click", function () { dugmeEylem(id); });
      hizli.appendChild(c);
    }
  });

  /* ---------- kayıtlar (demo: tarayıcı belleği; canlıda veritabanı) ---------- */
  function oku(k) { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch (e) { return []; } }
  function yaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function soruKaydet(s) { if (window.ASIST_API) window.ASIST_API.cevapsiz(s); }

  /* ---------- talep formu ---------- */
  var tur = "randevu";
  var FORM = {
    randevu:   { baslik: "Randevu talebi", tarih: "Size uygun gün ve saat", kisi: true, not: "Notunuz", tamam: "Randevu talebiniz yetkiliye iletildi. En kısa sürede sizi arayacaklar." },
    gorusme:   { baslik: "Görüşme talebi", bilgi: "Yetkili sizi telefonla arar.", tarih: "Size uygun gün ve saat", not: "Notunuz", tamam: "Görüşme talebiniz iletildi. Yetkili sizi arayacak." },
    goruntulu: { baslik: "Görüntülü konuşma talebi", bilgi: "Bilgilerinizi bırakın, yetkili uygun olduğunuz saatte sizi görüntülü arasın.", tarih: "Size uygun gün ve saat", not: "Notunuz", tamam: "Görüntülü konuşma talebiniz iletildi. Yetkili size uygun saatte sizi arayacak." },
    teklif:    { baslik: "Fiyat teklifi iste", tarih: "Düğün tarihiniz", kisi: true, not: "Neleri istediğinizi yazın", tamam: "Teklif talebiniz iletildi. Yetkili isteğinize göre teklifi hazırlayıp sizi arayacak." },
    talep:     { baslik: "Talep yaz", not: "Talebiniz", zorunluNot: true, tamam: "Talebiniz yetkiliye iletildi. En kısa sürede size dönüş yapılacak." },
    soru:      { baslik: "Yetkiliye ilet", not: "Sorunuz", zorunluNot: true, tamam: "Sorunuz yetkiliye iletildi. Yetkili cevabıyla size dönüş yapacak." }
  };
  function talepAc(t) {
    tur = t; var f = FORM[t];
    $("tBaslik").textContent = f.baslik;
    $("tBilgi").textContent = f.bilgi || ""; $("tBilgi").hidden = !f.bilgi;
    $("tIki").hidden = !f.tarih;
    $("tTarihEt").textContent = f.tarih || "";
    var kisiGoster = !!(f.kisi && F.kisiSor);
    $("tKisiSatir").hidden = !kisiGoster; $("tIki").classList.toggle("tek", !kisiGoster);
    $("tNotEt").textContent = f.not;
    $("tNot").value = t === "soru" ? (gecmis[gecmis.length - 1] || "") : "";
    $("tNot").placeholder = f.zorunluNot ? "" : "İsteğe bağlı";
    $("tHata").hidden = true;
    $("perde").hidden = false; setTimeout(function () { $("tAd").focus(); }, 60);
  }
  function talepKapat() { $("perde").hidden = true; }
  $("tKapat").addEventListener("click", talepKapat);
  $("perde").addEventListener("click", function (e) { if (e.target === $("perde")) talepKapat(); });
  $("fKapat").addEventListener("click", function () { $("foto").hidden = true; });
  $("foto").addEventListener("click", function (e) { if (e.target === $("foto")) $("foto").hidden = true; });

  $("tform").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = FORM[tur], ad = $("tAd").value.trim(), tl = $("tTel").value.replace(/\s+/g, ""), h = $("tHata");
    function hata(m) { h.textContent = m; h.hidden = false; }
    if (ad.length < 3) return hata("Lütfen adınızı yazın.");
    if (!/^(\+?90|0)?5\d{9}$/.test(tl) && !/^(\+?90|0)?[2-4]\d{9}$/.test(tl)) return hata("Telefon numarasını kontrol edin.");
    if (f.zorunluNot && $("tNot").value.trim().length < 5) return hata("Lütfen talebinizi birkaç kelimeyle yazın.");
    if (!$("tOnay").checked) return hata("Devam etmek için onay kutusunu işaretleyin.");
    var dugme = e.target.querySelector("button[type=submit]"); if (dugme) dugme.disabled = true;
    var veri = { tur: tur, kaynak: kaynak, temsilci: temsilci, ad: ad, tel: $("tTel").value.trim(), tarih: f.tarih ? $("tTarih").value.trim() : "", kisi: (f.kisi && F.kisiSor) ? $("tKisi").value.trim() : "", not: $("tNot").value.trim() };
    window.ASIST_API.talep(veri).then(function () {
      if (dugme) dugme.disabled = false;
      ["tAd", "tTel", "tTarih", "tKisi", "tNot"].forEach(function (i) { $(i).value = ""; }); $("tOnay").checked = false;
      talepKapat(); modSohbet();
      balon("Teşekkürler " + ad.split(" ")[0] + ". " + f.tamam, "b");
      islemVideosu();
    }, function (err) {
      if (dugme) dugme.disabled = false;
      hata(err && err.mesaj ? err.mesaj : "Talebiniz gönderilemedi. İnternetinizi kontrol edip tekrar deneyin.");
    });
  });

  /* ---------- sesle sorma (tarayıcı destekliyorsa) ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, dinliyor = false;
  $("mik").addEventListener("click", function () {
    if (!SR) { bildir("Bu tarayıcıda sesle yazma yok. Yazarak sorabilirsiniz."); return; }
    if (dinliyor && rec) { try { rec.stop(); } catch (e) {} return; }
    try {
      rec = new SR(); rec.lang = "tr-TR"; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onstart = function () { dinliyor = true; $("mik").classList.add("dinliyor"); bildir("Dinliyorum, konuşabilirsiniz…"); };
      rec.onresult = function (ev) { var t = ev.results[0][0].transcript; soru.value = t; sor(t); };
      rec.onerror = function () { bildir("Sizi duyamadım. Tekrar deneyin ya da yazın."); };
      rec.onend = function () { dinliyor = false; $("mik").classList.remove("dinliyor"); };
      rec.start();
    } catch (e) { dinliyor = false; bildir("Mikrofon açılamadı. Yazarak sorabilirsiniz."); }
  });

  /* sohbetin ilk mesajı (masaüstünde sohbet alanı hep görünür) */
  balon(F.karsilama, "b");

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) navigator.serviceWorker.register("../sw.js").catch(function () {});
})();
