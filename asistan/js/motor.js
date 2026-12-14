/* AI Pro Asistan — cevap motoru
   Asistan YALNIZCA firma verisinden (veri.js / panel) cevap verir.
   Bilmediği şeyi uydurmaz: "yetkiliye ileteyim" der.
   Canlıda API_URL doluysa soru yapay zekâ servisine gider, aynı kural orada da geçerlidir. */
(function () {
  var AY = { ocak: 1, subat: 2, mart: 3, nisan: 4, mayis: 5, haziran: 6, temmuz: 7, agustos: 8, eylul: 9, ekim: 10, kasim: 11, aralik: 12 };
  var AYAD = ["", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

  function sade(s) {
    return String(s || "").toLocaleLowerCase("tr")
      .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u")
      .replace(/[^a-z0-9\s\-\/\.]/g, " ").replace(/\s+/g, " ").trim();
  }
  function icerir(q, liste) { for (var i = 0; i < liste.length; i++) if (q.indexOf(liste[i]) > -1) return true; return false; }
  function para(n) { return Number(n).toLocaleString("tr-TR") + " ₺"; }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function tarihYaz(d) { return d.getDate() + " " + AYAD[d.getMonth() + 1] + " " + d.getFullYear(); }

  function tarihBul(q, bugun) {
    var m = q.match(/(\d{1,2})\s*(ocak|subat|mart|nisan|mayis|haziran|temmuz|agustos|eylul|ekim|kasim|aralik)(?:\s*(20\d\d))?/);
    if (m) {
      var ay = AY[m[2]], gun = +m[1], yil = m[3] ? +m[3] : bugun.getFullYear();
      var d = new Date(yil, ay - 1, gun);
      if (!m[3] && d < bugun) d = new Date(yil + 1, ay - 1, gun);
      if (d.getMonth() !== ay - 1) return null;
      return { gun: d };
    }
    var a = q.match(/(ocak|subat|mart|nisan|mayis|haziran|temmuz|agustos|eylul|ekim|kasim|aralik)/);
    if (a) {
      var ay2 = AY[a[1]], y = bugun.getFullYear();
      if (new Date(y, ay2, 0) < bugun) y++;
      return { ay: ay2, yil: y };
    }
    return null;
  }

  function tarihCevap(t, F, bugun) {
    var dolu = F.doluTarihler || [];
    if (t.gun) {
      var gunAd = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"][t.gun.getDay()];
      if (dolu.indexOf(iso(t.gun)) > -1) {
        var oner = [], d = new Date(t.gun);
        for (var i = 0; i < 60 && oner.length < 3; i++) {
          d = new Date(d.getTime() + 7 * 86400000);
          if (dolu.indexOf(iso(d)) < 0) oner.push(tarihYaz(d));
        }
        return { text: tarihYaz(t.gun) + " " + gunAd + " günü dolu görünüyor. Aynı gün için boş olan en yakın tarihler: " + oner.join(", ") + ". İsterseniz size uygun bir tarih için ön talep bırakabilirsiniz.", actions: [{ label: "Ön talep bırak", tur: "randevu" }] };
      }
      return { text: tarihYaz(t.gun) + " " + gunAd + " günü boş görünüyor. Kesin olması için yetkilimiz sizi arayıp teyit eder. Ön talep bırakmak ister misiniz?", actions: [{ label: "Ön talep bırak", tur: "randevu" }] };
    }
    var buAy = dolu.filter(function (x) { return +x.slice(5, 7) === t.ay && +x.slice(0, 4) === t.yil; });
    if (!buAy.length) return { text: AYAD[t.ay] + " " + t.yil + " için dolu tarih görünmüyor. Hangi gün düşünüyorsunuz? Yazarsanız net söyleyebilirim.", actions: [{ label: "Ön talep bırak", tur: "randevu" }] };
    return { text: AYAD[t.ay] + " " + t.yil + " için dolu günler: " + buAy.map(function (x) { return +x.slice(8, 10); }).join(", ") + ". Diğer günler boş görünüyor. Hangi günü düşünüyorsunuz?", actions: [{ label: "Ön talep bırak", tur: "randevu" }] };
  }

  var ALAN = ["paket", "fiyat", "salon", "mekan", "gelinlik", "elbise", "dugun", "kisi", "menu", "nisan", "abiye"];

  function cevapla(soru, ctx) {
    var F = window.FIRMA, q = sade(soru), bugun = (ctx && ctx.bugun) || new Date();
    if (!q) return { text: "Sorunuzu yazabilirsiniz." };

    if (icerir(q, ["tesekkur", "sagol", "eyvallah"])) return { text: "Rica ederim, başka sormak istediğiniz bir şey olursa buradayım." };
    if (/^(merhaba|selam|iyi gunler|gunaydin|iyi aksamlar)\b/.test(q) && q.split(" ").length < 4) return { text: "Buyurun, size nasıl yardımcı olabilirim? Aşağıdan seçebilir ya da yazabilirsiniz." };

    var t = tarihBul(q, bugun);
    if (t && F.tarihSorgu && !icerir(q, ["fiyat", "ucret", "menu"])) return tarihCevap(t, F, bugun);

    if (icerir(q, ["randevu", "gorusme", "gorusmek", "gelmek istiyorum", "yer gormek", "rezervasyon"]))
      return { text: F.randevuMetin, actions: [{ label: "Randevu talebi bırak", tur: "randevu" }] };
    if (icerir(q, ["teklif", "bana ozel"]))
      return { text: "Size özel teklif için bilgilerinizi bırakın, yetkilimiz isteğinize göre teklifi hazırlayıp sizi arasın.", actions: [{ label: "Teklif iste", tur: "teklif" }] };

    /* tanıtım videosu isteği, firmanın sık sorulan sorularından önce bakılır */
    if (icerir(q, ["tanitim video", "tanitim film", "videoyu", "videonuz", "videosu", "video var", "video yok", "video izle"])) return { gez: true };

    /* firmanın kendi sık sorulan soruları önce bakılır */
    var sss = F.sss || [];
    for (var i = 0; i < sss.length; i++) if (icerir(q, (sss[i].s || []).map(sade))) return { text: sss[i].c };

    if (F.hakkimizda && icerir(q, ["hakkinda", "hakkimizda", "kimsiniz", "kendinizi"]))
      return { text: F.hakkimizda, actions: [{ label: "Görüşme talebi bırak", tur: "gorusme" }] };

    if (icerir(q, ["kampanya", "indirim", "firsat"]) && F.kampanya)
      return { text: F.kampanya.baslik + ". " + F.kampanya.metin, actions: [{ label: "Randevu talebi bırak", tur: "randevu" }] };
    if (icerir(q, ["video", "tanitim filmi", "mekani gez", "magazayi gez"])) return { gez: true };

    var fiyatSorusu = icerir(q, ["fiyat", "ucret", "paket", "butce", "kisi basi"]) || (icerir(q, ["kac para", "ne kadar"]) && icerir(q, ALAN));
    if (fiyatSorusu && F.paketler && F.paketler.length)
      return { text: F.paketBaslik + " " + F.fiyatNotu, cards: F.paketler.map(function (p) { return { tip: "paket", p: p }; }), actions: [{ label: "Teklif iste", tur: "teklif" }] };
    if (F.menu && icerir(q, ["menu", "yemek", "ikram", "yiyecek", "yemegi"]))
      return { text: "Menü seçeneklerimiz:", cards: F.menu.map(function (m) { return { tip: "menu", m: m }; }), actions: [{ label: "Teklif iste", tur: "teklif" }] };
    if (F.galeri && F.galeri.length && icerir(q, ["foto", "gorsel", "resim", "galeri", "nasil bir yer", "gormek", "model", "koleksiyon"]))
      return { text: F.galeriBaslik, cards: [{ tip: "galeri", g: F.galeri }], actions: [{ label: "Randevu talebi bırak", tur: "randevu" }] };
    if (F.kapasite && icerir(q, ["kapasite", "kac kisi", "kisilik", "sigar", "davetli"])) {
      var kp = [];
      if (F.kapasite.salon) kp.push("Kapalı salonumuz " + F.kapasite.salon + " kişiye kadar");
      if (F.kapasite.bahce) kp.push("bahçemiz " + F.kapasite.bahce + " kişiye kadar");
      return { text: kp.join(", ") + " uygundur. Davetli sayınızı söylerseniz uygun paketi önerebilirim." };
    }
    if (F.adres && icerir(q, ["adres", "nerede", "konum", "yol tarifi", "ulasim"])) {
      var ac = [];
      if (F.haritaLink) ac.push({ label: "Haritada aç", href: F.haritaLink });
      return { text: "Adresimiz: " + F.adres + "." + (F.haritaLink ? "" : " Yol tarifi için yetkilimiz size konum gönderebilir."), actions: ac.length ? ac : null };
    }
    if ((F.tel || F.saatler || F.waHref || F.eposta || F.web) && icerir(q, ["telefon", "numara", "iletisim", "whatsapp", "saat", "acik mi", "calisma", "mail", "posta", "web", "site"])) {
      var parca = [], ak = [];
      if (F.saatler) parca.push("Çalışma saatlerimiz: " + F.saatler + ".");
      if (F.tel) parca.push("Telefon: " + F.tel + ".");
      if (F.randevuTel && F.randevuTel !== F.tel) parca.push("Randevu telefonu: " + F.randevuTel + ".");
      if (F.isTel && F.isTel !== F.tel) parca.push("İş telefonu: " + F.isTel + ".");
      if (F.eposta) parca.push("E-posta: " + F.eposta + ".");
      if (F.web) parca.push("Web: " + F.web + ".");
      if (F.waHref) ak.push({ label: "WhatsApp'tan yaz", href: F.waHref });
      ak.push({ label: "Beni arayın", tur: "gorusme" });
      return { text: parca.join(" ") + " İsterseniz bilgilerinizi bırakın, sizi biz arayalım.", actions: ak };
    }

    return { text: "Bu konuda kesin bilgim yok, yanlış bir şey söylemek istemem. Sorunuzu yetkilimize iletebilirim, size dönüş yapsın.", bilinmeyen: true, actions: [{ label: "Yetkiliye ilet", tur: "soru" }] };
  }

  window.Motor = { cevapla: cevapla, sade: sade, para: para };
})();
