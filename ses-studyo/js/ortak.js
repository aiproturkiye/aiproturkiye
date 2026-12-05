/* AI Pro Ses stüdyosu: ortak yardımcılar. Giriş ve üyelik kontrolü AI Pro'nun kendi oturumuyla yapılır. */
(function () {
  'use strict';
  window.$ = function (s, k) { return (k || document).querySelector(s); };
  window.$$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  window.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  window.toast = function (m) {
    var t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
    t.textContent = m; t.classList.add('goster'); clearTimeout(t._z); t._z = setTimeout(function () { t.classList.remove('goster'); }, 3200);
  };
  window.geriBildirimAc = function () {};
  /* Üyelik duvarı: indirme ve kaydetme için aktif paket gerekir (duvar paneldeki pencereyi açar) */
  window.uyeKapi = async function (neden) {
    var o = null; try { o = await Veri.oturum(); } catch (e) {}
    if (o && o.aktif) return true;
    try { if (window.parent && window.parent.UYE_KAPI) { window.parent.UYE_KAPI(neden); return false; } } catch (e) {}
    toast('Bunun için üye olup paket almanız gerekiyor.'); return false;
  };
  /* Üst çubuk yok: yalnızca sekme satırının sağına Dışa aktar düğmesi konur. */
  window.ustCubuk = async function () {
    var yer = $('#sekmeler'); if (!yer || $('#ustDisa')) return;
    var b = document.createElement('button'); b.id = 'ustDisa'; b.className = 'ustDisa'; b.type = 'button'; b.title = 'MP3, WAV ya da santral dosyası olarak dışa aktar (Ctrl+E)';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/></svg><span>Dışa aktar</span>';
    yer.appendChild(b);
  };
  window.korumali = async function () {
    var o = await Veri.oturum();
    if (!o) o = { id: 'misafir', role: 'uye', plan: 'pro_yillik', aktif: false, misafir: true };
    await ustCubuk(); return o;
  };
})();
