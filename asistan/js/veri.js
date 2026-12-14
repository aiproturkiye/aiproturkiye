/* Sorbi müşteri sayfası: firmanın bilgilerini AI Pro veritabanından okur.
   Adres: asistan/?f=firma-adresi
   Müşterinin kişisel bilgisi hiçbir yerde okunmaz; yalnızca firmanın kendi girdiği bilgiler gelir. */
(function () {
  "use strict";
  window.ASISTAN_CONFIG = { API_URL: "" };
  var CFG = window.AIPRO || {};
  var q = new URLSearchParams(location.search);
  var SLUG = (q.get("f") || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 60);
  var KAYNAK = q.get("k") === "temsilci" ? "temsilci" : "link";
  var TEMSILCI = KAYNAK === "temsilci" ? (q.get("t") || "").slice(0, 60) : "";
  var sb = null;

  function sade(s) {
    return String(s || "").toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  var DUR = ["nasil", "neden", "nedir", "neler", "var", "yok", "midir", "musunuz", "misiniz", "mi", "mu", "icin", "kac", "kadar", "olur", "yapilir", "yapiliyor", "yapiyor", "dahil", "bir", "ile", "veya", "sizde", "bizde"];
  function otoAnahtar(soru) {
    var t = sade(soru).split(" ").filter(function (w) { return w.length >= 4 && DUR.indexOf(w) < 0; });
    t.sort(function (a, b) { return b.length - a.length; });
    return t.slice(0, 3).map(function (w) { return w.length > 6 ? w.slice(0, w.length - 1) : w; });
  }
  function telWa(t) {
    var d = String(t || "").replace(/\D/g, ""); if (!d) return "";
    if (d.indexOf("00") === 0) d = d.slice(2); else if (d[0] === "0") d = "90" + d.slice(1); else if (d.length === 10) d = "90" + d;
    return d;
  }
  function mesaj(baslik, metin) {
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;padding:24px;background:#F7F3EE;color:#1E3A40;font-family:system-ui,sans-serif;text-align:center";
    var k = document.createElement("div"); k.style.maxWidth = "380px";
    var h = document.createElement("h1"); h.style.cssText = "font-size:22px;margin:0 0 10px"; h.textContent = baslik;
    var p = document.createElement("p"); p.style.cssText = "margin:0;font-size:16px;line-height:1.5;color:#556B70"; p.textContent = metin;
    k.appendChild(h); k.appendChild(p); d.appendChild(k); document.body.appendChild(d);
    var y = document.getElementById("asYukle"); if (y) y.remove();
  }
  function yukleniyor() {
    var d = document.createElement("div"); d.id = "asYukle";
    d.style.cssText = "position:fixed;inset:0;z-index:98;display:flex;align-items:center;justify-content:center;background:#F7F3EE;color:#556B70;font:16px system-ui,sans-serif";
    d.textContent = "Sorbi hazırlanıyor…"; document.body.appendChild(d);
  }
  function satirlar(t) { return String(t || "").split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function isoDolu(l) { return (l || []).map(function (x) { return String(x).slice(0, 10); }); }

  function firmaKur(v) {
    var f = v.firma, dugun = f.sektor === "dugun-mekani";
    var wa = telWa(f.whatsapp), tel = f.tel || "";
    var F = {
      slug: f.slug, sektor: f.sektor, ad: f.ad || "Firma", slogan: f.slogan || "", asistan: "Sorbi",
      hakkimizda: f.hakkimizda || "",
      tel: tel, randevuTel: f.randevu_tel || "", isTel: f.is_tel || "", eposta: f.eposta || "", web: f.web || "", adres: f.adres || "", saatler: f.saatler || "",
      waHref: wa ? "https://wa.me/" + wa : "", haritaLink: /^https?:\/\//i.test(f.harita_link || "") ? f.harita_link : "",
      video: f.video_url || "",
      tarihSorgu: dugun && (v.dolu || []).length > 0, kisiSor: dugun,
      doluTarihler: isoDolu(v.dolu),
      galeriBaslik: f.sektor === "gelinlikci" ? "Modellerimizden örnekler:" : (f.sektor === "ajans" ? "Çalışmalarımızdan örnekler:" : f.sektor === "guzellik" ? "Çalışmalarımızdan örnekler:" : "Mekândan kareler:"),
      paketBaslik: f.sektor === "gelinlikci" || f.sektor === "guzellik" ? "Fiyat bilgilerimiz aşağıda." : "Paketlerimiz aşağıda.",
      fiyatNotu: f.fiyat_notu || "",
      menu: null,
      randevuMetin: (f.sektor === "gelinlikci" ? "Deneme için" : (f.sektor === "ajans" ? "Tanışma görüşmesi için" : f.sektor === "guzellik" ? "Hizmet için" : "Mekânı yerinde görmek için")) + " randevu bırakabilirsiniz. Yetkilimiz sizi arayıp gün ve saati netleştirir.",
      karsilama: "Merhaba, ben Sorbi! " + (f.ad || "Firma") + "'in yapay zekâ asistanıyım. Aşağıdan seçebilir ya da yazıp konuşabilirsiniz."
    };
    if (f.kapasite_salon || f.kapasite_bahce) F.kapasite = { salon: f.kapasite_salon || 0, bahce: f.kapasite_bahce || 0 };
    if (f.kampanya_baslik && f.kampanya_metin) F.kampanya = { baslik: f.kampanya_baslik, metin: f.kampanya_metin };
    F.galeri = (v.foto || []).map(function (x) {
      return { img: sb.storage.from("sorbi").getPublicUrl(x.yol).data.publicUrl, ad: x.baslik || "" };
    });
    F.paketler = (v.paket || []).map(function (p) {
      return { id: p.id, ad: p.ad, fiyat: p.fiyat == null ? null : Number(p.fiyat), birim: p.birim || "kişi başı", ozet: p.ozet || "", icerik: satirlar(p.icerik), img: p.foto_yol ? sb.storage.from("sorbi").getPublicUrl(p.foto_yol).data.publicUrl : "" };
    });
    F.sss = (v.sss || []).map(function (s, i) {
      var k = satirlar(String(s.anahtar || "").replace(/,/g, "\n"));
      if (!k.length) k = otoAnahtar(s.soru);
      return { id: i, q: s.soru, s: k, c: s.cevap };
    });
    return F;
  }

  function manifestEkle(F) {
    try {
      var m = {
        name: F.ad + " · Sorbi", short_name: "Sorbi", start_url: location.pathname + "?f=" + SLUG, scope: location.pathname,
        display: "standalone", background_color: "#F7F3EE", theme_color: "#F7F3EE",
        icons: [{ src: new URL("img/ikon192.png", location.href).href, sizes: "192x192", type: "image/png" }, { src: new URL("img/ikon512.png", location.href).href, sizes: "512x512", type: "image/png" }]
      };
      var l = document.createElement("link"); l.rel = "manifest";
      l.href = URL.createObjectURL(new Blob([JSON.stringify(m)], { type: "application/manifest+json" }));
      document.head.appendChild(l);
    } catch (e) {}
  }

  function betik(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { no(new Error(src)); };
      document.body.appendChild(s);
    });
  }

  /* app.js'in kullandığı kayıt işlevleri */
  window.ASIST_API = {
    talep: function (v) {
      return sb.rpc("sorbi_talep_gonder", {
        p_slug: SLUG, p_tur: v.tur, p_ad: v.ad, p_tel: v.tel, p_tarih: v.tarih || null, p_kisi: v.kisi || null,
        p_not: v.not || null, p_kaynak: v.kaynak || KAYNAK, p_temsilci: v.temsilci || TEMSILCI || null
      }).then(function (r) {
        if (r.error) {
          var m = String(r.error.message || "");
          throw { mesaj: /çok fazla|limit/i.test(m) ? "Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin." : "Talebiniz gönderilemedi. Bilgilerinizi kontrol edip tekrar deneyin." };
        }
        return r.data;
      });
    },
    cevapsiz: function (soru) {
      try { sb.rpc("sorbi_cevapsiz_gonder", { p_slug: SLUG, p_soru: String(soru || "").slice(0, 300) }).then(function () {}, function () {}); } catch (e) {}
    },
    kaynak: KAYNAK, temsilci: TEMSILCI
  };

  async function basla() {
    if (!SLUG) { mesaj("Asistan bulunamadı", "Bağlantı eksik görünüyor. Lütfen size gönderilen bağlantıyı tekrar açın."); return; }
    if (!window.supabase || !CFG.SUPABASE_URL) { mesaj("Asistan açılamadı", "Bağlantı kurulamadı. Lütfen daha sonra tekrar deneyin."); return; }
    yukleniyor();
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    var r;
    try { r = await sb.rpc("sorbi_getir", { p_slug: SLUG }); } catch (e) { r = { error: e }; }
    if (r.error) { mesaj("Asistan açılamadı", "İnternet bağlantınızı kontrol edip sayfayı yenileyin."); return; }
    if (!r.data || !r.data.firma) { mesaj("Asistan bulunamadı", "Bu bağlantıya ait bir asistan yok ya da şu an kapalı."); return; }
    window.FIRMA = firmaKur(r.data);
    manifestEkle(window.FIRMA);
    try {
      await betik("js/sektor.js?v=8");
      await betik("js/motor.js?v=3");
      await betik("js/app.js?v=5");
    } catch (e) { mesaj("Asistan açılamadı", "Sayfa dosyaları yüklenemedi. Lütfen sayfayı yenileyin."); return; }
    var y = document.getElementById("asYukle"); if (y) y.remove();
  }
  basla();
})();
