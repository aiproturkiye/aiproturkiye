/* AI Pro — Asistan Sorbi (firma paneli + yönetim özeti + hatırlatma)
   Firma, müşterilerine cevap veren asistanın bilgilerini burada girer. Sorbi sayfası (asistan/) bu bilgileri okur.
   Ekran mantığı: soru üstte, cevap düğmeleri altta. Firma yazı yazmaz, düğmeye basar; cevap cümlesini sistem kurar.
   Kullanım: Sorbi.render(root, ctx)  ctx = { sb, esc, toast, hata, go, P }                                          */
(function () {
  'use strict';

  /* ---------------- sektörler ve hazır sorular ---------------- */
  var SEK = {
    'dugun-mekani': { ad: 'Düğün mekânı', gez: 'Mekânın', birim: 'kişi başı', fotoYer: 'Başlık (örn. Bahçe)', paketAd: 'Örn. Kokteyl Menü', ozetYer: 'Örn. Bahçe + salon, kokteyl, 5 saat', icYer: 'Bahçe ve salon birlikte\nKokteyl ikramı\nAkşam yemeği menüsü' },
    'gelinlikci': { ad: 'Gelinlik mağazası', gez: 'Mağazanın', birim: 'başlangıç', fotoYer: 'Model adı (örn. V yaka balon kollu)', paketAd: 'Örn. Hazır model gelinlik', ozetYer: 'Örn. Stoktan hazır, 2 provada teslim', icYer: 'Tadilat dahil\nDuvak hediye\nGelinlik kılıfı' },
    'guzellik': { ad: 'Güzellik merkezi', gez: 'Salonun', birim: 'paket fiyat', fotoYer: 'Başlık (örn. Gelin makyajı)', paketAd: 'Örn. Gelin saç makyaj', ozetYer: 'Örn. Prova dahil, mekânda hizmet', icYer: 'Ücretsiz prova\nSaç ve makyaj\nTakma kirpik' },
    'ajans': { ad: 'Reklam ajansı / yazılım', gez: 'Ajansın', birim: 'aylık', fotoYer: 'Başlık (örn. Sosyal medya çalışması)', paketAd: 'Örn. Aylık sosyal medya paketi', ozetYer: 'Örn. Aylık 12 paylaşım, tasarım dahil', icYer: 'Aylık 12 tasarım\nİçerik takvimi\nAylık rapor' }
  };
  var SAATLER = ['22:00', '23:00', '00:00', '01:00', '02:00'];
  var BEKLEME = ['1 haftadan az', '1-2 hafta', '1 ay', '2-3 ay', '3 aydan fazla'];
  function yn(soru, e, h) { return { soru: soru, tip: 'yn', e: e, h: h }; }
  function sec(soru, secenek, on, son) { return { soru: soru, tip: 'sec', sec: secenek, on: on || '', son: son == null ? '.' : son }; }
  function cok(soru, secenek, on, baslik) { return { soru: soru, tip: 'cok', sec: secenek, on: on, son: '.', baslik: baslik }; }
  function say(soru, on, son, ph) { return { soru: soru, tip: 'say', on: on, son: son, ph: ph }; }
  function met(soru, ph) { return { soru: soru, tip: 'met', on: '', son: '', ph: ph }; }
  var ORTAK = [
    sec('Kapora oranı nedir?', ['Kapora alınmaz', 'Kapora %10', 'Kapora %20', 'Kapora %30', 'Kapora %50', 'Ödemenin tamamı peşin'], '', '.'),
    cok('Hangi ödeme yöntemlerini kabul ediyorsunuz?', ['Nakit', 'Kredi kartı', 'Havale / EFT', 'Taksit'], 'Ödeme yöntemlerimiz: '),
    met('İptal ve iade koşulları neler?', 'Örn. Tarih değişikliği 30 gün önceden ücretsizdir.')
  ];
  function B(bas, q) { q.baslik = bas; return q; }
  var DUGUN_KAT = ['Kır düğünü', 'Otel düğünü', 'Tarihi mekân', 'Düğün salonu', 'Sosyal tesis', 'Balo ve davet salonu', 'Tekne düğünü', 'Nikâh salonu', 'Söz, nişan, kına mekânı', 'Restoran'];
  var BANK = {
    'dugun-mekani': {
      menu: met('Menü seçenekleri neler?', 'Örn. Yemekli menü: çorba, ara sıcak, ana yemek, tatlı. Kokteyl menü: tuzlu ve tatlı ikramlıklar.'),
      oz: [
        B('Davet alanı', sec('Davet alanı nasıl?', ['Sadece açık alan', 'Sadece kapalı alan', 'Açık ve kapalı alan'], 'Davet alanımız: ', '.')),
        B('Manzara', cok('Mekânın manzarası nasıl?', ['Şehir manzaralı', 'Deniz manzaralı', 'Boğaz manzaralı', 'Doğa manzaralı', 'Orman manzaralı', 'Göl manzaralı', 'Nehir manzaralı', 'Körfez manzaralı', 'Ada manzaralı', 'Panoramik manzaralı', 'Doğanın içinde', 'Tarihi atmosfer'], 'Mekânımızın manzarası: ')),
        B('Fiziksel özellikler', cok('Mekânın fiziksel özellikleri neler?', ['Açılır kapanır tavan', 'Bahçede davet alanı', 'Balkonu var', 'Cam tavan', 'Çim zemin', 'Deniz kenarında', 'Dere kenarında', 'Göl kenarında', 'Havuz başında davet alanı', 'Kolonsuz salon', 'Orman içinde', 'Şehir merkezinde', 'Şehir dışında', 'Terasta davet alanı', 'Yüksek tavan', 'After party alanı', 'Hazırlık odası', 'Olumsuz hava koşullarına karşı önlem'], 'Mekânımızın özellikleri: ')),
        B('Olanaklar', cok('Hangi olanaklar sunuluyor?', ['Yemek servisi', 'Menü tadımı', 'Menüde değişiklik imkânı', 'Organizasyon sorumlusu', 'Işık, ses ve sahne hizmeti', 'Dışarıdan fotoğrafçı getirme', 'Dışarıdan organizasyon firması getirme', 'Dışarıdan catering firması getirme', 'Dışarıdan müzisyen getirme', 'Dans şov', 'Canlı müzik', 'DJ', 'Karaoke eğlencesi', 'Nikâh masası', 'Süsleme', 'Nişan süslemesi', 'Nişan tepsisi', 'Nişan çikolatası hizmeti', 'Boş mekân kiralama'], 'Sunduğumuz olanaklar: ')),
        B('Kısıtlamalar', cok('Mekânın kısıtlamaları neler?', ['Alkol servisi bulunmuyor', 'Evcil hayvan kabul edilmiyor', 'Havai fişek ve benzeri kullanılamaz', 'Dışarıdan yiyecek getirilemez', 'Konfeti ve köpük kullanılamaz'], 'Mekânımızın kısıtlamaları: ')),
        B('Diğer organizasyonlar', cok('Hizmet verdiğiniz diğer organizasyon türleri neler?', ['Açılışlar', 'Baby shower', 'Bayi toplantısı', 'Davet ve resepsiyon', 'Doğum günü', 'Kına', 'Gelin hamamı', 'Söz ve isteme', 'Nişan', 'Nikâh sonrası yemek', 'After party', 'Evlilik teklifi', 'Kurumsal etkinlikler', 'Konferans ve toplantı', 'Mezuniyet ve balo', 'Parti', 'Piknik', 'Sünnet düğünü'], 'Düğünün yanında şu organizasyonlara da hizmet veriyoruz: ')),
        B('Ekstra hizmetler', met('Ekstra verdiğiniz hizmetler neler?', 'Örn. Gelin arabası, konuk karşılama, çocuk oyun alanı, ücretsiz prova yemeği.'))
      ],
      ss: [
        sec('Otopark araç kapasitesi ne kadar?', ['0-25', '25-50', '50-75', '75-100', '100-250', '250 ve üzeri'], 'Otopark kapasitemiz ', ' araçtır.'),
        yn('Vale hizmeti var mı?', 'Evet, vale hizmetimiz var.', 'Hayır, vale hizmetimiz yok.'),
        yn('Salon iç tasarımı var mı?', 'Evet, salonumuzun özel bir iç tasarımı var.', 'Hayır, salonumuz sade bir düzende.'),
        yn('Gelin ve damat odası var mı?', 'Evet, gelin ve damat odamız var.', 'Hayır, ayrı gelin ve damat odamız yok.'),
        yn('Asansör var mı?', 'Evet, asansörümüz var.', 'Hayır, asansörümüz yok.'),
        yn('Engelli girişi var mı?', 'Evet, engelli girişimiz var.', 'Hayır, şu an engelli girişimiz yok.'),
        yn('Mekânın kendi fotoğraf ekibi var mı?', 'Evet, kendi fotoğraf ekibimiz var.', 'Hayır, kendi fotoğraf ekibimiz yok.'),
        yn('Sanatçı ayarlayabiliyor musunuz?', 'Evet, sanatçı ayarlayabiliriz.', 'Hayır, sanatçıyı müşterimiz kendisi ayarlar.'),
        yn('Düğün pastası hizmeti var mı?', 'Evet, düğün pastası hizmetimiz var.', 'Hayır, düğün pastası hizmetimiz yok.'),
        met('İkramlar neler?', 'Örn. Gelen misafirlere çay, kahve ve tatlı ikramı yapılır.'),
        yn('Teras var mı?', 'Evet, terasımız var.', 'Hayır, terasımız yok.'),
        yn('Kafe var mı?', 'Evet, kafemiz var.', 'Hayır, kafemiz yok.'),
        sec('Servis saat kaçta sona eriyor?', SAATLER, 'Servis saat ', ' itibarıyla sona erer.'),
        sec('Müzik saat kaçta sona eriyor?', SAATLER, 'Müzik saat ', ' itibarıyla sona erer.'),
        met('Işık, ses ve sahne nasıl?', 'Örn. Profesyonel ses sistemi, LED ekran ve ışık sahne mevcut.'),
        yn('Çocuk menüsü var mı?', 'Evet, çocuk menümüz var.', 'Hayır, çocuk menümüz yok.'),
        cok('Özel menü seçenekleriniz neler?', ['Vejetaryen', 'Vegan', 'Glütensiz', 'Diyabetik'], 'Özel menü seçeneklerimiz: '),
        yn('Aynı zamanda birden fazla düğün yapılıyor mu?', 'Evet, aynı anda birden fazla düğün yapılabiliyor.', 'Hayır, aynı anda tek düğün yapılır. Mekân yalnızca size ayrılır.'),
        yn('Misafir oturma planı hizmeti veriyor musunuz?', 'Evet, misafir oturma planı hizmeti veriyoruz.', 'Hayır, oturma planı hizmeti vermiyoruz.'),
        yn('Mekânı gezmek için randevu gerekli mi?', 'Evet, mekânı gezmek için randevu almanız gerekir.', 'Hayır, randevusuz gelip mekânı gezebilirsiniz.')
      ].concat(ORTAK)
    },
    'gelinlikci': {
      oz: [
        B('Gelinlik modelleri', cok('Hangi gelinlik modellerini yapıyorsunuz?', ['A kesim', 'Balık', 'Bohem', 'Helen', 'Kısa', 'Prenses', 'Sade', 'Straplez', 'Tesettür', 'Vintage', 'Nikâh elbisesi', 'Saten', 'Haute couture (özel tasarım)'], 'Modellerimiz: ')),
        B('Hizmetler', cok('Hangi hizmetleri veriyorsunuz?', ['Özel dikim', 'Hazır model', 'Kiralama', 'Abiye ve nişanlık', 'Tesettür gelinlik', 'Hafta sonu hizmet', 'Tadilat (alterasyon)'], 'Sunduğumuz hizmetler: ')),
        B('Ekstra hizmetler', met('Ekstra verdiğiniz hizmetler neler?', 'Örn. Gelinlik temizliği, saklama kılıfı, ücretsiz boy ayarı.'))
      ],
      ss: [
        sec('Gelinlik ne kadar sürede teslim edilir?', ['1 haftadan az', '1-2 hafta', '2-4 hafta', '4 hafta', '4-8 hafta', '8 haftadan fazla'], 'Gelinlik teslim süremiz ', '.'),
        sec('Gelinlik kaç provada hazır oluyor?', ['1', '1-2', '1-3', '3-5', '5 ve üzeri'], 'Gelinlikler ', ' provada hazır olur.'),
        cok('Sağladığınız aksesuar var mı?', ['Ayakkabı', 'Bolero', 'Duvak', 'Eldiven', 'Gecelik / sabahlık', 'Gelin buketi', 'Gelin kesesi', 'İç çamaşır', 'Kuşak', 'Şapka', 'Taç / toka'], 'Sağladığımız aksesuarlar: '),
        yn('Düğün gününe özel terzilik hizmeti veriyor musunuz?', 'Evet, düğün gününe özel terzilik hizmeti veriyoruz.', 'Hayır, düğün gününe özel terzilik hizmetimiz yok.'),
        yn('Pazar günü hizmet veriyor musunuz?', 'Evet, pazar günü de hizmet veriyoruz.', 'Hayır, pazar günü kapalıyız.'),
        yn('Deneme için randevu gerekli mi?', 'Evet, deneme için randevu almanız gerekir.', 'Hayır, randevusuz gelip deneyebilirsiniz.'),
        yn('Tadilat (alterasyon) fiyata dahil mi?', 'Evet, tadilat (alterasyon) fiyata dahildir.', 'Hayır, tadilat (alterasyon) ayrıca ücretlendirilir.'),
        sec('Yanımda kaç kişi gelebilir?', ['1', '2', '3', '4', '5 ve üzeri'], 'Yanınızda ', ' kişi gelebilir.'),
        met('Ne tarz gelinlik modelleri tasarlıyorsunuz?', 'Örn. Klasik prenses, modern balık, romantik A kesim ve sade tasarımlar.')
      ].concat(ORTAK)
    },
    'guzellik': {
      oz: [
        B('Gelin', cok('Gelin için hangi hizmetleri veriyorsunuz?', ['Gelin makyajı', 'Gelin saçı', 'Gelin makyajı + saç paketi', 'Prova makyajı', 'Prova saçı', 'Gelin cilt bakımı'], 'Gelin hizmetlerimiz: ')),
        B('Özel gün makyajı', cok('Özel gün için hangi hizmetleri veriyorsunuz?', ['Kına makyajı', 'Nişan ve söz makyajı', 'Nikâh makyajı', 'Mezuniyet ve davet makyajı', 'Kına saçı', 'Nişan ve söz saçı'], 'Özel gün hizmetlerimiz: ')),
        B('Gelin yakınları ve davet', cok('Gelin yakınları ve davet için hangi hizmetleri veriyorsunuz?', ['Gelin annesi / yakını makyajı', 'Gündüz makyajı', 'Gece makyajı', 'Işıltılı göz makyajı', 'Davet saçı'], 'Gelin yakınları ve davet hizmetlerimiz: ')),
        B('Saç', cok('Saç için hangi hizmetleri veriyorsunuz?', ['Özel gün saç tasarımı', 'Fön', 'Maşa / dalga', 'Saç kesimi', 'Saç boyama (dip)', 'Röfle / balyaj', 'Keratin saç bakımı', 'Saç bakım kürü'], 'Saç hizmetlerimiz: ')),
        B('Kaş, yüz ve kirpik', cok('Kaş, yüz ve kirpik için hangi hizmetleri veriyorsunuz?', ['Kaş tasarım', 'Kaş alımı', 'Kaş boyama', 'Kaş laminasyon', 'Kirpik lifting', 'İpek kirpik', 'Yüz ağdası'], 'Kaş, yüz ve kirpik hizmetlerimiz: ')),
        B('Manikür ve pedikür', cok('Manikür ve pedikür için hangi hizmetleri veriyorsunuz?', ['Spa manikür', 'Klasik manikür', 'Kalıcı oje', 'Protez tırnak', 'Spa pedikür', 'Medikal pedikür'], 'Manikür ve pedikür hizmetlerimiz: ')),
        B('Ağda ve epilasyon', cok('Ağda ve epilasyon için hangi hizmetleri veriyorsunuz?', ['Tüm vücut ağda', 'Bacak ağdası', 'Kol ağdası', 'Koltuk altı ağda', 'Bölgesel lazer epilasyon'], 'Ağda ve epilasyon hizmetlerimiz: ')),
        B('Diğer hizmetler', cok('Başka hangi hizmetleri veriyorsunuz?', ['Damat saç ve cilt bakımı', 'Cilt bakımı', 'El / ayak masajı', 'Solaryum'], 'Diğer hizmetlerimiz: ')),
        B('Ekstra hizmetler', met('Ekstra verdiğiniz hizmetler neler?', 'Örn. Gelin evine gelme, ikram, ücretsiz kuaför prova.'))
      ],
      ss: [
        sec('Ne kadar önce iletişime geçilmeli?', BEKLEME, 'Bizimle ', ' önce iletişime geçmelisiniz.'),
        yn('Ücretsiz prova hizmeti var mı?', 'Evet, ücretsiz prova hizmetimiz var.', 'Hayır, ücretsiz prova hizmetimiz yok.'),
        sec('Mekânda veya evde hizmet veriyor musunuz?', ['Sadece salonda', 'Sadece evde / gelinin adresinde', 'Hem salonda hem evde'], '', ' hizmet veriyoruz.'),
        yn('Şehir dışında hizmet verebilir misiniz?', 'Evet, şehir dışında da hizmet veriyoruz.', 'Hayır, şehir dışında hizmet vermiyoruz.'),
        yn('Düğün günü gelinin yakınlarına da hizmet veriyor musunuz?', 'Evet, düğün günü gelinin yakınlarına da hizmet veriyoruz.', 'Hayır, düğün günü yalnızca geline hizmet veriyoruz.'),
        say('Düğün günü kaç kişiye hizmet verebilirsiniz?', 'Düğün günü ', ' kişiye kadar hizmet verebiliriz.', '50')
      ].concat(ORTAK)
    },
    'ajans': {
      oz: [
        B('Hizmetler', cok('Hangi hizmetleri veriyorsunuz?', ['Sosyal medya tasarımı', 'Kartvizit, el ilanı ve baskı', 'Video ve reels', 'Ses ve seslendirme', 'Reklam filmi', 'Web sitesi', 'Logo ve marka kimliği', 'Reklam yönetimi', 'Yazılım ve uygulama', 'Fotoğraf çekimi', 'İçerik takvimi ve strateji'], 'Hizmetlerimiz: ')),
        B('Çalıştığımız sektörler', cok('Hangi sektörlere hizmet veriyorsunuz?', ['Güzellik ve gelinlik', 'Düğün ve davet', 'Restoran ve kafe', 'Sürücü kursu', 'Emlak', 'Otomotiv ve motosiklet', 'Eğitim', 'Sağlık', 'Perakende ve mağaza', 'Her sektör'], 'Çalıştığımız sektörler: ')),
        B('Çalışma şekli', sec('Nasıl çalışıyorsunuz?', ['Sadece online', 'Online ve yüz yüze', 'Firmaya gelerek'], 'Çalışma şeklimiz: ', '.')),
        B('Neden biz', met('Bizi farklı kılan nedir?', 'Örn. Tek panelden tasarım, video, ses ve web; talepler panelden takip edilir.'))
      ],
      ss: [
        sec('Teslim süresi nedir?', ['Aynı gün', '1-2 gün', '3-5 gün', '1 hafta', '2 hafta', '1 ay'], 'Teslim sürelerimiz genelde ', '.'),
        yn('Revize hakkı var mı?', 'Evet, paketlerimizde revize hakkı vardır.', 'Hayır, revize ayrıca ücretlendirilir.'),
        yn('Aylık paketle çalışıyor musunuz?', 'Evet, aylık paketlerimiz var.', 'Hayır, proje bazlı çalışıyoruz.'),
        yn('Ücretsiz ilk görüşme var mı?', 'Evet, ilk tanışma görüşmemiz ücretsizdir.', 'Hayır, ilk görüşme ücretlidir.'),
        yn('Web sitesi veya yazılım yapıyor musunuz?', 'Evet, web sitesi ve yazılım hizmeti veriyoruz.', 'Hayır, web sitesi ve yazılım hizmeti vermiyoruz.'),
        yn('Sosyal medya hesabımı sizin yönetmenizi isteyebilir miyim?', 'Evet, sosyal medya hesabınızı sizin adınıza yönetebiliriz.', 'Hayır, hesap yönetimi yapmıyoruz.'),
        yn('Fatura kesiyor musunuz?', 'Evet, her hizmet için fatura kesiyoruz.', 'Hayır, fatura kesmiyoruz.'),
        yn('Çalışmalarınızı telif ve kullanım hakkıyla mı teslim ediyorsunuz?', 'Evet, teslim edilen çalışmaların kullanım hakkı size aittir.', 'Hayır, kullanım hakkı için ayrıca anlaşma yapılır.')
      ].concat(ORTAK)
    }
  };
  (function () { Object.keys(BANK).forEach(function (k) { ['oz', 'ss'].forEach(function (t) { BANK[k][t].forEach(function (q, i) { q.id = t + i; }); }); if (BANK[k].menu) BANK[k].menu.id = 'menu'; }); })();

  var TUR = { randevu: 'Randevu', gorusme: 'Görüşme', goruntulu: 'Görüntülü konuşma', teklif: 'Fiyat teklifi', talep: 'Talep', soru: 'Soru' };
  var DURUM = { yeni: 'Yeni', goruldu: 'Görüldü', tamam: 'Tamamlandı' };
  var BIRIMLER = ['kişi başı', 'başlangıç', 'paket fiyat', 'sabit fiyat', 'aylık', 'proje başı'];
  var HAZIR_ESIK = 80;
  var CHAT = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11a6 5 0 0 1 12 0 6 5 0 0 1-12 0z"/><path d="M5 15.5 4 19l3.6-1.8"/><path d="M15 9.2a5.5 4.6 0 0 1 6 4.5 5.5 4.6 0 0 1-2.4 3.7L19.6 21l-3.2-1.6"/></svg>';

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
  var DUR = ['nasil', 'neden', 'nedir', 'neler', 'var', 'yok', 'midir', 'musunuz', 'misiniz', 'mi', 'mu', 'mı', 'mü', 'icin', 'kac', 'kadar', 'olur', 'yapilir', 'yapiliyor', 'yapiyor', 'dahil', 'bir', 'ile', 'veya', 'sizde', 'bizde'];
  function otoAnahtar(soru) {
    var t = sade(soru).split(' ').filter(function (w) { return w.length >= 4 && DUR.indexOf(w) < 0; });
    t.sort(function (a, b) { return b.length - a.length; });
    return t.slice(0, 3).map(function (w) { return w.length > 6 ? w.slice(0, w.length - 1) : w; });
  }

  /* ---------------- hazır soru: cevap cümlesi kur / geri oku ---------------- */
  function cumle(q, v) {
    if (q.tip === 'yn') return v === 'e' ? q.e : q.h;
    if (q.tip === 'cok') return q.on + v.join(', ') + q.son;
    return q.on + v + q.son;
  }
  function oku(q, cevap) {
    if (cevap == null) return null;
    if (q.tip === 'yn') return cevap.indexOf(q.e) === 0 ? 'e' : (cevap.indexOf(q.h) === 0 ? 'h' : null);
    var c = String(cevap);
    if (q.on && c.indexOf(q.on) === 0) c = c.slice(q.on.length);
    if (q.son && c.length >= q.son.length && c.slice(-q.son.length) === q.son) c = c.slice(0, c.length - q.son.length);
    if (q.tip === 'sec') return q.sec.indexOf(c) >= 0 ? c : null;
    if (q.tip === 'cok') return c.split(', ').filter(function (x) { return x; });
    return c;
  }

  /* ---------------- doluluk ---------------- */
  function kontrol(f, n) {
    f = f || {}; n = n || {};
    var sssN = n.sss || 0, fotoN = n.foto || 0, paketN = n.paket || 0;
    return [
      { id: 'tanitim', t: 'Firma adı, kısa tanıtım ve hakkımızda yazısı', w: 10, o: (f.ad && f.slogan && f.hakkimizda) ? 1 : 0, tab: 'hakkinda' },
      { id: 'tel', t: 'Telefon (ya da randevu telefonu)', w: 10, o: (f.tel || f.randevu_tel) ? 1 : 0, tab: 'iletisim' },
      { id: 'wa', t: 'WhatsApp numarası', w: 5, o: f.whatsapp ? 1 : 0, tab: 'iletisim' },
      { id: 'adres', t: 'Adres ve çalışma saatleri', w: 10, o: (f.adres && f.saatler) ? 1 : 0, tab: 'iletisim' },
      { id: 'sss', t: 'En az 8 soruyu cevaplayın (şu an ' + sssN + ')', w: 30, o: Math.min(sssN / 8, 1), tab: 'sss' },
      { id: 'foto', t: 'En az 4 fotoğraf (şu an ' + fotoN + ')', w: 15, o: Math.min(fotoN / 4, 1), tab: 'foto' },
      { id: 'paket', t: 'En az 1 fiyat ya da paket', w: 15, o: paketN > 0 ? 1 : 0, tab: 'fiyat' },
      { id: 'video', t: 'Tanıtım videosu (YouTube linki)', w: 5, o: f.video_url ? 1 : 0, tab: 'foto' }
    ];
  }
  function yuzde(f, n) {
    var k = kontrol(f, n), p = 0;
    k.forEach(function (x) { p += x.w * x.o; });
    return Math.round(p);
  }

  /* ---------------- stil (bir kez eklenir) ---------------- */
  var CSS = [
    '.sbW{--bg:#f5f6f8;--cd:#fff;--ln:#e3e6ea;--ink:#3a4047;--mu:#69727d;--tl:#2c8a82;--tb:#e7f3f2;--p1:#d63a72;--p2:#b92a5d;--ok:#2e9e6b;--wn:#e0a030;background:var(--bg);color:var(--ink);border-radius:18px;max-width:1240px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:16px;line-height:1.45}',
    '.sbW *{box-sizing:border-box}',
    '.sbW h1,.sbW h2,.sbW h3{color:#4a5057;margin:0;font-family:inherit}',
    '.sbW .muted{color:var(--mu)}.sbW .small{font-size:13px}.sbW .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.sbW .between{justify-content:space-between}.sbW .stack{display:flex;flex-direction:column;gap:14px}.sbW .tw{overflow-x:auto}',
    '.sbW .pill{display:inline-block;background:#eef0f3;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700}.sbW .pill.warn{background:#fff1d6;color:#8a5a00}',
    '.sbTop{background:#fff;border-bottom:1px solid var(--ln);padding:14px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}',
    '.sbTop img{width:48px;height:48px;border-radius:14px;object-fit:cover;background:var(--tb)}',
    '.sbTop .sbTt{flex:1;min-width:180px}.sbTop h1{font-size:21px;line-height:1.2}.sbTop p{margin:2px 0 0;font-size:13.5px;color:var(--mu)}',
    '.sbPg{height:8px;background:#e8ebef;border-radius:99px;overflow:hidden;margin-top:8px;max-width:360px}.sbPg i{display:block;height:100%;background:var(--wn);border-radius:99px;transition:width .4s}.sbPg.ok i{background:var(--ok)}',
    '.sbTop .sbY{font-weight:800;font-size:22px;color:var(--tl)}',
    '.sbStrip{background:#fff;border-bottom:1px solid var(--ln);box-shadow:0 2px 6px rgba(20,30,40,.05);display:flex;gap:4px;overflow-x:auto;padding:0 14px;position:sticky;top:0;z-index:4;scrollbar-width:none}',
    '.sbStrip::-webkit-scrollbar{display:none}',
    '.sbStrip button{background:none;border:0;border-bottom:3px solid transparent;color:#555d66;font:inherit;font-weight:700;font-size:15.5px;padding:15px 12px 12px;white-space:nowrap;cursor:pointer;display:flex;align-items:center;gap:6px}',
    '.sbStrip button:hover{color:var(--tl)}.sbStrip button[aria-current=page]{color:var(--tl);border-bottom-color:var(--tl)}',
    '.sbStrip .sbRz{min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:var(--p1);color:#fff;font-size:11.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center}',
    '.sbBody{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;padding:18px 22px 4px;align-items:start}',
    '.sbC{min-width:0;display:flex;flex-direction:column;gap:16px}',
    '.sbPv{display:none}',
    '@media(min-width:1120px){.sbBody{grid-template-columns:minmax(0,1fr) 330px}.sbPv{display:block;position:sticky;top:64px}}',
    '.sbPv .sbK{padding:14px}.sbPv h3{font-size:15px;margin-bottom:10px}.sbPv iframe{width:100%;height:560px;border:1px solid var(--ln);border-radius:14px;background:#fff}',
    '.sbK{background:var(--cd);border:1px solid var(--ln);border-radius:14px;padding:24px;box-shadow:0 1px 3px rgba(20,30,40,.04)}',
    '.sbK h2{font-size:20px;margin-bottom:6px}.sbK .sbNot{margin:0 0 16px;color:var(--mu);font-size:14.5px}',
    '.sbW label{display:block;font-weight:700;font-size:13.5px;margin:0 0 6px;color:#4a5057}',
    '.sbW input[type=text],.sbW input[type=url],.sbW input[type=tel],.sbW input[type=number],.sbW input[type=date],.sbW textarea,.sbW select{width:100%;border:1px solid #cfd5db;background:#fff;color:var(--ink);border-radius:10px;padding:12px 14px;font:inherit;font-size:15.5px}',
    '.sbW input:focus,.sbW textarea:focus,.sbW select:focus{outline:2px solid var(--tl);outline-offset:0;border-color:var(--tl)}',
    '.sbW textarea{min-height:96px;resize:vertical;line-height:1.5}',
    '.sbF{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.sbF .tam{grid-column:1/-1}',
    '.sbB{font:inherit;font-weight:700;font-size:15px;border:1.5px solid #3f464d;background:#fff;color:#3a4047;border-radius:99px;padding:11px 22px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;line-height:1.2}',
    '.sbB:hover{background:#f1f3f5}.sbB.sm{padding:7px 14px;font-size:13.5px}.sbB[disabled]{opacity:.5;cursor:default}',
    '.sbB.pri{border:0;color:#fff;background:linear-gradient(180deg,var(--p1),var(--p2));box-shadow:0 2px 6px rgba(185,42,93,.3)}.sbB.pri:hover{filter:brightness(1.06)}',
    '.sbB.bad{border-color:#d9a3a3;color:#a32e2e}',
    /* soru-cevap */
    '.sbQ{padding:20px 0;border-bottom:1px solid var(--ln)}.sbQ:last-child{border-bottom:0}.sbQ:first-child{padding-top:6px}',
    '.sbQh{display:flex;gap:14px;align-items:flex-start}.sbQh .sbIc{color:var(--tl);flex:none;margin-top:1px}',
    '.sbQt{flex:1;min-width:0;font-weight:700;font-size:17px;color:#3a4047}.sbQt small{display:block;color:var(--tl);font-size:12.5px;font-weight:700;margin-bottom:2px}',
    '.sbDur{flex:none;font-size:12.5px;font-weight:700;color:#8a929b;background:#eef0f3;border-radius:99px;padding:3px 10px;white-space:nowrap}.sbDur.ok{color:var(--tl);background:var(--tb)}',
    '.sbQa{margin:12px 0 0 44px;display:flex;flex-wrap:wrap;gap:10px}',
    '.sbOp{font:inherit;font-weight:600;font-size:15.5px;border:1.5px solid #c9d0d6;background:#fff;color:#454c54;border-radius:99px;padding:10px 18px;cursor:pointer;display:inline-flex;align-items:center;gap:7px;min-height:44px}',
    '.sbOp:hover{border-color:var(--tl)}.sbOp.on{background:var(--tb);border-color:var(--tl);color:var(--tl)}.sbOp.on::before{content:"✓";font-weight:800}',
    '.sbOp.yn{min-width:120px;justify-content:center;font-size:16px}',
    '.sbQa .sbIn{display:flex;gap:10px;flex-wrap:wrap;width:100%;max-width:560px}.sbQa .sbIn input,.sbQa .sbIn textarea{flex:1;min-width:0}',
    '.sbPrev{margin:12px 0 0 44px;background:var(--tb);color:#245e59;border-radius:10px;padding:9px 13px;font-size:14px}.sbPrev b{font-weight:700}',
    '.sbSum{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:6px}.sbSum b{font-size:15px}',
    '.sbChk{display:flex;flex-direction:column}',
    '.sbChk>div{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--ln)}.sbChk>div:last-child{border-bottom:0}',
    '.sbChk .nk{width:24px;height:24px;border-radius:50%;border:2px solid #c9d0d6;flex:none;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800}',
    '.sbChk .ok .nk{background:var(--ok);border-color:var(--ok);color:#fff}.sbChk .kismi .nk{border-color:var(--wn)}',
    '.sbChk span.tx{flex:1;min-width:0}',
    '.sbSec{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}',
    '.sbSec button{font:inherit;border:2px solid var(--ln);background:#fff;color:var(--ink);border-radius:16px;padding:16px;text-align:left;cursor:pointer}.sbSec button.on{border-color:var(--tl);background:var(--tb)}.sbSec b{display:block;font-size:16px;color:var(--tl)}.sbSec span{font-size:13px;color:var(--mu)}',
    '.sbLink{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.sbLink input{flex:1;min-width:200px}',
    '.sbQR{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.sbQR img{width:132px;height:132px;border:1px solid var(--ln);border-radius:12px;padding:6px;background:#fff}',
    '.sbItem{border:1px solid var(--ln);border-radius:12px;padding:14px;display:flex;gap:12px;justify-content:space-between;align-items:flex-start;background:#fff}',
    '.sbItem+.sbItem{margin-top:10px}.sbItem .ic{min-width:0;flex:1}.sbItem p{margin:4px 0 0;color:var(--mu);font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.sbItem .ac{display:flex;gap:6px;flex:none;flex-wrap:wrap;justify-content:flex-end}',
    '.sbChip{display:inline-flex;align-items:center;gap:6px;background:#eef0f3;border:1px solid var(--ln);border-radius:99px;padding:6px 12px;font-size:13px;font-weight:700}',
    'button.sbChip{font:inherit;font-weight:700;font-size:13px;cursor:pointer}',
    '.sbChips{display:flex;gap:8px;flex-wrap:wrap}',
    '.sbFoto{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}',
    '.sbFoto>div{border:1px solid var(--ln);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column}',
    '.sbFoto img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#eef0f3}',
    '.sbFoto .fb{padding:8px;display:flex;gap:6px;align-items:center}.sbFoto .fb input{flex:1;min-width:0;padding:8px 10px;font-size:14px}',
    '.sbDrop{border:2px dashed #c9d0d6;border-radius:16px;padding:24px;text-align:center;color:var(--mu);background:#fff}.sbDrop.on{border-color:var(--tl);background:var(--tb)}',
    '.sbYt{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:12px}.sbYt img{width:160px;border-radius:10px;border:1px solid var(--ln)}',
    '.sbTb{width:100%;border-collapse:collapse;font-size:14px}.sbTb th{text-align:left;font-size:12.5px;color:var(--mu);padding:8px 10px;border-bottom:1px solid var(--ln);white-space:nowrap}.sbTb td{padding:10px;border-bottom:1px solid var(--ln);vertical-align:top}',
    '.sbBos{padding:26px;text-align:center;color:var(--mu)}',
    '.sbKur{max-width:760px}',
    '.sbMsg{background:#fdecec;color:#8a2020;border-radius:10px;padding:12px 14px}',
    '.sbHatir{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));width:min(360px,calc(100vw - 32px));background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;box-shadow:0 18px 50px rgba(15,31,74,.22);padding:14px;z-index:45;display:flex;gap:12px}',
    '.sbHatir img{width:52px;height:52px;border-radius:14px;object-fit:cover;flex:none;background:#E3F2F2}',
    '.sbHatir b{display:block;font-size:14px;margin-bottom:2px}.sbHatir p{margin:0 0 10px;font-size:13px;color:var(--muted)}',
    '.sbHatir .sbHb{display:flex;gap:8px;flex-wrap:wrap}',
    '@media (max-width:700px){.sbTop{padding:12px 16px}.sbBody{padding:14px 12px 4px}.sbK{padding:18px 16px}.sbF,.sbSec{grid-template-columns:minmax(0,1fr)}.sbQa,.sbPrev{margin-left:0}.sbQh{gap:10px}.sbQh .sbIc svg{width:26px;height:26px}.sbQt{font-size:16.5px}.sbItem{flex-direction:column}.sbItem .ac{justify-content:flex-start}.sbDur{display:none}.sbOp{flex:1 1 auto;justify-content:center}.sbOp.yn{flex:1 1 40%}}',
    'body.sbTam .side,body.sbTam .mbar,body.sbTam #tb,body.sbTam .bnav{display:none!important}body.sbTam .app{display:block}body.sbTam .main{padding:0!important}',
    '.sbW.sbTamW{max-width:none;border-radius:0;min-height:100vh;overflow:visible}',
    '.sbBar{position:sticky;top:0;z-index:6;background:#fff;border-bottom:1px solid var(--ln);padding:10px 20px;display:flex;align-items:center;gap:14px}',
    '.sbBar .sbTt{flex:1;min-width:0;display:flex;align-items:center;gap:14px}.sbBar .sbTt b{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#3a4047}.sbBar .sbPg{flex:1;max-width:360px;margin:0}',
    '.sbGeri{font:inherit;font-weight:700;color:var(--tl);background:none;border:0;cursor:pointer;padding:8px 4px;white-space:nowrap}',
    '.sbBar .sbY{font-weight:800;font-size:19px;color:var(--tl)}.sbBar .sbRz{margin-left:6px}',
    '.sbIn{align-items:flex-start}.sbIn .sbB{align-self:flex-start;flex:none}',
    '.sbForm{max-width:860px;margin:0 auto;padding:22px 16px 80px;display:flex;flex-direction:column;gap:16px}',
    '.sbHd h1{font-size:24px;line-height:1.25}.sbHd p{margin:6px 0 0}',
    '.sbBl h2{display:flex;gap:12px;align-items:center}.sbN{width:30px;height:30px;border-radius:50%;background:var(--tl);color:#fff;font-size:15px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex:none}.sbN.ok{background:var(--ok)}',
    '.sbLogo{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.sbLgB{width:120px;height:120px;border:2px dashed #c9d0d6;border-radius:18px;display:flex;align-items:center;justify-content:center;color:#8a929b;font-size:13px;overflow:hidden;background:#fff}.sbLgB img{width:100%;height:100%;object-fit:contain}',
    '.sbTg{display:flex;background:#eef0f3;border-radius:99px;padding:4px;width:max-content;max-width:100%;margin-bottom:16px}.sbTg button{font:inherit;font-weight:700;font-size:14.5px;border:0;background:none;color:#555d66;padding:9px 18px;border-radius:99px;cursor:pointer}.sbTg button.on{background:#fff;color:var(--tl);box-shadow:0 1px 3px rgba(0,0,0,.12)}',
    '.sbAlt{margin-top:22px;padding-top:18px;border-top:1px solid var(--ln)}.sbAlt h3{font-size:16px;margin-bottom:10px}',
    '@media (max-width:700px){.sbBar{padding:8px 12px;gap:8px}.sbBar .sbPg{display:none}.sbBar .sbTt b{font-size:15px}.sbTg button{padding:9px 12px;font-size:13.5px}}',
    '.sbW.sbW input:not([type=checkbox]):not([type=file]),.sbW.sbW select,.sbW.sbW textarea{background:#fff;color:var(--ink);border-color:#cfd5db}',
    '.sbW.sbW #f_sektor{background:linear-gradient(135deg,var(--p1),var(--p2));color:#fff;border-color:transparent;font-weight:700}.sbW #f_sektor option{background:#fff;color:#333}',
    '.sbPlus{border-style:dashed;color:var(--p2);border-color:var(--p1)}.sbEk{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap}.sbEk input{width:260px;max-width:100%}',
    '.sbPkF{display:flex;flex-wrap:wrap;gap:10px}.sbPf{border:2px solid #cfd5db;background:#fff;border-radius:12px;padding:0;width:88px;height:88px;overflow:hidden;cursor:pointer;font:inherit;font-size:13px;color:#555d66}.sbPf img{width:100%;height:100%;object-fit:cover;display:block}.sbPf.none{padding:6px}.sbPf.on{border-color:var(--p1);box-shadow:0 0 0 3px #f7d3e0}.sbPkT{width:64px;height:64px;border-radius:10px;object-fit:cover;flex:none}'
  ].join('\n');
  function stilEkle() { var s = document.getElementById('sbStil'); if (!s) { s = document.createElement('style'); s.id = 'sbStil'; document.head.appendChild(s); } s.textContent = CSS; }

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

  /* ---------- arama anahtarları (müşteri soruyu farklı yazsa da bulunsun) ---------- */
  var KW = {
    'dugun-mekani': [[/manzara/, 'manzara, deniz, boğaz, doğa, göl'], [/fiziksel/, 'özellik, kolonsuz, havuz, bahçe, salon, tavan'], [/olanak/, 'olanak, hizmet, yemek, menü, catering, süsleme'], [/otopark/, 'otopark, park yeri, araç'], [/birden fazla/, 'aynı anda, birden fazla, aynı gün'], [/engelli/, 'engelli, tekerlekli sandalye'], [/ic tasarim/, 'iç tasarım, dekor, salon'], [/gelin ve damat/, 'gelin odası, damat odası'], [/asansor/, 'asansör'], [/fotograf ekibi/, 'fotoğraf, fotoğrafçı, çekim'], [/sanatci/, 'sanatçı, müzisyen'], [/pasta/, 'pasta, düğün pastası'], [/ikram/, 'ikram, çay, kahve'], [/teras/, 'teras'], [/kafe/, 'kafe, cafe'], [/cocuk menu/, 'çocuk menüsü'], [/oturma plani/, 'oturma planı, masa planı'], [/menu secenek/, 'menü, yemek, kokteyl'], [/isik/, 'ışık, ses, sahne, ekran'], [/vale/, 'vale'], [/servis/, 'servis, saat kaçta, bitiş'], [/muzik/, 'müzik, gürültü, saat'], [/ozel menu/, 'vegan, vejetaryen, glütensiz, çocuk menüsü, diyabetik'], [/davet alani/, 'davet alanı, açık alan, kapalı alan'], [/ekstra/, 'ekstra, ek hizmet, ücretsiz'], [/kisit/, 'alkol, evcil, havai fişek, yasak, kural, kısıtlama'], [/organizasyon turleri/, 'nişan, kına, sünnet, doğum günü, kurumsal, toplantı'], [/gezmek/, 'gezmek, görmek, ziyaret'], [/kapora|odeme/, 'kapora, ödeme, avans, taksit'], [/iptal/, 'iptal, iade, tarih değişikliği']],
    'gelinlikci': [[/tadilat|alterasyon/, 'tadilat, alterasyon, boy kısaltma, beden ayarı'], [/teslim/, 'teslim, kaç hafta, ne zaman hazır'], [/prova/, 'prova, kaç prova'], [/aksesuar/, 'aksesuar, duvak, taç, ayakkabı, eldiven'], [/terzilik/, 'terzi, düğün günü'], [/pazar/, 'pazar, hafta sonu'], [/deneme/, 'deneme, giyebilir miyim'], [/alterasyon/, 'alterasyon, düzeltme'], [/yanimda/, 'yanımda, kaç kişi, eşlik'], [/tarz|model/, 'model, tarz, tasarım'], [/kapora/, 'kapora, ödeme, avans, taksit'], [/iptal/, 'iptal, iade'], [/hizmet/, 'hizmet, kiralama, özel dikim, tesettür, abiye']],
    'guzellik': [[/once/, 'ne kadar önce, rezervasyon, ne zaman'], [/prova/, 'prova, deneme'], [/evde|mekanda/, 'evde, salonda, adrese gelme'], [/sehir disi/, 'şehir dışı, başka şehir'], [/yakin/, 'yakın, anne, kardeş, nedime'], [/kac kisi/, 'kaç kişi, kaç kişiye'], [/stil|tarz/, 'tarz, saç, makyaj, topuz'], [/kapora/, 'kapora, ödeme, avans, taksit'], [/iptal/, 'iptal, iade'], [/gelin icin/, 'gelin makyajı, gelin saçı, gelin hizmetleri, prova'], [/ozel gun/, 'kına, nişan, söz, nikâh, mezuniyet, makyaj'], [/yakinlari ve davet/, 'davet, gelin annesi, gündüz makyajı, gece makyajı'], [/^sac icin/, 'saç, fön, boya, röfle, keratin, kesim, bakım'], [/kas.*kirpik/, 'kaş, kirpik, yüz ağdası, lifting, laminasyon'], [/manikur/, 'manikür, pedikür, oje, tırnak'], [/agda ve/, 'ağda, epilasyon, lazer'], [/baska hangi/, 'damat, cilt bakımı, masaj, solaryum'], [/hizmet/, 'hizmet, ağda, cilt bakımı, kirpik, manikür, epilasyon']],
    'ajans': [[/hangi hizmet/, 'hizmet, ne yapıyorsunuz, tasarım, video, ses, web, reklam, yazılım'], [/sektor/, 'sektör, hangi sektör, hangi alan'], [/nasil calis/, 'nasıl çalışıyorsunuz, online, yüz yüze, süreç'], [/farkli|neden biz/, 'fark, neden siz, avantaj'], [/teslim/, 'teslim, kaç gün, ne zaman, süre'], [/revize/, 'revize, düzeltme, değişiklik'], [/aylik/, 'aylık, paket, abonelik'], [/ucretsiz/, 'ücretsiz, görüşme, tanışma'], [/web sitesi|yazilim/, 'web sitesi, site, yazılım, uygulama'], [/sosyal medya hesab/, 'hesap yönetimi, sosyal medya yönetimi'], [/fatura/, 'fatura'], [/telif|kullanim hakki/, 'telif, hak, kullanım hakkı'], [/kapora/, 'kapora, ödeme, avans, taksit'], [/iptal/, 'iptal, iade']]
  };
  function kwOf(sektor, soru) {
    var l = KW[sektor] || [], s = sade(soru);
    for (var i = 0; i < l.length; i++) if (l[i][0].test(s)) return l[i][1];
    return otoAnahtar(soru).join(', ') || null;
  }

  /* =====================================================================
     FİRMA EKRANI: tek sayfa, tam ekran, yukarıdan aşağı form
     ===================================================================== */
  async function render(root, ctx) {
    stilEkle();
    try { document.body.classList.add('sbTam'); } catch (e) {}
    var sb = ctx.sb, P = ctx.P || {}, uid = P.id, toast = ctx.toast || function () {}, hataYaz = ctx.hata || function (e) { return (e && e.message) || String(e); };
    var S = { f: null, sss: [], foto: [], paket: [], dolu: [], talep: [], cevapsiz: [], bank: {}, view: 'form', edSss: null, edPaket: null, filtre: 'hepsi', yeniSoru: '', menuMod: null, logoU: null, katDiger: false, ekleQ: null, pkFoto: '' };
    var kuyruk = Promise.resolve(), onizT = null;
    function geri() { if (ctx.geri) ctx.geri(); else { try { document.body.classList.remove('sbTam'); } catch (e) {} ctx.go('projeler'); } }
    root.innerHTML = '<div class="sbW"><div class="sbBar"><div class="sbTt"><h1>Asistan Sorbi</h1></div></div><div class="sbForm"><p class="muted">Yükleniyor...</p></div></div>';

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
      bankKur();
    }
    function sektor() { return (S.f && BANK[S.f.sektor]) ? S.f.sektor : 'dugun-mekani'; }
    function sek() { return SEK[sektor()]; }
    function tumSorular() { var b = BANK[sektor()], l = b.oz.concat(b.ss); if (b.menu) l.push(b.menu); return l; }
    function qBul(id) { return tumSorular().filter(function (q) { return q.id === id; })[0]; }
    function satirBul(q) { var s = sade(q.soru); return S.sss.filter(function (x) { return sade(x.soru) === s; })[0]; }
    function bankKur() { S.bank = {}; tumSorular().forEach(function (q) { var r = satirBul(q); if (r) S.bank[q.id] = r.cevap; }); }
    function ozelSorular() { var b = {}; tumSorular().forEach(function (q) { b[sade(q.soru)] = 1; }); return S.sss.filter(function (x) { return !b[sade(x.soru)]; }); }
    function sayim() { return { sss: Object.keys(S.bank).length + ozelSorular().length, foto: S.foto.filter(function (x) { return !/^Menü/.test(x.baslik || ''); }).length, paket: S.paket.length }; }
    function yeniTalep() { return S.talep.filter(function (t) { return t.durum === 'yeni'; }).length; }
    function mesajSay() { return yeniTalep() + S.cevapsiz.length; }
    function link() { return S.f ? pasteLink(S.f.slug) : ''; }
    function bildir() { try { window.dispatchEvent(new CustomEvent('sorbi-degisti', { detail: { yuzde: S.f ? yuzde(S.f, sayim()) : 0, yeni: yeniTalep(), cevapsiz: S.cevapsiz.length } })); } catch (e) {} }
    function fotoUrl(yol) { try { return sb.storage.from('sorbi').getPublicUrl(yol).data.publicUrl; } catch (e) { return ''; } }
    function normFoto() { return S.foto.filter(function (x) { return !/^Menü/.test(x.baslik || ''); }); }
    function menuFoto() { return S.foto.filter(function (x) { return /^Menü/.test(x.baslik || ''); }); }

    /* ---------- üst bant ---------- */
    function barCiz() {
      var bar = root.querySelector('#sbBar'); if (!bar) return;
      if (!S.f) { bar.innerHTML = '<button type="button" class="sbGeri" data-a="geri">‹ Menüye dön</button><div class="sbTt"><b>Asistan Sorbi</b></div>'; return; }
      var p = yuzde(S.f, sayim()), hazir = p >= HAZIR_ESIK;
      if (S.view === 'mesaj') { bar.innerHTML = '<button type="button" class="sbGeri" data-a="forma">‹ Forma dön</button><div class="sbTt"><b>Mesajlar</b></div>'; return; }
      bar.innerHTML = '<button type="button" class="sbGeri" data-a="geri">‹ Menüye dön</button><div class="sbTt"><b>' + esc(S.f.ad) + '</b><span class="sbPg' + (hazir ? ' ok' : '') + '"><i style="width:' + p + '%"></i></span></div><span class="sbY">%' + p + '</span><button type="button" class="sbB sm" data-a="mesaj">Mesajlar' + (mesajSay() ? ' <span class="sbRz">' + mesajSay() + '</span>' : '') + '</button>';
      bildir();
    }
    function iskelet() { root.innerHTML = '<div class="sbW sbTamW"><div class="sbBar" id="sbBar"></div><div class="sbForm" id="sbC"></div></div>'; barCiz(); }
    function formCiz() {
      var c = root.querySelector('#sbC'); if (!c) return; var y = window.scrollY;
      c.innerHTML = !S.f ? kurHtml() : (S.view === 'mesaj' ? mesajHtml() : formHtml());
      if (S.f && S.view === 'form') { qrYaz(); logoGoster(); }
      try { window.scrollTo(0, y); } catch (e) {}
    }
    function ciz() { iskelet(); formCiz(); }

    /* ---------- ilk kurulum ---------- */
    function kurHtml() {
      return '<div class="sbK sbKur"><h2>Sorbi\'yi kuralım</h2><p class="sbNot">İşletme türünü seç. Sorbi buna göre hazır soruları getirir. Sen yalnızca düğmelere basarsın.</p>'
        + '<label>İşletme türü</label><div class="sbSec" id="kSek">'
        + '<button type="button" class="on" data-s="dugun-mekani"><b>Düğün mekânı</b><span>Salon, bahçe, tarih ve paket</span></button>'
        + '<button type="button" data-s="gelinlikci"><b>Gelinlik mağazası</b><span>Model, deneme ve dikim</span></button>'
        + '<button type="button" data-s="guzellik"><b>Güzellik merkezi</b><span>Gelin makyajı, saç, bakım</span></button>'
        + '<button type="button" data-s="ajans"><b>Reklam ajansı / yazılım</b><span>Tasarım, video, ses, web, sosyal medya</span></button></div>'
        + '<div style="margin-top:16px"><label for="kAd">Firma adı</label><input type="text" id="kAd" maxlength="80" value="' + esc(P.firma_adi || '') + '" placeholder="Örn. Botanik Gardens"></div>'
        + '<div class="row" style="margin-top:18px"><button class="sbB pri" type="button" data-a="kur">Sorbi\'yi oluştur</button></div></div>';
    }
    async function kur() {
      var ad = root.querySelector('#kAd').value.trim(); if (!ad) { toast('Firma adını yaz.'); return; }
      var on = root.querySelector('#kSek .on'), sektorSec = on ? on.dataset.s : 'dugun-mekani', deneme = 0, hata = null;
      while (deneme < 4) {
        var slug = slugla(ad) + '-' + rastgele(4);
        var r = await sb.from('sorbi_firma').insert({ uye_id: uid, slug: slug, sektor: sektorSec, ad: ad }).select().single();
        if (!r.error) { S.f = r.data; hata = null; break; }
        hata = r.error; if (!/duplicate|unique|23505/i.test(r.error.message || r.error.code || '')) break; deneme++;
      }
      if (hata) { toast(hataYaz(hata)); return; }
      await yukle(); ciz(); toast('Sorbi oluşturuldu. Yukarıdan aşağı doldurun.');
    }

    /* ---------- soru kartı ---------- */
    function qHtml(q, baslikGoster) {
      var cevap = S.bank[q.id], v = cevap != null ? oku(q, cevap) : null, dolu = cevap != null, a = '';
      if (q.tip === 'yn') a = ['e', 'h'].map(function (k) { return '<button type="button" class="sbOp yn' + (v === k ? ' on' : '') + '" data-a="qYn" data-q="' + q.id + '" data-v="' + k + '">' + (k === 'e' ? 'Evet' : 'Hayır') + '</button>'; }).join('');
      else if (q.tip === 'sec') a = q.sec.map(function (o, i) { return '<button type="button" class="sbOp' + (v === o ? ' on' : '') + '" data-a="qSec" data-q="' + q.id + '" data-v="' + i + '">' + esc(o) + '</button>'; }).join('');
      else if (q.tip === 'cok') {
        var ekstra = (v || []).filter(function (x) { return q.sec.indexOf(x) < 0; });
        a = q.sec.map(function (o, i) { return '<button type="button" class="sbOp' + (v && v.indexOf(o) >= 0 ? ' on' : '') + '" data-a="qCok" data-q="' + q.id + '" data-v="' + i + '">' + esc(o) + '</button>'; }).join('')
          + ekstra.map(function (o, i) { return '<button type="button" class="sbOp on" data-a="qCokX" data-q="' + q.id + '" data-x="' + esc(o) + '">' + esc(o) + ' ✕</button>'; }).join('')
          + (S.ekleQ === q.id ? '<span class="sbEk"><input type="text" maxlength="40" data-ek="' + q.id + '" placeholder="Eklemek istediğinizi yazın"><button type="button" class="sbB sm pri" data-a="qEkle" data-q="' + q.id + '">Ekle</button></span>' : '<button type="button" class="sbOp sbPlus" data-a="qEkAc" data-q="' + q.id + '">+ Başka ekle</button>');
      }
      else if (q.tip === 'say') a = '<div class="sbIn"><input type="number" min="1" max="99999" inputmode="numeric" data-in="' + q.id + '" value="' + esc(v == null ? '' : v) + '" placeholder="' + esc(q.ph || '') + '"><button type="button" class="sbB sm pri" data-a="qSay" data-q="' + q.id + '">Kaydet</button></div>';
      else a = '<div class="sbIn"><textarea data-in="' + q.id + '" maxlength="600" placeholder="' + esc(q.ph || '') + '">' + esc(v == null ? '' : v) + '</textarea><button type="button" class="sbB sm pri" data-a="qMet" data-q="' + q.id + '">Kaydet</button></div>';
      var onizle = dolu ? '<div class="sbPrev"><b>Müşteri şunu görür:</b> ' + esc(cevap) + '</div>' : '';
      return '<div class="sbQ" data-qid="' + q.id + '"><div class="sbQh"><span class="sbIc">' + CHAT + '</span><div class="sbQt">' + (baslikGoster && q.baslik ? '<small>' + esc(q.baslik) + '</small>' : '') + esc(q.soru) + '</div><span class="sbDur' + (dolu ? ' ok' : '') + '">' + (dolu ? 'Cevaplandı' : 'Boş') + '</span></div><div class="sbQa">' + a + '</div>' + onizle + '</div>';
    }
    function kartCiz(q) {
      var el = root.querySelector('[data-qid="' + q.id + '"]'); if (!el) return;
      var tmp = document.createElement('div'); tmp.innerHTML = qHtml(q, !!q.baslik && BANK[sektor()].oz.indexOf(q) >= 0);
      el.replaceWith(tmp.firstChild);
      var sn = root.querySelector('#sbSsN'); if (sn) sn.textContent = BANK[sektor()].ss.filter(function (z) { return S.bank[z.id] != null; }).length;
    }
    async function kalici(q) {
      var cevap = S.bank[q.id], row = satirBul(q), r;
      if (cevap == null) { if (row) { r = await sb.from('sorbi_sss').delete().eq('id', row.id).eq('uye_id', uid); if (r.error) throw r.error; S.sss = S.sss.filter(function (x) { return x.id !== row.id; }); } return; }
      var an = kwOf(sektor(), q.soru);
      if (row) { if (row.cevap === cevap) return; r = await sb.from('sorbi_sss').update({ cevap: cevap, anahtar: an }).eq('id', row.id).eq('uye_id', uid).select().single(); if (r.error) throw r.error; S.sss = S.sss.map(function (x) { return x.id === row.id ? r.data : x; }); }
      else { r = await sb.from('sorbi_sss').insert({ uye_id: uid, soru: q.soru, cevap: cevap, anahtar: an, siralama: S.sss.length }).select().single(); if (r.error) throw r.error; S.sss.push(r.data); }
    }
    function cevapVer(q, cevap) {
      if (cevap == null || cevap === '') delete S.bank[q.id]; else S.bank[q.id] = cevap;
      kartCiz(q); barCiz();
      kuyruk = kuyruk.then(function () { return kalici(q); }).then(function () { barCiz(); onizYenile(); }).catch(async function (err) { toast(hataYaz(err)); try { await yukle(); formCiz(); barCiz(); } catch (e) {} });
    }
    function onizYenile() { /* önizleme kaldırıldı */ }

    /* ---------- bölüm kabuğu ---------- */
    var NO = 0;
    function bolum(baslik, not, ic, tamam) {
      NO++; return '<section class="sbK sbBl"><h2><span class="sbN' + (tamam ? ' ok' : '') + '">' + (tamam ? '✓' : NO) + '</span>' + esc(baslik) + '</h2>' + (not ? '<p class="sbNot">' + not + '</p>' : '') + ic + '</section>';
    }
    function inp(col, lb, v, ph, tip, tam, max) { return '<div' + (tam ? ' class="tam"' : '') + '><label for="f_' + col + '">' + lb + '</label><input type="' + (tip || 'text') + '" id="f_' + col + '" data-f="' + col + '" value="' + esc(v == null ? '' : v) + '" maxlength="' + (max || 120) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '></div>'; }

    /* ---------- tüm form ---------- */
    function formHtml() {
      NO = 0; var f = S.f, dm = f.sektor === 'dugun-mekani', b = BANK[sektor()], s = sek(), n = sayim(), h = '';
      h += '<div class="sbHd"><h1>' + esc(f.ad) + ' · Asistan Sorbi</h1><p class="muted">Yukarıdan aşağı sırayla doldurun. Yazdıklarınız kendiliğinden kaydedilir. Sorbi müşterilerinize yalnızca burada yazdıklarınızdan cevap verir.</p></div>';
      h += bolum('Logonuzu yükleyin', 'Logonuz AI Pro tasarımlarınızda ve videolarınızda otomatik görünür.', '<div class="sbLogo"><div class="sbLgB" id="sbLgB">Logo yok</div><div><button class="sbB pri" type="button" data-a="lgSec" id="sbLgBtn">Logo seç</button> <button class="sbB bad sm" type="button" data-a="lgSil" id="sbLgSil" hidden>Kaldır</button><input type="file" id="sbLg" accept="image/*" hidden></div></div>', !!S.logoU);
      var kat = '';
      if (dm) {
        var k = f.kategori || '', digerMi = k && DUGUN_KAT.indexOf(k) < 0;
        kat = '<div class="tam"><label>Firma kategorisi</label><div class="sbChips">' + DUGUN_KAT.map(function (x, i) { return '<button type="button" class="sbOp' + (k === x ? ' on' : '') + '" data-a="kat" data-v="' + i + '">' + esc(x) + '</button>'; }).join('') + '<button type="button" class="sbOp' + (digerMi || S.katDiger ? ' on' : '') + '" data-a="kat" data-v="d">Diğer</button></div>' + (digerMi || S.katDiger ? '<div style="margin-top:10px"><input type="text" id="f_kategori" data-f="kategori" maxlength="60" value="' + esc(digerMi ? k : '') + '" placeholder="Kategoriyi kendiniz yazın"></div>' : '') + '</div>';
      }
      h += bolum('Firmanızı tanıtın', 'Müşteri Sorbi\'ye "siz kimsiniz" diye sorunca bunları okur.', '<div class="sbF"><div><label for="f_ad">Firma adı</label><input type="text" id="f_ad" data-f="ad" maxlength="80" value="' + esc(f.ad) + '"></div><div><label for="f_sektor">İşletme türü</label><select id="f_sektor" data-f="sektor">' + Object.keys(SEK).map(function (x) { return '<option value="' + x + '"' + (f.sektor === x ? ' selected' : '') + '>' + SEK[x].ad + '</option>'; }).join('') + '</select></div>' + kat
        + inp('yetkili1', 'Yetkili 1 · adı soyadı', f.yetkili1, '', 'text', 0, 80) + inp('yetkili2', 'Yetkili 2 · adı soyadı', f.yetkili2, '', 'text', 0, 80)
        + inp('slogan', 'Kısa tanıtım cümlesi', f.slogan, 'Örn. Bahçede açık hava düğünü ve kapalı salon', 'text', 1, 120)
        + '<div class="tam"><label for="f_hakkimizda">Hakkımızda</label><textarea id="f_hakkimizda" data-f="hakkimizda" maxlength="1200" placeholder="Firmanızı, kuruluş yılınızı, farkınızı birkaç cümleyle anlatın.">' + esc(f.hakkimizda || '') + '</textarea></div>'
        + (dm ? inp('kapasite_salon', 'Kapalı salon kapasitesi (kişi)', f.kapasite_salon, '400', 'number', 0, 6) + inp('kapasite_bahce', 'Açık alan / bahçe kapasitesi (kişi)', f.kapasite_bahce, '600', 'number', 0, 6) : '')
        + '</div><p class="muted small" style="margin:12px 0 0">Yetkili adları müşteriye gösterilmez, yalnızca sizde ve AI Pro\'da durur.</p>', !!(f.ad && f.slogan && f.hakkimizda));
      h += bolum('İletişim bilgileri', 'Müşteri size buradan ulaşır.', '<div class="sbF">' + inp('tel', 'Telefon (cep)', f.tel, '0 5xx xxx xx xx', 'tel', 0, 30) + inp('whatsapp', 'WhatsApp numarası', f.whatsapp, '0 5xx xxx xx xx', 'tel', 0, 30) + inp('is_tel', 'İş telefonu', f.is_tel, '0 (312) 000 00 00', 'tel', 0, 30) + inp('randevu_tel', 'Randevu telefonu (farklıysa)', f.randevu_tel, '', 'tel', 0, 30) + inp('eposta', 'E-posta', f.eposta, 'ornek@firma.com', 'email', 0, 80) + inp('web', 'Web adresi', f.web, 'www.firma.com', 'text', 0, 120) + inp('adres', 'Adres', f.adres, 'Mahalle, cadde, ilçe, şehir', 'text', 1, 200) + inp('harita_link', 'Harita linki', f.harita_link, 'Google Haritalar\'dan paylaş linki', 'url', 0, 300) + inp('saatler', 'Çalışma saatleri', f.saatler, 'Örn. Her gün 10.00 – 19.00', 'text', 0, 120) + '</div>', !!((f.tel || f.randevu_tel) && f.adres));
      var nf = normFoto(), id = ytId(f.video_url);
      h += bolum('Fotoğraflar', s.gez + ' en güzel fotoğraflarını ekleyin. En az 4, en çok 40 fotoğraf. Müşteri Sorbi\'den fotoğrafları isteyince bunları görür.', '<div class="sbDrop" id="sbDr"><input type="file" id="sbFi" accept="image/*" multiple hidden><button class="sbB pri" type="button" data-a="fSec">Fotoğraf seç</button><p class="small" style="margin:8px 0 0">ya da buraya sürükleyin. Büyük fotoğraflar otomatik küçültülür.</p><p class="small" id="sbUp" style="margin:6px 0 0"></p></div><div style="margin-top:16px">' + fotoGrid(nf, s.fotoYer) + '</div>', nf.length >= 4);
      h += bolum('Tanıtım videosu', 'Videoyu YouTube\'a <b>"Listelenmeyen"</b> olarak yükleyin, linkini yapıştırın.', '<form id="sbVF" class="row" style="flex-wrap:nowrap"><input type="url" id="vUrl" style="flex:1;min-width:0" value="' + esc(f.video_url || '') + '" placeholder="https://www.youtube.com/watch?v=..." maxlength="300"><button class="sbB pri" type="submit">Kaydet</button></form>'
        + (id ? '<div class="sbYt"><img src="https://img.youtube.com/vi/' + id + '/hqdefault.jpg" alt=""><div><b>Video bağlandı</b><p class="sbNot" style="margin:2px 0 8px">Müşteri "videoyu izle" deyince açılır.</p><button class="sbB sm bad" type="button" data-a="vSil">Videoyu kaldır</button></div></div>' : (f.video_url ? '<p class="sbMsg" style="margin-top:12px">Bu link bir YouTube linkine benzemiyor.</p>' : '')), !!id);
      if (b.menu) {
        var mod = S.menuMod || (S.bank.menu ? 'yazi' : 'foto'), mf = menuFoto();
        h += bolum('Menü', 'Menünüzü nasıl vermek istersiniz?', '<div class="sbTg"><button type="button" class="' + (mod === 'foto' ? 'on' : '') + '" data-a="menuMod" data-v="foto">Fotoğraf olarak yükle</button><button type="button" class="' + (mod === 'yazi' ? 'on' : '') + '" data-a="menuMod" data-v="yazi">Yazı olarak yaz</button></div>'
          + (mod === 'foto' ? '<div class="sbDrop" id="sbDr2"><input type="file" id="sbFm" accept="image/*" multiple hidden><button class="sbB pri" type="button" data-a="mSec">Menü fotoğrafı seç</button><p class="small" id="sbUp2" style="margin:8px 0 0"></p></div><div style="margin-top:16px">' + fotoGrid(mf, 'Menü adı', true) + '</div>' : qHtml(b.menu, false)), mf.length > 0 || S.bank.menu != null);
      }
      var oz = b.oz.filter(function (q) { return true; });
      h += bolum(dm ? 'Mekân özellikleri ve hizmetler' : 'Verdiğiniz hizmetler', 'İşaretleyerek ilerleyin. Birden fazla seçebilirsiniz. Cevap cümlesini Sorbi kurar.', oz.map(function (q) { return qHtml(q, true); }).join(''), oz.some(function (q) { return S.bank[q.id] != null; }));
      var cevS = b.ss.filter(function (q) { return S.bank[q.id] != null; }).length, ozel = ozelSorular(), ed = S.edSss ? S.sss.filter(function (x) { return x.id === S.edSss; })[0] : null;
      h += bolum('Sık sorulan sorular', 'Her sorunun altından cevabınızı seçin. En az 8 soruyu cevaplayın. Şu an <b id="sbSsN">' + cevS + '</b> / ' + b.ss.length + '.', b.ss.map(function (q) { return qHtml(q, false); }).join('')
        + '<div class="sbAlt"><h3>' + (ed ? 'Soruyu düzenle' : 'Kendi sorunuzu ekleyin') + '</h3><form id="sbSF" autocomplete="off"><div class="stack"><div><label for="sSo">Soru</label><input type="text" id="sSo" maxlength="200" required value="' + esc(ed ? ed.soru : S.yeniSoru) + '" placeholder="Örn. Çocuklar için oyun alanı var mı?"></div><div><label for="sCe">Cevap</label><textarea id="sCe" maxlength="1500" required placeholder="Müşteriye verilecek cevabı yazın.">' + esc(ed ? ed.cevap : '') + '</textarea></div><div class="row"><button class="sbB pri" type="submit">' + (ed ? 'Güncelle' : 'Ekle') + '</button>' + (ed ? '<button class="sbB" type="button" data-a="sssIptal">Vazgeç</button>' : '') + '</div></div></form>'
        + (ozel.length ? ozel.map(function (x) { return '<div class="sbItem"><div class="ic"><b>' + esc(x.soru) + '</b><p>' + esc(x.cevap) + '</p></div><div class="ac"><button class="sbB sm" type="button" data-a="sssEd" data-id="' + x.id + '">Düzenle</button><button class="sbB sm bad" type="button" data-a="sssSil" data-id="' + x.id + '">Sil</button></div></div>'; }).join('') : '') + '</div>', n.sss >= 8);
      var ed2 = S.edPaket ? S.paket.filter(function (x) { return x.id === S.edPaket; })[0] : null;
      h += bolum('Fiyatlar', 'Müşteri "fiyatlar" deyince bu kartları görür. Hafta içi ve hafta sonu fiyatı farklıysa iki ayrı satır ekleyin. Fiyat boşsa "fiyat için sorunuz" yazar.',
        '<form id="sbPF" autocomplete="off"><div class="sbF"><div><label for="pAd">Ad</label><input type="text" id="pAd" required maxlength="60" value="' + esc(ed2 ? ed2.ad : '') + '" placeholder="' + esc(s.paketAd) + '"></div><div class="sbF" style="grid-template-columns:1fr 1fr;gap:10px"><div><label for="pFi">Fiyat (₺)</label><input type="number" id="pFi" min="0" step="1" value="' + (ed2 && ed2.fiyat != null ? esc(ed2.fiyat) : '') + '" placeholder="1850"></div><div><label for="pBi">Fiyat türü</label><select id="pBi">' + BIRIMLER.map(function (x) { return '<option' + ((ed2 ? ed2.birim : s.birim) === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></div></div>'
        + '<div class="tam"><label for="pOz">Kısa özet</label><input type="text" id="pOz" maxlength="120" value="' + esc(ed2 ? (ed2.ozet || '') : '') + '" placeholder="' + esc(s.ozetYer) + '"></div><div class="tam"><label for="pIc">İçinde neler var? (her satıra bir madde)</label><textarea id="pIc" maxlength="800" placeholder="' + esc(s.icYer) + '">' + esc(ed2 ? (ed2.icerik || '') : '') + '</textarea></div>' + pkFotoHtml() + '</div><div class="row" style="margin-top:16px"><button class="sbB pri" type="submit">' + (ed2 ? 'Güncelle' : 'Fiyatı ekle') + '</button>' + (ed2 ? '<button class="sbB" type="button" data-a="pkIptal">Vazgeç</button>' : '') + '</div></form>'
        + (S.paket.length ? '<div class="sbAlt"><h3>Fiyatlarınız (' + S.paket.length + ')</h3>' + S.paket.map(function (x) { return '<div class="sbItem">' + (x.foto_yol ? '<img class="sbPkT" src="' + esc(fotoUrl(x.foto_yol)) + '" alt="">' : '') + '<div class="ic"><b>' + esc(x.ad) + '</b> <span class="muted">· ' + (x.fiyat != null ? Number(x.fiyat).toLocaleString('tr-TR') + ' ₺ ' + esc(x.birim) : 'fiyat sorunuz') + '</span>' + (x.ozet ? '<p>' + esc(x.ozet) + '</p>' : '') + (x.icerik ? '<p class="small">' + esc(x.icerik) + '</p>' : '') + '</div><div class="ac"><button class="sbB sm" type="button" data-a="pkEd" data-id="' + x.id + '">Düzenle</button><button class="sbB sm bad" type="button" data-a="pkSil" data-id="' + x.id + '">Sil</button></div></div>'; }).join('') + '</div>' : '')
        + '<div class="sbAlt"><div class="sbF"><div class="tam"><label for="f_fiyat_notu">Fiyat notu (fiyatların altında görünür)</label><input type="text" id="f_fiyat_notu" data-f="fiyat_notu" maxlength="300" value="' + esc(f.fiyat_notu || '') + '" placeholder="Örn. Fiyatlar KDV dahildir."></div></div></div>'
        + (dm ? '<div class="sbAlt"><h3>Dolu tarihler</h3><p class="sbNot">Dolu günleri ekleyin. Müşteri tarih sorunca Sorbi "bu tarih dolu" der ve yakın boş günleri önerir.</p><form id="sbDF" class="row" style="flex-wrap:nowrap"><input type="date" id="dTar" required style="flex:1;min-width:0"><button class="sbB pri" type="submit">Ekle</button></form><div class="sbChips" style="margin-top:14px">' + (S.dolu.length ? S.dolu.map(function (x) { return '<span class="sbChip">' + esc(gunYaz(x.tarih)) + ' <button type="button" class="sbB sm" style="padding:0 8px" data-a="dSil" data-id="' + x.id + '" aria-label="Tarihi sil">✕</button></span>'; }).join('') : '<span class="muted small">Henüz dolu tarih eklenmedi.</span>') + '</div></div>' : ''), S.paket.length > 0);
      h += bolum('Kampanya', 'Kampanya yazarsanız Sorbi\'nin "Kampanyamızı gör" düğmesi açılır. Boş bırakırsanız görünmez.', '<form id="sbKF"><div class="stack"><div><label for="kBa">Kampanya başlığı</label><input type="text" id="kBa" maxlength="100" value="' + esc(f.kampanya_baslik || '') + '" placeholder="Örn. Hafta içi düğünlerde %15 indirim"></div><div><label for="kMe">Açıklama</label><textarea id="kMe" maxlength="400" placeholder="Kimler yararlanır, hangi tarihler arasında geçerli?">' + esc(f.kampanya_metin || '') + '</textarea></div><div class="row"><button class="sbB pri" type="submit">Kaydet</button>' + (f.kampanya_baslik ? '<button class="sbB bad" type="button" data-a="kampSil">Kampanyayı kaldır</button>' : '') + '</div></div></form>', !!f.kampanya_baslik);
      var l = link();
      h += bolum('Yayına alın', 'Bu linki Instagram biyografinize, WhatsApp\'a ve broşürlerinize koyun. Müşteri giriş yapmadan Sorbi ile konuşur.', '<div class="sbLink"><input type="text" id="sbLk" readonly value="' + esc(l) + '" aria-label="Sorbi linki"><button class="sbB pri" type="button" data-a="kopyala">Kopyala</button><a class="sbB" href="' + esc(l) + '" target="_blank" rel="noopener">Sorbi\'yi aç</a></div><div class="sbQR" style="margin-top:18px"><img id="sbQr" alt="Sorbi QR kodu" width="132" height="132"><div><b>QR kod</b><p class="sbNot" style="margin:2px 0 8px">Masaya, vitrine ya da davetiyeye koyabilirsiniz.</p><button class="sbB sm" type="button" data-a="qrindir">QR kodu indir</button></div></div><div class="row between" style="margin-top:18px"><div><b>Asistan açık mı?</b><p class="sbNot" style="margin:0">Kapatırsanız link açılır ama Sorbi cevap vermez.</p></div><label style="display:flex;gap:8px;align-items:center;margin:0;font-weight:700"><input type="checkbox" id="sbAkt" style="width:auto"' + (f.aktif ? ' checked' : '') + '> Açık</label></div>', false);
      return h;
    }
    function pkFotoHtml() {
      var L = normFoto(); if (!L.length) return '<div class="tam"><label>Bu fiyatın fotoğrafı (isteğe bağlı)</label><p class="sbNot" style="margin:0">Önce yukarıdaki Fotoğraflar bölümüne fotoğraf yükleyin; sonra buradan seçebilirsiniz.</p></div>';
      var cur = S.pkFoto;
      return '<div class="tam"><label>Bu fiyatın fotoğrafı (isteğe bağlı)</label><div class="sbPkF"><button type="button" class="sbPf none' + (!cur ? ' on' : '') + '" data-a="pkFoto" data-y="">Fotoğraf yok</button>' + L.map(function (x) { return '<button type="button" class="sbPf' + (cur === x.yol ? ' on' : '') + '" data-a="pkFoto" data-y="' + esc(x.yol) + '" aria-label="Fotoğraf seç"><img src="' + esc(fotoUrl(x.yol)) + '" alt="" loading="lazy"></button>'; }).join('') + '</div></div>';
    }
    function fotoGrid(L, yer, menu) {
      if (!L.length) return '<div class="sbBos">Henüz eklenmedi.</div>';
      return '<div class="sbFoto">' + L.map(function (x) { return '<div><img src="' + esc(fotoUrl(x.yol)) + '" alt="" loading="lazy"><div class="fb"><input type="text" data-a="fBas" data-menu="' + (menu ? 1 : 0) + '" data-id="' + x.id + '" value="' + esc(menu ? String(x.baslik || '').replace(/^Menü\s*/, '') : (x.baslik || '')) + '" maxlength="60" placeholder="' + esc(yer) + '" aria-label="Başlık"><button class="sbB sm bad" type="button" data-a="fSil" data-id="' + x.id + '" aria-label="Sil">Sil</button></div></div>'; }).join('') + '</div>';
    }
    function qrYaz() { var i = root.querySelector('#sbQr'); if (!i) return; var u = qrPng(link(), 600); if (u) i.src = u; else i.hidden = true; }

    /* ---------- logo (AI Pro'daki logo ile aynı yer) ---------- */
    async function logoGoster() {
      var bx = root.querySelector('#sbLgB'); if (!bx) return;
      try { var r = await sb.storage.from('icerikler').createSignedUrl(uid + '/logo.png', 3600); S.logoU = r && r.data && r.data.signedUrl || null; } catch (e) { S.logoU = null; }
      bx = root.querySelector('#sbLgB'); if (!bx) return;
      if (S.logoU) { bx.innerHTML = '<img src="' + esc(S.logoU) + '?t=' + Date.now() + '" alt="Logo">'; var b1 = root.querySelector('#sbLgBtn'), b2 = root.querySelector('#sbLgSil'); if (b1) b1.textContent = 'Logoyu değiştir'; if (b2) b2.hidden = false; }
    }
    async function logoYukle(file) {
      if (!file) return;
      var r = await sb.storage.from('icerikler').upload(uid + '/logo.png', file, { upsert: true, contentType: file.type || 'image/png' });
      if (r.error) { toast(hataYaz(r.error)); return; }
      try { var rd = new FileReader(); rd.onload = function () { try { localStorage.setItem('aipro_logo', rd.result); } catch (e) {} }; rd.readAsDataURL(file); } catch (e) {}
      toast('Logo yüklendi.'); formCiz();
    }

    /* ---------- kayıtlar ---------- */
    async function firmaGuncelle(u, mesaj) {
      u.guncelleme = new Date().toISOString();
      var r = await sb.from('sorbi_firma').update(u).eq('uye_id', uid).select().single();
      if (r.error) { toast(hataYaz(r.error)); return false; }
      S.f = r.data; if (mesaj) toast(mesaj); barCiz(); return true;
    }
    async function alanKaydet(t) {
      var col = t.dataset.f, v = t.value.trim();
      if (col === 'ad' && !v) { toast('Firma adı boş olamaz.'); t.value = S.f.ad; return; }
      if (col === 'kapasite_salon' || col === 'kapasite_bahce') v = v === '' ? null : Math.max(0, Math.min(999999, parseInt(v, 10) || 0)); else if (col !== 'ad' && col !== 'sektor') v = v || null;
      var eski = S.f.sektor, u = {}; u[col] = v;
      if (await firmaGuncelle(u, 'Kaydedildi.')) { if (col === 'sektor' && S.f.sektor !== eski) { bankKur(); S.menuMod = null; formCiz(); } }
    }
    async function fotoYukle(dosyalar, menu) {
      var d = Array.prototype.slice.call(dosyalar || []).filter(function (x) { return /^image\//.test(x.type); });
      var up = root.querySelector(menu ? '#sbUp2' : '#sbUp');
      if (!d.length) { toast('Fotoğraf dosyası seçin.'); return; }
      var kalan = 40 - S.foto.length; if (kalan <= 0) { toast('En fazla 40 fotoğraf eklenebilir.'); return; }
      d = d.slice(0, kalan); var ok = 0, hata = null;
      for (var i = 0; i < d.length; i++) {
        if (up) up.textContent = (i + 1) + ' / ' + d.length + ' yükleniyor...';
        try {
          var b = await kucult(d[i], 1600, 0.82), yol = uid + '/' + Date.now() + '-' + rastgele(5) + '.jpg';
          var u = await sb.storage.from('sorbi').upload(yol, b, { contentType: 'image/jpeg', cacheControl: '31536000', upsert: false });
          if (u.error) throw u.error;
          var r = await sb.from('sorbi_foto').insert({ uye_id: uid, yol: yol, baslik: menu ? 'Menü' : '', siralama: S.foto.length + ok });
          if (r.error) { try { await sb.storage.from('sorbi').remove([yol]); } catch (e) {} throw r.error; }
          ok++;
        } catch (e) { hata = e; }
      }
      await yukle(); formCiz(); barCiz();
      if (ok) toast(ok + ' fotoğraf eklendi.'); if (hata) toast(hataYaz(hata));
    }
    async function videoKaydet() {
      var v = root.querySelector('#vUrl').value.trim();
      if (v && !ytId(v)) { toast('Bu bir YouTube linki değil.'); return; }
      if (await firmaGuncelle({ video_url: v || null }, v ? 'Video kaydedildi.' : 'Video kaldırıldı.')) formCiz();
    }
    async function sssKaydet() {
      var so = root.querySelector('#sSo').value.trim(), ce = root.querySelector('#sCe').value.trim();
      if (!so || !ce) { toast('Soru ve cevabı yazın.'); return; }
      var an = kwOf(sektor(), so), r;
      if (S.edSss) r = await sb.from('sorbi_sss').update({ soru: so, cevap: ce, anahtar: an }).eq('id', S.edSss).eq('uye_id', uid);
      else r = await sb.from('sorbi_sss').insert({ uye_id: uid, soru: so, cevap: ce, anahtar: an, siralama: S.sss.length });
      if (r.error) { toast(hataYaz(r.error)); return; }
      var d = !!S.edSss; S.edSss = null; S.yeniSoru = ''; await yukle(); formCiz(); barCiz(); toast(d ? 'Güncellendi.' : 'Eklendi. Sorbi artık bu soruyu biliyor.');
    }
    async function paketKaydet() {
      var ad = root.querySelector('#pAd').value.trim(); if (!ad) { toast('Adını yazın.'); return; }
      var fi = root.querySelector('#pFi').value.trim();
      var o = { ad: ad, fiyat: fi === '' ? null : Math.max(0, Number(fi) || 0), birim: root.querySelector('#pBi').value, ozet: root.querySelector('#pOz').value.trim() || null, icerik: root.querySelector('#pIc').value.trim() || null, foto_yol: S.pkFoto || null };
      var r = S.edPaket ? await sb.from('sorbi_paket').update(o).eq('id', S.edPaket).eq('uye_id', uid) : await sb.from('sorbi_paket').insert(Object.assign({ uye_id: uid, siralama: S.paket.length }, o));
      if (r.error) { toast(hataYaz(r.error)); return; }
      var d = !!S.edPaket; S.edPaket = null; S.pkFoto = ''; await yukle(); formCiz(); barCiz(); toast(d ? 'Güncellendi.' : 'Eklendi.');
    }
    async function doluEkle() {
      var t = root.querySelector('#dTar').value; if (!t) return;
      var r = await sb.from('sorbi_dolu_tarih').insert({ uye_id: uid, tarih: t });
      if (r.error) { toast(/duplicate|unique/i.test(r.error.message || '') ? 'Bu tarih zaten ekli.' : hataYaz(r.error)); return; }
      await yukle(); formCiz();
    }

    /* ---------- mesajlar ---------- */
    function mesajHtml() {
      var L = S.talep.filter(function (t) { return S.filtre === 'hepsi' || (S.filtre === 'yeni' ? t.durum === 'yeni' : t.kaynak === S.filtre); });
      var nL = S.talep.filter(function (t) { return t.kaynak === 'link'; }).length, nT = S.talep.length - nL;
      var chip = function (k, ad, n) { return '<button type="button" class="sbChip" data-a="filtre" data-k="' + k + '"' + (S.filtre === k ? ' style="background:var(--tl);color:#fff;border-color:var(--tl)"' : '') + '>' + ad + ' (' + n + ')</button>'; };
      var satir = L.map(function (t) {
        var wa = telWa(t.tel);
        return '<tr><td>' + esc(tarihYaz(t.olusturma)) + '</td><td><b>' + esc(TUR[t.tur] || t.tur) + '</b><br><span class="muted small">' + (t.kaynak === 'temsilci' ? 'AI Pro temsilcisinden' + (t.temsilci ? ' (' + esc(t.temsilci) + ')' : '') : 'Link üzerinden') + '</span></td>'
          + '<td><b>' + esc(t.ad) + '</b><br><a href="tel:' + esc(String(t.tel).replace(/[^\d+]/g, '')) + '">' + esc(t.tel) + '</a>' + (wa ? ' · <a href="https://wa.me/' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '</td>'
          + '<td>' + esc(t.tarih || '-') + (t.kisi ? '<br><span class="muted small">' + esc(t.kisi) + ' kişi</span>' : '') + '</td><td style="max-width:260px;overflow-wrap:anywhere">' + esc(t.nott || '') + '</td>'
          + '<td><select data-a="tDur" data-id="' + t.id + '" aria-label="Durum" style="padding:6px 8px;font-size:13px">' + Object.keys(DURUM).map(function (k) { return '<option value="' + k + '"' + (t.durum === k ? ' selected' : '') + '>' + DURUM[k] + '</option>'; }).join('') + '</select></td>'
          + '<td><button class="sbB sm bad" type="button" data-a="tSil" data-id="' + t.id + '">Sil</button></td></tr>';
      }).join('');
      var cv = S.cevapsiz.length ? S.cevapsiz.map(function (x) {
        return '<div class="sbQ"><div class="sbQh"><span class="sbIc">' + CHAT + '</span><div class="sbQt">' + esc(x.soru) + '</div><span class="sbDur">' + x.adet + ' kez soruldu</span></div><div class="sbQa"><div class="sbIn"><textarea data-cv="' + x.id + '" maxlength="1500" placeholder="Cevabınızı yazın. Sorbi bundan sonra bu soruyu bilir."></textarea><button class="sbB sm pri" type="button" data-a="cvEkle" data-id="' + x.id + '">Kaydet</button><button class="sbB sm" type="button" data-a="cvYok" data-id="' + x.id + '">Yoksay</button></div></div></div>';
      }).join('') : '<div class="sbBos">Cevabı olmayan soru yok. Müşteriler Sorbi\'nin bilmediği bir şey sorarsa burada görünür.</div>';
      return '<div class="sbK"><div class="row between"><div><h2>Gelen mesajlar</h2><p class="sbNot" style="margin:0">Müşterilerin bıraktığı randevu ve görüşme talepleri. Yalnızca sizin panelinizde görünür.</p></div><button class="sbB" type="button" data-a="csv"' + (S.talep.length ? '' : ' disabled') + '>Excel olarak indir</button></div>'
        + '<div class="sbChips" style="margin:16px 0">' + chip('hepsi', 'Hepsi', S.talep.length) + chip('yeni', 'Yeni', yeniTalep()) + chip('link', 'Link üzerinden', nL) + chip('temsilci', 'AI Pro temsilcisinden', nT) + '</div>'
        + (L.length ? '<div class="tw"><table class="sbTb"><thead><tr><th>Zaman</th><th>Tür</th><th>Müşteri</th><th>İstenen tarih</th><th>Not</th><th>Durum</th><th></th></tr></thead><tbody>' + satir + '</tbody></table></div>' : '<div class="sbBos">Burada gösterilecek mesaj yok.</div>') + '</div>'
        + '<div class="sbK"><h2>Cevabı olmayan sorular (' + S.cevapsiz.length + ')</h2><p class="sbNot">Müşteriler Sorbi\'ye bilmediği bir şey sorunca soru buraya düşer. Cevabı yazın, Sorbi bir daha bilsin.</p>' + cv + '</div>';
    }
    function csvIndir() {
      var h = ['Zaman', 'Tür', 'Kaynak', 'Temsilci', 'Ad', 'Telefon', 'İstenen tarih', 'Kişi', 'Not', 'Durum'];
      var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
      var satir = S.talep.map(function (t) { return [tarihYaz(t.olusturma), TUR[t.tur] || t.tur, t.kaynak === 'temsilci' ? 'AI Pro temsilcisinden' : 'Link üzerinden', t.temsilci || '', t.ad, t.tel, t.tarih || '', t.kisi || '', t.nott || '', DURUM[t.durum] || t.durum].map(q).join(';'); });
      indir('sorbi-talepler.csv', ['﻿' + h.map(q).join(';') + '\r\n' + satir.join('\r\n')], 'text/csv;charset=utf-8');
    }
    async function cevapla(id) {
      var x = S.cevapsiz.filter(function (z) { return String(z.id) === String(id); })[0]; if (!x) return;
      var ta = root.querySelector('[data-cv="' + id + '"]'), ce = ta ? ta.value.trim() : ''; if (!ce) { toast('Önce cevabı yazın.'); return; }
      var a = await sb.from('sorbi_sss').insert({ uye_id: uid, soru: x.soru, cevap: ce, anahtar: kwOf(sektor(), x.soru), siralama: S.sss.length });
      if (a.error) { toast(hataYaz(a.error)); return; }
      var b = await sb.from('sorbi_cevapsiz').update({ durum: 'cevaplandi' }).eq('id', x.id).eq('uye_id', uid);
      if (b.error) { toast(hataYaz(b.error)); return; }
      await yukle(); formCiz(); barCiz(); toast('Kaydedildi. Sorbi artık bu soruyu biliyor.');
    }

    /* ---------- olaylar ---------- */
    root.onclick = async function (e) {
      var s = e.target.closest('#kSek button'); if (s) { root.querySelectorAll('#kSek button').forEach(function (b) { b.classList.toggle('on', b === s); }); return; }
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.dataset.a, id = b.dataset.id, q = b.dataset.q ? qBul(b.dataset.q) : null;
      try {
        if (a === 'geri') geri();
        else if (a === 'mesaj') { S.view = 'mesaj'; formCiz(); barCiz(); try { window.scrollTo(0, 0); } catch (x) {} }
        else if (a === 'forma') { S.view = 'form'; formCiz(); barCiz(); }
        else if (a === 'qYn' && q) { var cur = S.bank[q.id] != null ? oku(q, S.bank[q.id]) : null; cevapVer(q, cur === b.dataset.v ? null : cumle(q, b.dataset.v)); }
        else if (a === 'qSec' && q) { var o = q.sec[Number(b.dataset.v)], c2 = S.bank[q.id] != null ? oku(q, S.bank[q.id]) : null; cevapVer(q, c2 === o ? null : cumle(q, o)); }
        else if (a === 'qCokX' && q) { var xv = b.dataset.x, l3 = (S.bank[q.id] != null ? oku(q, S.bank[q.id]) : null) || []; l3 = l3.filter(function (z) { return z !== xv; }); cevapVer(q, l3.length ? cumle(q, l3) : null); }
        else if (a === 'qEkAc' && q) { S.ekleQ = q.id; kartCiz(q); var ei = root.querySelector('[data-ek="' + q.id + '"]'); if (ei) ei.focus(); }
        else if (a === 'qEkle' && q) {
          var ei2 = root.querySelector('[data-ek="' + q.id + '"]'), ev = ei2 ? ei2.value.replace(/[,;]/g, ' ').replace(/\s+/g, ' ').trim() : '';
          S.ekleQ = null;
          if (!ev) { kartCiz(q); return; }
          var l4 = (S.bank[q.id] != null ? oku(q, S.bank[q.id]) : null) || [];
          var var1 = q.sec.filter(function (z) { return sade(z) === sade(ev); })[0] || ev;
          if (l4.indexOf(var1) < 0) l4 = l4.concat([var1]);
          l4 = q.sec.filter(function (z) { return l4.indexOf(z) >= 0; }).concat(l4.filter(function (z) { return q.sec.indexOf(z) < 0; }));
          cevapVer(q, cumle(q, l4)); toast('Eklendi.');
        }
        else if (a === 'qCok' && q) { var o2 = q.sec[Number(b.dataset.v)], l = (S.bank[q.id] != null ? oku(q, S.bank[q.id]) : null) || []; l = l.indexOf(o2) >= 0 ? l.filter(function (z) { return z !== o2; }) : l.concat([o2]); l = q.sec.filter(function (z) { return l.indexOf(z) >= 0; }).concat(l.filter(function (z) { return q.sec.indexOf(z) < 0; })); cevapVer(q, l.length ? cumle(q, l) : null); }
        else if ((a === 'qSay' || a === 'qMet') && q) {
          var el = root.querySelector('[data-in="' + q.id + '"]'), v = el ? el.value.trim() : '';
          if (a === 'qSay' && v && !(Number(v) >= 1)) { toast('Bir sayı yazın.'); return; }
          cevapVer(q, v ? cumle(q, a === 'qSay' ? String(parseInt(v, 10)) : v) : null); if (v) toast('Kaydetti.'.replace('Kaydetti', 'Kaydedildi'));
        }
        else if (a === 'kur') await kur();
        else if (a === 'kat') { var dv = b.dataset.v; if (dv === 'd') { S.katDiger = true; formCiz(); var ki = root.querySelector('#f_kategori'); if (ki) ki.focus(); } else { S.katDiger = false; if (await firmaGuncelle({ kategori: DUGUN_KAT[Number(dv)] }, 'Kaydedildi.')) formCiz(); } }
        else if (a === 'lgSec') root.querySelector('#sbLg').click();
        else if (a === 'lgSil') { if (!confirm('Logo kaldırılsın mı? Tasarım ve videolarda otomatik gelmeyecek.')) return; try { await sb.storage.from('icerikler').remove([uid + '/logo.png']); } catch (x) {} try { localStorage.removeItem('aipro_logo'); } catch (x) {} S.logoU = null; formCiz(); }
        else if (a === 'menuMod') { S.menuMod = b.dataset.v; formCiz(); }
        else if (a === 'mSec') root.querySelector('#sbFm').click();
        else if (a === 'kopyala') { var i = root.querySelector('#sbLk'); kopyala(i.value, function () { toast('Link kopyalandı.'); }); }
        else if (a === 'qrindir') { var u = qrPng(link(), 900); if (!u) { toast('QR kod oluşturulamadı.'); return; } var an = document.createElement('a'); an.href = u; an.download = 'sorbi-qr-' + S.f.slug + '.png'; document.body.appendChild(an); an.click(); an.remove(); }
        else if (a === 'sssEd') { S.edSss = Number(id); formCiz(); var so = root.querySelector('#sSo'); if (so) so.scrollIntoView({ block: 'center' }); }
        else if (a === 'sssIptal') { S.edSss = null; formCiz(); }
        else if (a === 'sssSil') { if (!confirm('Bu soru silinsin mi?')) return; var r1 = await sb.from('sorbi_sss').delete().eq('id', id).eq('uye_id', uid); if (r1.error) { toast(hataYaz(r1.error)); return; } await yukle(); formCiz(); barCiz(); }
        else if (a === 'fSec') root.querySelector('#sbFi').click();
        else if (a === 'fSil') { if (!confirm('Bu fotoğraf silinsin mi?')) return; var ft = S.foto.filter(function (z) { return String(z.id) === String(id); })[0]; var r2 = await sb.from('sorbi_foto').delete().eq('id', id).eq('uye_id', uid); if (r2.error) { toast(hataYaz(r2.error)); return; } if (ft) { try { await sb.from('sorbi_paket').update({ foto_yol: null }).eq('uye_id', uid).eq('foto_yol', ft.yol); } catch (x) {} try { await sb.storage.from('sorbi').remove([ft.yol]); } catch (x) {} if (S.pkFoto === ft.yol) S.pkFoto = ''; } await yukle(); formCiz(); barCiz(); }
        else if (a === 'vSil') { root.querySelector('#vUrl').value = ''; await videoKaydet(); }
        else if (a === 'pkFoto') { S.pkFoto = b.dataset.y || ''; root.querySelectorAll('.sbPf').forEach(function (z) { z.classList.toggle('on', (z.dataset.y || '') === S.pkFoto); }); }
        else if (a === 'pkEd') { S.edPaket = Number(id); var ep = S.paket.filter(function (z) { return String(z.id) === String(id); })[0]; S.pkFoto = (ep && ep.foto_yol) || ''; formCiz(); var pa = root.querySelector('#pAd'); if (pa) pa.scrollIntoView({ block: 'center' }); }
        else if (a === 'pkIptal') { S.edPaket = null; S.pkFoto = ''; formCiz(); }
        else if (a === 'pkSil') { if (!confirm('Bu fiyat silinsin mi?')) return; var r3 = await sb.from('sorbi_paket').delete().eq('id', id).eq('uye_id', uid); if (r3.error) { toast(hataYaz(r3.error)); return; } await yukle(); formCiz(); barCiz(); }
        else if (a === 'dSil') { var r4 = await sb.from('sorbi_dolu_tarih').delete().eq('id', id).eq('uye_id', uid); if (r4.error) { toast(hataYaz(r4.error)); return; } await yukle(); formCiz(); }
        else if (a === 'kampSil') { if (await firmaGuncelle({ kampanya_baslik: null, kampanya_metin: null }, 'Kampanya kaldırıldı.')) formCiz(); }
        else if (a === 'filtre') { S.filtre = b.dataset.k; formCiz(); }
        else if (a === 'tSil') { if (!confirm('Bu mesaj silinsin mi?')) return; var r5 = await sb.from('sorbi_talep').delete().eq('id', id).eq('uye_id', uid); if (r5.error) { toast(hataYaz(r5.error)); return; } await yukle(); formCiz(); barCiz(); }
        else if (a === 'csv') csvIndir();
        else if (a === 'cvEkle') await cevapla(id);
        else if (a === 'cvYok') { var r6 = await sb.from('sorbi_cevapsiz').update({ durum: 'yoksayildi' }).eq('id', id).eq('uye_id', uid); if (r6.error) { toast(hataYaz(r6.error)); return; } await yukle(); formCiz(); barCiz(); }
      } catch (err) { toast(hataYaz(err)); }
    };
    root.onkeydown = function (e) { if (e.key === 'Enter' && e.target && e.target.dataset && e.target.dataset.ek) { e.preventDefault(); var bt = root.querySelector('[data-a="qEkle"][data-q="' + e.target.dataset.ek + '"]'); if (bt) bt.click(); } };
    root.onsubmit = async function (e) {
      e.preventDefault(); var id = e.target.id;
      try {
        if (id === 'sbSF') await sssKaydet(); else if (id === 'sbVF') await videoKaydet(); else if (id === 'sbPF') await paketKaydet(); else if (id === 'sbDF') await doluEkle();
        else if (id === 'sbKF') { var ba = root.querySelector('#kBa').value.trim(), me = root.querySelector('#kMe').value.trim(); if ((ba && !me) || (!ba && me)) { toast('Başlık ve açıklamayı birlikte yazın.'); return; } if (await firmaGuncelle({ kampanya_baslik: ba || null, kampanya_metin: me || null }, 'Kaydedildi.')) formCiz(); }
      } catch (err) { toast(hataYaz(err)); }
    };
    root.onchange = async function (e) {
      var t = e.target;
      try {
        if (t.id === 'sbFi') { await fotoYukle(t.files, false); t.value = ''; }
        else if (t.id === 'sbFm') { await fotoYukle(t.files, true); t.value = ''; }
        else if (t.id === 'sbLg') { await logoYukle(t.files && t.files[0]); t.value = ''; }
        else if (t.id === 'sbAkt') { var r = await sb.from('sorbi_firma').update({ aktif: t.checked }).eq('uye_id', uid).select().single(); if (r.error) { toast(hataYaz(r.error)); t.checked = !t.checked; return; } S.f = r.data; toast(t.checked ? 'Asistan açıldı.' : 'Asistan kapatıldı.'); }
        else if (t.dataset && t.dataset.f) await alanKaydet(t);
        else if (t.dataset && t.dataset.a === 'fBas') { var bs = t.value.trim(), tam = t.dataset.menu === '1' ? ('Menü' + (bs ? ' ' + bs : '')) : bs; var r2 = await sb.from('sorbi_foto').update({ baslik: tam }).eq('id', t.dataset.id).eq('uye_id', uid); if (r2.error) toast(hataYaz(r2.error)); else toast('Başlık kaydedildi.'); }
        else if (t.dataset && t.dataset.a === 'tDur') { var r3 = await sb.from('sorbi_talep').update({ durum: t.value }).eq('id', t.dataset.id).eq('uye_id', uid); if (r3.error) { toast(hataYaz(r3.error)); return; } await yukle(); barCiz(); }
      } catch (err) { toast(hataYaz(err)); }
    };
    root.ondragover = function (e) { var d = e.target.closest('#sbDr,#sbDr2'); if (d) { e.preventDefault(); d.classList.add('on'); } };
    root.ondragleave = function (e) { var d = e.target.closest('#sbDr,#sbDr2'); if (d) d.classList.remove('on'); };
    root.ondrop = function (e) { var d = e.target.closest('#sbDr,#sbDr2'); if (!d) return; e.preventDefault(); d.classList.remove('on'); fotoYukle(e.dataTransfer.files, d.id === 'sbDr2'); };

    try { await yukle(); } catch (err) {
      root.innerHTML = '<div class="sbW"><div class="sbForm"><div class="sbMsg">Bilgiler yüklenemedi: ' + esc(hataYaz(err)) + '<br><small>Teknik bilgi: ' + esc((err && (err.message || err.code)) || String(err)) + '</small></div></div></div>'; return;
    }
    ciz();
  }

  /* =====================================================================
     YÖNETİM ÖZETİ (yalnızca yönetici)
     ===================================================================== */
  async function renderAdmin(root, ctx) {
    stilEkle(); try { document.body.classList.remove('sbTam'); } catch (e) {}
    var sb = ctx.sb, toast = ctx.toast || function () {}, hataYaz = ctx.hata || function (e) { return (e && e.message) || String(e); };
    root.innerHTML = '<div class="sbW"><div class="sbTop"><div class="sbTt"><h1>Asistan Sorbi</h1><p>Ticari Tam Paket firmalarının Sorbi durumu. Kim ne kadar doldurmuş, kaç talep gelmiş.</p></div></div><div class="sbBody"><div class="sbC"><p class="muted">Yükleniyor...</p></div></div></div>';
    var r = await sb.rpc('sorbi_yonetim_ozet');
    if (r.error) { root.innerHTML = '<div class="sbW"><div class="sbBody"><div class="sbC"><div class="sbMsg">' + esc(hataYaz(r.error)) + '</div></div></div></div>'; return; }
    var L = r.data || [], ad = (ctx.P && (ctx.P.yetkili || ctx.P.firma_adi)) || 'AI Pro';
    var satir = L.map(function (x, i) {
      var f = x.firma, p = f ? yuzde(f, x) : 0, l = f ? pasteLink(f.slug) : '';
      return '<tr><td><b>' + esc(x.firma_adi) + '</b><br><span class="muted small">' + esc(x.eposta || '') + '</span></td>'
        + '<td style="min-width:140px">' + (f ? '<b>%' + p + '</b>' + (f.aktif ? '' : ' <span class="pill warn">Kapalı</span>') + '<div class="sbPg' + (p >= HAZIR_ESIK ? ' ok' : '') + '"><i style="width:' + p + '%"></i></div>' : '<b>%0</b> <span class="pill warn">Henüz kurmamış</span><div class="sbPg"><i style="width:0%"></i></div>') + '</td>'
        + '<td>' + (x.sss || 0) + ' soru · ' + (x.foto || 0) + ' foto · ' + (x.paket || 0) + ' paket</td><td>' + (x.talep_yeni ? '<span class="sbRz" style="background:#ff5a36;color:#fff;border-radius:99px;padding:2px 8px;font-weight:800;font-size:12px">' + x.talep_yeni + ' yeni</span> ' : '') + (x.talep || 0) + ' toplam</td><td>' + (x.cevapsiz || 0) + '</td>'
        + '<td>' + (f ? '<a class="sbB sm" href="' + esc(l) + '" target="_blank" rel="noopener">Aç</a> <button class="sbB sm" type="button" data-k="' + i + '" data-a="lk">Linki kopyala</button> <button class="sbB sm" type="button" data-k="' + i + '" data-a="tm">Temsilci linki</button>' : '') + '</td></tr>';
    }).join('');
    root.innerHTML = '<div class="sbW"><div class="sbTop"><div class="sbTt"><h1>Asistan Sorbi</h1><p>Ticari Tam Paket firmalarının Sorbi durumu. Kim ne kadar doldurmuş, kaç talep gelmiş.</p></div></div><div class="sbBody"><div class="sbC">'
      + '<div class="sbK" style="margin-bottom:16px"><div class="row between"><div><h2>Kendi demo asistanın</h2><p class="sbNot" style="margin:0">Firmalara göstermek için kendi Sorbi\'ni burada kurup düzenleyebilirsin.</p></div><button class="sbB pri" type="button" data-a="kendi">Kendi asistanımı aç</button></div></div>'
      + '<div class="sbK"><h2>Firmalar (' + L.length + ')</h2>' + (L.length ? '<div class="tw"><table class="sbTb"><thead><tr><th>Firma</th><th>Doluluk</th><th>İçerik</th><th>Talep</th><th>Cevapsız</th><th></th></tr></thead><tbody>' + satir + '</tbody></table></div>' : '<div class="sbBos">Henüz Ticari Tam Paketli firma yok.</div>') + '</div></div></div></div>';
    root.onclick = function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'kendi') { render(root, Object.assign({}, ctx, { geri: function () { renderAdmin(root, ctx); } })); try { window.scrollTo(0, 0); } catch (e2) {} return; }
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
