/* AI Pro — İşletmem: üye girişinden sonra firmanın sektörüne göre açılan ana ekran */
(function(){
  const SEK={
    gelinlik:{ad:'Gelinlik ve moda',hos:'Prova randevularını, gelen talepleri ve kumaş-malzeme stoğunu buradan yönetirsin.',
      k:[['rvtakvim','Prova randevuları','Gelin provası, ölçü alma ve teslim randevuları takvimde.'],['cmpanel','Fiyat ve bilgi talepleri','Bağlantından gelen gelinlerin soruları ve geri arama istekleri.'],['stok','Kumaş ve malzeme stoğu','Saten, tül, boncuk, fermuar: giriş, çıkış ve kritik stok uyarısı.'],['gelir','Kapora ve ödemeler','Alınan kapora, kalan ödeme ve giderlerin.'],['ajanda','İş ajandası','Dikim, teslim ve görüşme işlerin.'],['ana','Paylaşım tasarımları','Yeni sezon, kampanya ve duyuru görselleri.']]},
    dugun:{ad:'Düğün mekânı ve organizasyon',hos:'Mekân görüşmelerini, gelen düğün taleplerini ve kapora takibini buradan yönetirsin.',
      k:[['rvtakvim','Mekân görüşmeleri ve rezervasyonlar','Çiftlerin mekân gezme ve rezervasyon randevuları.'],['cmpanel','Gelen düğün talepleri','Tarih, kişi sayısı ve bütçe soran çiftler.'],['gelir','Kapora ve ödeme takibi','Alınan kapora, kalan ödeme ve giderler.'],['ajanda','Düğün günü hazırlıkları','Hazırlık işleri ve görüşmeler.'],['stok','Ekipman ve malzeme','Masa, sandalye, süsleme ve ikram malzemeleri.'],['ana','Davetiye ve duyuru tasarımları','Davetiye, kampanya ve tanıtım görselleri.']]},
    guzellik:{ad:'Kuaför, güzellik ve makyaj',hos:'Günlük randevularını, gelen talepleri ve ürün stoğunu buradan yönetirsin.',
      k:[['rvtakvim','Günlük randevular','Personele göre günlük randevu takvimi.'],['cmpanel','Gelen talepler','Bağlantından gelen fiyat ve randevu istekleri.'],['stok','Ürün ve malzeme stoğu','Boya, bakım ürünü ve sarf malzemeler.'],['gelir','Günlük kasa','Günlük gelir ve giderlerin.'],['ajanda','İş ajandası','Görüşme ve hatırlatmaların.'],['ana','Kampanya tasarımları','Kampanya ve duyuru görselleri.']]},
    surucu:{ad:'Sürücü kursu',hos:'Direksiyon dersi randevularını, kayıt taleplerini ve kursiyer ödemelerini buradan yönetirsin.',
      k:[['rvtakvim','Direksiyon dersi randevuları','Eğitmene göre ders ve sınav randevuları.'],['cmpanel','Kayıt ve bilgi talepleri','Kurs ücreti ve belgeler hakkında soran adaylar.'],['gelir','Kursiyer ödemeleri','Ödeme ve taksit kayıtların.'],['ajanda','Sınav ve belge işleri','Sınav günleri ve evrak takibi.'],['stok','Araç ve sarf malzeme','Yakıt, bakım ve sarf kalemleri.'],['ana','Duyuru ve kampanya tasarımları','Yeni dönem kayıt afişleri.']]},
    klinik:{ad:'Klinik ve sağlık',hos:'Muayene randevularını ve gelen talepleri buradan yönetirsin.',
      k:[['rvtakvim','Muayene randevuları','Doktora göre randevu takvimi.'],['cmpanel','Bilgi ve geri arama talepleri','Bağlantından gelen talepler.'],['stok','Sarf malzeme stoğu','Sarf malzeme giriş, çıkış ve kritik uyarı.'],['gelir','Gelir ve giderler','Günlük ve aylık kayıtların.'],['ajanda','Klinik ajandası','Görüşme ve hatırlatmaların.'],['ana','Bilgilendirme tasarımları','Duyuru ve bilgilendirme görselleri.']]},
    genel:{ad:'İşletme',hos:'Randevularını, gelen talepleri, stoğunu ve gelir giderini buradan yönetirsin.',
      k:[['rvtakvim','Randevular','Takvim ve randevu istekleri.'],['cmpanel','Gelen talepler','Bağlantından gelen müşteri istekleri.'],['gelir','Gelir gider','Gelir ve giderlerin.'],['stok','Stok','Ürün ve malzeme giriş-çıkışı.'],['ajanda','İş ajandası','İşlerin ve hatırlatmaların.'],['ana','Tasarım','Paylaşım ve duyuru görselleri.']]}
  };
  const LS='aipro_sek';
  const oku=()=>{ try{ return localStorage.getItem(LS)||''; }catch(_){ return ''; } };
  const yaz=v=>{ try{ localStorage.setItem(LS,v); }catch(_){} };
  const eslestir=t=>{ t=String(t||'').toLocaleLowerCase('tr'); if(!t) return ''; if(/sürücü|direksiyon|kurs/.test(t)) return 'surucu'; if(/klinik|diş|doktor|sağlık|muayene|hastane|veteriner|psikolog/.test(t)) return 'klinik'; if(/düğün|nikah|organizasyon|mekan|mekân|event|davet/.test(t)) return 'dugun'; if(/gelin|moda|butik|tekstil|abiye/.test(t)) return 'gelinlik'; if(/kuaför|güzellik|makyaj|berber|estetik|spa|bakım|saç|tırnak|salon/.test(t)) return 'guzellik'; return ''; };
  const rvMap={gelinlik:'gelinlik',dugun:'dugun',kuafor:'guzellik',surucu:'surucu',klinik:'klinik'};
  const pad=n=>String(n).padStart(2,'0');
  const bugun=()=>{ const d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
  const tl=n=>Number(n||0).toLocaleString('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0});
  const sor=async f=>{ try{ const r=await f(); return r&&!r.error?r:null; }catch(_){ return null; } };

  async function sayfa(c){
    const sb=c.sb, esc=c.esc, P=c.P, uid=P.id, t=bugun(), ayBas=t.slice(0,8)+'01';
    const [rv,cm,gg,su,sh]=await Promise.all([
      sor(()=>sb.from('rv_isletme').select('id,ad,slug,sektor,logo_url,galeri').eq('uye_id',uid).maybeSingle()),
      sor(()=>sb.from('cm_firma').select('id,ad,slug,sektor').eq('uye_id',uid).maybeSingle()),
      sor(()=>sb.from('gelir_gider').select('tur,tutar').gte('tarih',ayBas).limit(2000)),
      sor(()=>sb.from('stok_urun').select('id,kritik').limit(500)),
      sor(()=>sb.from('stok_hareket').select('urun_id,tur,miktar').limit(3000))]);
    const I=rv&&rv.data, F=cm&&cm.data;
    let hz=0, bek=0, bug=[], yeni=0, yl=[], sss=0, ggn=0;
    if(I){ const [a,b,d]=await Promise.all([
      sor(()=>sb.from('rv_hizmet').select('id',{count:'exact',head:true}).eq('isletme_id',I.id)),
      sor(()=>sb.from('rv_randevu').select('id',{count:'exact',head:true}).eq('isletme_id',I.id).eq('durum','bekliyor').gte('tarih',t)),
      sor(()=>sb.from('rv_randevu').select('saat,ad,hizmet_ad,durum').eq('isletme_id',I.id).eq('tarih',t).neq('durum','iptal').order('saat').limit(6))]);
      hz=(a&&a.count)||0; bek=(b&&b.count)||0; bug=(d&&d.data)||[]; }
    if(F){ const [a,b]=await Promise.all([
      sor(()=>sb.from('cm_talep').select('tur,ad,mesaj,olusturma').eq('firma_id',F.id).eq('durum','yeni').in('tur',['teklif','geri_arama','mesaj','randevu']).order('olusturma',{ascending:false}).limit(50)),
      sor(()=>sb.from('cm_sss').select('id',{count:'exact',head:true}).eq('firma_id',F.id))]);
      yl=(a&&a.data)||[]; yeni=yl.length; sss=(b&&b.count)||0; }
    const U=(su&&su.data)||[], H=(sh&&sh.data)||[], mev={}; H.forEach(h=>{ mev[h.urun_id]=(mev[h.urun_id]||0)+(h.tur==='giris'?+h.miktar:-h.miktar); });
    const kritik=U.filter(u=>u.kritik!=null&&(mev[u.id]||0)<=+u.kritik).length;
    const G=(gg&&gg.data)||[]; const gel=G.filter(x=>x.tur==='gelir').reduce((a,x)=>a+(+x.tutar||0),0), gid=G.filter(x=>x.tur!=='gelir').reduce((a,x)=>a+(+x.tutar||0),0); ggn=G.length;
    const adaylar=[oku(),I&&I.sektor!=='genel'?rvMap[I.sektor]:'',F&&F.sektor&&F.sektor!=='genel'?(rvMap[F.sektor]||F.sektor):'',eslestir(P.sektor)];
    const sk=adaylar.find(x=>x&&SEK[x])||'genel', S=SEK[sk];
    const acik=k=>['aktif','deneme'].includes(c.progDurum(k));
    const stat=(k,n,ad,alt,go,kapali)=>'<button type="button" class="isS'+(n>0&&!kapali?' d':'')+'" data-go="'+go+'"><span>'+esc(ad)+'</span><b>'+(kapali?'-':n)+'</b><em>'+esc(kapali?'Programı aç':alt)+'</em></button>';
    const ad=P.firma_adi||(I&&I.ad)||'';
    const secOpt=Object.keys(SEK).map(k=>'<option value="'+k+'"'+(k===sk?' selected':'')+'>'+esc(SEK[k].ad)+'</option>').join('');
    let h='<div class="pgH"><div><h1>'+(ad?'Merhaba, '+esc(ad):'İşletmem')+'</h1><p>'+esc(S.hos)+'</p></div><label class="isSk">Sektörün<select id="isSk">'+secOpt+'</select></label></div>';
    h+='<div class="isSg">'+stat('randevu',bek,'Bekleyen randevu','Onayını bekliyor','rvtakvim',!acik('randevu'))+stat('cagri',yeni,'Yeni talep','Cevap bekliyor','cmpanel',!acik('cagri'))+stat('gelir',kritik,'Kritik stok','Azalan ürün','stok',!acik('gelir'))+'<button type="button" class="isS" data-go="gelir"><span>Bu ay kalan</span><b>'+(acik('gelir')?tl(gel-gid):'-')+'</b><em>'+(acik('gelir')?(ggn?'Gelir '+tl(gel)+' · Gider '+tl(gid):'Henüz kayıt yok'):'Programı aç')+'</em></button></div>';
    h+='<div class="isIk"><div class="isC"><h2>Bugünkü randevular</h2>'+(!acik('randevu')?'<p class="isN">Randevu Sistemi\'ni açınca bugünkü randevuların burada görünür.</p>':bug.length?'<ul class="isL">'+bug.map(r=>'<li><b>'+esc(String(r.saat).slice(0,5))+'</b><span>'+esc(r.ad)+(r.hizmet_ad?' · '+esc(r.hizmet_ad):'')+'</span>'+(r.durum==='bekliyor'?'<i>Bekliyor</i>':'')+'</li>').join('')+'</ul>':'<p class="isN">Bugün için randevu yok.</p>')+'<button type="button" class="isB" data-go="rvtakvim">Takvimi aç</button></div>'
      +'<div class="isC"><h2>Gelen talepler</h2>'+(!acik('cagri')?'<p class="isN">Çağrı Merkezi\'ni açınca bağlantından gelen talepler burada görünür.</p>':yl.length?'<ul class="isL">'+yl.slice(0,5).map(r=>'<li><span>'+esc(r.ad||'İsimsiz')+(r.mesaj?' · '+esc(String(r.mesaj).slice(0,60)):'')+'</span></li>').join('')+'</ul>':'<p class="isN">Cevap bekleyen talep yok.</p>')+'<button type="button" class="isB" data-go="cmpanel">Talepleri aç</button></div></div>';
    if(c.prog){ const PL=[['randevu','Randevu Sistemi'],['cagri','Çağrı Merkezi'],['gelir','Cari Gelir Gider / Stok'],['tasarim','Tasarım Yap'],['sesvideo','Ses ve Video Üret']];
      const DM={aktif:['Aktif','good'],deneme:['Ücretsiz deneme','warn'],bitti:['Deneme bitti','bad'],istek:['Onay bekliyor','warn'],kapali:['Kapalı','bad'],yok:['Başlamadı','mut']};
      const gk=b=>{ if(!b) return null; const n=Math.ceil((new Date(b+'T23:59:59')-new Date())/864e5); return n; };
      h+='<h2 class="isH">Programlarım</h2><div class="isC"><div class="isPr">'+PL.map(p=>{ const k=p[0], d=c.prog.durum(k), r=c.prog.pu(k)||{}, a=c.prog.ayar(k)||{}; const t=DM[d]||DM.yok; const kn=(d==='deneme'||d==='aktif')?gk(r.bitis):null;
        let bt=''; if(k==='tasarim'||k==='sesvideo'){ if(d!=='aktif') bt='<button type="button" class="btn sm pri" data-go="profilim">Paketleri gör</button>'; } else if(!a||a.acik!==false){ if(d==='yok'||(!r.id&&d!=='aktif')) bt='<button type="button" class="btn sm pri" data-pi="'+k+'">'+((a&&a.deneme_gun)||7)+' gün ücretsiz başlat</button>'; else if(d==='istek'&&r.odeme_bekliyor) bt='<span class="isN">Ödeme bildirildi</span>'; else if(d!=='istek') bt='<button type="button" class="btn sm '+(d==='bitti'||d==='kapali'?'pri':'')+'" data-pb="'+k+'">'+(d==='aktif'?'Süre uzat':'Satın al')+'</button>'; }
        return '<div class="isPz"><div><b>'+esc(p[1])+'</b><span class="pill '+t[1]+'">'+t[0]+'</span>'+(kn!=null?'<small>'+(kn>=0?kn+' gün kaldı':'')+'</small>':'')+'</div><div>'+bt+'</div></div>'; }).join('')+'</div><p class="isN">Ücretsiz denemede kart bilgisi istenmez. Süre bitince program kendiliğinden kapanır, ücret çıkmaz. Ödeme havale/EFT iledir.</p></div>'; }
    h+='<h2 class="isH">'+esc(S.ad)+' için işlerin</h2><div class="pgG">'+S.k.map(x=>'<button type="button" class="pgK isT" data-go="'+x[0]+'" style="--r:#2F5BD3"><span class="pgKa">'+esc(x[1])+'</span><span class="pgKc">'+esc(x[2])+'</span><span class="pgKg">Aç ›</span></button>').join('')+'</div>';
    const adim=[[!!I,'İşletme bilgilerini kaydet','rvtakvim'],[hz>0,'Hizmetlerini ve fiyatlarını ekle','rvtakvim'],[!!(I&&(I.logo_url||(I.galeri&&I.galeri.length))),'Logo ve fotoğraflarını yükle','rvtakvim'],[!!F,'Çağrı Merkezi bilgilerini doldur','cmpanel'],[sss>0,'Sık sorulan soruları ekle','cmpanel'],[U.length>0,'İlk ürününü stoğa ekle','stok'],[ggn>0,'İlk gelir veya gider kaydını gir','gelir']];
    const bit=adim.filter(x=>x[0]).length;
    h+='<h2 class="isH">İlk kurulum <span class="isP">'+bit+'/'+adim.length+'</span></h2><div class="isC"><ul class="isCk">'+adim.map(x=>'<li class="'+(x[0]?'ok':'')+'"><button type="button" data-go="'+x[2]+'"><i>'+(x[0]?'✓':'')+'</i>'+esc(x[1])+'</button></li>').join('')+'</ul></div>';
    const bag=(slug,sayfa,ad)=>slug?'<div class="isBg"><div><b>'+esc(ad)+'</b><code>'+esc(location.origin+location.pathname.replace(/[^/]*$/,'')+sayfa+'?f='+slug)+'</code></div><div class="isBt"><button type="button" class="btn sm" data-kop="'+esc(sayfa+'?f='+slug)+'">Kopyala</button><a class="btn sm" target="_blank" rel="noopener" href="'+esc(sayfa+'?f='+slug)+'">Aç</a></div></div>':'';
    const bagC=(slug,ad)=>{ if(!slug) return ''; const u='https://'+slug+'-cagrimerkezi.aiproturkiye.com'; return '<div class="isBg"><div><b>'+esc(ad)+'</b><code>'+esc(u)+'</code></div><div class="isBt"><button type="button" class="btn sm" data-kop="'+esc(u)+'">Kopyala</button><a class="btn sm" target="_blank" rel="noopener" href="'+esc(u)+'">Aç</a></div></div>'; };
    const b1=bag(I&&I.slug,'randevu.html','Randevu sayfan'), b2=bagC(F&&F.slug,'Çağrı Merkezi sayfan');
    h+='<h2 class="isH">Müşterilerine vereceğin bağlantılar</h2><div class="isC">'+(b1||b2?b1+b2+'<p class="isN">Bu bağlantıyı Instagram biyografine, WhatsApp\'a veya kartvizitine koyabilirsin.</p>':'<p class="isN">Önce işletme bilgilerini kaydet. Bağlantıların burada görünür.</p>')+'</div>';
    return h;
  }

  function bagla(root,c){
    const s=root.querySelector('#isSk'); if(s) s.onchange=()=>{ yaz(s.value); c.yenile(); };
    root.addEventListener('click',async e=>{ const b=e.target.closest('[data-kop]'); if(!b) return; const u=new URL(b.dataset.kop,location.href).href; try{ await navigator.clipboard.writeText(u); c.toast('Kopyalandı'); }catch(_){ c.toast('Kopyalanamadı. Bağlantıyı elle seçip kopyala.'); } });
  }
  window.Isletme={sayfa:sayfa,bagla:bagla,SEK:SEK,eslestir:eslestir};
})();
