/* AI Pro için veri katmanı: oturum ve müzik/efekt listesi AI Pro'nun kendi Supabase'inden gelir. İndirme sınırı yoktur. */
(function () {
  'use strict';
  var C = window.AIPRO || {};
  var sb = (window.supabase && C.SUPABASE_URL) ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } }) : null;
  var V = window.Veri = {
    canli: true,
    isPro: function () { return true; },
    planAd: function () { return 'AI Pro'; },
    ayarlar: async function () { return {}; },
    oturum: async function () {
      if (!sb) return null;
      var r = await sb.auth.getSession(); var s = r.data && r.data.session; if (!s) return null;
      var p = await sb.from('profiles').select('*').eq('id', s.user.id).single(); var P = p.data; if (!P) return null;
      var aktif = P.rol === 'admin' || (P.durum === 'aktif' && (!P.paket_bitis || new Date(P.paket_bitis + 'T23:59:59') >= new Date()));
      return { id: P.id, email: P.eposta, ad: P.firma_adi || P.yetkili || P.eposta, role: P.rol === 'admin' ? 'admin' : 'uye', plan: 'pro_yillik', aktif: aktif };
    },
    hakDurumu: async function () { return { kullanilan: 0, limit: 0 }; },
    indirmeHakki: async function () { return { ok: true }; },
    cikis: async function () { if (sb) await sb.auth.signOut(); },
    yzSor: async function () { throw new Error('Yapay zeka modu bu bölümde kapalı.'); },
    geriBildirim: async function () {},
    /* Müzik listesi: Yönetim > Kütüphane > Müzikler. Efekt listesi ileride aynı yerden gelir. */
    liste: async function (t) {
      if (!sb) return [];
      var tur = t === 'muzikler' ? 'muzik' : t === 'efektler' ? 'efekt' : null; if (!tur) return [];
      var r = await sb.from('kutuphane').select('*').eq('tur', tur).order('ad'); if (r.error) return [];
      return (r.data || []).map(function (x) { return { id: x.id, ad: x.ad, aktif: true, etiket: x.etiketler || '', etiketler: x.etiketler || '', dosya_yolu: x.dosya_yolu, kategori: (x.etiketler || '').split(/[,\s]+/)[0] || '' }; });
    },
    url: async function (k) {
      var r = await sb.storage.from('kutuphane').createSignedUrl(k.dosya_yolu, 300);
      if (r.error) throw new Error(r.error.message); return r.data.signedUrl;
    }
  };
})();
