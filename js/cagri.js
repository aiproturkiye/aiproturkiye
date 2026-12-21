/* AI Pro — Çağrı Merkezi (dijital resepsiyon): firma bilgileri, gelen talepler, hatırlatma, rapor */
(function(){
  const SB={
    gelinlik:{ad:'Gelinlik / Gelin mağazası',sss:[['Fiyatlar nedir?','fiyat ücret kaç para ne kadar'],['Prova için randevu gerekli mi?','randevu prova deneme rezervasyon'],['Kaç kişiyle gelebilirim?','kişi eşlik getirebilir'],['Gelinlik kiralıyor musunuz?','kiralık kiralama satılık satış'],['Ölçü ve tadilat yapıyor musunuz?','ölçü tadilat düzeltme beden'],['Ödeme nasıl yapılıyor?','ödeme taksit kart peşin']]},
    dugun:{ad:'Düğün salonu / Mekân',sss:[['Kapasiteniz kaç kişi?','kapasite kişi misafir'],['Kişi başı fiyat nedir?','fiyat ücret kişi başı kaç para'],['Yemek ve menü neler?','yemek menü ikram içecek'],['Mekânı gezebilir miyiz?','gezmek görmek ziyaret randevu'],['Hangi tarihler boş?','tarih boş müsait takvim'],['Ön rezervasyon nasıl yapılır?','rezervasyon kapora ön ayırtma']]},
    guzellik:{ad:'Güzellik merkezi',sss:[['Hangi hizmetleri veriyorsunuz?','hizmet cilt bakım lazer epilasyon manikür pedikür'],['Fiyatlar nedir?','fiyat ücret kaç para ne kadar'],['Randevu gerekli mi?','randevu rezervasyon'],['Gelin makyajı yapıyor musunuz?','gelin makyaj'],['Çalışma saatleriniz nedir?','saat açık kapalı gün']]},
    kuafor:{ad:'Kuaför',sss:[['Saç kesimi ne kadar?','kesim fiyat ücret kaç para'],['Boya ve bakım yapıyor musunuz?','boya bakım keratin ombre'],['Gelin saçı ve makyaj var mı?','gelin saç makyaj'],['Randevusuz gelebilir miyim?','randevusuz randevu bekleme'],['Hangi günler açıksınız?','gün açık çalışma pazar']]},
    surucu:{ad:'Sürücü kursu',sss:[['Kurs ücreti nedir?','ücret fiyat taksit kaç para'],['Kayıt için hangi belgeler gerekli?','belge kayıt evrak fotoğraf'],['Hangi ehliyet sınıfları var?','sınıf ehliyet motosiklet'],['Direksiyon dersi nasıl planlanıyor?','direksiyon ders saat randevu'],['Sınav günleri ne zaman?','sınav tarih']]},
    klinik:{ad:'Klinik / Muayenehane',sss:[['Randevu nasıl alınır?','randevu muayene'],['Hangi sigortalar geçerli?','sigorta sgk özel anlaşma'],['Muayene ücreti nedir?','ücret fiyat kaç para'],['Hangi uzmanlıklar var?','uzman doktor bölüm branş'],['Muayeneye ne getirmeliyim?','getirmek belge tahlil rapor']]},
    genel:{ad:'Diğer işletme',sss:[['Fiyatlarınız nedir?','fiyat ücret kaç para ne kadar'],['Çalışma saatleriniz nedir?','saat açık kapalı'],['Nasıl sipariş / randevu veririm?','sipariş randevu rezervasyon'],['Teslimat veya ulaşım var mı?','teslimat kargo ulaşım servis']]}
  };
  const TUR={teklif:'Fiyat teklifi',geri_arama:'Geri arama',mesaj:'Mesaj',yorum:'Yorum',cevapsiz:'Cevapsız soru',randevu:'Randevu'};
  const AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
  const pad=n=>String(n).padStart(2,'0');
  const slugla=s=>String(s||'').toLowerCase().replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,'').slice(0,32);
  const linkAl=slug=>'https://'+slug+'-cagrimerkezi.aiproturkiye.com';
  const waNo=t=>{ let n=String(t||'').replace(/\D/g,''); if(n.length===11&&n[0]==='0') n='9'+n; else if(n.length===10) n='90'+n; return n; };
  const httpMi=s=>/^https?:\/\//i.test(String(s||'').trim());
  const gecen=z=>{ const dk=Math.max(0,Math.round((Date.now()-new Date(z).getTime())/60000)); if(dk<1) return 'az önce'; if(dk<60) return dk+' dk önce'; if(dk<1440) return Math.floor(dk/60)+' saat önce'; return Math.floor(dk/1440)+' gün önce'; };
const SEKS={gelinlik:['👰','#E0457B'],dugun:['🎉','#8B5CF6'],kuafor:['💇','#F59E2B'],guzellik:['💇','#F59E2B'],surucu:['🚗','#2F5BD3'],klinik:['🩺','#12A594'],genel:['🏪','#64748B']};
  const sekK=(k,esc,ad,alt)=>'<button type="button" class="rvSbK" data-sb="'+k+'" style="--sc:'+(SEKS[k]||SEKS.genel)[1]+'"><i class="rvSi">'+(SEKS[k]||SEKS.genel)[0]+'</i><b>'+esc(ad)+'</b><span>'+esc(alt)+'</span><em>Seç ›</em></button>';
  const ORT=[['Mehmet K.','Fiyat öğrenmek istiyorum','1 saat önce'],['Aylin D.','Geri aranmak istiyorum','25 dk önce'],['Burcu Y.','Cumartesi için yer var mı?','8 dk önce']];
  function onizle(k,esc,c,K,geri){ const T=SB[k];
    K.innerHTML='<div class="card"><div class="mdOz"><span class="pill warn">Örnek ekran</span> Bu ekran örnektir, kayıt yapılmaz.</div><h2>'+esc(T.ad)+'</h2><p class="muted">Müşterin bu soruları bağlantıdan sorar, asistan senin yazdığın cevapla karşılar.</p>'
      +'<div class="rvOz"><div><h3>Hazır sorular</h3><ul class="rvOl">'+T.sss.map(x=>'<li><b>'+esc(x[0])+'</b></li>').join('')+'</ul></div><div><h3>Gelen talepler (örnek)</h3><ul class="rvOl">'+ORT.map(x=>'<li><b>'+esc(x[0])+'</b><span>'+esc(x[1])+' · '+x[2]+'</span></li>').join('')+'</ul></div></div>'
      +'<div class="msg" style="margin:14px 0">'+(c.ban||'<b>Beğendin mi?</b> Ücretsiz üye ol: kart bilgisi istenmez, 7 gün her şey açık, süre bitince kendiliğinden kapanır.')+'</div><div class="rvBt"><button type="button" class="btn" id="cmOGeri">Başka sektör seç</button>'+(c.kapi?'<button type="button" class="btn pri" id="cmOUye">'+(c.kapiYazi||'Ücretsiz üye ol, dene')+'</button>':'')+'</div></div>';
    K.querySelector('#cmOGeri').onclick=geri; const u=K.querySelector('#cmOUye'); if(u) u.onclick=()=>c.kapi(); }
  const kucult=(file,maks)=>new Promise((ok,no)=>{ const u=URL.createObjectURL(file), im=new Image(); im.onload=()=>{ const o=Math.min(1,maks/Math.max(im.width,im.height)), cv=document.createElement('canvas'); cv.width=Math.round(im.width*o); cv.height=Math.round(im.height*o); const x=cv.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,cv.width,cv.height); x.drawImage(im,0,0,cv.width,cv.height); URL.revokeObjectURL(u); cv.toBlob(b=>b?ok(b):no(),'image/jpeg',.85); }; im.onerror=()=>{ URL.revokeObjectURL(u); no(); }; im.src=u; });
  const HATIRLAT_DK=60;
  const BANKA=[['Menüler','menü menu yemek ikram içecek yemekler','Örn. Standart menü: çorba, ana yemek, pilav, tatlı. Kişi başı içecek dahil.'],['Fiyat listesi','fiyat ücret kaç para ne kadar tutar','Örn. Hafta içi kişi başı 900 TL, hafta sonu 1.100 TL.'],['Paketler','paket paketler seçenek','Örn. Gümüş paket: ... Altın paket: ...'],['Ek hizmetler','ek hizmet hizmetler ekstra süsleme müzik fotoğraf','Örn. Süsleme, canlı müzik, fotoğraf çekimi.']];
  const bankaMi=x=>BANKA.some(b=>b[0]===x.soru);
  const gerek=t=>['teklif','geri_arama','mesaj'].includes(t.tur)||(t.tur==='randevu');

  async function render(root,c){
    const esc=c.esc, sb=c.sb;
    root.innerHTML='<div class="head"><h1>Çağrı Merkezi</h1><p class="muted">Müşterin bağlantıdan yazar, asistan karşılar, talepler burada toplanır.</p></div><div id="cmK"></div>';
    const K=root.querySelector('#cmK');
    const sec=()=>'<div class="card"><h2>İşletmeni seç</h2><p class="muted">Sektörüne göre hazır sorular gelir. Cevapları sen yazarsın, asistan yalnızca senin yazdığını söyler.</p><div class="rvSb">'+Object.keys(SB).map(k=>sekK(k,esc,SB[k].ad,SB[k].sss.length+' hazır soru')).join('')+'</div></div>';
    if(!c.aktif){ const bas=()=>{ K.innerHTML=sec()+'<div class="msg" style="margin-top:14px">'+(c.ban||'<b>Önce sektörünü seç, örnek ekranı gör.</b> Beğenirsen ücretsiz üye ol: kart gerekmez, 7 gün her şey açık.')+'</div>'; K.onclick=e=>{ const b=e.target.closest('[data-sb]'); if(b) onizle(b.dataset.sb,esc,c,K,bas); }; }; bas(); return; }
    let I=null, SS=[], T=[], O=[], RV=null, sekme='talep', filtre='yeni', donem='gun', zm=null;
    const yukle=async()=>{
      const a=await sb.from('cm_firma').select('*').maybeSingle();
      if(a.error){ K.innerHTML='<div class="card"><p class="muted">Çağrı Merkezi şu an açılamadı. Veritabanı kurulumu yapılmamış olabilir. Birazdan tekrar dene.</p></div>'; return false; }
      I=a.data; if(!I) return true;
      const [s,t,o,r]=await Promise.all([sb.from('cm_sss').select('*').eq('firma_id',I.id).order('sira',{ascending:true}),sb.from('cm_talep').select('*').eq('firma_id',I.id).order('olusturma',{ascending:false}).limit(500),sb.from('cm_olay').select('tur,olusturma').eq('firma_id',I.id).order('olusturma',{ascending:false}).limit(5000),sb.from('rv_isletme').select('slug,aktif').maybeSingle()]);
      SS=s.data||[]; T=t.data||[]; O=o.data||[]; RV=r.data||null; return true; };
    if(!await yukle()) return;

    const ilk=()=>{ K.innerHTML=sec(); K.onclick=e=>{ const b=e.target.closest('[data-sb]'); if(b) form(b.dataset.sb); }; };
    const form=k=>{
      K.innerHTML='<div class="card"><h2>'+esc(SB[k].ad)+'</h2><p class="muted">İki bilgi yeter. Gerisini Bilgiler sayfasında doldurursun.</p><form id="cmIlk" class="rvF"><label>İşletme adı<input id="cmAd" maxlength="80" required placeholder="Örn. Botanik Gelinlik"></label><label>Bağlantı adı<input id="cmSl" maxlength="40" required placeholder="botanikgelinlik"><small class="muted">Bağlantın: <b id="cmSlG">botanikgelinlik</b>-cagrimerkezi.aiproturkiye.com</small></label><div id="cmHt"></div><div class="rvBt"><button type="button" class="btn" id="cmGeri">Geri</button><button class="btn pri" type="submit">Çağrı merkezimi oluştur</button></div></form></div>';
      const ad=K.querySelector('#cmAd'), sl=K.querySelector('#cmSl'), g=K.querySelector('#cmSlG'); let el=false;
      ad.oninput=()=>{ if(!el){ sl.value=slugla(ad.value); g.textContent=sl.value||'…'; } }; sl.oninput=()=>{ el=true; sl.value=slugla(sl.value); g.textContent=sl.value||'…'; };
      K.querySelector('#cmGeri').onclick=ilk;
      K.querySelector('#cmIlk').onsubmit=async e=>{ e.preventDefault(); const ht=K.querySelector('#cmHt'), b=e.target.querySelector('.pri'), s=slugla(sl.value); if(s.length<3){ ht.innerHTML='<div class="msg err">Bağlantı adı en az 3 harf olmalı.</div>'; return; } b.disabled=true; ht.innerHTML='';
        const ins=await sb.from('cm_firma').insert({ad:ad.value.trim(),slug:s,sektor:k}).select().single();
        if(ins.error||!ins.data){ b.disabled=false; ht.innerHTML='<div class="msg err">'+(/duplicate|unique/i.test(ins.error&&ins.error.message||'')?'Bu bağlantı adı alınmış. Başka bir ad dene.':'Kaydedilemedi. Birazdan tekrar dene.')+'</div>'; return; }
        await sb.from('cm_sss').insert(SB[k].sss.map((x,i)=>({firma_id:ins.data.id,soru:x[0],anahtar:x[1],cevap:null,sira:i})));
        await yukle(); sekme='bilgi'; ana(); toast('Çağrı merkezin hazır. Şimdi bilgilerini doldur.'); };
    };

    const bekleyen=()=>T.filter(t=>t.durum==='yeni'&&gerek(t)&&t.tur!=='randevu');
    const rbek=()=>T.filter(t=>t.tur==='randevu'&&!t.yanit);
    const gecikmis=()=>bekleyen().concat(rbek()).filter(t=>Date.now()-new Date(t.olusturma).getTime()>HATIRLAT_DK*60000);
    function ana(){
      const bk=bekleyen().length, rb=rbek().length, link=linkAl(I.slug);
      K.innerHTML='<div class="card rvLk"><div><b>Müşteri bağlantın</b><span class="muted small">Instagram biyografine, kartvizitine ve vitrinine koy.</span></div><input readonly id="cmLink" value="'+esc(link)+'" aria-label="Çağrı merkezi bağlantısı"><div class="rvBt"><button type="button" class="btn pri" id="cmKop">Kopyala</button><a class="btn" href="'+esc(link)+'">Önizle</a></div></div>'
        +'<div class="rvTab" role="tablist">'+[['talep','Talepler'+(bk?' <i>'+bk+'</i>':'')],['randevu','Randevular'],['rtalep','Randevu talepleri'+(rb?' <i>'+rb+'</i>':'')],['rapor','Rapor'],['bilgi','Bilgiler']].map(x=>'<button type="button" data-t="'+x[0]+'" class="'+(sekme===x[0]?'on':'')+'">'+x[1]+'</button>').join('')+'</div><div id="cmGv"></div>';
      K.querySelector('#cmKop').onclick=async()=>{ const i=K.querySelector('#cmLink'); try{ await navigator.clipboard.writeText(i.value); toast('Bağlantı kopyalandı'); }catch(_){ i.select(); toast('Bağlantıyı seçtim, kopyala'); } };
      K.querySelector('.rvTab').onclick=e=>{ const b=e.target.closest('[data-t]'); if(b){ sekme=b.dataset.t; ana(); } };
      K.onclick=null; ({talep:talepler,randevu:randevular,rtalep:rtalepler,rapor:rapor,bilgi:bilgi})[sekme]();
    }

    function randevular(){ const G=K.querySelector('#cmGv'); G.innerHTML=''; if(window.Randevu){ Randevu.render(G,c); } else G.innerHTML='<div class="card"><p class="muted">Randevu takvimi şu an açılamadı. Sayfayı yenile.</p></div>'; }
    function talepler(){
      const G=K.querySelector('#cmGv'), gc=gecikmis();
      const Fl={yeni:t=>t.durum==='yeni'&&t.tur!=='cevapsiz'&&t.tur!=='yorum'&&t.tur!=='randevu',cev:t=>t.durum==='cevaplandi'&&t.tur!=='cevapsiz'&&t.tur!=='yorum'&&t.tur!=='randevu',yorum:t=>t.tur==='yorum',soru:t=>t.tur==='cevapsiz'};
      const L=T.filter(Fl[filtre]);
      let h='';
      if(gc.length) h+='<div class="cmHt"><b>'+gc.length+' talebi '+HATIRLAT_DK+' dakikadır cevaplamadın.</b><span>Cevapladıysan "Cevapladım" düğmesine bas, listeden kalksın.</span></div>';
      h+='<div class="rvFl">'+[['yeni','Cevap bekleyen'],['cev','Cevaplananlar'],['yorum','Yorumlar'],['soru','Cevapsız sorular']].map(x=>'<button type="button" data-f="'+x[0]+'" class="'+(filtre===x[0]?'on':'')+'">'+x[1]+'</button>').join('')+'</div>';
      if(!L.length) h+='<div class="card"><b>'+({yeni:'Cevap bekleyen talep yok',cev:'Henüz cevapladığın talep yok',yorum:'Henüz yorum yok',soru:'Cevapsız soru yok'})[filtre]+'</b><p class="muted">Bağlantını paylaşınca talepler burada görünür.</p></div>';
      else h+=L.slice(0,80).map(t=>{ const wa=waNo(t.telefon), geç=t.durum==='yeni'&&gerek(t)&&Date.now()-new Date(t.olusturma).getTime()>HATIRLAT_DK*60000;
        return '<div class="card cmT'+(geç?' gec':'')+'" data-id="'+t.id+'"><div class="cmTu"><span class="cmCh">'+esc(TUR[t.tur]||t.tur)+'</span><span class="muted small">'+gecen(t.olusturma)+'</span></div><b>'+esc(t.ad||(t.tur==='cevapsiz'?'Ziyaretçi':'İsimsiz'))+(t.puan?' · '+'★'.repeat(t.puan):'')+'</b>'+(t.mesaj?'<p>'+esc(t.mesaj)+'</p>':'')+(t.cevap_metin?'<p class="muted small">Müşteriye yazılan cevap: '+esc(t.cevap_metin)+'</p>':'')+(t.telefon?'<span class="rvTl"><a href="tel:'+esc(t.telefon)+'">'+esc(t.telefon)+'</a>'+(wa?' · <a href="https://wa.me/'+wa+'" target="_blank" rel="noopener">WhatsApp</a>':'')+'</span>':'')+(geç?'<span class="cmSor">Bu talebi cevapladın mı?</span>':'')+'<div class="rvA">'+(t.durum==='yeni'&&t.tur!=='yorum'?'<button class="btn sm pri" data-a="ok">Cevapladım</button>':'')+(t.tur!=='yorum'&&t.tur!=='cevapsiz'?'<button class="btn sm" data-a="cvp">Müşteriye cevap yaz</button>':'')+(t.tur==='cevapsiz'?'<button class="btn sm" data-a="sssye">Cevap yaz</button>':'')+(t.durum==='cevaplandi'&&t.tur!=='yorum'&&t.tur!=='cevapsiz'?'<button class="btn sm" data-a="geri">Geri al</button>':'')+'<button class="btn sm" data-a="sil">Sil</button></div><div class="cmCv"></div></div>'; }).join('');
      G.innerHTML=h;
      G.onclick=async e=>{ const f=e.target.closest('[data-f]'); if(f){ filtre=f.dataset.f; talepler(); return; } const b=e.target.closest('[data-a]'); if(!b) return; const id=b.closest('[data-id]').dataset.id, t=T.find(x=>x.id===id); b.disabled=true;
        if(b.dataset.a==='cvp'){ b.disabled=false; const kv=b.closest('[data-id]').querySelector('.cmCv'); kv.innerHTML='<textarea maxlength="500" rows="3" placeholder="Müşteriye yazacağın cevap (müşteri santraldeki Talebimi sorgula kutusunda görür)" style="width:100%;font:inherit;padding:8px;border:1.5px solid #E1E6F0;border-radius:10px;margin-top:8px"></textarea><div class="rvA"><button class="btn sm pri" data-a="cvpg">Gönder</button></div>'; kv.querySelector('textarea').focus(); return; }
        if(b.dataset.a==='cvpg'){ const v=b.closest('.cmCv').querySelector('textarea').value.trim(); if(!v){ b.disabled=false; return; } const sm=new Date().toISOString(); const r=await sb.from('cm_talep').update({cevap_metin:v,durum:'cevaplandi',cevap_zaman:sm}).eq('id',id); if(r.error){ toast('Kaydedilemedi. SQL V176 çalıştırıldı mı?'); b.disabled=false; return; } t.cevap_metin=v; t.durum='cevaplandi'; toast('Cevap kaydedildi'); ana(); return; }
        if(b.dataset.a==='sil'){ const r=await sb.from('cm_talep').delete().eq('id',id); if(r.error){ toast('Silinemedi'); b.disabled=false; return; } T=T.filter(x=>x.id!==id); ana(); return; }
        if(b.dataset.a==='sssye'){ sekme='bilgi'; ana(); const q=K.querySelector('#cmSs'); if(q){ q.insertAdjacentHTML('beforeend',satir({soru:String(t.mesaj||'').slice(0,160)})); q.lastElementChild.querySelector('.cmA').focus(); } return; }
        const durum=b.dataset.a==='ok'?'cevaplandi':'yeni'; const r=await sb.from('cm_talep').update({durum:durum,cevap_zaman:durum==='cevaplandi'?new Date().toISOString():null}).eq('id',id); if(r.error){ toast('Kaydedilemedi'); b.disabled=false; return; } t.durum=durum; ana(); };
    }

    const rTar=d=>{ const p=String(d||'').split('-'); return p.length===3?p[2]+'.'+p[1]+'.'+p[0]:'—'; };
    const RYN={onay:'Onaylandı',baska:'Başka saat önerildi',red:'Uygun değil'};
    function rtalepler(){
      const G=K.querySelector('#cmGv'), gc=gecikmis().filter(t=>t.tur==='randevu');
      const L=T.filter(t=>t.tur==='randevu').sort((a,b)=>{ const x=a.yanit?1:0, y=b.yanit?1:0; return x!==y?x-y:String(a.randevu_tarih||'').localeCompare(String(b.randevu_tarih||'')); });
      let h='';
      if(gc.length) h+='<div class="cmHt"><b>'+gc.length+' randevu talebine '+HATIRLAT_DK+' dakikadır dönmedin.</b><span>Onayla, başka saat öner ya da "Uygun değil" de.</span></div>';
      if(!L.length) h+='<div class="card"><b>Henüz randevu talebi yok</b><p class="muted">Müşterin çağrı merkezi bağlantısında "Randevu talep et" düğmesine basınca talep burada görünür.</p></div>';
      else h+=L.slice(0,80).map(t=>{ const wa=waNo(t.telefon), geç=!t.yanit&&Date.now()-new Date(t.olusturma).getTime()>HATIRLAT_DK*60000, saat=String(t.randevu_saat||'').slice(0,5);
        const mt=t.yanit==='onay'?'Randevunuz onaylandı: '+rTar(t.randevu_tarih)+' saat '+saat+'.':t.yanit==='baska'?'Randevu talebiniz için başka bir saat öneriyoruz. '+(t.yanit_not||''):t.yanit==='red'?'Maalesef '+rTar(t.randevu_tarih)+' saat '+saat+' için uygun değiliz. '+(t.yanit_not||''):'';
        return '<div class="card cmT'+(geç?' gec':'')+'" data-id="'+t.id+'"><div class="cmTu"><span class="cmCh">'+(t.yanit?esc(RYN[t.yanit]):'Yeni talep')+'</span><span class="muted small">'+gecen(t.olusturma)+'</span></div><b>'+esc(t.ad||'İsimsiz')+'</b><p><b>'+esc(rTar(t.randevu_tarih))+' · '+esc(saat)+'</b></p>'+(t.mesaj?'<p>'+esc(t.mesaj)+'</p>':'')+(t.yanit_not?'<p class="muted small">Müşteriye yazılan: '+esc(t.yanit_not)+'</p>':'')+(t.telefon?'<span class="rvTl"><a href="tel:'+esc(t.telefon)+'">'+esc(t.telefon)+'</a>'+(wa?' · <a href="https://wa.me/'+wa+'" target="_blank" rel="noopener">WhatsApp</a>':'')+'</span>':'')+(geç?'<span class="cmSor">Bu talebe dönmedin.</span>':'')
          +'<div class="rvA">'+(!t.yanit?'<button class="btn sm pri" data-a="onay">Onayla</button><button class="btn sm" data-a="baska">Başka saat öner</button><button class="btn sm" data-a="red">Uygun değil</button>':(wa?'<a class="btn sm pri" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent((I.ad?I.ad+': ':'')+mt)+'">Müşteriye WhatsApp\'tan bildir</a>':'')+'<button class="btn sm" data-a="geri">Geri al</button>')+'<button class="btn sm" data-a="sil">Sil</button></div><div class="cmBf"></div></div>'; }).join('');
      G.innerHTML=h;
      const yaz=async(t,veri,btn)=>{ if(btn) btn.disabled=true; const r=await sb.from('cm_talep').update(veri).eq('id',t.id); if(r.error){ toast('Kaydedilemedi'); if(btn) btn.disabled=false; return; } Object.assign(t,veri); ana(); };
      G.onclick=async e=>{ const b=e.target.closest('[data-a]'); if(!b) return; const k=b.closest('[data-id]'), t=T.find(x=>x.id===k.dataset.id), a=b.dataset.a;
        if(a==='sil'){ b.disabled=true; const r=await sb.from('cm_talep').delete().eq('id',t.id); if(r.error){ toast('Silinemedi'); b.disabled=false; return; } T=T.filter(x=>x.id!==t.id); ana(); return; }
        if(a==='geri'){ yaz(t,{yanit:null,yanit_not:null,yanit_zaman:null,durum:'yeni',cevap_zaman:null},b); return; }
        const simdi=new Date().toISOString();
        if(a==='onay'){ yaz(t,{yanit:'onay',yanit_not:null,yanit_zaman:simdi,durum:'cevaplandi',cevap_zaman:simdi},b); return; }
        if(a==='red'){ yaz(t,{yanit:'red',yanit_not:null,yanit_zaman:simdi,durum:'cevaplandi',cevap_zaman:simdi},b); return; }
        if(a==='baska'){ const bf=k.querySelector('.cmBf'); bf.innerHTML='<form class="rvF"><label>Önerdiğin gün<input type="date" id="bG" required value="'+esc(t.randevu_tarih||'')+'"></label><label>Önerdiğin saat<input type="time" id="bS" required></label><label>Müşteriye not (isteğe bağlı)<input id="bN" maxlength="200"></label><div class="rvBt"><button class="btn pri" type="submit">Öneriyi kaydet</button></div></form>'; bf.querySelector('#bG').focus();
          bf.querySelector('form').onsubmit=ev=>{ ev.preventDefault(); const g=bf.querySelector('#bG').value, sa=bf.querySelector('#bS').value, nt=bf.querySelector('#bN').value.trim(); if(!g||!sa) return; yaz(t,{yanit:'baska',yanit_not:('Önerilen: '+rTar(g)+' saat '+sa+'.'+(nt?' '+nt:'')).slice(0,300),yanit_zaman:simdi,durum:'cevaplandi',cevap_zaman:simdi},bf.querySelector('.pri')); }; } };
    }

    function rapor(){
      const G=K.querySelector('#cmGv'), n=new Date(), g0=new Date(n.getFullYear(),n.getMonth(),n.getDate()), basla=donem==='gun'?g0:donem==='hafta'?new Date(g0.getTime()-6*864e5):new Date(n.getFullYear(),n.getMonth(),1);
      const ic=x=>new Date(x.olusturma)>=basla, t=T.filter(ic), o=O.filter(ic);
      const say=(a,f)=>a.filter(f).length, ziy=say(o,x=>x.tur==='ziyaret'), soru=say(o,x=>x.tur==='soru'), tik=say(o,x=>x.tur.indexOf('tik:')===0);
      const gelen=t.filter(x=>gerek(x)), cev=gelen.filter(x=>x.durum==='cevaplandi').length, yp=t.filter(x=>x.tur==='yorum'&&x.puan), ort=yp.length?(yp.reduce((a,x)=>a+x.puan,0)/yp.length).toFixed(1):'–';
      const K1=(s,e)=>'<div class="cmKt"><b>'+s+'</b><span>'+e+'</span></div>';
      const dag={}; t.filter(x=>x.tur==='cevapsiz'&&x.mesaj).forEach(x=>{ const k=x.mesaj.trim().toLocaleLowerCase('tr').slice(0,80); dag[k]=(dag[k]||0)+1; }); const en=Object.keys(dag).sort((a,b)=>dag[b]-dag[a]).slice(0,5);
      const ad={gun:'Bugün',hafta:'Son 7 gün',ay:'Bu ay'};
      G.innerHTML='<div class="rvFl">'+[['gun','Bugün'],['hafta','Son 7 gün'],['ay','Bu ay']].map(x=>'<button type="button" data-d="'+x[0]+'" class="'+(donem===x[0]?'on':'')+'">'+x[1]+'</button>').join('')+'</div><div class="cmKg">'+K1(ziy,'Sayfayı açan')+K1(soru+tik,'Soru ve tıklama')+K1(gelen.length,'Gelen talep')+K1(gelen.length?Math.round(cev/gelen.length*100)+'%':'–','Cevaplanan')+K1(say(t,x=>x.tur==='teklif'),'Fiyat teklifi')+K1(say(t,x=>x.tur==='geri_arama'),'Geri arama')+K1(yp.length?ort+' ★':'–','Yorum puanı ('+yp.length+')')+'</div>'
        +'<div class="card"><h2>En çok sorulup cevaplanamayanlar</h2>'+(en.length?'<ul class="cmEn">'+en.map(k=>'<li>'+esc(k)+' <b>'+dag[k]+'×</b></li>').join('')+'</ul><p class="muted small">Bilgiler sayfasında bu sorulara cevap yazarsan asistan bir dahaki sefere cevaplar.</p>':'<p class="muted">'+ad[donem]+' için cevapsız soru yok.</p>')+'</div>';
      G.onclick=e=>{ const b=e.target.closest('[data-d]'); if(b){ donem=b.dataset.d; rapor(); } };
    }

    const satir=x=>'<div class="cmS" data-id="'+(x.id||'')+'"><input class="cmQ" maxlength="160" value="'+esc(x.soru||'')+'" placeholder="Müşteri ne sorar?" aria-label="Soru"><textarea class="cmA" maxlength="800" rows="2" placeholder="Asistan ne cevap versin?" aria-label="Cevap">'+esc(x.cevap||'')+'</textarea><input class="cmKw" maxlength="200" value="'+esc(x.anahtar||'')+'" placeholder="Anahtar kelimeler (boşlukla ayır)" aria-label="Anahtar kelimeler"><button type="button" class="ajX" data-sil aria-label="Sil">&times;</button></div>';
    function bilgi(){
      const G=K.querySelector('#cmGv'); let LOGO=I.logo_url||null, GAL=(I.galeri||[]).slice(), VID=I.video_yuk||null; const OLDV=VID, GEZ={dugun:'Mekanı gez',guzellik:'Stüdyoyu gez',gelinlik:'Mağazayı gez',kuafor:'Salonu gez',klinik:'Kliniği gez',surucu:'Kursu gez'}, GZA=GEZ[I.sektor]||'Bizi gez';
      const gorsel=(d,k)=>'<div class="rvIm"><img src="'+esc(d)+'" alt=""><button type="button" class="ajX" data-imsil="'+k+'" aria-label="Kaldır">&times;</button></div>';
      G.innerHTML='<form id="cmBf" class="rvF">'
        +'<div class="card"><h2>İşletme</h2><label>İşletme adı<input id="bAd" maxlength="80" required value="'+esc(I.ad)+'"></label><label>Asistanın adı<input id="bAs" maxlength="40" value="'+esc(I.asistan_adi||'')+'" placeholder="Örn. '+esc(I.ad)+' Asistan"></label><label>Karşılama sözü<textarea id="bKr" maxlength="300" rows="2" placeholder="Merhaba, '+esc(I.ad)+' dijital resepsiyonuna hoş geldiniz.">'+esc(I.karsilama||'')+'</textarea></label><label>Kısa tanıtım <span class="muted small">("Bilgi al" düğmesinde gösterilir)</span><textarea id="bHk" maxlength="1200" rows="4">'+esc(I.hakkinda||'')+'</textarea></label><label class="rvCk"><input type="checkbox" id="bAk"'+(I.aktif?' checked':'')+'> Sayfa açık</label></div>'
        +'<div class="card"><h2>İletişim ve konum</h2><label>Telefon<input id="bTl" type="tel" maxlength="20" value="'+esc(I.telefon||'')+'"></label><label>Adres<input id="bAdr" maxlength="200" value="'+esc(I.adres||'')+'"></label><label>Harita bağlantısı <span class="muted small">(boşsa adresten bulunur)</span><input id="bHr" type="text" inputmode="url" maxlength="300" value="'+esc(I.harita||'')+'" placeholder="https://maps.google.com/…"></label><label>Çalışma saatleri<input id="bSa" maxlength="200" value="'+esc(I.saatler||'')+'" placeholder="Hafta içi 09:00-18:00, Cumartesi 10:00-17:00"></label><label>Video bağlantısı <span class="muted small">(YouTube ya da Instagram)</span><input id="bVd" type="text" inputmode="url" maxlength="300" value="'+esc(I.video_link||'')+'" placeholder="https://…"></label></div>'
        +'<div class="card"><h2>Logo</h2><div class="rvLg"><div id="bLg"></div><label class="btn sm rvFi">Logo seç<input type="file" id="bLgF" accept="image/*" hidden></label></div></div>'
        +'<div class="card"><h2>'+esc(GZA)+' (video ve fotoğraf galerisi)</h2><p class="muted small">Müşteri santralde 5 tuşuna basınca önce tanıtım videonu, altında fotoğraf galerini Instagram sayfası gibi görür. Video ya da fotoğraf eklemezsen 5 tuşu görünmez.</p><h3 class="rvGn">Tanıtım videosu <span class="muted small">(MP4, en fazla 50 MB)</span></h3><div id="bVv"></div><label class="btn sm rvFi" id="bVb">Video yükle<input type="file" id="bVf" accept="video/mp4,video/quicktime,video/webm" hidden></label><h3 class="rvGn">Fotoğraf galerisi <span class="muted small" id="bGs"></span></h3><div class="rvGl" id="bGl"></div><label class="btn sm rvFi" id="bGb">+ Fotoğraf ekle<input type="file" id="bGf" accept="image/*" multiple hidden></label><div id="bGh"></div></div>'
        +'<div class="card"><h2>Bilgi bankası</h2><p class="muted small">Müşteri menü, fiyat ya da paket sorduğunda asistan buradaki bilgiyi söyler. Boş bıraktığın başlık gösterilmez.</p>'+BANKA.map((b,i)=>'<label>'+b[0]+'<textarea class="cmBk" data-i="'+i+'" maxlength="800" rows="3" placeholder="'+esc(b[2])+'">'+esc((SS.find(x=>x.soru===b[0])||{}).cevap||'')+'</textarea></label>').join('')+'</div>'
        +'<div class="card"><h2>Sık sorulan sorular</h2><p class="muted small">Asistan yalnızca burada yazdığın cevapları söyler. Cevabı boş bıraktığın soru kullanılmaz.</p><div id="cmSs">'+SS.filter(x=>!bankaMi(x)).map(satir).join('')+'</div><button type="button" class="btn sm" id="cmSe">+ Soru ekle</button></div>'
        +'<div class="card"><h2>Randevu talepleri</h2><p class="muted">Müşteri çağrı merkezinde "Randevu talep et" düğmesiyle gün ve saat yazar. Talep "Randevu talepleri" sekmesine düşer; onaylarsın ya da başka saat önerirsin, müşteri durumu kendi ekranından görür.</p></div>'
        +'<div id="bHt"></div><button class="btn pri" type="submit">Bilgileri kaydet</button></form>';
      const gal=()=>{ G.querySelector('#bGl').innerHTML=GAL.map((d,i)=>gorsel(d,i)).join(''); G.querySelector('#bGs').textContent='('+GAL.length+'/12)'; G.querySelector('#bGb').style.display=GAL.length>=12?'none':''; G.querySelector('#bVv').innerHTML=VID?'<div class="rvIm" style="width:100%"><video src="'+esc(VID)+'" controls playsinline preload="metadata" style="width:100%;max-height:260px;border-radius:12px;background:#000"></video><button type="button" class="ajX" data-vsil aria-label="Videoyu kaldır">&times;</button></div>':'<span class="rvIb">Video yok</span>'; G.querySelector('#bVb').style.display=VID?'none':''; G.querySelector('#bLg').innerHTML=LOGO?gorsel(LOGO,'logo'):'<span class="rvIb">Logo yok</span>'; }; gal();
      const yuk=async(f,on)=>{ try{ const bl=await kucult(f,on==='logo'?500:1200), yol=(c.P&&c.P.id||'x')+'/cm-'+on+'-'+Date.now()+'-'+Math.random().toString(36).slice(2,6)+'.jpg', r=await sb.storage.from('randevu-gorsel').upload(yol,bl,{contentType:'image/jpeg'}); if(r.error) throw r.error; return sb.storage.from('randevu-gorsel').getPublicUrl(yol).data.publicUrl; }catch(_){ G.querySelector('#bGh').innerHTML='<div class="msg err">Fotoğraf yüklenemedi. Resim dosyası mı, birazdan tekrar dene.</div>'; return null; } };
      G.querySelector('#bLgF').onchange=async e=>{ const f=e.target.files[0]; if(!f) return; G.querySelector('#bGh').innerHTML=''; const u=await yuk(f,'logo'); if(u){ LOGO=u; gal(); } e.target.value=''; };
      G.querySelector('#bGf').onchange=async e=>{ G.querySelector('#bGh').innerHTML=''; for(const f of [...e.target.files]){ if(GAL.length>=12) break; const u=await yuk(f,'galeri'); if(u){ GAL.push(u); gal(); } } e.target.value=''; };
      G.querySelector('#bVf').onchange=async e=>{ const f=e.target.files[0]; e.target.value=''; if(!f) return; const ht=G.querySelector('#bGh'); ht.innerHTML='';
        if(!/^video\//.test(f.type)){ ht.innerHTML='<div class="msg err">Bu dosya video değil. MP4 seç.</div>'; return; }
        if(f.size>50*1024*1024){ ht.innerHTML='<div class="msg err">Video 50 MB\'dan büyük ('+Math.round(f.size/1048576)+' MB). Telefonda kısaltıp ya da düşük kalitede kaydedip tekrar dene.</div>'; return; }
        const b=G.querySelector('#bVb'); b.style.display='none'; G.querySelector('#bVv').innerHTML='<span class="rvIb">Video yükleniyor, bekle…</span>';
        try{ const uz=(f.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,4)||'mp4', yol=(c.P&&c.P.id||'x')+'/cm-video-'+Date.now()+'.'+uz, r=await sb.storage.from('cm-medya').upload(yol,f,{contentType:f.type||'video/mp4'}); if(r.error) throw r.error; VID=sb.storage.from('cm-medya').getPublicUrl(yol).data.publicUrl; }
        catch(_){ ht.innerHTML='<div class="msg err">Video yüklenemedi. Dosya büyük olabilir ya da bağlantı koptu. Tekrar dene.</div>'; } gal(); };
      G.querySelector('#cmSe').onclick=()=>{ G.querySelector('#cmSs').insertAdjacentHTML('beforeend',satir({})); G.querySelector('#cmSs').lastElementChild.querySelector('.cmQ').focus(); };
      G.onclick=e=>{ const s=e.target.closest('[data-sil]'); if(s){ s.closest('.cmS').remove(); return; } if(e.target.closest('[data-vsil]')){ VID=null; gal(); return; } const im=e.target.closest('[data-imsil]'); if(im){ if(im.dataset.imsil==='logo') LOGO=null; else GAL.splice(+im.dataset.imsil,1); gal(); } };
      G.querySelector('#cmBf').onsubmit=async e=>{ e.preventDefault(); const ht=G.querySelector('#bHt'), btn=e.target.querySelector('.pri'), v=i=>G.querySelector(i).value.trim(); ht.innerHTML='';
        for(const i of ['#bHr','#bVd']){ if(v(i)&&!httpMi(v(i))){ ht.innerHTML='<div class="msg err">Bağlantılar https:// ile başlamalı.</div>'; return; } }
        const ss=[...G.querySelectorAll('#cmSs .cmS')].map((el,i)=>({id:el.dataset.id,soru:el.querySelector('.cmQ').value.trim(),cevap:el.querySelector('.cmA').value.trim()||null,anahtar:el.querySelector('.cmKw').value.trim()||null,sira:i})).filter(x=>x.soru);
        const bk=[...G.querySelectorAll('.cmBk')].map(el=>({b:BANKA[+el.dataset.i],cevap:el.value.trim()}));
        btn.disabled=true;
        const u=await sb.from('cm_firma').update({ad:v('#bAd'),asistan_adi:v('#bAs')||null,karsilama:v('#bKr')||null,hakkinda:v('#bHk')||null,telefon:v('#bTl')||null,adres:v('#bAdr')||null,harita:v('#bHr')||null,saatler:v('#bSa')||null,video_link:v('#bVd')||null,video_yuk:VID,logo_url:LOGO,galeri:GAL,aktif:G.querySelector('#bAk').checked}).eq('id',I.id);
        let hata=!!u.error; if(!u.error&&OLDV&&OLDV!==VID){ const m=OLDV.split('/cm-medya/')[1]; if(m) sb.storage.from('cm-medya').remove([decodeURIComponent(m)]).catch(()=>{}); } const yeniIds=ss.filter(x=>x.id).map(x=>x.id);
        for(const x of SS.filter(x=>!bankaMi(x)&&!yeniIds.includes(x.id))){ const r=await sb.from('cm_sss').delete().eq('id',x.id); hata=hata||!!r.error; }
        for(const x of ss){ const p={soru:x.soru,cevap:x.cevap,anahtar:x.anahtar,sira:x.sira}; const r=x.id?await sb.from('cm_sss').update(p).eq('id',x.id):await sb.from('cm_sss').insert(Object.assign({firma_id:I.id},p)); hata=hata||!!r.error; }
        for(const k of bk){ const var_=SS.find(x=>x.soru===k.b[0]); if(!k.cevap){ if(var_){ const r=await sb.from('cm_sss').delete().eq('id',var_.id); hata=hata||!!r.error; } continue; } const p={soru:k.b[0],cevap:k.cevap,anahtar:k.b[1],sira:900+BANKA.indexOf(k.b)}; const r=var_?await sb.from('cm_sss').update(p).eq('id',var_.id):await sb.from('cm_sss').insert(Object.assign({firma_id:I.id},p)); hata=hata||!!r.error; }
        await yukle(); if(hata){ btn.disabled=false; ht.innerHTML='<div class="msg err">Bir kısmı kaydedilemedi. Sayfayı yenileyip kontrol et.</div>'; return; } toast('Kaydedildi'); ana(); };
    }

    const tazele=async()=>{ clearTimeout(zm); if(!document.getElementById('cmK')) return; if(!document.hidden&&I&&(sekme==='talep'||sekme==='rtalep')&&!document.activeElement.closest('#cmGv form')){ const onceki=T.length+':'+bekleyen().length+':'+rbek().length; await yukle(); if(document.getElementById('cmGv')&&T.length+':'+bekleyen().length+':'+rbek().length!==onceki) ana(); } zm=setTimeout(tazele,20000); };
    if(!I) ilk(); else { ana(); zm=setTimeout(tazele,20000); }
  }
  window.Cagri={render:render,SB:SB};
})();
