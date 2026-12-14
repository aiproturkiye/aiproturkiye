/* Sektör şablonları: hangi düğmeler çıkar, soru listesi nasıl başlar.
   Firma sektörünü seçince düğmeler ve sık sorulan soru önerileri hazır gelir;
   firma yalnızca cevapları yazar. Yeni sektör eklemek = buraya bir blok eklemek. */
window.SEKTORLER = {
  "dugun-mekani": {
    gez: "Mekânı Gez (Video)",
    goster: "Düğün Salonunu Göster",
    paket: "Paketleri Göster",
    butonlar: ["randevu", "gorusme", "goruntulu", "gez", "goster", "teklif", "talep", "paket", "tarih", "kampanya", "sss", "hakkinda"],
    sssSablon: ["Otopark var mı?", "Kapasite kaç kişi?", "Alkol servisi var mı?", "Nikâh yapılır mı?", "Kapora ve ödeme nasıl?", "İptal ve iade koşulları neler?", "Menü seçenekleri neler?", "Süsleme dahil mi?", "Gelin odası var mı?", "Ses ve ışık sistemi dahil mi?", "Dış catering getirilebilir mi?", "Düğün saati ne kadar sürer?"]
  },
  "guzellik": {
    gez: "Salonu Gez (Video)",
    goster: "Çalışmalarımızı Göster",
    paket: "Fiyatları Göster",
    butonlar: ["randevu", "gorusme", "goruntulu", "gez", "goster", "teklif", "talep", "paket", "kampanya", "sss", "hakkinda"],
    sssSablon: ["Ücretsiz prova var mı?", "Evde hizmet veriyor musunuz?", "Ne kadar önce randevu almalıyım?", "Kapora ve ödeme nasıl?", "İptal ve iade koşulları neler?"]
  },
  "gelinlikci": {
    gez: "Mağazayı Gez (Video)",
    goster: "Gelinlik Modellerini Göster",
    paket: "Fiyatları Göster",
    butonlar: ["randevu", "gorusme", "goruntulu", "gez", "goster", "teklif", "talep", "paket", "kampanya", "sss", "hakkinda"],
    sssSablon: ["Deneme için randevu gerekli mi?", "Gelinlik ne kadar sürede hazır olur?", "Özel dikim yapıyor musunuz?", "Alterasyon fiyata dahil mi?", "Yanımda kaç kişi gelebilir?", "Kiralık gelinlik var mı?", "Duvak ve aksesuar var mı?", "Beden değişimi yapılıyor mu?", "Kapora ve ödeme nasıl?", "İptal ve iade koşulları neler?"],
  },
  "ajans": {
    gez: "Ajansı Tanı (Video)",
    goster: "Çalışmalarımızı Göster",
    paket: "Paketleri Göster",
    butonlar: ["randevu", "gorusme", "goruntulu", "gez", "goster", "teklif", "talep", "paket", "kampanya", "sss", "hakkinda"],
    sssSablon: ["Hangi hizmetleri veriyorsunuz?", "Teslim süresi nedir?", "Revize hakkı var mı?", "Aylık paketle çalışıyor musunuz?", "Ücretsiz ilk görüşme var mı?", "Kapora ve ödeme nasıl?"]
  }
};

/* düğme tanımları: ad (boşsa sektörden gelir), ikon, kısa ad (sohbet ekranındaki hızlı düğme) */
window.DUGMELER = {
  randevu:   { ad: "Randevu Al", kisa: "Randevu", ikon: "takvim", vurgu: true, tam: true },
  gorusme:   { ad: "Görüşme Talebi", kisa: "Görüşme", ikon: "telefon" },
  goruntulu: { ad: "Görüntülü Konuşma Talebi", kisa: "Görüntülü", ikon: "kamera" },
  gez:       { ad: "@gez", kisa: "Video", ikon: "oynat" },
  goster:    { ad: "@goster", kisa: "Fotoğraflar", ikon: "resim" },
  teklif:    { ad: "Bana Fiyat Teklifi Ver", kisa: "Teklif", ikon: "etiket" },
  talep:     { ad: "Talep Yaz", kisa: "Talep yaz", ikon: "kalem" },
  paket:     { ad: "@paket", kisa: "Fiyatlar", ikon: "paket" },
  tarih:     { ad: "Tarih Sor", kisa: "Tarih sor", ikon: "takvim" },
  kampanya:  { ad: "Kampanyamızı Gör", kisa: "Kampanya", ikon: "hediye", sicak: true },
  sss:       { ad: "Sık Sorulan Sorular", kisa: "Sık sorulanlar", ikon: "soru" },
  hakkinda:  { ad: "Firma Hakkında", kisa: "Hakkında", ikon: "bilgi", mobil: true }
};

window.IKONLAR = {
  takvim: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  telefon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  kamera: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',
  oynat: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
  resim: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  etiket: '<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/>',
  kalem: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  hediye: '<rect x="3" y="8" width="18" height="4"/><path d="M12 8v13M19 12v9H5v-9"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  paket: '<path d="m16.5 9.4-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/>',
  soru: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
  bilgi: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  mikrofon: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>',
  ses: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  ev: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  gonder: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>'
};
