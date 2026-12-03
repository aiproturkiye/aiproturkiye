/* Üst menü: üstüne gelince açılan kategori paneli (Envato tarzı) */
(function(){
  const SAB=[['Kartvizit','sab','Kartvizit'],['Broşür','sab','Broşür'],['El ilanı','sab','El ilanı'],['Davetiye','sab','Davetiye']];
  const D=[
    {t:'Grafik tasarım',cols:[
      {h:'Hazır şablonlar',a:[['Kartvizit','sab','Kartvizit'],['Broşür','sab','Broşür'],['El ilanı','sab','El ilanı'],['Davetiye','sab','Davetiye']]},
      {h:'Baskı',a:[['Afiş A4','bos','afis'],['Afiş A3','bos','a3'],['Poster','bos','poster'],['Sertifika','bos','sertifika'],['Kartpostal','bos','kartpostal']]},
      {h:'Sosyal medya',a:[['Instagram gönderisi','bos','post'],['Instagram kare','bos','kare'],['Instagram hikayesi (Story)','bos','hikaye'],['Facebook gönderisi','bos','fb'],['X (Twitter)','bos','x'],['LinkedIn','bos','linkedin'],['Pinterest','bos','pinterest'],['YouTube kapağı','bos','kapak']]},
      {h:'Diğer',a:[['Logo alanı','bos','logo'],['Menü / fiyat listesi','bos','menu'],['Antetli kağıt','bos','antetli'],['Yatay tasarım (1920 × 1080)','bos','sunum'],['Özgeçmiş','bos','cv']]}],
      promo:{img:'sablon/tt/davetiyed-10.jpg',b:'Yeni: Yılbaşı 2027 davetiyesi',s:'Hazır şablon, tek tıkla düzenle',a:['sab','Davetiye']}},
    {t:'Ses prodüksiyon',cols:[
      {h:'Ses stüdyosu',a:[['Radyo spotu','go','ses'],['Jingle','go','ses'],['Seslendirme','go','ses'],['Santral anonsu','go','ses']]},
      {h:'Müzik ve efekt',a:[['Müzikler','go','kutuphane'],['Ses efektleri','go','kutuphane']]}]},
    {t:'Film ve kurgu',cols:[
      {h:'Film stüdyosu',a:[['Reklam filmi','go','film'],['Hikaye ve reels videosu','go','film'],['Fotoğraflardan video','go','film'],['Kurgu ve düzenleme','go','film']]},
      {h:'Hazır video',a:[['Stok videolar','go','kutuphane']]}]},
    {t:'Stok',cols:[{h:'Telifsiz içerik',a:[['Fotoğraflar','go','kutuphane'],['Videolar','go','kutuphane'],['Müzikler','go','kutuphane'],['Ses efektleri','go','kutuphane'],['Grafikler','go','kutuphane']]}],
      promo:{img:'sablon/img/is-4.jpg',b:'Telifsiz fotoğraflar',s:'İndir, tasarımına ekle',a:['go','kutuphane']}},
    {t:'Web sitesi',cols:[{h:'Sektörler',a:[['Düğün','go','web'],['Eğitim','go','web'],['Emlak','go','web'],['Güzellik','go','web'],['Hukuk','go','web'],['Sağlık','go','web'],['Spor','go','web'],['Restoran','go','web']]},{h:'Daha fazlası',a:[['Tüm web şablonları','go','web'],['Sana özel tasarım','go','web']]}]},
    {t:'Paketler',go:['go','paket'],paket:true}
  ];
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.MegaMenu={ mount(el,onAct,pkGet){
    el.className='mgW'; let acik=-1;
    el.innerHTML='<nav class="mgN">'+D.map((m,i)=>'<button class="mgI" data-m="'+i+'">'+esc(m.t)+((m.cols||m.paket)?' <i>&#9662;</i>':'')+'</button>').join('')+'</nav>'
      +D.map((m,i)=>m.cols?'<div class="mgP" data-p="'+i+'" hidden><div class="mgC">'+m.cols.map(c=>'<div class="mgK"><h4>'+esc(c.h)+'</h4>'+c.a.map(a=>'<button data-t="'+a[1]+'" data-a="'+esc(a[2])+'">'+esc(a[0])+'</button>').join('')+'</div>').join('')+(m.promo?'<button class="mgR" data-t="'+m.promo.a[0]+'" data-a="'+esc(m.promo.a[1])+'"><img src="'+m.promo.img+'" alt="" loading="lazy"><b>'+esc(m.promo.b)+'</b><small>'+esc(m.promo.s)+'</small></button>':'')+'</div></div>':(m.paket?'<div class="mgP mgPk" data-p="'+i+'" hidden></div>':'')).join('');
    const pkHtml=()=>{ const L=(pkGet&&pkGet())||[]; if(!L.length) return '<div class="mgPe"><b>Paketler yakında</b><button class="mgB" data-t="go" data-a="paket">Paketler sayfasına git</button></div>'; return '<div class="mgPg">'+L.map(p=>{ const et=p.etiket||(p.vurgulu?'En çok tercih edilen':''); return '<div class="mgPc'+(p.vurgulu?' hl':'')+'">'+(et?'<span class="mgPt">'+esc(et)+'</span>':'')+'<h4>'+esc(p.ad)+'</h4>'+(p.eski_fiyat_metin?'<s>'+esc(p.eski_fiyat_metin)+'</s>':'')+'<div class="mgPf">'+esc(p.fiyat_metin||'')+'</div>'+(p.alt_metin?'<small>'+esc(p.alt_metin)+'</small>':'')+'<ul>'+(p.ozellikler||[]).slice(0,4).map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul><button class="mgB" data-t="go" data-a="paket">Seç</button></div>'; }).join('')+'</div><div class="mgPa"><button data-t="go" data-a="paket">Tüm paketleri gör</button></div>'; };
    const kapat=()=>{ acik=-1; el.querySelectorAll('.mgP').forEach(p=>p.hidden=true); el.querySelectorAll('.mgI').forEach(b=>b.classList.remove('on')); };
    const ac=i=>{ kapat(); const p=el.querySelector('[data-p="'+i+'"]'); if(!p) return; if(D[i].paket) p.innerHTML=pkHtml(); acik=i; p.hidden=false; el.querySelector('[data-m="'+i+'"]').classList.add('on'); };
    el.querySelectorAll('.mgI').forEach(b=>{ const i=+b.dataset.m; b.onmousemove=e=>{ if((e.movementX||e.movementY)&&acik!==i&&window.matchMedia('(hover:hover)').matches) ac(i); }; b.onclick=()=>{ const m=D[i]; if(m.go){ kapat(); onAct(m.go[0],m.go[1]); } else if(acik===i) kapat(); else ac(i); }; });
    el.onmouseleave=kapat;
    el.onclick=e=>{ const b=e.target.closest('[data-t]'); if(b){ kapat(); onAct(b.dataset.t,b.dataset.a); } };
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') kapat(); });
  } };
})();
