/* AI Pro yönetim bölümleri: müşteri paneliyle aynı yazılımın içinde, sadece yönetici hesabında açılır */
window.YONETIM=async function(X){
const P=X.P, main=X.main, R={};
let PK=[]; const loadPK=async()=>{ const {data}=await sb.from('paketler').select('*').order('siralama'); PK=data||[]; }; await loadPK();
const VIEWS=[['ozet','Özet'],['satis','Hızlı satış'],['basvuru','Başvurular'],['uyeler','Üyeler'],['talepler','Talepler'],['paketler','Paketler'],['kutuphane','Kütüphane'],['hazir','Hazır içerik'],['haftalik','Haftalık otomatik'],['strateji','Strateji'],['ayar','Ayarlar']];
const yLbl=root=>{ $$('table',root||main).forEach(t=>{ const H=[...t.querySelectorAll('thead th')].map(x=>x.textContent.trim()); t.parentElement.classList.add('yT'); t.querySelectorAll('tbody tr').forEach(tr=>{ [...tr.children].forEach((td,i)=>{ if(td.colSpan>1) return; td.setAttribute('data-l',H[i]||''); }); }); }); };
const head=(t,p)=>'<div class="head"><h1>'+t+'</h1>'+(p?'<p class="muted">'+p+'</p>':'')+'</div>';
function go(v){ X.go('y_'+v); }
const pro=u=>{ const p=PK.find(x=>x.id===u.paket_id); return !!(p&&/^pro/.test(p.kod||'')&&u.durum==='aktif'&&(!u.paket_bitis||new Date(u.paket_bitis+'T23:59:59')>=new Date())); };
const sbi=u=>{ const p=PK.find(x=>x.id===u.paket_id); return !!(p&&/^plus/.test(p.kod||'')&&u.durum==='aktif'&&(!u.paket_bitis||new Date(u.paket_bitis+'T23:59:59')>=new Date())); };
const isl=u=>{ const p=PK.find(x=>x.id===u.paket_id); return !!(p&&u.durum==='aktif'&&(!u.paket_bitis||new Date(u.paket_bitis+'T23:59:59')>=new Date())); };
const pkAd=id=>{ const p=PK.find(x=>x.id===id); return p?p.ad:'-'; };
const DURUM={beklemede:'warn',aktif:'good',pasif:'bad'};
const ONC={acil:['Acil','bad',0],normal:['Normal','warn',1],dusuk:['Düşük','',2]};
const TST={alindi:'Alındı',hazirlaniyor:'Hazırlanıyor',teslim:'Teslim edildi',iptal:'İptal'};
const TDT={planli:'Planlandı',yapildi:'Yapıldı',iptal:'İptal'};
function talepPanel(box,r,fad,done){
  clearInterval(window.__tp);
  box.innerHTML='<h2>'+esc(r.baslik)+'</h2><p class="muted small" style="margin-bottom:10px">'+esc(fad)+' · açıldı '+fmtDT(r.olusturma)+'</p>'
  +'<div class="row" style="margin-bottom:10px"><select id="sd" style="width:auto">'+Object.entries(TST).map(([k,v])=>'<option value="'+k+'"'+(k===r.durum?' selected':'')+'>'+v+'</option>').join('')+'</select><select id="so" style="width:auto">'+Object.entries(ONC).map(([k,v])=>'<option value="'+k+'"'+(k===(r.oncelik||'normal')?' selected':'')+'>Öncelik: '+v[0]+'</option>').join('')+'</select><input id="sf" placeholder="Fiyat (örn. 4.500 ₺)" value="'+esc(r.fiyat_metin||'')+'" style="width:160px" maxlength="40"></div>'
  +'<label for="sn">Not (sadece sen görürsün)</label><textarea id="sn" maxlength="2000" style="min-height:70px" placeholder="Örn. müşteri logoyu yarın gönderecek">'+esc(r.admin_not||'')+'</textarea><div class="row" style="margin:8px 0 14px"><button class="btn sm dark" id="ss" type="button">Durumu, önceliği ve notu kaydet</button></div>'
  +'<h3 style="margin-bottom:6px">Yazışma</h3><div class="th" id="ms"></div><form id="mf" class="row" style="flex-wrap:nowrap"><input id="mt" required maxlength="4000" placeholder="Firmaya yanıt yaz"><button class="btn pri" type="submit">Gönder</button></form>';
  const lm=async()=>{ if(!document.body.contains(box)){ clearInterval(window.__tp); return; } const {data}=await sb.from('talep_mesajlari').select('*').eq('talep_id',r.id).order('olusturma'); const x=$('#ms',box); if(!x) return; const alta=x.scrollHeight-x.scrollTop-x.clientHeight<80;
    x.innerHTML=(data||[]).map(m=>'<div class="bub'+(m.rol==='admin'?' me':'')+'">'+esc(m.mesaj)+'<small>'+(m.rol==='admin'?'Sen':esc(fad))+' · '+fmtDT(m.olusturma)+'</small></div>').join('')||'<p class="muted">Henüz mesaj yok.</p>'; if(alta) x.scrollTop=x.scrollHeight; };
  lm().then(()=>{ const x=$('#ms',box); if(x) x.scrollTop=x.scrollHeight; }); window.__tp=setInterval(lm,6000);
  $('#ss',box).onclick=async()=>{ const a=await sb.from('talepler').update({durum:$('#sd',box).value,fiyat_metin:$('#sf',box).value.trim()||null}).eq('id',r.id); if(a.error) return toast(hata(a.error));
    const b=await sb.rpc('talep_guncelle',{p_id:String(r.id),p_oncelik:$('#so',box).value,p_not:$('#sn',box).value.trim()||null}); if(b.error) return toast(hata(b.error));
    r.durum=$('#sd',box).value; r.oncelik=$('#so',box).value; r.admin_not=$('#sn',box).value.trim()||null; r.fiyat_metin=$('#sf',box).value.trim()||null; toast('Kaydedildi'); if(done) done(); };
  $('#mf',box).onsubmit=async ev=>{ ev.preventDefault(); const t=$('#mt',box); const {error}=await sb.from('talep_mesajlari').insert({talep_id:r.id,rol:'admin',mesaj:t.value.trim()}); if(error) return toast(hata(error)); t.value=''; lm(); if(done) done(); };
}
async function sayac(){ const {data}=await sb.rpc('yonetim_ozet'); if(data&&data.bekleyen_basvuru>0){ $('#nb').hidden=false; $('#nb').textContent=data.bekleyen_basvuru; } else $('#nb').hidden=true; return data; }

R.ozet=async()=>{ const o=await sayac()||{};
  const kart=(k,r,t,n,a)=>'<button type="button" class="yK" data-yk="'+k+'" style="--yc:'+r+'"><span class="yKt">'+t+'</span><span class="yKn">'+(n||0)+'</span><span class="yKa">'+a+' ›</span></button>';
  main.innerHTML=head('Özet','Bugün neye bakman gerektiğini buradan görürsün. Karta tıklayınca ilgili sayfa açılır.')
  +'<div class="yKg">'+kart('y_uyeler','#4C8DFF','Toplam müşteri',o.uye_toplam,'Müşterilere git')+kart('y_uyeler','#27B98A','Aktif müşteri',o.uye_aktif,'Müşterilere git')+kart('y_basvuru','#F59E2B','Bekleyen başvuru',o.bekleyen_basvuru,'Başvuruları aç')+kart('y_talepler','#9B7BFF','Açık talep',o.acik_talep,'Talepleri aç')+'</div>'
  +'<div id="ozPi"></div>'+'<h2 class="yH">Hızlı işlemler</h2><div class="yKh"><button class="btn pri" data-yk="y_satis">Yeni satış / üye yap</button><button class="btn" data-yk="y_gonder" style="border-color:#4C8DFF;color:#4C8DFF">Müşteriye dosya gönder</button><button class="btn" data-yk="y_kutuphane" style="border-color:#F59E2B;color:#F59E2B">Şablon / içerik yükle</button><button class="btn" data-yk="y_talepler" style="border-color:#9B7BFF;color:#9B7BFF">Müşteri mesajlarını aç</button><button class="btn" data-yk="y_basvuru" style="border-color:#27B98A;color:#27B98A">Yeni başvuruları onayla</button><button class="btn" data-yk="y_programlar">Program fiyat ve istekleri</button><button class="btn" data-yk="y_kullanim">Firmalar ne yapıyor</button></div>';
  sb.from('program_uyelik').select('id',{count:'exact',head:true}).or('durum.eq.istek,odeme_bekliyor.eq.true').then(r=>{ const n=r&&r.count||0; const el=$('#ozPi'); if(el&&n) el.innerHTML='<button type="button" class="yK" data-yk="y_programlar" style="--yc:#F59E2B;width:100%;margin-bottom:14px"><span class="yKt">Onay bekleyen program isteği</span><span class="yKn">'+n+'</span><span class="yKa">Programları aç ›</span></button>'; }).catch?.(()=>{});
  main.onclick=e=>{ const b=e.target.closest('[data-yk]'); if(b) X.go(b.dataset.yk); }; };

/* Müşteriye gönder: önce müşteriyi seç, sonra tasarım, video, fotoğraf ya da dosyayı toplu yükle. Müşteri kendi panelinde görür ve indirir. */
R.gonder=async()=>{
  main.innerHTML=head('Müşteriye yükle','Önce müşteriyi seç. Sonra görsel, video, ses, jingle ya da prodüksiyon yükle. Müşteri kendi panelinde görür ve indirir.')
  +'<div class="card" style="margin-bottom:16px"><label for="gU">1. Hangi müşteriye gönderiyorsun?</label><select id="gU"><option value="">Müşteri seç...</option></select></div><div id="gB"></div>';
  const {data:uy}=await sb.from('profiles').select('*').eq('rol','uye').order('firma_adi'); const U=uy||[];
  $('#gU').innerHTML='<option value="">Müşteri seç...</option>'+U.map(u=>'<option value="'+esc(u.id)+'">'+esc(u.firma_adi||u.eposta)+'</option>').join('');
  const KAT={
    gorsel:{ad:'Görsel',ic:'Fotoğraf, afiş, logo, tasarım',acc:'.jpg,.jpeg,.png,.webp,.gif,.pdf,image/*,application/pdf',fm:['JPEG','PNG','WEBP','PDF'],tur:'tasarim',mb:50,ad2:'Görsel yükle'},
    video:{ad:'Video',ic:'Reklam filmi, tanıtım, kısa video',acc:'.mp4,.mov,.m4v,.webm,video/*',fm:['MP4','MOV','WEBM'],tur:'tasarim',mb:50,ad2:'Video yükle',link:true},
    ses:{ad:'Ses',ic:'Seslendirme, spot, anons, ses efekti',acc:'.mp3,.wav,.m4a,.aac,.ogg,audio/*',fm:['MP3','WAV','M4A'],tur:'diger',mb:50,ad2:'Ses yükle'},
    jingle:{ad:'Jingle',ic:'Firmaya özel jingle ve müzik',acc:'.mp3,.wav,.m4a,.aac,audio/*',fm:['MP3','WAV','M4A'],tur:'diger',mb:50,ad2:'Jingle yükle'},
    produksiyon:{ad:'Prodüksiyon',ic:'Hazır prodüksiyon paketi (karışık dosyalar)',acc:'.mp4,.mov,.mp3,.wav,.m4a,.pdf,.zip,.jpg,.jpeg,.png,video/*,audio/*,image/*,application/pdf,application/zip',fm:['MP4','MOV','MP3','WAV','PDF','ZIP','JPEG','PNG'],tur:'diger',mb:50,ad2:'Prodüksiyon yükle'}
  };
  const kayitKat=r=>{ if(r.kategori&&KAT[r.kategori]) return r.kategori; const y=(r.dosya_yolu||'').toLowerCase(); if(/\.(mp4|mov|m4v|webm)$/.test(y)) return 'video'; if(/\.(mp3|wav|m4a|aac|ogg)$/.test(y)) return 'ses'; if(/\.(jpe?g|png|webp|gif|pdf)$/.test(y)) return 'gorsel'; return 'produksiyon'; };
  $('#gU').onchange=async e=>{ const u=U.find(x=>x.id===e.target.value); const b=$('#gB'); clearInterval(window.__tp); if(!u){ b.innerHTML=''; return; }
    b.innerHTML='<div class="ypGh"><h2>'+esc(u.firma_adi||u.eposta)+'</h2><span class="muted small">2. Ne yüklüyorsun? Birini seç.</span></div><div class="ypKat" id="gK">'+Object.keys(KAT).map(k=>'<button type="button" class="ypKt2" data-k="'+k+'"><b>'+KAT[k].ad+'</b><small>'+KAT[k].ic+'</small></button>').join('')+'</div><div id="gF"></div>';
    const ac=async k=>{ $$('[data-k]',b).forEach(x=>x.classList.toggle('on',x.dataset.k===k)); await yukPanel(u,k,$('#gF')); $('#gF').scrollIntoView({behavior:'smooth',block:'nearest'}); };
    b.onclick=ev=>{ const t=ev.target.closest('[data-k]'); if(t) ac(t.dataset.k); }; };
  const yukPanel=async(u,k,ft)=>{ const C=KAT[k];
    ft.innerHTML='<div class="card ypYk"><h2>'+C.ad2+'</h2><p class="muted ypSd">Yüklediğin dosya sadece <b>'+esc(u.firma_adi||u.eposta)+'</b> firmasının panelinde "AI Pro\'dan gelenler" bölümünde görünür.</p>'
     +'<form id="yf" novalidate><div class="grid g2"><div><label for="y1">Başlık</label><input id="y1" maxlength="140" placeholder="Örn. Ocak ayı '+C.ad.toLowerCase()+'"><small class="muted">Birden fazla dosyada sıra numarası eklenir.</small></div><div><label for="y2">Paylaşım günü (isteğe bağlı)</label><input id="y2" type="date"></div></div>'
     +'<label for="y4" class="ypDz" id="yd"><b>Dosyaları buraya sürükle ya da tıkla</b><span class="ypFm">'+C.fm.map(x=>'<i>'+x+'</i>').join('')+'</span><span class="muted small">Dosya başına en fazla '+C.mb+' MB. Birden fazla dosya seçebilirsin.</span><em id="yn"></em></label><input id="y4" type="file" multiple accept="'+C.acc+'" hidden>'
     +'<label for="y5">Not'+(C.link?' ya da video linki':'')+' (isteğe bağlı)</label><textarea id="y5" maxlength="4000" rows="3" placeholder="'+(C.link?''+C.mb+' MB\'dan büyük video için buraya link yapıştır.':'Müşteriye kısa bir not yazabilirsin.')+'"></textarea>'
     +'<div id="ym" class="msg" hidden></div><div class="ypNav"><button class="btn pri" type="submit" id="yb">'+C.ad2+'</button></div></form></div>'
     +'<h3 class="ypH3" style="margin-top:26px">Bu firmaya yüklenen '+C.ad.toLowerCase()+' dosyaları</h3><div id="yl"></div>';
    const ms=(t,k2)=>{ const m=$('#ym'); m.hidden=!t; m.className='msg'+(k2?' '+k2:''); m.textContent=t||''; };
    const inp=$('#y4'), dz=$('#yd'); inp.onchange=()=>{ $('#yn').textContent=inp.files.length?inp.files.length+' dosya seçildi: '+[...inp.files].map(f=>f.name).slice(0,3).join(', ')+(inp.files.length>3?'...':''):''; };
    ['dragenter','dragover'].forEach(n=>dz.addEventListener(n,ev=>{ ev.preventDefault(); dz.classList.add('ov'); })); ['dragleave','drop'].forEach(n=>dz.addEventListener(n,ev=>{ ev.preventDefault(); dz.classList.remove('ov'); }));
    dz.addEventListener('drop',ev=>{ if(ev.dataTransfer&&ev.dataTransfer.files.length){ inp.files=ev.dataTransfer.files; inp.onchange(); } });
    const lc=async()=>{ const {data:c}=await sb.from('icerikler').select('*').eq('user_id',u.id).order('olusturma',{ascending:false}); const L=(c||[]).filter(r=>kayitKat(r)===k);
      $('#yl').innerHTML=L.length?'<div class="card"><div class="list">'+L.map(r=>'<div><span><b>'+esc(r.baslik)+'</b><br><span class="muted small">Yüklendi: '+fmtDT(r.olusturma)+(r.tarih?' · Paylaşım günü: '+fmtDate(r.tarih):'')+'</span><br>'+(r.dosya_yolu?(r.indirildi_at?'<span class="pill good">İndirdi: '+fmtDT(r.indirildi_at)+'</span>':'<span class="pill warn">Henüz indirmedi</span>'):'')+'</span><button type="button" class="btn sm bad" data-ci="'+r.id+'" data-cp="'+esc(r.dosya_yolu||'')+'">Sil</button></div>').join('')+'</div></div>':'<div class="card"><p class="muted">Bu firmaya henüz '+C.ad.toLowerCase()+' yüklenmedi.</p></div>'; };
    lc();
    $('#yl').onclick=async ev=>{ const d=ev.target.closest('[data-ci]'); if(!d||!confirm('Silinsin mi?')) return; if(d.dataset.cp) await sb.storage.from('icerikler').remove([d.dataset.cp]); const {error}=await sb.from('icerikler').delete().eq('id',d.dataset.ci); if(error) return toast(hata(error)); lc(); };
    $('#yf').onsubmit=async ev=>{ ev.preventDefault(); const fl=[...inp.files], bs=$('#y1').value.trim(), nt=$('#y5').value.trim();
      if(!bs) return ms('Başlık yaz.','err'); if(!fl.length&&!nt) return ms('Dosya seç'+(C.link?' ya da link yaz':'')+'.','err'); ms('');
      const btn=$('#yb'); btn.disabled=true; let ok=0, atla=0, kolonYok=false;
      const ekle=async o=>{ let r=await sb.from('icerikler').insert(Object.assign({kategori:k},o)); if(r.error&&/kategori/i.test(r.error.message||'')){ kolonYok=true; r=await sb.from('icerikler').insert(o); } return r.error; };
      if(!fl.length){ const er=await ekle({user_id:u.id,baslik:bs,tarih:$('#y2').value||null,tur:C.tur,dosya_yolu:null,metin:nt}); btn.disabled=false; if(er) return ms(hata(er),'err'); ms('Gönderildi.','ok'); $('#yf').reset(); lc(); return; }
      for(let i=0;i<fl.length;i++){ const f=fl[i]; btn.textContent='Yükleniyor '+(i+1)+'/'+fl.length;
        if(f.size>C.mb*1024*1024){ atla++; continue; }
        const yol=u.id+'/'+Date.now()+'-'+i+'-'+ftSil(f.name); const {error:e1}=await sb.storage.from('icerikler').upload(yol,f,{contentType:f.type||'application/octet-stream'}); if(e1){ ms(hata(e1),'err'); continue; }
        const er=await ekle({user_id:u.id,baslik:fl.length>1?bs+' '+(i+1):bs,tarih:$('#y2').value||null,tur:C.tur,dosya_yolu:yol,metin:i===0?(nt||null):null}); if(er){ ms(hata(er),'err'); continue; } ok++; }
      btn.disabled=false; btn.textContent=C.ad2;
      if(ok){ ms(ok+' dosya müşterinin paneline gönderildi.'+(atla?' '+atla+' dosya '+C.mb+' MB üstünde olduğu için atlandı.':'')+(kolonYok?' (Not: tür bilgisi için SQL V159 çalıştırılmalı; şimdilik dosya adından ayırt edilir.)':''),'ok'); $('#yf').reset(); $('#yn').textContent=''; }
      else if(atla) ms('Dosya '+C.mb+' MB üstünde. Küçült ya da link olarak not kısmına yapıştır.','err');
      lc(); }; };
};

R.basvuru=async()=>{
  main.innerHTML=head('Başvurular','Havale/EFT ödemesini kontrol et, sonra onayla. Onayda üyenin hesabı açılır ve süre başlar.')+'<div class="card"><div class="list" id="bl"><p class="muted">Yükleniyor...</p></div></div>';
  const {data:b}=await sb.from('basvurular').select('*').order('olusturma',{ascending:false}).limit(100);
  const {data:u}=await sb.from('profiles').select('id,firma_adi,yetkili,eposta,telefon'); const um={}; (u||[]).forEach(x=>um[x.id]=x);
  $('#bl').innerHTML=(b&&b.length)?b.map(r=>{ const x=um[r.user_id]||{}; return '<div><span><b>'+esc(x.firma_adi||x.eposta||'')+'</b> · '+esc(pkAd(r.paket_id))+'<br><span class="muted small">'+esc(x.yetkili||'')+' · '+esc(x.telefon||'')+' · '+esc(x.eposta||'')+' · '+fmtDate(r.olusturma)+'</span></span>'+(r.durum==='bekliyor'?'<span class="row"><button class="btn sm pri" data-k="onay" data-id="'+r.id+'">Ödeme geldi, onayla</button><button class="btn sm bad" data-k="red" data-id="'+r.id+'">Reddet</button></span>':'<span class="pill '+(r.durum==='onaylandi'?'good':'bad')+'">'+(r.durum==='onaylandi'?'Onaylandı':'Reddedildi')+'</span>')+'</div>'; }).join(''):'<div class="empty">Başvuru yok.</div>';
  main.onclick=async e=>{ const k=e.target.closest('[data-k]'); if(!k) return; if(!confirm(k.dataset.k==='onay'?'Onaylansın mı?':'Reddedilsin mi?')) return; k.disabled=true; const {error}=await sb.rpc('basvuru_karar',{p_id:k.dataset.id,p_karar:k.dataset.k}); if(error){ toast(hata(error)); k.disabled=false; return; } toast('Tamam'); sayac(); R.basvuru(); };
};

R.uyeler=async()=>{
  main.innerHTML=head('Müşteriler','Bir firmaya tıkla: tasarım, indirme, yazışma, toplantı ve notların hepsi tarihleriyle o firmanın dosyasında.')+'<div class="card"><div class="tw"><table><thead><tr><th>Firma</th><th>Durum</th><th>Paket</th><th>Haftalık otomatik</th><th>Sorbi izni</th><th>Bitiş</th><th></th></tr></thead><tbody id="ub"><tr><td colspan="7" class="muted">Yükleniyor...</td></tr></tbody></table></div></div><div id="ud"></div>';
  const {data}=await sb.from('profiles').select('*').eq('rol','uye').order('olusturma',{ascending:false});
  $('#ub').innerHTML=(data&&data.length)?data.map(u=>'<tr><td><b>'+esc(u.firma_adi||'-')+'</b><br><span class="muted small">'+esc(u.yetkili||'')+' · '+esc(u.eposta||'')+' · '+esc(u.telefon||'')+'</span></td><td><span class="pill '+DURUM[u.durum]+'">'+esc(u.durum)+'</span></td><td>'+esc(pkAd(u.paket_id))+'</td><td>'+(isl(u)?'<span class="pill good">Evet</span>':'<span class="muted">Hayır</span>')+'</td><td>'+(sbi(u)?'<span class="pill good">Var</span>':'<span class="pill warn" title="Durum aktif, paket Ticari Tam Paket ve bitiş tarihi geçmemiş olmalı">Yok</span>')+'</td><td>'+fmtDate(u.paket_bitis)+'</td><td><button class="btn sm dark" data-u="'+u.id+'">Firma dosyası</button></td></tr>').join(''):'<tr><td colspan="7" class="muted">Henüz üye yok.</td></tr>'; yLbl($('#ub').closest('table').parentElement);
  const um={}; (data||[]).forEach(u=>um[u.id]=u);
  main.onclick=e=>{ const b=e.target.closest('[data-u]'); if(!b) return; firmaDosya(um[b.dataset.u]); };
};
const ftSil=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9._-]/g,'_');
const F={
 async akis(u,ft){ ft.innerHTML='<p class="muted">Yükleniyor...</p>';
  const [a,b,c,d]=await Promise.all([sb.from('icerikler').select('*').eq('user_id',u.id),sb.from('talepler').select('*').eq('user_id',u.id),sb.from('toplantilar').select('*').eq('user_id',u.id),sb.from('firma_notlari').select('*').eq('user_id',u.id)]);
  const T=b.data||[]; let M=[]; if(T.length){ const r=await sb.from('talep_mesajlari').select('*').in('talep_id',T.map(x=>x.id)); M=r.data||[]; }
  const tb={}; T.forEach(x=>tb[x.id]=x.baslik); const E=[];
  (a.data||[]).forEach(r=>{ E.push({t:r.olusturma,k:'Tasarım',c:'',x:'Yüklendi: '+r.baslik+(r.tarih?' (paylaşım günü '+fmtDate(r.tarih)+')':'')}); if(r.indirildi_at) E.push({t:r.indirildi_at,k:'İndirme',c:'good',x:'Firma indirdi: '+r.baslik+(r.indirme_sayisi>1?' ('+r.indirme_sayisi+' kez, son '+fmtDT(r.son_indirme)+')':'')}); });
  T.forEach(r=>E.push({t:r.olusturma,k:'Talep',c:'warn',x:'Talep açtı: '+r.baslik}));
  M.forEach(m=>E.push({t:m.olusturma,k:m.rol==='admin'?'Sen yazdın':'Firma yazdı',c:m.rol==='admin'?'':'warn',x:(tb[m.talep_id]||'')+': '+String(m.mesaj).slice(0,160)}));
  (c.data||[]).forEach(m=>E.push({t:m.zaman,k:'Toplantı',c:m.durum==='yapildi'?'good':m.durum==='iptal'?'bad':'',x:m.baslik+' · '+(TDT[m.durum]||'')}));
  (d.data||[]).forEach(n=>E.push({t:n.olusturma,k:'Not',c:'',x:n.metin}));
  E.sort((p,q)=>new Date(q.t)-new Date(p.t));
  ft.innerHTML=E.length?'<div class="list">'+E.map(e=>'<div><span style="display:flex;gap:12px;align-items:flex-start"><span class="muted small" style="min-width:122px">'+fmtDT(e.t)+'</span><span><span class="pill '+e.c+'">'+e.k+'</span> '+esc(e.x)+'</span></span></div>').join('')+'</div>':'<div class="empty">Bu firmayla ilgili henüz kayıt yok.</div>'; },
 async icerik(u,ft){
  ft.innerHTML='<h3 style="margin-bottom:8px">Bu firmaya tasarım / içerik yükle</h3><p class="muted small" style="margin-bottom:10px">Yüklediğin dosya sadece bu firmanın panelinde "AI Pro\'dan Gelenler" bölümünde görünür.</p><form id="cf" class="grid g3"><div><label for="c1">Başlık (birden fazla dosyada sıra numarası eklenir)</label><input id="c1" required maxlength="140"></div><div><label for="c2">Paylaşım günü</label><input id="c2" type="date"></div><div><label for="c3">Tür</label><select id="c3"><option value="tasarim">Tasarım, fotoğraf, video</option><option value="metin">Sadece metin</option><option value="diger">Diğer dosya</option></select></div><div style="grid-column:1/-1"><label for="c4">Dosyalar (hepsini birlikte seçebilirsin: tasarım, fotoğraf, video, pdf)</label><input id="c4" type="file" multiple accept="image/*,video/*,application/pdf"></div><div style="grid-column:1/-1"><label for="c5">Metin / açıklama (isteğe bağlı, link yapıştırabilirsin)</label><textarea id="c5" maxlength="4000"></textarea></div><div><button class="btn dark" type="submit">Yükle</button></div></form><h3 style="margin:20px 0 8px">Yüklenenler</h3><div id="cl"></div>';
  const lc=async()=>{ const {data:c}=await sb.from('icerikler').select('*').eq('user_id',u.id).order('olusturma',{ascending:false});
   const _h=d=>{ const x=new Date(d); x.setHours(0,0,0,0); x.setDate(x.getDate()-((x.getDay()+6)%7)); return x.getTime(); }, _b=_h(new Date()), _bu=(c||[]).filter(r=>_h(r.tarih||r.olusturma)===_b), _in=_bu.filter(r=>r.dosya_yolu&&!r.indirildi_at).length;
   $('#cl').innerHTML=((c&&c.length)?'<p class="muted small" style="margin-bottom:8px">Bu hafta müşterinin paneline giren: <b>'+_bu.length+'</b> içerik · Henüz indirmeyen: <b>'+_in+'</b></p>':'')+((c&&c.length)?'<div class="list">'+c.map(r=>'<div><span><b>'+esc(r.baslik)+'</b> <span class="pill">'+esc(r.tur)+'</span><br><span class="muted small">Yüklendi: '+fmtDT(r.olusturma)+(r.tarih?' · Paylaşım günü: '+fmtDate(r.tarih):'')+'</span><br>'+(r.dosya_yolu?(r.indirildi_at?'<span class="pill good">İndirdi: '+fmtDT(r.indirildi_at)+(r.indirme_sayisi>1?' · '+r.indirme_sayisi+' kez':'')+'</span>':'<span class="pill warn">Henüz indirmedi</span>'):'')+'</span><button class="btn sm bad" data-ci="'+r.id+'" data-cp="'+esc(r.dosya_yolu||'')+'">Sil</button></div>').join('')+'</div>':'<p class="muted small">Bu firmaya henüz içerik yüklenmedi.</p>'); };
  lc();
  $('#cl').onclick=async ev=>{ const d=ev.target.closest('[data-ci]'); if(!d) return; if(!confirm('Silinsin mi?')) return; if(d.dataset.cp) await sb.storage.from('icerikler').remove([d.dataset.cp]); const {error}=await sb.from('icerikler').delete().eq('id',d.dataset.ci); if(error) return toast(hata(error)); lc(); };
  $('#cf').onsubmit=async ev=>{ ev.preventDefault(); const btn=ev.submitter; btn.disabled=true; const fl=[...$('#c4').files]; const bs=$('#c1').value.trim(); let ok=0;
   if(!fl.length){ const {error}=await sb.from('icerikler').insert({user_id:u.id,baslik:bs,tarih:$('#c2').value||null,tur:$('#c3').value,dosya_yolu:null,metin:$('#c5').value.trim()||null}); btn.disabled=false; if(error) return toast(hata(error)); $('#cf').reset(); toast('Yüklendi'); lc(); return; }
   for(let i=0;i<fl.length;i++){ const f=fl[i]; btn.textContent='Yükleniyor '+(i+1)+'/'+fl.length;
    if(f.size>50*1024*1024){ toast(f.name+' 50 MB üstünde, atlandı'); continue; }
    const yol=u.id+'/'+Date.now()+'-'+i+'-'+ftSil(f.name); const {error:e1}=await sb.storage.from('icerikler').upload(yol,f,{contentType:f.type||'application/octet-stream'}); if(e1){ toast(hata(e1)); continue; }
    const {error}=await sb.from('icerikler').insert({user_id:u.id,baslik:fl.length>1?bs+' '+(i+1):bs,tarih:$('#c2').value||null,tur:$('#c3').value,dosya_yolu:yol,metin:i===0?($('#c5').value.trim()||null):null}); if(error){ toast(hata(error)); continue; } ok++; }
   btn.disabled=false; btn.textContent='Yükle'; if(ok){ $('#cf').reset(); toast(ok+' dosya müşterinin paneline gönderildi'); } lc(); }; },
 async talep(u,ft){ const {data}=await sb.from('talepler').select('*').eq('user_id',u.id).order('olusturma',{ascending:false}); const T=data||[];
  ft.innerHTML=T.length?'<div class="grid g2"><div class="list">'+T.map(r=>{ const o=ONC[r.oncelik||'normal']||ONC.normal; return '<div><span><b>'+esc(r.baslik)+'</b><br><span class="muted small">'+fmtDT(r.olusturma)+'</span><br><span class="pill '+o[1]+'">'+o[0]+'</span> <span class="pill">'+esc(TST[r.durum]||r.durum||'')+'</span></span><button class="btn sm" data-t="'+r.id+'">Aç</button></div>'; }).join('')+'</div><div id="tpx"><p class="muted">Bir talep seç.</p></div></div>':'<div class="empty">Bu firma henüz talep açmadı.</div>';
  ft.onclick=e=>{ const b=e.target.closest('[data-t]'); if(!b) return; const r=T.find(x=>String(x.id)===b.dataset.t); talepPanel($('#tpx'),r,u.firma_adi||u.eposta); }; },
 async toplanti(u,ft){
  ft.innerHTML='<h3 style="margin-bottom:8px">Toplantı ayarla</h3><p class="muted small" style="margin-bottom:10px">Firma, toplantıyı kendi panelindeki Talepler sayfasında tarih, saat ve katılım linkiyle görür.</p><form id="tf" class="grid g2"><div><label for="tb1">Konu</label><input id="tb1" required maxlength="140" placeholder="Örn. Aralık paylaşım planı"></div><div><label for="tb2">Tarih ve saat</label><input id="tb2" type="datetime-local" required></div><div style="grid-column:1/-1"><label for="tb3">Görüşme linki (Meet, Zoom ya da başka)</label><div class="row" style="flex-wrap:nowrap"><input id="tb3" maxlength="500" placeholder="https://..."><button class="btn" type="button" id="tbo">Görüşme odası oluştur</button></div><p class="muted small" style="margin-top:4px">"Görüşme odası oluştur" ücretsiz, hesap gerektirmeyen bir görüntülü görüşme linki üretir. İkiniz de linke tıklayınca görüşme açılır.</p></div><div style="grid-column:1/-1"><label for="tb4">Not (firma da görür)</label><input id="tb4" maxlength="500"></div><div><button class="btn dark" type="submit">Toplantıyı ekle</button></div></form><h3 style="margin:20px 0 8px">Toplantılar</h3><div id="tpl"></div>';
  const ld=async()=>{ const {data}=await sb.from('toplantilar').select('*').eq('user_id',u.id).order('zaman',{ascending:false}); $('#tpl').innerHTML=(data&&data.length)?'<div class="list">'+data.map(m=>'<div><span><b>'+esc(m.baslik)+'</b><br><span class="muted small">'+fmtDT(m.zaman)+(m.aciklama?' · '+esc(m.aciklama):'')+'</span>'+(m.link?'<br><a class="small" href="'+esc(m.link)+'" target="_blank" rel="noopener noreferrer">Görüşmeye katıl</a>':'')+'</span><span class="row"><select data-md="'+m.id+'" style="width:auto">'+Object.entries(TDT).map(([k,v])=>'<option value="'+k+'"'+(k===m.durum?' selected':'')+'>'+v+'</option>').join('')+'</select><button class="btn sm bad" data-mx="'+m.id+'">Sil</button></span></div>').join('')+'</div>':'<p class="muted small">Henüz toplantı yok.</p>'; };
  ld();
  $('#tbo').onclick=()=>{ const r=Array.from(crypto.getRandomValues(new Uint8Array(6))).map(x=>(x%36).toString(36)).join(''); $('#tb3').value='https://meet.jit.si/AIPro-'+r; };
  $('#tf').onsubmit=async e=>{ e.preventDefault(); const {error}=await sb.from('toplantilar').insert({user_id:u.id,baslik:$('#tb1').value.trim(),zaman:new Date($('#tb2').value).toISOString(),link:$('#tb3').value.trim()||null,aciklama:$('#tb4').value.trim()||null,durum:'planli'}); if(error) return toast(hata(error)); $('#tf').reset(); toast('Toplantı eklendi'); ld(); };
  ft.onchange=async e=>{ const s=e.target.closest('[data-md]'); if(!s) return; const {error}=await sb.from('toplantilar').update({durum:s.value}).eq('id',s.dataset.md); if(error) return toast(hata(error)); toast('Güncellendi'); };
  ft.onclick=async e=>{ const x=e.target.closest('[data-mx]'); if(!x||!confirm('Toplantı silinsin mi?')) return; const {error}=await sb.from('toplantilar').delete().eq('id',x.dataset.mx); if(error) return toast(hata(error)); ld(); }; },
 async not(u,ft){
  ft.innerHTML='<h3 style="margin-bottom:8px">Firma notları</h3><p class="muted small" style="margin-bottom:10px">Sadece sen görürsün. Her not tarih ve saatiyle kaydedilir.</p><form id="nf" class="stack"><textarea id="nt" required maxlength="3000" style="min-height:90px" placeholder="Örn. Aralık sözleşmesi konuşuldu, 2 post eklenecek"></textarea><div><button class="btn dark" type="submit">Notu ekle</button></div></form><div id="nl" style="margin-top:16px"></div>';
  const ld=async()=>{ const {data}=await sb.from('firma_notlari').select('*').eq('user_id',u.id).order('olusturma',{ascending:false}); $('#nl').innerHTML=(data&&data.length)?'<div class="list">'+data.map(n=>'<div><span><span class="muted small">'+fmtDT(n.olusturma)+'</span><br><span style="white-space:pre-wrap;word-break:break-word">'+esc(n.metin)+'</span></span><button class="btn sm bad" data-nx="'+n.id+'">Sil</button></div>').join('')+'</div>':'<p class="muted small">Henüz not yok.</p>'; };
  ld();
  $('#nf').onsubmit=async e=>{ e.preventDefault(); const {error}=await sb.from('firma_notlari').insert({user_id:u.id,metin:$('#nt').value.trim()}); if(error) return toast(hata(error)); $('#nt').value=''; ld(); };
  ft.onclick=async e=>{ const x=e.target.closest('[data-nx]'); if(!x||!confirm('Not silinsin mi?')) return; const {error}=await sb.from('firma_notlari').delete().eq('id',x.dataset.nx); if(error) return toast(hata(error)); ld(); }; },
 async prog(u,ft){
  ft.innerHTML='<p class="muted">Yükleniyor...</p>';
  const [a,r]=await Promise.all([sb.from('program_ayar').select('*').order('siralama'),sb.from('program_uyelik').select('*').eq('uye_id',u.id)]);
  if(a.error||r.error){ ft.innerHTML='<div class="msg err">Program tabloları bulunamadı. SQL V147\'yi çalıştırdığından emin ol.</div>'; return; }
  const A=a.data||[], U=r.data||[];
  ft.innerHTML='<p class="muted" style="margin-bottom:10px">Bu firmaya hangi programı açacağını buradan seç. Deneme süresini ve fiyatı "Programlar" sayfasından değiştirirsin.</p><div class="tw"><table><thead><tr><th>Program</th><th>Durum</th><th>Bitiş</th><th></th></tr></thead><tbody>'+A.map(x=>{ const m=U.find(y=>y.program===x.program), d=m?PDRM[m.durum]:['Açılmadı','']; return '<tr><td><b>'+esc(x.ad)+'</b></td><td><span class="pill '+d[1]+'">'+d[0]+'</span></td><td>'+(m&&m.bitis?fmtDate(m.bitis):'-')+'</td><td><button class="btn sm" data-pk="dene" data-p="'+x.program+'">'+x.deneme_gun+' gün deneme</button> <button class="btn sm pri" data-pk="aktif" data-p="'+x.program+'">Aktif yap (30 gün)</button> <button class="btn sm bad" data-pk="kapat" data-p="'+x.program+'">Kapat</button></td></tr>'; }).join('')+'</tbody></table></div>';
  yLbl(ft);
  ft.onclick=async e=>{ const b=e.target.closest('[data-pk]'); if(!b) return; const p=b.dataset.p, m=U.find(y=>y.program===p), ay=A.find(y=>y.program===p)||{deneme_gun:7}, k=b.dataset.pk; if(k==='kapat'&&!confirm('Bu program kapatılsın mı?')) return; b.disabled=true;
    const err=await progYaz(u.id,p,k==='dene'?'deneme':k==='aktif'?'aktif':'kapali',k==='dene'?(ay.deneme_gun||7):k==='aktif'?30:0,m&&m.id); if(err){ toast(hata(err)); b.disabled=false; return; } toast('Tamam'); F.prog(u,ft); };
 },
 async hesap(u,ft){
  ft.innerHTML='<div class="grid g3"><div><label for="ud1">Durum</label><select id="ud1"><option value="beklemede">beklemede</option><option value="aktif">aktif</option><option value="pasif">pasif</option></select></div><div><label for="ud2">Paket</label><select id="ud2"><option value="">(yok)</option>'+PK.map(p=>'<option value="'+p.id+'">'+esc(p.ad)+'</option>').join('')+'</select></div><div><label for="ud3">Bitiş tarihi</label><input id="ud3" type="date"></div></div><div class="row" style="margin:12px 0 20px"><button class="btn pri" id="usave">Kaydet</button></div>'+
  '<h3 style="margin-bottom:8px">Firma logosu</h3><p class="muted small" style="margin-bottom:8px">Burada yüklediğin logo, üyenin Tasarım stüdyosunda otomatik gelir. Şeffaf arka planlı PNG en iyisidir.</p><div class="row"><input id="lgf" type="file" accept="image/png,image/jpeg,image/webp"><button class="btn" id="lgb">Logoyu yükle</button></div>';
  $('#ud1').value=u.durum; $('#ud2').value=u.paket_id||''; $('#ud3').value=u.paket_bitis||''; $('#ud2').onchange=()=>{ if($('#ud2').value&&$('#ud1').value==='beklemede'){ $('#ud1').value='aktif'; toast('Paket verildiği için durum "aktif" yapıldı. Kaydet\'e bas.'); } };
  $('#usave').onclick=async()=>{ if($('#ud2').value&&$('#ud1').value==='beklemede'){ $('#ud1').value='aktif'; } const {error}=await sb.rpc('uye_guncelle',{p_id:u.id,p_durum:$('#ud1').value,p_paket_id:$('#ud2').value||null,p_bitis:$('#ud3').value||null}); if(error) return toast(hata(error)); toast('Kaydedildi'); };
  $('#lgb').onclick=async()=>{ const f=$('#lgf').files[0]; if(!f) return toast('Önce bir dosya seç'); if(f.size>5*1024*1024) return toast('Logo 5 MB üstünde'); const {error}=await sb.storage.from('icerikler').upload(u.id+'/logo.png',f,{contentType:f.type||'image/png',upsert:true}); if(error) return toast(hata(error)); toast('Logo yüklendi'); }; }
};
async function firmaDosya(u,sek){ sek=sek||'akis'; clearInterval(window.__tp); const box=$('#ud');
  const TB=[['akis','Zaman akışı'],['icerik','Tasarım ve içerik'],['talep','Talepler ve yazışma'],['toplanti','Toplantılar'],['not','Notlar'],['hesap','Hesap ve logo'],['prog','Programlar']];
  box.innerHTML='<div class="card" style="margin-top:16px"><div class="row between" style="margin-bottom:12px"><h2>'+esc(u.firma_adi||u.eposta)+'</h2><span class="muted small">'+esc(u.yetkili||'')+' · '+esc(u.telefon||'')+' · '+esc(u.eposta||'')+'</span></div><div class="row" style="margin-bottom:14px">'+TB.map(t=>'<button class="btn sm'+(t[0]===sek?' dark':'')+'" data-tb="'+t[0]+'">'+t[1]+'</button>').join('')+'</div><div id="ft"></div></div>';
  box.onclick=e=>{ const b=e.target.closest('[data-tb]'); if(b) firmaDosya(u,b.dataset.tb); };
  box.scrollIntoView({behavior:'smooth',block:'start'}); await F[sek](u,$('#ft')); }

R.talepler=async()=>{
  main.innerHTML=head('Talepler ve yazışma','Öncelik ver, sırala, yanıtla, sil. Firma yeni yazınca "Cevap bekliyor" çıkar.')
  +'<div class="card" style="margin-bottom:16px"><div class="row"><select id="f1" style="width:auto"><option value="">Hepsi</option><option value="acik">Açık olanlar</option><option value="teslim">Teslim edilenler</option><option value="iptal">İptal edilenler</option></select><select id="f2" style="width:auto"><option value="onc">Sırala: Önce acil</option><option value="yeni">Sırala: Yeniden eskiye</option><option value="eski">Sırala: Eskiden yeniye</option><option value="firma">Sırala: Firmaya göre</option></select><input id="f3" placeholder="Ara: firma ya da başlık" style="width:220px"><label style="margin:0;font-weight:500"><input type="checkbox" id="fa" style="width:auto"> Hepsini seç</label><button class="btn sm bad" id="fs" disabled>Seçilenleri sil</button></div></div>'
  +'<div class="ypTal"><div class="card"><div class="list" id="tl"><p class="muted">Yükleniyor...</p></div></div><div class="card ypTh" id="th"><p class="ypBo">Soldan bir talep seç.<br><small>Yazışma ve cevap kutusu burada açılır.</small></p></div></div>';
  const {data:t0}=await sb.from('talepler').select('*'); const T=t0||[];
  const {data:u}=await sb.from('profiles').select('id,firma_adi,eposta'); const um={}; (u||[]).forEach(x=>um[x.id]=x);
  const {data:ms}=await sb.from('talep_mesajlari').select('talep_id,rol,olusturma').order('olusturma',{ascending:false}).limit(3000); const son={}; (ms||[]).forEach(m=>{ if(!son[m.talep_id]) son[m.talep_id]=m.rol; });
  const sec=new Set(); let acik=null;
  const fad=r=>(um[r.user_id]||{}).firma_adi||(um[r.user_id]||{}).eposta||'-';
  const tm=r=>new Date(r.olusturma).getTime();
  const draw=()=>{ const f1=$('#f1').value, q=$('#f3').value.trim().toLowerCase(), s=$('#f2').value;
    const L=T.filter(r=>(!f1||(f1==='acik'?(r.durum==='alindi'||r.durum==='hazirlaniyor'):r.durum===f1))&&(!q||(r.baslik+' '+fad(r)).toLowerCase().includes(q)));
    L.sort((a,b)=>s==='onc'?((ONC[a.oncelik||'normal'][2]-ONC[b.oncelik||'normal'][2])||tm(b)-tm(a)):s==='yeni'?tm(b)-tm(a):s==='eski'?tm(a)-tm(b):(fad(a).localeCompare(fad(b),'tr')||tm(b)-tm(a)));
    $('#tl').innerHTML=L.length?L.map(r=>{ const o=ONC[r.oncelik||'normal']||ONC.normal; return '<div><span style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" data-s="'+r.id+'"'+(sec.has(String(r.id))?' checked':'')+' style="width:auto;margin-top:5px"><span><b>'+esc(r.baslik)+'</b><br><span class="muted small">'+esc(fad(r))+' · '+fmtDT(r.olusturma)+'</span><br><span class="pill '+o[1]+'">'+o[0]+'</span> <span class="pill">'+esc(TST[r.durum]||r.durum||'')+'</span>'+(son[r.id]==='uye'?' <span class="pill warn">Cevap bekliyor</span>':'')+'</span></span><span class="row"><button class="btn sm" data-t="'+r.id+'">Aç</button><button class="btn sm bad" data-x="'+r.id+'">Sil</button></span></div>'; }).join(''):'<div class="empty">Talep yok.</div>';
    $('#fs').disabled=!sec.size; $('#fs').textContent=sec.size?'Seçilenleri sil ('+sec.size+')':'Seçilenleri sil'; };
  const sil=async ids=>{ if(!ids.length||!confirm(ids.length+' talep ve yazışmaları kalıcı olarak silinsin mi?')) return;
    for(const id of ids){ const {error}=await sb.rpc('talep_sil',{p_id:String(id)}); if(error) return toast(hata(error)); const i=T.findIndex(x=>String(x.id)===String(id)); if(i>=0) T.splice(i,1); sec.delete(String(id)); }
    if(acik&&!T.find(x=>x.id===acik.id)){ acik=null; clearInterval(window.__tp); $('#th').innerHTML='<p class="ypBo">Soldan bir talep seç.<br><small>Yazışma ve cevap kutusu burada açılır.</small></p>'; } toast('Silindi'); draw(); sayac(); };
  ['f1','f2'].forEach(i=>$('#'+i).onchange=draw); $('#f3').oninput=draw;
  $('#fa').onchange=e=>{ sec.clear(); if(e.target.checked) $$('[data-s]',main).forEach(c=>sec.add(c.dataset.s)); draw(); };
  $('#fs').onclick=()=>sil([...sec]);
  main.onchange=e=>{ const c=e.target.closest('[data-s]'); if(!c) return; if(c.checked) sec.add(c.dataset.s); else sec.delete(c.dataset.s); $('#fs').disabled=!sec.size; $('#fs').textContent=sec.size?'Seçilenleri sil ('+sec.size+')':'Seçilenleri sil'; };
  main.onclick=e=>{ const x=e.target.closest('[data-x]'); if(x) return sil([x.dataset.x]); const b=e.target.closest('[data-t]'); if(!b) return; const r=T.find(y=>String(y.id)===b.dataset.t); acik=r; son[r.id]='admin'; talepPanel($('#th'),r,fad(r),draw); draw(); };
  draw();
};

R.paketler=async()=>{
  await loadPK();
  main.innerHTML=head('Paketler','Fiyat metni serbesttir (örn. 7.500 ₺). Değişiklik hem vitrinde hem üye panelinde görünür.')+'<div class="stack">'+PK.map(p=>'<div class="card" data-p="'+p.id+'"><div class="grid g3"><div><label>Ad</label><input data-f="ad" value="'+esc(p.ad)+'"></div><div><label>Fiyat</label><input data-f="fiyat_metin" value="'+esc(p.fiyat_metin)+'"></div><div><label>Eski fiyat (üstü çizili)</label><input data-f="eski_fiyat_metin" value="'+esc(p.eski_fiyat_metin||'')+'"></div><div><label>Alt metin</label><input data-f="alt_metin" value="'+esc(p.alt_metin)+'"></div><div><label>Etiket</label><input data-f="etiket" value="'+esc(p.etiket||'')+'"></div><div><label>Süre (ay)</label><input data-f="sure_ay" type="number" min="1" value="'+p.sure_ay+'"></div></div><div class="field" style="margin-top:12px"><label>Özellikler (her satıra bir tane)</label><textarea data-f="ozellikler">'+esc((p.ozellikler||[]).join('\n'))+'</textarea></div><div class="row"><label style="font-weight:500;margin:0"><input type="checkbox" data-f="vurgulu" style="width:auto" '+(p.vurgulu?'checked':'')+'> Vurgulu</label><label style="font-weight:500;margin:0"><input type="checkbox" data-f="aktif" style="width:auto" '+(p.aktif?'checked':'')+'> Yayında</label><button class="btn pri" data-save>Kaydet</button></div></div>').join('')+'</div>';
  main.onclick=async e=>{ const b=e.target.closest('[data-save]'); if(!b) return; const c=b.closest('[data-p]'); const g=k=>$('[data-f='+k+']',c);
    const upd={ad:g('ad').value.trim(),fiyat_metin:g('fiyat_metin').value.trim(),eski_fiyat_metin:g('eski_fiyat_metin').value.trim()||null,alt_metin:g('alt_metin').value.trim(),etiket:g('etiket').value.trim()||null,sure_ay:+g('sure_ay').value,ozellikler:g('ozellikler').value.split('\n').map(s=>s.trim()).filter(Boolean),vurgulu:g('vurgulu').checked,aktif:g('aktif').checked};
    const {error}=await sb.from('paketler').update(upd).eq('id',c.dataset.p); if(error) return toast(hata(error)); toast('Kaydedildi'); };
};

R.kutuphane=async()=>{
  const TR={gorsel:{ad:'Görseller',tek:'görsel',yer:'Tasarım stüdyosunda "Fotoğraflar" sekmesinde görünür.',acc:'image/*',et:'Örn. 29 Ekim, Cumhuriyet, bayrak'},muzik:{ad:'Müzikler',tek:'müzik',yer:'Ses stüdyosunda müzik listesinde görünür.',acc:'audio/*',et:'Örn. neşeli, reklam, enstrümantal'},efekt:{ad:'Ses efektleri',tek:'ses efekti',yer:'Ses stüdyosunda ses efektleri listesinde görünür.',acc:'audio/*',et:'Örn. alkış, zil, geçiş'},video:{ad:'Videolar',tek:'video',yer:'Stüdyolardaki stok video listesinde görünür.',acc:'video/*',et:'Örn. arka plan, deniz, şehir'}};
  let tur='gorsel'; const cnt={};
  main.innerHTML=head('Şablon kütüphanesi','Önce üstten türü seç, sonra o türe dosya yükle. Buradakiler tüm üyelerin stüdyolarında ortak stok olarak görünür. Sadece bir firmaya özel dosya için Müşteriye gönder.')+'<div class="kTiles" id="kt"></div><div id="ky"></div>';
  const guvenli=n=>n.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9._-]/g,'_');
  const kucult=(f,maks,kal)=>new Promise(res=>{ const u=URL.createObjectURL(f), im=new Image(); im.onload=()=>{ const r=Math.min(1,maks/Math.max(im.width,im.height)); const c=document.createElement('canvas'); c.width=Math.round(im.width*r); c.height=Math.round(im.height*r); c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(b=>res(b),'image/jpeg',kal); }; im.onerror=()=>{ URL.revokeObjectURL(u); res(null); }; im.src=u; });
  const sayim=async()=>{ await Promise.all(Object.keys(TR).map(async k=>{ const {count}=await sb.from('kutuphane').select('id',{count:'exact',head:true}).eq('tur',k); cnt[k]=count||0; })); tiles(); };
  const tiles=()=>{ $('#kt').innerHTML=Object.entries(TR).map(([k,v])=>'<button class="kTile'+(k===tur?' on':'')+'" data-kt="'+k+'"><span class="kTa">'+v.ad+'</span><span class="kTn">'+(cnt[k]==null?'…':cnt[k])+'</span><span class="kTy">'+v.yer+'</span></button>').join(''); };
  const panel=()=>{ const v=TR[tur];
    $('#ky').innerHTML='<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:4px">Şunu yüklüyorsun: '+v.ad+'</h2><p class="kYer">Yüklediğin '+v.tek+' dosyaları: '+v.yer+'</p><form id="kf" class="stack"><label class="kDrop" id="kdz" for="k3"><b>Dosyaları buraya sürükle</b><span>ya da tıkla ve seç (birden fazla seçebilirsin)</span><span class="kFn" id="kfn"></span></label><input id="k3" class="kDropIn" type="file" multiple accept="'+v.acc+'"><div><label for="k2">Etiketler (virgülle ayır, aramada işe yarar)</label><input id="k2" maxlength="300" placeholder="'+v.et+'"></div>'+(tur==='video'?'<div><label for="k4">Ya da video linki (YouTube, Drive ya da başka)</label><input id="k4" type="url" maxlength="500" placeholder="https://..."></div>':'')+'<p class="muted small">'+(tur==='gorsel'?'Görseller yüklenirken otomatik küçültülür (depolama alanını korumak için).':'Dosya başına en çok 50 MB. Dosya adı başlık olur.')+'</p><div class="row"><button class="btn pri" type="submit">'+v.ad+' yükle</button><span id="kd" class="muted small"></span></div></form></div>'
    +'<div class="card"><div class="row between" style="margin-bottom:10px"><h2>Yüklenen '+v.ad.toLowerCase()+' <span class="pill" id="kn"></span></h2><input id="kq" placeholder="Ara: ad ya da etiket" style="width:220px"></div><div id="kl"></div></div>';
    const inp=$('#k3'), dz=$('#kdz'); inp.onchange=()=>{ $('#kfn').textContent=inp.files.length?inp.files.length+' dosya seçildi':''; };
    ['dragenter','dragover'].forEach(n=>dz.addEventListener(n,e=>{ e.preventDefault(); dz.classList.add('ov'); })); ['dragleave','drop'].forEach(n=>dz.addEventListener(n,e=>{ e.preventDefault(); dz.classList.remove('ov'); }));
    dz.addEventListener('drop',e=>{ if(e.dataTransfer&&e.dataTransfer.files.length){ inp.files=e.dataTransfer.files; inp.onchange(); } });
    $('#kq').oninput=liste; $('#kf').onsubmit=yukle; liste(); };
  let L=[];
  const liste=async()=>{ if(!window.__kL||window.__kLt!==tur){ const {data}=await sb.from('kutuphane').select('*').eq('tur',tur).order('olusturma',{ascending:false}).limit(1000); window.__kL=data||[]; window.__kLt=tur; }
    const q=($('#kq')||{value:''}).value.trim().toLowerCase(); L=window.__kL.filter(r=>!q||((r.ad||'')+' '+(r.etiketler||'')).toLowerCase().includes(q)); $('#kn').textContent=L.length+(q?' / '+window.__kL.length:'');
    if(!L.length) return $('#kl').innerHTML='<div class="empty">'+(q?'Aramaya uyan dosya yok.':'Henüz dosya yok. Yukarıdan yükleyebilirsin.')+'</div>';
    if(tur==='gorsel'){ const yol=L.map(r=>r.kucuk_yolu||r.dosya_yolu).filter(Boolean); const m={}; if(yol.length){ const {data:u}=await sb.storage.from('kutuphane').createSignedUrls(yol,3600); (u||[]).forEach(x=>{ if(x.signedUrl) m[x.path]=x.signedUrl; }); }
      $('#kl').innerHTML='<div class="kGrid">'+L.map(r=>'<div class="kKart"><img src="'+esc(m[r.kucuk_yolu||r.dosya_yolu]||'')+'" alt="" loading="lazy"><div class="kAlt"><span class="small">'+esc(r.etiketler||r.ad)+'<br><span class="muted">'+fmtDT(r.olusturma)+'</span></span><button class="btn sm bad" data-d="'+r.id+'">Sil</button></div></div>').join('')+'</div>'; }
    else $('#kl').innerHTML='<div class="list">'+L.map(r=>'<div><span><b>'+esc(r.ad)+'</b>'+(r.link?' <a href="'+esc(r.link)+'" target="_blank" rel="noopener noreferrer" class="small">link</a>':'')+'<br><span class="muted small">'+esc(r.etiketler||'')+(r.etiketler?' · ':'')+'Yüklendi: '+fmtDT(r.olusturma)+'</span><span class="kPl" data-pl="'+r.id+'"></span></span><span class="row">'+(r.dosya_yolu?'<button class="btn sm" data-p="'+r.id+'">'+(tur==='video'?'İzle':'Dinle')+'</button>':'')+'<button class="btn sm bad" data-d="'+r.id+'">Sil</button></span></div>').join('')+'</div>'; };
  const yukle=async e=>{ e.preventDefault(); const t=tur, et=$('#k2').value.trim(), fs=[...$('#k3').files], lnk=(($('#k4')||{value:''}).value||'').trim(), btn=e.submitter;
    if(!fs.length&&!(t==='video'&&lnk)){ toast('Önce dosya seç'+(t==='video'?' ya da video linki yaz':'')); return; } btn.disabled=true; let ok=0;
    if(!fs.length&&lnk){ const {error}=await sb.from('kutuphane').insert({tur:'video',ad:(et.split(',')[0]||'Video').slice(0,200),etiketler:et,dosya_yolu:null,kucuk_yolu:null,link:lnk}); btn.disabled=false; if(error) return toast(hata(error)); toast('Video linki eklendi'); window.__kL=null; sayim(); panel(); return; }
    for(const f of fs){ $('#kd').textContent=(ok+1)+' / '+fs.length+' yükleniyor...'; const ad=f.name.replace(/\.[^.]+$/,''), tab=Date.now()+'-'+Math.random().toString(36).slice(2,7); let yol, kyol=null;
      if(t==='gorsel'){ const b=await kucult(f,1600,.86), k=await kucult(f,420,.8); if(!b||!k){ toast(f.name+' okunamadı'); continue; } yol='gorsel/'+tab+'.jpg'; kyol='gorsel/k-'+tab+'.jpg';
        let r1=await sb.storage.from('kutuphane').upload(yol,b,{contentType:'image/jpeg'}); if(r1.error){ toast(hata(r1.error)); break; } r1=await sb.storage.from('kutuphane').upload(kyol,k,{contentType:'image/jpeg'}); if(r1.error){ toast(hata(r1.error)); break; } }
      else{ if(f.size>50*1024*1024){ toast(f.name+' 50 MB üstünde'); continue; } yol=t+'/'+tab+'-'+guvenli(f.name); const r1=await sb.storage.from('kutuphane').upload(yol,f,{contentType:f.type||(t==='video'?'video/mp4':'audio/mpeg')}); if(r1.error){ toast(hata(r1.error)); break; } }
      const {error}=await sb.from('kutuphane').insert({tur:t,ad:ad.slice(0,200),etiketler:et,dosya_yolu:yol,kucuk_yolu:kyol}); if(error){ toast(hata(error)); break; } ok++; }
    btn.disabled=false; toast(ok+' dosya yüklendi'); window.__kL=null; sayim(); panel(); };
  main.onclick=async e=>{ const t=e.target.closest('[data-kt]'); if(t){ tur=t.dataset.kt; window.__kL=null; tiles(); panel(); return; }
    const p=e.target.closest('[data-p]'); if(p){ const r=window.__kL.find(x=>String(x.id)===p.dataset.p); const {data,error}=await sb.storage.from('kutuphane').createSignedUrl(r.dosya_yolu,600); if(error) return toast(hata(error)); const h=$('[data-pl="'+r.id+'"]',main); h.innerHTML=tur==='video'?'<br><video controls autoplay src="'+esc(data.signedUrl)+'" style="max-width:320px;width:100%;margin-top:6px;border-radius:10px"></video>':'<br><audio controls autoplay src="'+esc(data.signedUrl)+'" style="width:100%;max-width:360px;margin-top:6px"></audio>'; return; }
    const d=e.target.closest('[data-d]'); if(!d||!confirm('Bu dosya silinsin mi?')) return; const r=window.__kL.find(x=>String(x.id)===d.dataset.d); if(r&&(r.dosya_yolu||r.kucuk_yolu)){ await sb.storage.from('kutuphane').remove([r.dosya_yolu,r.kucuk_yolu].filter(Boolean)); } const {error}=await sb.from('kutuphane').delete().eq('id',d.dataset.d); if(error) return toast(hata(error)); window.__kL=null; sayim(); liste(); };
  window.__kL=null; tiles(); panel(); sayim();
};


/* ---------- Hazır içerik (V96): sektör bazlı haftalık tasarım ve video havuzu ---------- */
R.haftalik=async()=>{
  await loadPK();
  const POSK={"restoran":"restoran kafe cafe yemek menü lokanta pastane kahve burger kahvaltı yiyecek içecek tatlı pizza","dugun":"düğün gelin damat nikah davet çiçek organizasyon kına nişan","oto":"otomobil araç araba galeri oto sıfır ikinci el motosiklet motor motorcu lastik servis","kurs":"sürücü kursu ehliyet direksiyon sınav","egitim":"eğitim okul kurs öğretmen dershane öğrenci kayıt ders eğitmen","emlak":"emlak ev daire satılık kiralık konut gayrimenkul kira","guzellik":"güzellik spa kuaför berber makyaj cilt bakım randevu masaj","saglik":"sağlık doktor klinik diş hastane eczane tedavi hekim","turizm":"otel turizm tatil tur seyahat rezervasyon","mobilya":"mobilya perde ev tekstili koltuk dekorasyon ev iç mimari yatak masa","insaat":"inşaat mimari yapı müteahhit tadilat proje","tekstil":"tekstil giyim moda","spor":"spor fitness salon yüzme tenis bisiklet antrenman","hukuk":"hukuk avukat danışmanlık","nakliyat":"nakliyat taşıma nakliye","makine":"makine sanayi fabrika üretim","foto":"fotoğraf stüdyo çekim","ajans":"reklam ajans pazarlama sosyal medya","perakende":"perakende kampanya indirim mağaza market telefon defter kırtasiye elektronik hediye fırsat dükkan satış ürün","genel":"genel kurumsal firma"};
  const SAD={restoran:'Restoran ve kafe',dugun:'Düğün ve davet',oto:'Otomotiv ve motosiklet',kurs:'Sürücü kursu',egitim:'Eğitim',emlak:'Emlak',guzellik:'Güzellik ve spa',saglik:'Sağlık',turizm:'Otel ve turizm',mobilya:'Mobilya ve perde',insaat:'İnşaat ve mimari',tekstil:'Tekstil ve giyim',spor:'Spor',hukuk:'Hukuk',nakliyat:'Nakliyat',makine:'Makine ve sanayi',foto:'Fotoğraf',ajans:'Reklam ve ajans',perakende:'Perakende',genel:'Genel'};
  const tahmin=t=>{ const w=String(t||'').toLocaleLowerCase('tr-TR').split(/[^a-zçğıöşü0-9]+/).filter(x=>x.length>=4); let best='genel',bs=0; Object.keys(POSK).forEach(k=>{ const sc=w.filter(x=>POSK[k].includes(x)).length; if(sc>bs){ bs=sc; best=k; } }); return best; };
  const hs=t=>{ let h=2166136261; for(let i=0;i<t.length;i++){ h^=t.charCodeAt(i); h=Math.imul(h,16777619); } h^=h>>>16; h=Math.imul(h,2246822507); h^=h>>>13; h=Math.imul(h,3266489909); h^=h>>>16; return h>>>0; };
  const bug=new Date(), t0=new Date(bug.getFullYear(),bug.getMonth(),bug.getDate()), hno=Math.floor((t0-new Date(t0.getFullYear(),0,1))/(7*864e5));
  main.innerHTML=head('Haftalık otomatik','İşletme paketindeki üyelere her hafta 3 tasarım, Profesyonel paketteki üyelere 3 tasarım + 1 video gider. Sen bir şey yapmazsın: üye panele girince sistem, Hazır içerik havuzundan sektörüne uygun olanları seçer, üyenin logosunu üstüne ekler. Her üyeye farklı içerik düşer, her hafta değişir.')+'<div id="hf"><p class="muted">Yükleniyor...</p></div>';
  const [u,h]=await Promise.all([sb.from('profiles').select('*').eq('rol','uye').order('olusturma',{ascending:false}),sb.from('hazir_icerik').select('*').eq('aktif',true)]);
  const U=(u.data||[]).filter(isl), H=h.data||[];
  if(h.error) return $('#hf').innerHTML='<div class="card"><h2>Önce SQL çalıştırılmalı</h2><p class="muted">"hazir_icerik" tablosu bulunamadı. V96 ile gelen SQL dosyasını Supabase\'te çalıştır.</p></div>';
  const sec3=(A,n,uid)=>{ const Z=A.slice().sort((a,b)=>hs(a.id+uid)-hs(b.id+uid)); if(!Z.length) return []; const st=(hno*n)%Z.length, o=[]; for(let k=0;k<Math.min(n,Z.length);k++) o.push(Z[(st+k)%Z.length]); return o; };
  let az=0;
  const sat=U.map(x=>{ const sec=tahmin(x.sektor), havuz=H.filter(r=>r.sektor===sec||r.sektor==='genel'), T=havuz.filter(r=>r.tur==='tasarim'), V=havuz.filter(r=>r.tur==='video');
    const pr=pro(x), gT=sec3(T,3,x.id), gV=pr?sec3(V,1,x.id):[], eksik=gT.length<3||(pr&&gV.length<1); if(eksik) az++;
    return '<tr><td><b>'+esc(x.firma_adi||'-')+'</b> <span class="pill">'+(pr?'Profesyonel':'İşletme')+'</span><br><span class="muted small">'+esc(x.eposta||'')+'</span></td><td>'+esc(x.sektor||'-')+'<br><span class="muted small">Havuz: '+esc(SAD[sec]||sec)+'</span></td><td>'+T.length+' tasarım · '+V.length+' video'+(eksik?'<br><span class="pill warn">Havuz az, içerik ekle</span>':'')+'</td><td class="small">'+(gT.concat(gV).map(r=>(r.tur==='video'?'Video: ':'')+esc(r.ad||'-')).join('<br>')||'<span class="muted">Henüz gidecek içerik yok</span>')+'</td></tr>'; });
  $('#hf').innerHTML='<div class="grid g3" style="margin-bottom:16px"><div class="card"><div class="muted small">Haftalık otomatik üye</div><h2>'+U.length+'</h2></div><div class="card"><div class="muted small">Havuzdaki içerik</div><h2>'+H.filter(r=>r.tur==='tasarim').length+' tasarım · '+H.filter(r=>r.tur==='video').length+' video</h2></div><div class="card"><div class="muted small">İçeriği az kalan üye</div><h2>'+az+'</h2></div></div><div class="card"><div class="tw"><table><thead><tr><th>Firma</th><th>Sektör</th><th>Havuz</th><th>Bu hafta gidecek</th></tr></thead><tbody>'+(sat.length?sat.join(''):'<tr><td colspan="4" class="muted">Henüz İşletme paketinde aktif üye yok.</td></tr>')+'</tbody></table></div><p class="muted small" style="margin-top:10px">Üye kendi ekranında sektörünü değiştirirse o sektörün içeriğini görür. Aktif paketi olan her üyeye otomatik içerik gider.</p></div>'; yLbl($('#hf'));
};
R.hazir=async()=>{
  const SEK=[['restoran','Restoran ve kafe'],['dugun','Düğün ve davet'],['oto','Otomotiv, galeri ve motosiklet'],['kurs','Sürücü kursu'],['egitim','Eğitim'],['emlak','Emlak'],['guzellik','Güzellik ve spa'],['saglik','Sağlık'],['turizm','Otel ve turizm'],['mobilya','Mobilya, perde ve iç mimari'],['insaat','İnşaat ve mimari'],['tekstil','Tekstil ve giyim'],['spor','Spor'],['hukuk','Hukuk'],['nakliyat','Nakliyat'],['makine','Makine ve sanayi'],['foto','Fotoğraf'],['ajans','Reklam ve ajans'],['perakende','Perakende ve kampanya'],['genel','Genel (her sektöre)']];
  const SAD=Object.fromEntries(SEK);
  let sek='mobilya', tur='tasarim', S=[];
  main.innerHTML=head('Hazır içerik','Burada yüklediğin tasarım ve videolar, İşletme paketindeki üyelerin panelinde sektörlerine göre her hafta otomatik dağıtılır (İşletme: 3 tasarım, Profesyonel: 3 tasarım + 1 video). Kimde ne var: "Haftalık otomatik" sayfası. Her üyenin logosu otomatik üstüne biner, her üye farklı içerik görür.')+'<div id="hz"></div>';
  const guvenli=n=>n.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9._-]/g,'_');
  const kucult=(f,maks,kal)=>new Promise(res=>{ const u=URL.createObjectURL(f), im=new Image(); im.onload=()=>{ const r=Math.min(1,maks/Math.max(im.width,im.height)); const c=document.createElement('canvas'); c.width=Math.round(im.width*r); c.height=Math.round(im.height*r); c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(b=>res(b),'image/jpeg',kal); }; im.onerror=()=>{ URL.revokeObjectURL(u); res(null); }; im.src=u; });
  const yenile=async()=>{ const {data,error}=await sb.from('hazir_icerik').select('*').order('olusturma',{ascending:false}).limit(2000); if(error){ $('#hz').innerHTML='<div class="card"><h2>Önce SQL çalıştırılmalı</h2><p class="muted">"hazir_icerik" tablosu bulunamadı. V96 ile gelen SQL dosyasını Supabase\'te çalıştır.</p></div>'; return; } S=data||[]; ciz(); };
  const sayi=(k,t)=>S.filter(r=>r.sektor===k&&(!t||r.tur===t)).length;
  const ciz=async()=>{
    const L=S.filter(r=>r.sektor===sek&&r.tur===tur);
    $('#hz').innerHTML='<div class="card" style="margin-bottom:16px"><form id="hf" class="stack"><div class="row" style="gap:12px;flex-wrap:wrap"><div><label for="hs">Sektör</label><select id="hs">'+SEK.map(x=>'<option value="'+x[0]+'"'+(x[0]===sek?' selected':'')+'>'+esc(x[1])+' ('+sayi(x[0],'tasarim')+' tasarım · '+sayi(x[0],'video')+' video)</option>').join('')+'</select></div><div><label for="ht">Tür</label><select id="ht"><option value="tasarim"'+(tur==='tasarim'?' selected':'')+'>Tasarım (görsel)</option><option value="video"'+(tur==='video'?' selected':'')+'>Video</option></select></div></div>'
      +'<label class="kDrop" id="hdz" for="hd"><b>Dosyaları buraya sürükle</b><span>ya da tıkla ve seç (birden fazla seçebilirsin)</span><span class="kFn" id="hfn"></span></label><input id="hd" class="kDropIn" type="file" multiple accept="'+(tur==='video'?'video/*':'image/*')+'">'
      +'<p class="muted small">'+(tur==='video'?'Video: dosya başına en çok 50 MB. Kısa (10-15 sn) ve 720p olursa depolama az yer tutar. Üyenin logosu videonun altında ortada görünür, o bölümü boş bırak.':'Tasarım: görsel otomatik küçültülür. Logo alt ortada, genişliğin yaklaşık %22\'si kadar yer alır; alt %12\'yi boş bırak.')+'</p><div class="row"><button class="btn pri" type="submit">Yükle</button><span id="hdn" class="muted small"></span></div></form></div>'
      +'<div class="card"><h2 style="margin-bottom:10px">'+esc(SAD[sek])+' · '+(tur==='video'?'Videolar':'Tasarımlar')+' <span class="pill">'+L.length+'</span></h2><div id="hl">'+(L.length?'':'<div class="empty">Henüz yok. Yukarıdan yükleyebilirsin.</div>')+'</div></div>';
    $('#hs').onchange=e=>{ sek=e.target.value; ciz(); }; $('#ht').onchange=e=>{ tur=e.target.value; ciz(); };
    const inp=$('#hd'), dz=$('#hdz'); inp.onchange=()=>{ $('#hfn').textContent=inp.files.length?inp.files.length+' dosya seçildi':''; };
    ['dragenter','dragover'].forEach(n=>dz.addEventListener(n,e=>{ e.preventDefault(); dz.classList.add('ov'); })); ['dragleave','drop'].forEach(n=>dz.addEventListener(n,e=>{ e.preventDefault(); dz.classList.remove('ov'); }));
    dz.addEventListener('drop',e=>{ if(e.dataTransfer&&e.dataTransfer.files.length){ inp.files=e.dataTransfer.files; inp.onchange(); } });
    $('#hf').onsubmit=yukle;
    if(L.length){ const yol=L.map(r=>r.kucuk_yolu||r.dosya_yolu).filter(Boolean); const m={}; if(yol.length){ const {data:u}=await sb.storage.from('kutuphane').createSignedUrls(yol,3600); (u||[]).forEach(x=>{ if(x.signedUrl) m[x.path]=x.signedUrl; }); }
      const hl=$('#hl'); if(!hl) return;
      hl.innerHTML=tur==='tasarim'?'<div class="kGrid">'+L.map(r=>'<div class="kKart"><img src="'+esc(m[r.kucuk_yolu||r.dosya_yolu]||'')+'" alt="" loading="lazy"><div class="kAlt"><span class="small">'+esc(r.ad||'')+'<br><span class="muted">'+fmtDT(r.olusturma)+'</span></span><button class="btn sm bad" data-d="'+r.id+'">Sil</button></div></div>').join('')+'</div>'
        :'<div class="list">'+L.map(r=>'<div><span><b>'+esc(r.ad||'Video')+'</b><br><span class="muted small">Yüklendi: '+fmtDT(r.olusturma)+'</span><span class="kPl" data-pl="'+r.id+'"></span></span><span class="row"><button class="btn sm" data-p="'+r.id+'">İzle</button><button class="btn sm bad" data-d="'+r.id+'">Sil</button></span></div>').join('')+'</div>'; } };
  const yukle=async e=>{ e.preventDefault(); const fs=[...$('#hd').files], btn=e.submitter; if(!fs.length){ toast('Önce dosya seç'); return; } btn.disabled=true; let ok=0;
    for(const f of fs){ $('#hdn').textContent=(ok+1)+' / '+fs.length+' yükleniyor...'; const ad=f.name.replace(/\.[^.]+$/,''), tab=Date.now()+'-'+Math.random().toString(36).slice(2,7); let yol, kyol=null;
      if(tur==='tasarim'){ const b=await kucult(f,1600,.88), k=await kucult(f,420,.8); if(!b||!k){ toast(f.name+' okunamadı'); continue; } yol='hazir/'+sek+'/'+tab+'.jpg'; kyol='hazir/'+sek+'/k-'+tab+'.jpg';
        let r1=await sb.storage.from('kutuphane').upload(yol,b,{contentType:'image/jpeg'}); if(r1.error){ toast(hata(r1.error)); break; } r1=await sb.storage.from('kutuphane').upload(kyol,k,{contentType:'image/jpeg'}); if(r1.error){ toast(hata(r1.error)); break; } }
      else{ if(f.size>50*1024*1024){ toast(f.name+' 50 MB üstünde'); continue; } yol='hazir/'+sek+'/'+tab+'-'+guvenli(f.name); const r1=await sb.storage.from('kutuphane').upload(yol,f,{contentType:f.type||'video/mp4'}); if(r1.error){ toast(hata(r1.error)); break; } }
      const {error}=await sb.from('hazir_icerik').insert({sektor:sek,tur:tur,ad:ad.slice(0,200),dosya_yolu:yol,kucuk_yolu:kyol}); if(error){ toast(hata(error)); break; } ok++; }
    btn.disabled=false; toast(ok+' dosya yüklendi'); yenile(); };
  main.onclick=async e=>{ const p=e.target.closest('[data-p]'); if(p){ const r=S.find(x=>String(x.id)===p.dataset.p); const {data,error}=await sb.storage.from('kutuphane').createSignedUrl(r.dosya_yolu,600); if(error) return toast(hata(error)); const h=$('[data-pl="'+r.id+'"]',main); h.innerHTML='<br><video controls autoplay playsinline src="'+esc(data.signedUrl)+'" style="max-width:320px;width:100%;margin-top:6px;border-radius:10px"></video>'; return; }
    const d=e.target.closest('[data-d]'); if(!d||!confirm('Bu içerik silinsin mi?')) return; const r=S.find(x=>String(x.id)===d.dataset.d); if(r&&(r.dosya_yolu||r.kucuk_yolu)){ await sb.storage.from('kutuphane').remove([r.dosya_yolu,r.kucuk_yolu].filter(Boolean)); } const {error}=await sb.from('hazir_icerik').delete().eq('id',d.dataset.d); if(error) return toast(hata(error)); yenile(); };
  yenile();
};

/* ---------- Strateji: firmaya özel ---------- */
R.strateji=async()=>{
  const {data:uy}=await sb.from('profiles').select('id,firma_adi,eposta').eq('rol','uye').order('firma_adi'); const U=uy||[]; const un={}; U.forEach(x=>un[x.id]=x.firma_adi||x.eposta);
  main.innerHTML=head('Strateji planları','Anlaşma kapsamına göre rehberi sadece seçtiğin firmalara yaz. Seçmediğin firmalar görmez. İstediğin kadar rehber ekleyebilirsin.')
  +'<div class="card" style="margin-bottom:16px"><h2 id="sh" style="margin-bottom:10px">Yeni rehber</h2><form id="sf" class="stack"><div class="grid g2"><div><label for="s1">Başlık</label><input id="s1" required maxlength="160"></div><div><label for="s2">Konu / sektör</label><input id="s2" value="Genel" maxlength="60"></div></div><div><label for="s3">Kısa özet</label><input id="s3" maxlength="300"></div><div><label for="s4">İçerik</label><textarea id="s4" style="min-height:200px" maxlength="20000"></textarea></div>'
  +'<div><label>Kimler görsün?</label><div class="row" style="margin-bottom:8px"><label style="font-weight:500;margin:0"><input type="radio" name="sk" value="sec" checked style="width:auto"> Sadece seçtiğim firmalar</label><label style="font-weight:500;margin:0"><input type="radio" name="sk" value="herkes" style="width:auto"> Tüm üyeler</label></div><div id="sfb"><div class="row" style="margin-bottom:6px"><input id="sfa" placeholder="Firma ara" style="width:220px"><button class="btn sm" type="button" id="sfh">Hepsini seç</button><button class="btn sm" type="button" id="sfk">Seçimi temizle</button><span class="muted small" id="sfn"></span></div><div class="sfL" id="sfl"></div></div></div>'
  +'<div class="row"><button class="btn pri" type="submit" id="sb1">Rehberi kaydet</button><button class="btn" type="button" id="sbi" hidden>Vazgeç</button></div></form></div><div class="card"><div class="list" id="sl"></div></div>';
  let edit=null; const sec=new Set(); let S=[];
  const cl=()=>{ const q=$('#sfa').value.trim().toLowerCase(); $('#sfl').innerHTML=U.filter(x=>!q||(x.firma_adi||x.eposta||'').toLowerCase().includes(q)).map(x=>'<label class="sfO"><input type="checkbox" data-f="'+x.id+'"'+(sec.has(x.id)?' checked':'')+'> '+esc(x.firma_adi||x.eposta)+'</label>').join('')||'<span class="muted small">Üye yok.</span>'; $('#sfn').textContent=sec.size+' firma seçili'; };
  const mod=()=>{ $('#sfb').hidden=$('input[name=sk]:checked').value==='herkes'; };
  const reset=()=>{ edit=null; sec.clear(); $('#sf').reset(); $('#s2').value='Genel'; $('#sh').textContent='Yeni rehber'; $('#sbi').hidden=true; mod(); cl(); };
  const lst=async()=>{ const {data}=await sb.from('strateji').select('*').order('siralama'); S=data||[]; $('#sl').innerHTML=S.length?S.map(s=>'<div><span><b>'+esc(s.baslik)+'</b> <span class="pill">'+esc(s.sektor||'')+'</span><br>'+(s.herkese!==false?'<span class="pill good">Tüm üyeler görür</span>':'<span class="pill warn">'+((s.uye_idler||[]).length)+' firma görür</span> <span class="muted small">'+esc((s.uye_idler||[]).map(i=>un[i]||'?').join(', '))+'</span>')+'</span><span class="row"><button class="btn sm" data-e="'+s.id+'">Düzenle</button><button class="btn sm bad" data-d="'+s.id+'">Sil</button></span></div>').join(''):'<div class="empty">Henüz rehber yok.</div>'; };
  $$('input[name=sk]',main).forEach(r=>r.onchange=mod); $('#sfa').oninput=cl;
  $('#sfh').onclick=()=>{ U.forEach(x=>sec.add(x.id)); cl(); }; $('#sfk').onclick=()=>{ sec.clear(); cl(); };
  $('#sfl').onchange=e=>{ const c=e.target.closest('[data-f]'); if(!c) return; if(c.checked) sec.add(c.dataset.f); else sec.delete(c.dataset.f); $('#sfn').textContent=sec.size+' firma seçili'; };
  $('#sbi').onclick=reset;
  $('#sf').onsubmit=async e=>{ e.preventDefault(); const herkes=$('input[name=sk]:checked').value==='herkes'; if(!herkes&&!sec.size) return toast('En az bir firma seç ya da "Tüm üyeler"i işaretle');
    const o={baslik:$('#s1').value.trim(),sektor:$('#s2').value.trim()||'Genel',ozet:$('#s3').value.trim()||null,icerik:$('#s4').value,herkese:herkes,uye_idler:herkes?[]:[...sec]};
    const {error}=edit?await sb.from('strateji').update(o).eq('id',edit):await sb.from('strateji').insert(o); if(error) return toast(hata(error)); toast(edit?'Güncellendi':'Eklendi'); reset(); lst(); };
  main.onclick=async e=>{ const x=e.target.closest('[data-e]'); if(x){ const s=S.find(y=>String(y.id)===x.dataset.e); edit=s.id; $('#s1').value=s.baslik||''; $('#s2').value=s.sektor||''; $('#s3').value=s.ozet||''; $('#s4').value=s.icerik||''; sec.clear(); (s.uye_idler||[]).forEach(i=>sec.add(i)); $$('input[name=sk]',main).forEach(r=>r.checked=(r.value==='herkes')===(s.herkese!==false)); $('#sh').textContent='Rehberi düzenle'; $('#sbi').hidden=false; mod(); cl(); $('#sh').scrollIntoView({behavior:'smooth'}); return; }
    const b=e.target.closest('[data-d]'); if(!b||!confirm('Rehber silinsin mi?')) return; const {error}=await sb.from('strateji').delete().eq('id',b.dataset.d); if(error) return toast(hata(error)); if(edit===b.dataset.d) reset(); lst(); };
  mod(); cl(); lst();
};

R.ayar=async()=>{
  const {data}=await sb.from('ayarlar').select('*'); const V={}; (data||[]).forEach(a=>V[a.anahtar]=a.deger||'');
  const G=[['Firma ve sözleşme bilgileri','Sözleşmelerde ve sayfa altında görünür. Boş bıraktığın alan görünmez.',[['firma_unvan','Şirket unvanı'],['firma_adres','Adres','t'],['vergi_dairesi','Vergi dairesi'],['vergi_no','Vergi numarası'],['mersis_no','Mersis numarası'],['firma_telefon','Telefon'],['firma_eposta','E-posta']]],['Sözleşme metinleri','Boş bırakırsan sözleşme sayfasında "yazılacak" notu kalır.',[['iade_metni','Süre içi iptal ve iade koşulları','t'],['fesih_metni','Yıllık paket erken fesih ve iade koşulları','t']]],['Vitrin ve ödeme','Vitrinde ve ödeme ekranında görünür.',[['whatsapp','WhatsApp numarası'],['instagram','Instagram kullanıcı adı'],['hesap_unvan','Havale alıcı unvanı'],['iban','IBAN'],['havale_notu','Havale notu','t']]]];
  const bilinen=new Set(G.flatMap(g=>g[2].map(f=>f[0])));
  const diger=Object.keys(V).filter(k=>!bilinen.has(k));
  if(diger.length) G.push(['Diğer ayarlar','',diger.map(k=>[k,k])]);
  const alan=f=>'<div><label for="ay_'+esc(f[0])+'">'+esc(f[1])+'</label>'+(f[2]==='t'?'<textarea id="ay_'+esc(f[0])+'" data-k="'+esc(f[0])+'" rows="3" maxlength="1500" style="width:100%;min-height:84px">'+esc(V[f[0]]||'')+'</textarea>':'<input id="ay_'+esc(f[0])+'" data-k="'+esc(f[0])+'" value="'+esc(V[f[0]]||'')+'" maxlength="300">')+'</div>';
  main.innerHTML=head('Ayarlar','Firma, sözleşme ve ödeme bilgileri. Telefondan da düzenlenir.')+'<form id="af" class="stack">'+G.map(g=>'<div class="card"><h2 style="margin-bottom:4px">'+esc(g[0])+'</h2>'+(g[1]?'<p class="muted" style="margin:0 0 12px">'+esc(g[1])+'</p>':'')+'<div class="stack">'+g[2].map(alan).join('')+'</div></div>').join('')+'<div><button class="btn pri" type="submit" style="width:100%;max-width:320px">Kaydet</button></div></form>';
  $('#af').onsubmit=async e=>{ e.preventDefault(); const L=$$('[data-k]').map(i=>({anahtar:i.dataset.k,deger:i.value.trim()})); const {error}=await sb.from('ayarlar').upsert(L,{onConflict:'anahtar'}); if(error) return toast(hata(error)); toast('Kaydedildi'); };
};

R.bulten=async()=>{
  const AYL=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const VARS=['Bu haftanın stratejileri','Bu haftanın reklam ve pazarlama stratejileri',"AI Pro'dan sizin için tavsiyeler"];
  const ayAd=a=>{ const [y,m]=String(a||'').split('-'); return (AYL[Number(m)-1]||a)+' '+y; };
  main.innerHTML=head('Aylık bülten','Her ay tek bülten yaz. Müşteri panelinde "AI Stratejiler" sayfasının en üstünde, "Sayın [firma adı] yetkilisi" hitabıyla görünür. Ticari Tam Paket ve Premium üyeler görür.')
  +'<div class="card" style="margin-bottom:16px"><h2 id="bh" style="margin-bottom:10px">Yeni bülten</h2><form id="bf" class="stack"><div class="grid g2"><div><label for="b1">Ay</label><input id="b1" type="month" required></div><div><label for="b2">Bülten başlığı</label><input id="b2" required maxlength="140" placeholder="Örn. Aralık ayı strateji bülteni"></div></div><div id="bS" class="stack"></div><div class="row"><button class="btn" type="button" id="bEk">+ Bölüm ekle</button></div><label class="row" style="gap:8px;font-weight:500"><input type="checkbox" id="b3" checked style="width:auto"> Yayında (müşteriler görsün)</label><div class="row"><button class="btn pri" type="submit">Bülteni kaydet</button><button class="btn" type="button" id="bVz" hidden>Vazgeç</button></div></form></div><div class="card"><h2 style="margin-bottom:10px">Yazılan bültenler</h2><div class="list" id="bL"></div></div>';
  let edit=null, B=[];
  const bolumCiz=L=>{ $('#bS').innerHTML=L.map((x,i)=>'<div class="card" style="background:rgba(128,128,128,.06)"><label>Bölüm başlığı</label><input data-bt="'+i+'" maxlength="100" value="'+esc(x.baslik||'')+'"><label style="margin-top:8px">Yazı</label><textarea data-bi="'+i+'" style="min-height:130px" maxlength="6000">'+esc(x.icerik||'')+'</textarea>'+(L.length>1?'<button type="button" class="btn sm bad" data-bs="'+i+'" style="margin-top:8px">Bu bölümü kaldır</button>':'')+'</div>').join(''); };
  const oku=()=>{ const o=[]; $$('[data-bt]',main).forEach(t=>{ const i=t.dataset.bt, ic=main.querySelector('[data-bi="'+i+'"]'); o.push({baslik:t.value.trim(),icerik:ic?ic.value.trim():''}); }); return o; };
  const sifir=()=>{ edit=null; $('#bf').reset(); $('#b1').value=new Date().toISOString().slice(0,7); $('#b3').checked=true; bolumCiz(VARS.map(b=>({baslik:b,icerik:''}))); $('#bh').textContent='Yeni bülten'; $('#bVz').hidden=true; };
  const lst=async()=>{ const {data,error}=await sb.from('bulten').select('*').order('ay',{ascending:false}); if(error){ $('#bL').innerHTML='<div class="msg err">Bülten tablosu yok. V130 SQL dosyasını Supabase\'de çalıştır.</div>'; return; } B=data||[]; $('#bL').innerHTML=B.length?B.map(b=>'<div><span><b>'+esc(b.baslik)+'</b> <span class="pill">'+esc(ayAd(b.ay))+'</span> '+(b.aktif?'<span class="pill good">Yayında</span>':'<span class="pill warn">Taslak</span>')+'</span><span class="row"><button class="btn sm" data-be="'+b.id+'">Düzenle</button><button class="btn sm bad" data-bd="'+b.id+'">Sil</button></span></div>').join(''):'<p class="muted">Henüz bülten yazılmadı.</p>'; };
  $('#bEk').onclick=()=>{ const L=oku(); L.push({baslik:'',icerik:''}); bolumCiz(L); };
  $('#bVz').onclick=sifir;
  $('#bf').onsubmit=async e=>{ e.preventDefault(); const bl=oku().filter(x=>x.baslik||x.icerik); if(!bl.length) return toast('En az bir bölüm yaz');
    const o={ay:$('#b1').value,baslik:$('#b2').value.trim(),bolumler:bl,aktif:$('#b3').checked};
    const {error}=edit?await sb.from('bulten').update(o).eq('id',edit):await sb.from('bulten').insert(o); if(error) return toast(hata(error)); toast(edit?'Güncellendi':'Bülten kaydedildi'); sifir(); lst(); };
  main.onclick=async e=>{ const r=e.target.closest('[data-bs]'); if(r){ const L=oku(); L.splice(Number(r.dataset.bs),1); bolumCiz(L); return; }
    const x=e.target.closest('[data-be]'); if(x){ const b=B.find(y=>String(y.id)===x.dataset.be); if(!b) return; edit=b.id; $('#b1').value=b.ay; $('#b2').value=b.baslik; $('#b3').checked=!!b.aktif; bolumCiz(b.bolumler||[]); $('#bh').textContent='Bülteni düzenle'; $('#bVz').hidden=false; $('#bh').scrollIntoView({behavior:'smooth'}); return; }
    const d=e.target.closest('[data-bd]'); if(d){ if(!confirm('Bülten silinsin mi?')) return; const {error}=await sb.from('bulten').delete().eq('id',d.dataset.bd); if(error) return toast(hata(error)); lst(); } };
  sifir(); lst();
};

/* ===== Programlar: ayarlar, onay bekleyen istekler, firmalarda açık olanlar ===== */
const PROG=[['tasarim','Tasarım Yap'],['sesvideo','Ses ve Video Üret'],['gelir','Cari Gelir Gider / Stok'],['randevu','Randevu Sistemi'],['cagri','Çağrı Merkezi']];
const PAD=Object.fromEntries(PROG);
const PDRM={istek:['İstek geldi','warn'],deneme:['Deneme','good'],aktif:['Aktif','good'],kapali:['Kapalı','bad']};
const gunEkle=n=>{ const d=new Date(); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
async function progYaz(uye,prog,durum,gun,mevcut){
  const o={uye_id:uye,program:prog,durum:durum,baslangic:durum==='kapali'?null:gunEkle(0),bitis:gun?gunEkle(gun):null,guncelleme:new Date().toISOString(),odeme_bekliyor:false,deneme_kullanildi:durum==='deneme'||durum==='aktif'?true:undefined};
  if(o.deneme_kullanildi===undefined) delete o.deneme_kullanildi;
  const r=mevcut?await sb.from('program_uyelik').update(o).eq('id',mevcut):await sb.from('program_uyelik').insert(o); return r.error; }

R.programlar=async()=>{
  main.innerHTML=head('Programlar','Beş programın fiyatını, deneme süresini ve açık/kapalı durumunu buradan değiştirirsin. Firmaların isteklerini de buradan onaylarsın.')+'<div id="pgI"></div><h2 class="yH">Program ayarları</h2><div id="pgA" class="yKg"></div><h2 class="yH">Hangi firmada hangi program açık</h2><div class="card"><div class="tw"><table><thead><tr><th>Firma</th><th>Program</th><th>Durum</th><th>Bitiş</th><th></th></tr></thead><tbody id="pgT"><tr><td colspan="5" class="muted">Yükleniyor...</td></tr></tbody></table></div></div>';
  const [a,u,p]=await Promise.all([sb.from('program_ayar').select('*').order('siralama'),sb.from('program_uyelik').select('*').order('istek_zaman',{ascending:false}),sb.from('profiles').select('id,firma_adi,yetkili,eposta,telefon,sektor').eq('rol','uye')]);
  if(a.error||u.error){ $('#pgA').innerHTML='<div class="msg err">Program tabloları bulunamadı. SQL V147\'yi Supabase\'de çalıştırdığından emin ol.</div>'; $('#pgT').innerHTML=''; return; }
  const A=a.data||[], U=u.data||[], PM={}; (p.data||[]).forEach(x=>PM[x.id]=x);
  const fad=id=>{ const x=PM[id]||{}; return esc(x.firma_adi||x.eposta||'-'); };
  const ciz=()=>{
    const ist=U.filter(x=>x.durum==='istek'||x.odeme_bekliyor);
    $('#pgI').innerHTML=ist.length?'<div class="card" style="border-color:#F59E2B"><h2>Onay bekleyen istekler ('+ist.length+')</h2><div class="list">'+ist.map(x=>'<div><span><b>'+fad(x.uye_id)+'</b> · '+esc(PAD[x.program]||x.program)+(x.odeme_bekliyor?' · <span class="pill warn">Ödeme bildirdi: '+(x.plan==='yillik'?'yıllık':'aylık')+'</span>':'')+'<br><span class="muted small">'+esc((PM[x.uye_id]||{}).yetkili||'')+' · '+esc((PM[x.uye_id]||{}).telefon||'')+' · '+fmtDT(x.istek_zaman)+'</span></span><span class="row"><button class="btn sm pri" data-k="dene" data-id="'+x.id+'">Denemeyi başlat</button><button class="btn sm" data-k="aktif" data-id="'+x.id+'">Aktif yap</button><button class="btn sm bad" data-k="red" data-id="'+x.id+'">Reddet</button></span></div>').join('')+'</div></div>':'<div class="card"><p class="muted">Onay bekleyen istek yok.</p></div>';
    $('#pgA').innerHTML=A.map(x=>'<form class="yK" data-p="'+x.program+'" style="--yc:'+(x.acik?'#27B98A':'#8A8F9C')+';align-items:stretch;text-align:left;cursor:default;gap:8px"><span class="yKt" style="font-size:15px"><b>'+esc(x.ad)+'</b></span>'+(x.program==='tasarim'||x.program==='sesvideo'?'<span class="muted small">Bu program şimdilik paket sistemiyle açılır (Müşteriler > Hesap). Fiyat ve açık/kapalı burada geçerli.</span>':'')
      +'<label class="rvCk"><input type="checkbox" name="acik"'+(x.acik?' checked':'')+'> Açık (kapatırsan "Yakında" görünür)</label>'
      +'<label>Aylık fiyat (TL)<input name="ay" inputmode="decimal" value="'+(x.fiyat_ay==null?'':String(x.fiyat_ay).replace('.',','))+'" placeholder="Boş = bize yazın"></label>'
      +'<label>Yıllık fiyat (TL)<input name="yil" inputmode="decimal" value="'+(x.fiyat_yil==null?'':String(x.fiyat_yil).replace('.',','))+'" placeholder="Boş = yok"></label>'
      +'<label>Ücretsiz deneme (gün)<input name="gun" inputmode="numeric" value="'+x.deneme_gun+'"></label>'
      +'<label>Kısa açıklama<input name="ac" maxlength="140" value="'+esc(x.aciklama||'')+'"></label><button class="btn sm pri" type="submit">Kaydet</button></form>').join('');
    const T=U.filter(x=>!(x.durum==='istek'||x.odeme_bekliyor));
    $('#pgT').innerHTML=T.length?T.map(x=>'<tr><td><b>'+fad(x.uye_id)+'</b></td><td>'+esc(PAD[x.program]||x.program)+'</td><td><span class="pill '+PDRM[x.durum][1]+'">'+PDRM[x.durum][0]+'</span></td><td>'+(x.bitis?fmtDate(x.bitis):'-')+'</td><td><button class="btn sm" data-k="uzat" data-id="'+x.id+'">+7 gün</button> <button class="btn sm" data-k="aktif" data-id="'+x.id+'">Aktif yap</button> <button class="btn sm bad" data-k="kapat" data-id="'+x.id+'">Kapat</button></td></tr>').join(''):'<tr><td colspan="5" class="muted">Henüz açılmış program yok.</td></tr>';
    yLbl(main); };
  ciz();
  const say=n=>{ const v=String(n||'').trim().replace(/\./g,'').replace(',','.'); if(!v) return null; const x=Number(v); return isFinite(x)&&x>=0?x:NaN; };
  main.onsubmit=async e=>{ const f=e.target.closest('form[data-p]'); if(!f) return; e.preventDefault(); const ay=say(f.ay.value), yil=say(f.yil.value), gun=parseInt(f.gun.value,10);
    if(isNaN(ay)||isNaN(yil)||!(gun>=0&&gun<=90)){ toast('Sayıları kontrol et'); return; }
    const {error}=await sb.from('program_ayar').update({acik:f.acik.checked,fiyat_ay:ay,fiyat_yil:yil,deneme_gun:gun,aciklama:f.ac.value.trim()||null}).eq('program',f.dataset.p); if(error) return toast(hata(error)); toast('Kaydedildi'); };
  main.onclick=async e=>{ const b=e.target.closest('[data-k]'); if(!b) return; const x=U.find(y=>y.id===b.dataset.id); if(!x) return; const k=b.dataset.k, ayar=A.find(y=>y.program===x.program)||{deneme_gun:7};
    if(k==='kapat'||k==='red'){ if(!confirm(k==='red'?'İstek reddedilsin mi?':'Bu program kapatılsın mı?')) return; }
    b.disabled=true; let err;
    if(k==='dene') err=await progYaz(x.uye_id,x.program,'deneme',ayar.deneme_gun||7,x.id);
    else if(k==='aktif') err=await progYaz(x.uye_id,x.program,'aktif',x.plan==='yillik'?365:30,x.id);
    else if(k==='uzat') err=await progYaz(x.uye_id,x.program,x.durum==='aktif'?'aktif':'deneme',7,x.id);
    else err=await progYaz(x.uye_id,x.program,'kapali',0,x.id);
    if(err){ toast(hata(err)); b.disabled=false; return; } toast('Tamam'); R.programlar(); };
};

/* ===== Firmalar ne yapıyor: her firmanın programları ve kullanımı ===== */
R.kullanim=async()=>{
  main.innerHTML=head('Firmalar ne yapıyor','Hangi firma hangi programı kullanıyor, kaç randevu ve talep aldı, stokta kaç ürünü var. Bir firmaya tıklayınca dosyası açılır.')+'<div class="card"><div class="tw"><table><thead><tr><th>Firma</th><th>Sektör</th><th>Programlar</th><th>Randevu</th><th>Çağrı talebi</th><th>Stok</th><th>Son işlem</th></tr></thead><tbody id="kb"><tr><td colspan="7" class="muted">Yükleniyor...</td></tr></tbody></table></div></div><div id="ud"></div>';
  const [k,u]=await Promise.all([sb.rpc('y_kullanim'),sb.from('program_uyelik').select('uye_id,program,durum,bitis')]);
  if(k.error){ $('#kb').innerHTML='<tr><td colspan="7"><div class="msg err">Liste açılamadı. SQL V147\'yi çalıştırdığından emin ol.</div></td></tr>'; return; }
  const PU={}; (u.data||[]).forEach(x=>{ (PU[x.uye_id]=PU[x.uye_id]||[]).push(x); });
  const L=k.data||[], um={}; L.forEach(x=>um[x.uye_id]=x);
  const chip=x=>{ const d=PDRM[x.durum]; return '<span class="pill '+d[1]+'" title="'+esc(d[0])+'">'+esc((PAD[x.program]||x.program).split(' ')[0])+'</span>'; };
  $('#kb').innerHTML=L.length?L.map(x=>'<tr style="cursor:pointer" data-u="'+x.uye_id+'"><td><b>'+esc(x.firma||x.eposta||'-')+'</b><br><span class="muted small">'+esc(x.yetkili||'')+' · '+esc(x.telefon||'')+'</span></td><td>'+esc(x.sektor||'-')+'</td><td>'+((PU[x.uye_id]||[]).map(chip).join(' ')||'<span class="muted">-</span>')+'</td><td>'+x.randevu_toplam+(x.randevu_bekleyen>0?' <span class="pill warn">'+x.randevu_bekleyen+' bekliyor</span>':'')+'</td><td>'+x.talep_toplam+(x.talep_yeni>0?' <span class="pill warn">'+x.talep_yeni+' yeni</span>':'')+'</td><td>'+x.stok_urun+' ürün · '+x.stok_hareket+' hareket</td><td>'+(x.son_islem?fmtDT(x.son_islem):'-')+'</td></tr>').join(''):'<tr><td colspan="7" class="muted">Henüz firma yok.</td></tr>';
  yLbl(main);
  main.onclick=async e=>{ const t=e.target.closest('[data-u]'); if(!t) return; const {data}=await sb.from('profiles').select('*').eq('id',t.dataset.u).single(); if(data) firmaDosya(data,'prog'); };
};

/* ===================== AI Pro Yönetici Paneli: yeni sade ekranlar ===================== */
function ypModal(baslik,html,kaydet){
  const ov=document.createElement('div'); ov.className='ypOv';
  ov.innerHTML='<div class="ypMd" role="dialog" aria-modal="true"><div class="ypMh"><h2>'+baslik+'</h2><button type="button" class="btn sm" data-x>Kapat</button></div><div class="ypMb">'+html+'</div><div class="ypMf"><button class="btn" data-x type="button">Vazgeç</button><button class="btn pri" data-s type="button">Kaydet</button></div></div>';
  document.body.appendChild(ov); const kapat=()=>ov.remove();
  ov.onclick=e=>{ if(e.target===ov||e.target.closest('[data-x]')) kapat(); };
  ov.querySelector('[data-s]').onclick=async e=>{ const b=e.currentTarget; b.disabled=true; let ok=false; try{ ok=await kaydet(ov); }catch(x){ toast('Hata: '+(x&&x.message||x)); } if(ok) kapat(); else b.disabled=false; };
  return ov; }

/* ---------- Ana menü ---------- */
R.ana=async()=>{
  const IC={
    musteriler:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14c2 .7 3 2.6 3 6"/>',
    yeni:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>',
    basvurular:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
    fiyatlar:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
    yukle:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    sablon:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
    talepler:'<path d="M21 12a8 8 0 0 1-8 8H6l-3 2 1-4.5A8 8 0 1 1 21 12z"/>',
    sohbet:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    ayarlar:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'};
  const K=[['musteriler','Müşteriler','Üye olan firmaları gör. Aktif ya da pasif yap.'],['yeni','Yeni müşteri / Sözleşme','Müşteri karşındayken üye yap, programı aç, sözleşmeyi onaylat.'],['basvurular','Başvurular','Gelen başvuruları gör. Onayla ya da reddet.'],['fiyatlar','Programlar ve fiyatlar','Program ve paket fiyatlarını buradan değiştir.'],['yukle','Müşteriye yükle','Bir firmaya görsel, video, ses, jingle ya da prodüksiyon gönder.'],['sablon','Şablon kütüphanesi','Tüm müşterilerin kullanacağı görsel, video, ses ve müzik yükle.'],['talepler','Talepler','Müşteri taleplerini incele ve yanıtla.'],['sohbet','Sohbet','Müşterilerin canlı sohbet isteklerine cevap ver.'],['ayarlar','Ayarlar','Firma, sözleşme ve ödeme bilgilerin.']];
  main.innerHTML='<div class="head"><h1>Ana menü</h1><p class="muted">Yapmak istediğin işi seç.</p></div><div class="ypK" id="ypK">'+K.map(k=>'<button type="button" class="ypKart" data-yk="'+k[0]+'"><span class="ypKi ypC_'+k[0]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+IC[k[0]]+'</svg></span><span class="ypKt"><b>'+k[1]+'</b><small>'+k[2]+'</small></span><span class="ypKs" data-rz="'+k[0]+'" hidden></span></button>').join('')+'</div>';
  main.onclick=e=>{ const b=e.target.closest('[data-yk]'); if(b) X.go('yp_'+b.dataset.yk); };
  const o=await sayac()||{}; const set=(k,n)=>{ const el=$('[data-rz="'+k+'"]',main); if(el&&n>0){ el.hidden=false; el.textContent=n+' bekliyor'; } };
  set('basvurular',o.bekleyen_basvuru); set('talepler',o.acik_talep); };

/* ---------- Müşteriler ---------- */
R.musteriler=async()=>{
  let f='tumu', q='';
  main.innerHTML=head('Müşteriler','Üye olan firmalar. Aktif ve pasif olanları ayır, bir firmayı açıp dosyasına bak.')+'<div class="ypBar"><div class="ypTabs" id="mf"></div><input id="mq" type="search" class="ypAra" placeholder="Firma, yetkili, e-posta ya da telefon ara"></div><div class="card"><div class="tw"><table><thead><tr><th>Firma</th><th>İletişim</th><th>Açık programlar</th><th>Durum</th><th>Kayıt tarihi</th><th>İşlem</th></tr></thead><tbody id="mb"><tr><td colspan="6" class="muted">Yükleniyor...</td></tr></tbody></table></div></div><div id="ud"></div>';
  const [a,b]=await Promise.all([sb.from('profiles').select('*').eq('rol','uye').order('olusturma',{ascending:false}),sb.from('program_uyelik').select('uye_id,program,durum,bitis')]);
  if(a.error){ $('#mb').innerHTML='<tr><td colspan="6"><div class="msg err">Liste açılamadı: '+esc(hata(a.error))+'</div></td></tr>'; return; }
  const U=a.data||[], PU={}; (b.data||[]).forEach(x=>{ (PU[x.uye_id]=PU[x.uye_id]||[]).push(x); });
  const D={aktif:['Aktif','good'],pasif:['Pasif','bad'],beklemede:['Beklemede','warn']};
  const sy=k=>k==='tumu'?U.length:U.filter(u=>u.durum===k).length;
  const ciz=()=>{
    $('#mf').innerHTML=[['tumu','Tümü'],['aktif','Aktif'],['pasif','Pasif'],['beklemede','Beklemede']].map(t=>'<button type="button" class="ypT'+(t[0]===f?' on':'')+'" data-f="'+t[0]+'">'+t[1]+' <span>'+sy(t[0])+'</span></button>').join('');
    const L=U.filter(u=>(f==='tumu'||u.durum===f)&&(!q||[u.firma_adi,u.yetkili,u.eposta,u.telefon].join(' ').toLowerCase().includes(q)));
    $('#mb').innerHTML=L.length?L.map(u=>{ const d=D[u.durum]||[u.durum||'-','']; const pr=(PU[u.id]||[]).filter(x=>x.durum==='aktif'||x.durum==='deneme');
      return '<tr><td><b>'+esc(u.firma_adi||'-')+'</b><br><span class="muted small">'+esc(u.yetkili||'')+'</span></td><td><span class="small">'+esc(u.telefon||'')+'<br>'+esc(u.eposta||'')+'</span></td><td>'+(pr.length?pr.map(x=>'<span class="pill '+(x.durum==='aktif'?'good':'warn')+'">'+esc((PAD[x.program]||x.program).split(' ')[0])+(x.durum==='deneme'?' (deneme)':'')+'</span>').join(' '):'<span class="muted small">Yok</span>')+'</td><td><span class="pill '+d[1]+'">'+d[0]+'</span></td><td class="small">'+fmtDate(u.olusturma)+'</td><td><div class="ypEy"><button class="btn sm dark" data-a="ac" data-id="'+u.id+'">Firma dosyası</button><button class="btn sm '+(u.durum==='aktif'?'bad':'')+'" data-a="'+(u.durum==='aktif'?'pasif':'aktif')+'" data-id="'+u.id+'">'+(u.durum==='aktif'?'Pasif yap':'Aktif yap')+'</button></div></td></tr>'; }).join(''):'<tr><td colspan="6"><div class="empty">'+(U.length?'Bu filtreye uyan müşteri yok.':'Henüz üye yok.')+'</div></td></tr>';
    yLbl($('#mb').closest('table').parentElement); };
  main.onclick=async e=>{ const t=e.target.closest('[data-f]'); if(t){ f=t.dataset.f; ciz(); return; }
    const b=e.target.closest('[data-a]'); if(!b) return; const u=U.find(x=>x.id===b.dataset.id); if(!u) return;
    if(b.dataset.a==='ac'){ main.innerHTML='<div class="ypBack2"><button type="button" class="btn sm" id="mGeri">‹ Müşteri listesine dön</button></div><div id="ud"></div>'; $('#mGeri').onclick=()=>R.musteriler(); firmaDosya(u,'akis'); return; }
    const yeni=b.dataset.a; if(yeni==='pasif'&&!confirm((u.firma_adi||u.eposta)+' pasif yapılsın mı?')) return; b.disabled=true;
    const {error}=await sb.rpc('uye_guncelle',{p_id:u.id,p_durum:yeni,p_paket_id:u.paket_id||null,p_bitis:u.paket_bitis||null});
    if(error){ toast(hata(error)); b.disabled=false; return; } u.durum=yeni; toast(yeni==='aktif'?'Müşteri aktif yapıldı':'Müşteri pasif yapıldı'); ciz(); };
  $('#mq').oninput=e=>{ q=e.target.value.trim().toLowerCase(); ciz(); };
  ciz(); };

/* ---------- Başvurular ---------- */
R.basvurular=async()=>{
  let f='bekleyen';
  main.innerHTML=head('Başvurular','Müşterilerden gelen paket başvuruları ve program istekleri. Ödeme geldiyse onayla.')+'<div class="ypBar"><div class="ypTabs" id="bf"></div></div><div class="card"><div class="tw"><table><thead><tr><th>Firma</th><th>Ne için?</th><th>Başvuru tarihi</th><th>Durum</th><th>Karar tarihi</th><th>İşlem</th></tr></thead><tbody id="bb"><tr><td colspan="6" class="muted">Yükleniyor...</td></tr></tbody></table></div></div>';
  const [b,u,pu,pa]=await Promise.all([sb.from('basvurular').select('*').order('olusturma',{ascending:false}).limit(300),sb.from('profiles').select('id,firma_adi,yetkili,eposta,telefon'),sb.from('program_uyelik').select('*').or('durum.eq.istek,odeme_bekliyor.eq.true').order('istek_zaman',{ascending:false}),sb.from('program_ayar').select('*')]);
  const um={}; (u.data||[]).forEach(x=>um[x.id]=x); const A=pa.data||[];
  const R2=[];
  (b.data||[]).forEach(r=>R2.push({tur:'paket',id:r.id,uye:r.user_id,ne:'Paket: '+pkAd(r.paket_id),tarih:r.olusturma,karar:r.karar_zaman||r.karar_tarihi||r.guncelleme||null,d:r.durum==='bekliyor'?'bekleyen':(r.durum==='onaylandi'?'onaylanan':'reddedilen')}));
  (pu.data||[]).forEach(r=>R2.push({tur:'program',id:r.id,uye:r.uye_id,ne:'Program: '+(PAD[r.program]||r.program)+(r.odeme_bekliyor?' (ödeme bekliyor)':''),tarih:r.istek_zaman,karar:null,d:'bekleyen',raw:r}));
  R2.sort((x,y)=>new Date(y.tarih||0)-new Date(x.tarih||0));
  const T=[['bekleyen','Bekleyen'],['onaylanan','Onaylanan'],['reddedilen','Reddedilen'],['tumu','Tümü']];
  const sy=k=>k==='tumu'?R2.length:R2.filter(x=>x.d===k).length;
  const P2={bekleyen:['Bekliyor','warn'],onaylanan:['Onaylandı','good'],reddedilen:['Reddedildi','bad']};
  const ciz=()=>{
    $('#bf').innerHTML=T.map(t=>'<button type="button" class="ypT'+(t[0]===f?' on':'')+'" data-f="'+t[0]+'">'+t[1]+' <span>'+sy(t[0])+'</span></button>').join('');
    const L=R2.filter(x=>f==='tumu'||x.d===f);
    $('#bb').innerHTML=L.length?L.map(x=>{ const m=um[x.uye]||{}; const dd=P2[x.d];
      const is=x.d!=='bekleyen'?'<span class="muted small">-</span>':(x.tur==='paket'?'<div class="ypEy"><button class="btn sm pri" data-k="onay" data-id="'+x.id+'">Ödeme geldi, onayla</button><button class="btn sm bad" data-k="red" data-id="'+x.id+'">Reddet</button></div>':'<div class="ypEy"><button class="btn sm" data-pk="dene" data-id="'+x.id+'">Deneme başlat</button><button class="btn sm pri" data-pk="aktif" data-id="'+x.id+'">Aktif yap</button><button class="btn sm bad" data-pk="red" data-id="'+x.id+'">Reddet</button></div>');
      return '<tr><td><b>'+esc(m.firma_adi||m.eposta||'-')+'</b><br><span class="muted small">'+esc(m.yetkili||'')+' · '+esc(m.telefon||'')+'</span></td><td>'+esc(x.ne)+'</td><td class="small">'+fmtDT(x.tarih)+'</td><td><span class="pill '+dd[1]+'">'+dd[0]+'</span></td><td class="small">'+(x.karar?fmtDT(x.karar):'-')+'</td><td>'+is+'</td></tr>'; }).join(''):'<tr><td colspan="6"><div class="empty">Bu başlıkta başvuru yok.</div></td></tr>';
    yLbl($('#bb').closest('table').parentElement); };
  main.onclick=async e=>{ const t=e.target.closest('[data-f]'); if(t){ f=t.dataset.f; ciz(); return; }
    const k=e.target.closest('[data-k]'); if(k){ if(!confirm(k.dataset.k==='onay'?'Başvuru onaylansın mı? Firmanın hesabı açılır, süre başlar.':'Başvuru reddedilsin mi?')) return; k.disabled=true; const {error}=await sb.rpc('basvuru_karar',{p_id:k.dataset.id,p_karar:k.dataset.k}); if(error){ toast(hata(error)); k.disabled=false; return; } toast('Tamam'); R.basvurular(); return; }
    const p=e.target.closest('[data-pk]'); if(!p) return; const x=R2.find(y=>y.tur==='program'&&String(y.id)===p.dataset.id); if(!x) return; const r=x.raw, ay=A.find(y=>y.program===r.program)||{deneme_gun:7}, c=p.dataset.pk;
    if(c==='red'&&!confirm('İstek reddedilsin mi?')) return; p.disabled=true;
    const err=await progYaz(r.uye_id,r.program,c==='dene'?'deneme':c==='aktif'?'aktif':'kapali',c==='dene'?(ay.deneme_gun||7):c==='aktif'?(r.plan==='yillik'?365:30):0,r.id);
    if(err){ toast(hata(err)); p.disabled=false; return; } toast('Tamam'); R.basvurular(); };
  ciz(); };

/* ---------- Programlar ve fiyatlar ---------- */
R.fiyatlar=async()=>{
  main.innerHTML=head('Programlar ve fiyatlar','Programların ve paketlerin fiyatını buradan değiştirirsin. Değişiklik müşterilerin ekranında hemen görünür.')+'<h2 class="yH">Programlar</h2><div class="card"><div class="tw"><table><thead><tr><th>Program</th><th>Aylık fiyat</th><th>Yıllık fiyat</th><th>Deneme</th><th>Durum</th><th>İşlem</th></tr></thead><tbody id="fp"><tr><td colspan="6" class="muted">Yükleniyor...</td></tr></tbody></table></div></div><h2 class="yH">Paketler</h2><div class="card"><div class="tw"><table><thead><tr><th>Paket</th><th>Fiyat</th><th>Süre</th><th>Durum</th><th>İşlem</th></tr></thead><tbody id="fk"><tr><td colspan="5" class="muted">Yükleniyor...</td></tr></tbody></table></div></div>';
  await loadPK();
  const {data:pa,error:pe}=await sb.from('program_ayar').select('*').order('siralama'); const A=pa||[];
  const tl=n=>n==null?'<span class="muted">Teklifle</span>':fmtTL(n);
  $('#fp').innerHTML=pe?'<tr><td colspan="6"><div class="msg err">Program tablosu açılamadı.</div></td></tr>':A.map(x=>'<tr><td><b>'+esc(x.ad)+'</b></td><td>'+tl(x.fiyat_ay)+'</td><td>'+tl(x.fiyat_yil)+'</td><td>'+(x.deneme_gun||0)+' gün</td><td><span class="pill '+(x.acik?'good':'bad')+'">'+(x.acik?'Açık':'Kapalı')+'</span></td><td><button class="btn sm dark" data-pe="'+x.program+'">Düzenle</button></td></tr>').join('');
  $('#fk').innerHTML=PK.length?PK.map(p=>'<tr><td><b>'+esc(p.ad)+'</b>'+(p.etiket?'<br><span class="muted small">'+esc(p.etiket)+'</span>':'')+'</td><td>'+esc(p.fiyat_metin||'-')+'</td><td>'+(p.sure_ay||'-')+' ay</td><td><span class="pill '+(p.aktif?'good':'bad')+'">'+(p.aktif?'Yayında':'Gizli')+'</span></td><td><button class="btn sm dark" data-ke="'+p.id+'">Düzenle</button></td></tr>').join(''):'<tr><td colspan="5"><div class="empty">Paket yok.</div></td></tr>';
  yLbl(main);
  const say=n=>{ const v=String(n||'').trim().replace(/\./g,'').replace(',','.'); if(!v) return null; const x=Number(v); return isFinite(x)&&x>=0?x:NaN; };
  main.onclick=e=>{ const pe2=e.target.closest('[data-pe]'), ke=e.target.closest('[data-ke]');
    if(pe2){ const x=A.find(y=>y.program===pe2.dataset.pe); if(!x) return;
      ypModal(esc(x.ad),'<div class="ypF"><label for="fa1">Aylık fiyat (₺)</label><input id="fa1" inputmode="decimal" value="'+(x.fiyat_ay==null?'':esc(x.fiyat_ay))+'" placeholder="Boş bırakırsan: Teklifle"><label for="fa2">Yıllık fiyat (₺)</label><input id="fa2" inputmode="decimal" value="'+(x.fiyat_yil==null?'':esc(x.fiyat_yil))+'"><label for="fa3">Ücretsiz deneme süresi (gün)</label><input id="fa3" type="number" min="0" max="90" value="'+(x.deneme_gun||0)+'"><label for="fa4">Kısa açıklama</label><input id="fa4" maxlength="200" value="'+esc(x.aciklama||'')+'"><label class="ypCk"><input id="fa5" type="checkbox"'+(x.acik?' checked':'')+'><span>Müşteriler bu programı görebilsin ve isteyebilsin</span></label></div>',async ov=>{
        const ay=say($('#fa1',ov).value), yil=say($('#fa2',ov).value), gun=parseInt($('#fa3',ov).value,10);
        if(isNaN(ay)||isNaN(yil)||!(gun>=0&&gun<=90)){ toast('Sayıları kontrol et'); return false; }
        const {error}=await sb.from('program_ayar').update({acik:$('#fa5',ov).checked,fiyat_ay:ay,fiyat_yil:yil,deneme_gun:gun,aciklama:$('#fa4',ov).value.trim()||null}).eq('program',x.program);
        if(error){ toast(hata(error)); return false; } toast('Kaydedildi'); setTimeout(()=>R.fiyatlar(),50); return true; }); return; }
    if(ke){ const p=PK.find(y=>String(y.id)===ke.dataset.ke); if(!p) return;
      ypModal(esc(p.ad),'<div class="ypF"><label for="kp1">Paket adı</label><input id="kp1" maxlength="80" value="'+esc(p.ad)+'"><label for="kp2">Fiyat (yazı olarak, örn. 7.500 ₺)</label><input id="kp2" maxlength="40" value="'+esc(p.fiyat_metin||'')+'"><label for="kp3">Eski fiyat (üstü çizili görünür, isteğe bağlı)</label><input id="kp3" maxlength="40" value="'+esc(p.eski_fiyat_metin||'')+'"><label for="kp4">Fiyatın altındaki yazı (örn. aylık)</label><input id="kp4" maxlength="120" value="'+esc(p.alt_metin||'')+'"><label for="kp5">Etiket (örn. 2 ay hediye)</label><input id="kp5" maxlength="60" value="'+esc(p.etiket||'')+'"><label for="kp6">Süre (ay)</label><input id="kp6" type="number" min="1" max="36" value="'+(p.sure_ay||1)+'"><label for="kp7">Paketin içindekiler (her satıra bir tane)</label><textarea id="kp7" style="min-height:130px">'+esc((p.ozellikler||[]).join('\n'))+'</textarea><label class="ypCk"><input id="kp8" type="checkbox"'+(p.vurgulu?' checked':'')+'><span>Öne çıkar (vitrinde vurgulu görünür)</span></label><label class="ypCk"><input id="kp9" type="checkbox"'+(p.aktif?' checked':'')+'><span>Yayında (müşteriler görebilsin)</span></label></div>',async ov=>{
        const upd={ad:$('#kp1',ov).value.trim(),fiyat_metin:$('#kp2',ov).value.trim(),eski_fiyat_metin:$('#kp3',ov).value.trim()||null,alt_metin:$('#kp4',ov).value.trim(),etiket:$('#kp5',ov).value.trim()||null,sure_ay:+$('#kp6',ov).value,ozellikler:$('#kp7',ov).value.split('\n').map(s=>s.trim()).filter(Boolean),vurgulu:$('#kp8',ov).checked,aktif:$('#kp9',ov).checked};
        if(!upd.ad||!(upd.sure_ay>0)){ toast('Ad ve süreyi kontrol et'); return false; }
        const {error}=await sb.from('paketler').update(upd).eq('id',p.id); if(error){ toast(hata(error)); return false; } toast('Kaydedildi'); setTimeout(()=>R.fiyatlar(),50); return true; }); } };
};


/* ---------- Yeni müşteri / Sözleşme (4 adım) ---------- */
R.satis=async()=>{
  const SEK={
    gelinlik:{ad:'Gelinlik / Gelin mağazası',k:'Prova odası',kay:['Prova odası 1','Prova odası 2'],hz:[['Gelinlik prova',60],['Ölçü alma',45],['Son prova ve teslim',30]],gn:[1,2,3,4,5,6],bas:'10:00',bit:'19:00',sl:60,ek:['Düğün tarihi',null]},
    dugun:{ad:'Düğün salonu / Mekân',k:'Salon',kay:['Salon 1'],hz:[['Mekân gezisi',30],['Sözleşme görüşmesi',45],['Menü tadımı',60]],gn:[1,2,3,4,5,6,7],bas:'10:00',bit:'18:00',sl:30,ek:['Düğün tarihi',null]},
    kuafor:{ad:'Kuaför / Güzellik salonu',k:'Personel',kay:['Personel 1','Personel 2'],hz:[['Saç kesimi',45],['Fön',30],['Saç boyama',120],['Bakım',60]],gn:[1,2,3,4,5,6],bas:'09:30',bit:'19:00',sl:30,ek:null},
    surucu:{ad:'Sürücü kursu',k:'Eğitmen',kay:['Eğitmen 1','Eğitmen 2'],hz:[['Direksiyon dersi',50],['Sınav öncesi ders',50],['Kayıt görüşmesi',30]],gn:[1,2,3,4,5,6],bas:'08:00',bit:'18:00',sl:50,ek:['Ehliyet sınıfı',['B','A2','A','C','D']]},
    klinik:{ad:'Klinik / Muayenehane',k:'Doktor',kay:['Doktor 1'],hz:[['Muayene',20],['Kontrol',15]],gn:[1,2,3,4,5],bas:'09:00',bit:'17:00',sl:15,ek:null},
    genel:{ad:'Diğer işletme',k:'Personel',kay:[],hz:[],gn:[1,2,3,4,5,6],bas:'09:00',bit:'18:00',sl:30,ek:null}
  };
  const GN=[[1,'Pzt'],[2,'Sal'],[3,'Çar'],[4,'Per'],[5,'Cum'],[6,'Cmt'],[7,'Paz']];
  const ADIM=[['Firma bilgileri','Müşterinin firma ve fatura bilgileri'],['Programlar ve ödeme','Ne satıyorsun, ne kadar, nasıl ödeyecek'],['Programa özel bilgiler','Randevu ve Çağrı Merkezi için gerekenler'],['Sözleşme ve onay','Müşteri okusun, onaylasın, hesap açılsın']];
  const slugla=s=>String(s||'').toLowerCase().replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,32);
  const sifreUret=()=>{ const A='abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from(crypto.getRandomValues(new Uint8Array(10))).map(x=>A[x%A.length]).join(''); };
  const {data:pa}=await sb.from('program_ayar').select('*').order('siralama'); const PA=pa||[];
  const PROGS=PA.length?PA:PROG.map(x=>({program:x[0],ad:x[1],fiyat_ay:null,fiyat_yil:null}));
  const tl=n=>n==null?'':Number(n).toLocaleString('tr-TR')+' ₺';
  const sekSec=Object.keys(SEK).map(k=>'<option value="'+k+'">'+esc(SEK[k].ad)+'</option>').join('');
  let made=null, adim=1;
  main.innerHTML=head('Yeni müşteri / Sözleşme','Dört adımda müşteriyi üye yap. Her adımda sadece o adımın soruları var.')+
  '<ol class="ypSt" id="sSt">'+ADIM.map((a,i)=>'<li data-i="'+(i+1)+'"><b>'+(i+1)+'</b><span><strong>'+a[0]+'</strong><small>'+a[1]+'</small></span></li>').join('')+'</ol>'+
  `<form id="sf" autocomplete="off" novalidate>
  <section class="card ypS" data-st="1"><h2>1. Firma bilgileri</h2><p class="muted ypSd">Fatura için gereken bilgileri de burada alıyoruz.</p>
   <div class="grid g2">
    <div><label for="sF">Firma adı</label><input id="sF" maxlength="160"></div>
    <div><label for="sY">Yetkili adı soyadı</label><input id="sY" maxlength="120"></div>
    <div><label for="sT">Telefon</label><input id="sT" type="tel" maxlength="40"></div>
    <div><label for="sE">E-posta (müşterinin giriş adresi olur)</label><input id="sE" type="email" maxlength="120"></div>
    <div><label for="sS">Sektör</label><select id="sS">${sekSec}</select></div>
    <div><label for="sVd">Vergi dairesi</label><input id="sVd" maxlength="80"></div>
    <div><label for="sVn">Vergi no / TC kimlik no</label><input id="sVn" inputmode="numeric" maxlength="11" placeholder="Şirketse vergi no, şahıs firmasıysa TC"><small class="muted">Yalnızca fatura için alınır. Sadece sen ve firma görür.</small></div>
    <div><label for="sA">Adres</label><input id="sA" maxlength="300"></div>
   </div></section>
  <section class="card ypS" data-st="2" hidden><h2>2. Programlar ve ödeme</h2><p class="muted ypSd">Satılan programları işaretle.</p>
   <div id="sPr" class="ypPr">${PROGS.map(x=>'<label class="ypCk"><input type="checkbox" data-sp="'+x.program+'"><span><b>'+esc(x.ad)+'</b>'+(x.fiyat_ay!=null?'<small>Aylık '+tl(x.fiyat_ay)+(x.fiyat_yil!=null?' · Yıllık '+tl(x.fiyat_yil):'')+'</small>':'<small>Fiyat teklifle belirlenir</small>')+'</span></label>').join('')}</div>
   <div class="grid g2" style="margin-top:16px">
    <div><label for="sPl">Süre</label><select id="sPl"><option value="30">Aylık (30 gün)</option><option value="365">Yıllık (365 gün)</option></select></div>
    <div><label for="sPk">Paket (varsa)</label><select id="sPk"><option value="">Paket yok</option>${PK.map(p=>'<option value="'+p.id+'">'+esc(p.ad)+'</option>').join('')}</select></div>
    <div><label for="sOd">Ödeme şekli</label><select id="sOd"><option>Havale / EFT</option><option>Nakit</option><option>Kredi kartı</option><option>Sonra ödeyecek</option></select></div>
    <div><label for="sTu">Tutar (isteğe bağlı)</label><input id="sTu" maxlength="60" placeholder="Örn. 800 ₺"></div>
   </div></section>
  <section class="card ypS" data-st="3" hidden><h2>3. Programa özel bilgiler</h2>
   <div id="bYok" class="msg ok">Seçtiğin programlar için ek bilgi gerekmiyor. Devam'a basabilirsin.</div>
   <div id="bRv" hidden><h3 class="ypH3">Randevu Sistemi</h3><p class="muted ypSd">Müşterinin randevu sayfası bu bilgilerle hazır açılır. Sonra firma kendisi de değiştirebilir.</p>
    <div class="grid g2">
     <div><label for="rAd">İşletme adı</label><input id="rAd" maxlength="80"></div>
     <div><label for="rSl">Bağlantı adı</label><input id="rSl" maxlength="40"><small class="muted">…/randevu.html?f=<b id="rSg">firma</b></small></div>
     <div><label for="rTl">Randevu telefonu</label><input id="rTl" type="tel" maxlength="16"></div>
     <div><label for="rSa">Randevu aralığı (dakika)</label><input id="rSa" type="number" min="5" max="240" value="30"></div>
     <div><label for="rBs">Açılış saati</label><input id="rBs" type="time" value="09:00"></div>
     <div><label for="rBt">Kapanış saati</label><input id="rBt" type="time" value="18:00"></div>
    </div>
    <label style="margin-top:14px">Çalışma günleri</label><div id="rGn" class="ypGn">${GN.map(g=>'<label class="ypCk ypCs"><input type="checkbox" data-g="'+g[0]+'"><span>'+g[1]+'</span></label>').join('')}</div>
    <label for="rHz" style="margin-top:14px">Hizmetler (her satıra bir tane: Ad | süre dk | fiyat)</label><textarea id="rHz" style="min-height:96px" placeholder="Saç kesimi | 45 | 500 ₺"></textarea>
    <label for="rKy" style="margin-top:14px"><span id="rKyl">Çalışan / oda</span> adları (her satıra bir tane)</label><textarea id="rKy" style="min-height:70px"></textarea>
    <label for="rNo" style="margin-top:14px">İptal kuralı / not (isteğe bağlı)</label><input id="rNo" maxlength="200" placeholder="Örn. Randevudan 2 saat önce haber verilir"></div>
   <div id="bCm" hidden><h3 class="ypH3">Çağrı Merkezi</h3><p class="muted ypSd">Yapay zekâ asistan bu bilgilerle müşteriyi karşılar. Boş bıraktığın yeri firma sonra doldurur.</p>
    <div class="grid g2">
     <div><label for="cAd">İşletme adı</label><input id="cAd" maxlength="80"></div>
     <div><label for="cSl">Bağlantı adı</label><input id="cSl" maxlength="40"><small class="muted">…/cagri.html?f=<b id="cSg">firma</b></small></div>
     <div><label for="cAs">Asistanın adı</label><input id="cAs" maxlength="40" placeholder="Örn. Elif"></div>
     <div><label for="cSes">Ses tercihi</label><select id="cSes"><option>Kadın sesi</option><option>Erkek sesi</option></select></div>
     <div><label for="cTl">Firma telefonu</label><input id="cTl" type="tel" maxlength="20"></div>
     <div><label for="cEp">Firma e-postası</label><input id="cEp" type="email" maxlength="120"></div>
     <div><label for="cSa">Çalışma saatleri</label><input id="cSa" maxlength="200" placeholder="Örn. Hafta içi 09:00-18:00, Cumartesi 10:00-16:00"></div>
     <div><label for="cAk">Konuşma kime aktarılsın? (telefon / kişi)</label><input id="cAk" maxlength="120"></div>
    </div>
    <label for="cAdr" style="margin-top:14px">Adres ve yol tarifi</label><input id="cAdr" maxlength="200">
    <label for="cKr" style="margin-top:14px">Karşılama cümlesi</label><input id="cKr" maxlength="300" placeholder="Örn. Merhaba, Botanik Gelinlik'e hoş geldiniz. Size nasıl yardımcı olabilirim?">
    <label for="cHk" style="margin-top:14px">Firma tanıtımı (kısaca)</label><textarea id="cHk" maxlength="1200" style="min-height:80px"></textarea>
    <label for="cMn" style="margin-top:14px">Menü ve fiyatlar</label><textarea id="cMn" maxlength="800" style="min-height:80px"></textarea>
    <label for="cSs" style="margin-top:14px">Sık sorulan sorular (her satıra bir tane: Soru | Cevap)</label><textarea id="cSs" style="min-height:96px" placeholder="Pazar günü açık mısınız? | Pazar günü kapalıyız."></textarea>
    <label for="cYb" style="margin-top:14px">Asistan şu konularda konuşmasın</label><input id="cYb" maxlength="200" placeholder="Örn. indirim sözü vermesin, kesin fiyat söylemesin"></div>
  </section>
  <section class="card ypS" data-st="4" hidden><h2>4. Sözleşme ve onay</h2>
   <p class="muted ypSd">Müşteriye sözleşmeyi göster, okusun. <a href="belgeler.html#mesafeli" target="_blank" rel="noopener">Mesafeli satış sözleşmesi</a> · <a href="belgeler.html#kullanim" target="_blank" rel="noopener">Kullanım şartları</a> · <a href="belgeler.html#gizlilik" target="_blank" rel="noopener">Gizlilik ve KVKK</a></p>
   <label class="ypCk"><input type="checkbox" id="sOn"><span><b>Müşteri sözleşmeyi, kullanım şartlarını ve KVKK aydınlatma metnini okudu ve onayladı.</b><small>Onayın tarihi ve saati kaydedilir.</small></span></label>
   <div class="grid g2" style="margin-top:16px"><div><label for="sPw">Giriş şifresi (müşteri sonra değiştirebilir)</label><div class="row" style="flex-wrap:nowrap"><input id="sPw" type="text" maxlength="60"><button type="button" class="btn sm" id="sPn">Yenile</button></div></div>
   <div><label for="sNt">Satış notu (sadece sen görürsün)</label><input id="sNt" maxlength="300"></div></div></section>
  <div id="sMs"></div>
  <div class="ypNav"><button type="button" class="btn" id="sGe" hidden>‹ Geri</button><button type="button" class="btn pri" id="sIl">Devam ›</button></div>
  </form><div id="sOk"></div>`;
  const q=id=>$('#'+id,main), v=id=>(q(id)||{}).value||'', T=s=>String(s||'').trim();
  const ms=(t,k)=>{ q('sMs').innerHTML=t?'<div class="msg '+(k||'err')+'" style="margin:14px 0">'+esc(t)+'</div>':''; };
  q('sPw').value=sifreUret(); q('sPn').onclick=()=>{ q('sPw').value=sifreUret(); };
  const rvDef=()=>{ const t=SEK[v('sS')]||SEK.genel; q('rKyl').textContent=t.k; q('rHz').value=t.hz.map(x=>x[0]+' | '+x[1]).join('\n'); q('rKy').value=t.kay.join('\n'); q('rSa').value=t.sl; q('rBs').value=t.bas; q('rBt').value=t.bit; $$('[data-g]',q('rGn')).forEach(c=>{ c.checked=t.gn.includes(+c.dataset.g); }); };
  rvDef(); q('sS').onchange=rvDef;
  let rEl=false,cEl=false;
  const firmaDeg=()=>{ const f=v('sF'); if(!q('rAd').dataset.d) q('rAd').value=f; if(!q('cAd').dataset.d) q('cAd').value=f; if(!rEl){ q('rSl').value=slugla(f); q('rSg').textContent=q('rSl').value||'firma'; } if(!cEl){ q('cSl').value=slugla(f); q('cSg').textContent=q('cSl').value||'firma'; } };
  q('sF').oninput=firmaDeg; q('rAd').oninput=()=>{ q('rAd').dataset.d=1; }; q('cAd').oninput=()=>{ q('cAd').dataset.d=1; };
  q('rSl').oninput=()=>{ rEl=true; q('rSl').value=slugla(q('rSl').value); q('rSg').textContent=q('rSl').value||'firma'; };
  q('cSl').oninput=()=>{ cEl=true; q('cSl').value=slugla(q('cSl').value); q('cSg').textContent=q('cSl').value||'firma'; };
  const sec=()=>$$('[data-sp]',q('sPr')).filter(c=>c.checked).map(c=>c.dataset.sp);
  const fiyatHesap=()=>{ const s=sec(); const ay=q('sPl').value==='365'; const top=PROGS.filter(x=>s.includes(x.program)).reduce((a,x)=>a+Number((ay?x.fiyat_yil:x.fiyat_ay)||0),0); if(!q('sTu').dataset.d&&top) q('sTu').value=top.toLocaleString('tr-TR')+' ₺'; else if(!q('sTu').dataset.d) q('sTu').value=''; };
  q('sPr').onchange=fiyatHesap; q('sPl').onchange=fiyatHesap; q('sTu').oninput=()=>{ q('sTu').dataset.d=1; };
  const satir=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
  const dogrula=n=>{ const s=sec();
    if(n===1){ if(!T(v('sF'))||!T(v('sY'))||!T(v('sT'))) return 'Firma adı, yetkili adı ve telefon boş olamaz.'; if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(T(v('sE')))) return 'E-posta adresi hatalı görünüyor.'; const vn=v('sVn').replace(/\D/g,''); if(!(vn.length===10||vn.length===11)) return 'Vergi no 10 haneli, TC kimlik no 11 haneli olmalı.'; }
    if(n===2){ if(!s.length) return 'En az bir program işaretle.'; if(s.includes('randevu')&&v('sS')==='genel') return 'Randevu Sistemi için sektörü gelinlik, düğün, kuaför, sürücü kursu ya da klinik olarak seç. (1. adıma dönüp değiştirebilirsin.)'; }
    if(n===3){ if(s.includes('randevu')){ if(!satir(v('rHz')).length) return 'Randevu için en az bir hizmet yaz.'; if(!$$('[data-g]',q('rGn')).some(c=>c.checked)) return 'Randevu için en az bir çalışma günü seç.'; if(slugla(v('rSl')||v('sF')).length<3) return 'Randevu bağlantı adı en az 3 harf olmalı.'; } if(s.includes('cagri')&&slugla(v('cSl')||v('sF')).length<3) return 'Çağrı merkezi bağlantı adı en az 3 harf olmalı.'; }
    if(n===4){ if(v('sPw').length<8) return 'Şifre en az 8 karakter olmalı.'; if(!q('sOn').checked) return 'Müşterinin sözleşmeyi onayladığını işaretle.'; }
    return ''; };
  const goster=n=>{ adim=n; const s=sec(); $$('[data-st]',main).forEach(x=>{ x.hidden=+x.dataset.st!==n; }); $$('#sSt li').forEach(li=>{ const i=+li.dataset.i; li.className=i===n?'on':(i<n?'ok':''); });
    if(n===3){ q('bRv').hidden=!s.includes('randevu'); q('bCm').hidden=!s.includes('cagri'); q('bYok').hidden=s.includes('randevu')||s.includes('cagri'); }
    q('sGe').hidden=n===1; q('sIl').textContent=n===4?'Satışı tamamla ve üye yap':'Devam ›'; ms(''); window.scrollTo({top:0,behavior:'smooth'}); };
  q('sGe').onclick=()=>goster(adim-1);
  q('sIl').onclick=async()=>{ const h=dogrula(adim); if(h) return ms(h); if(adim<4) return goster(adim+1); await kaydet(); };
  q('sf').onsubmit=e=>{ e.preventDefault(); q('sIl').click(); };
  goster(1);
  const kaydet=async()=>{ ms('');
    for(let n=1;n<=4;n++){ const h=dogrula(n); if(h){ goster(n); return ms(h); } }
    const fa=T(v('sF')), ye=T(v('sY')), te=T(v('sT')), ep=T(v('sE')).toLowerCase(), vn=v('sVn').replace(/\D/g,''), pw=v('sPw'), s=sec();
    const sek=SEK[v('sS')]||SEK.genel, gun=+q('sPl').value;
    const body={firma_adi:fa,yetkili:ye,telefon:te,sektor:sek.ad,adres:T(v('sA')),vergi_dairesi:T(v('sVd')),vergi_no:vn,
      programlar:s.map(p=>({program:p,gun:gun})),paket_ad:q('sPk').value?q('sPk').selectedOptions[0].textContent:'',odeme_sekli:v('sOd'),tutar_metin:T(v('sTu')),
      sozlesme_surum:'mesafeli-satis-'+new Date().toISOString().slice(0,10),onay_yontemi:'yonetici_ekrani',ek_bilgi:{not:T(v('sNt'))}};
    if(s.includes('randevu')){ const hz=satir(v('rHz')).map(l=>{ const a=l.split('|').map(x=>x.trim()); return {ad:a[0],sure:parseInt(a[1],10)||30,fiyat:a[2]||''}; }).filter(x=>x.ad);
      const gn=$$('[data-g]',q('rGn')).filter(c=>c.checked).map(c=>+c.dataset.g);
      body.randevu={ad:T(v('rAd'))||fa,slug:slugla(v('rSl')||fa),sektor:v('sS'),kaynak_etiket:sek.k,telefon:T(v('rTl'))||te,gunler:gn,bas:v('rBs')||'09:00',bit:v('rBt')||'18:00',slot_dk:parseInt(v('rSa'),10)||30,adres:T(v('sA')),hizmetler:hz,kaynaklar:satir(v('rKy')),ek_etiket:sek.ek?sek.ek[0]:null,ek_secenek:sek.ek&&sek.ek[1]?sek.ek[1]:null};
      body.ek_bilgi.randevu_not=T(v('rNo')); }
    if(s.includes('cagri')){ const sss=satir(v('cSs')).map(l=>{ const a=l.split('|').map(x=>x.trim()); return {soru:a[0],cevap:a.slice(1).join(' | ')}; }).filter(x=>x.soru&&x.cevap);
      if(T(v('cMn'))) sss.unshift({soru:'Menü ve fiyatlar nedir?',anahtar:'menü, fiyat, ücret, ne kadar',cevap:T(v('cMn'))});
      body.cagri={ad:T(v('cAd'))||fa,slug:slugla(v('cSl')||fa),sektor:v('sS'),asistan_adi:T(v('cAs')),karsilama:T(v('cKr')),hakkinda:T(v('cHk')),telefon:T(v('cTl'))||te,eposta:T(v('cEp'))||ep,adres:T(v('cAdr'))||T(v('sA')),saatler:T(v('cSa')),sss:sss};
      body.ek_bilgi.cagri={aktarilacak:T(v('cAk')),ses:v('cSes'),konusmasin:T(v('cYb'))}; }
    const bt=q('sIl'); bt.disabled=true; bt.textContent='Kaydediliyor...';
    const bitir=()=>{ bt.disabled=false; bt.textContent='Satışı tamamla ve üye yap'; };
    try{
      if(!made){
        const C=window.AIPRO; const sb2=supabase.createClient(C.SUPABASE_URL,C.SUPABASE_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'aipro-satis-gecici'}});
        const base=location.origin+location.pathname.replace(/[^/]*$/,'');
        const {data,error}=await sb2.auth.signUp({email:ep,password:pw,options:{data:{firma_adi:fa,yetkili:ye,sektor:body.sektor,telefon:te,hesap_turu:'firma',sozlesme_kabul:new Date().toISOString()},emailRedirectTo:base+'giris.html'}});
        if(error){ bitir(); goster(1); return ms(/registered|already|exists/i.test(error.message||'')?'Bu e-posta ile zaten bir hesap var. Müşteriler sayfasından bul.':hata(error)); }
        if(!data||!data.user||(data.user.identities&&data.user.identities.length===0)){ bitir(); goster(1); return ms('Bu e-posta ile zaten bir hesap var. Müşteriler sayfasından bul.'); }
        made={id:data.user.id,oturum:!!data.session}; }
      body.uye_id=made.id;
      const r=await sb.rpc('y_satis_kaydet',{p:body});
      if(r.error){ bitir(); return ms('Hesap açıldı ama bilgiler kaydedilemedi: '+hata(r.error)+' Aynı bilgilerle tekrar "Satışı tamamla" düğmesine basabilirsin. SQL V158\'i çalıştırdığından emin ol.'); }
      const pk=q('sPk').value; if(pk){ const u=await sb.rpc('uye_guncelle',{p_id:made.id,p_durum:'aktif',p_paket_id:pk,p_bitis:gunEkle(gun)}); if(u.error) toast('Paket atanamadı: '+hata(u.error)); }
      const giris=location.origin+location.pathname.replace(/[^/]*$/,'')+'giris.html';
      q('sf').hidden=true; q('sSt').hidden=true; ms('');
      q('sOk').innerHTML='<div class="card"><h2>Satış tamamlandı: '+esc(fa)+'</h2><p class="muted" style="margin:6px 0 14px">Hesap açıldı. Seçilen programlar '+(gun===365?'1 yıl':'30 gün')+' süreyle aktif.</p><div class="list"><div><span>Giriş adresi</span><b>'+esc(giris)+'</b></div><div><span>E-posta</span><b>'+esc(ep)+'</b></div><div><span>Geçici şifre</span><b>'+esc(pw)+'</b></div></div><div class="msg '+(made.oturum?'ok':'warn')+'" style="margin:14px 0">'+(made.oturum?'E-posta doğrulaması gerekmiyor, müşteri hemen girebilir.':'Müşterinin e-postasına doğrulama bağlantısı gitti. Bağlantıya tıkladıktan sonra giriş yapabilir.')+'</div><div class="ypEy"><button class="btn pri" id="sKp">Giriş bilgilerini kopyala</button><button class="btn" id="sDs">Firma dosyasını aç</button><button class="btn" id="sYn">Yeni müşteri ekle</button></div></div>';
      q('sKp').onclick=async()=>{ const t='AI Pro Türkiye giriş bilgileri\nAdres: '+giris+'\nE-posta: '+ep+'\nGeçici şifre: '+pw+'\nGirdikten sonra şifreni değiştirebilirsin.'; try{ await navigator.clipboard.writeText(t); toast('Kopyalandı'); }catch(_){ toast('Kopyalanamadı, elle seç'); } };
      q('sDs').onclick=async()=>{ const {data}=await sb.from('profiles').select('*').eq('id',made.id).single(); if(data){ main.onclick=null; main.innerHTML='<div class="ypBack2"><button type="button" class="btn sm" id="mGeri">‹ Müşteri listesine dön</button></div><div id="ud"></div>'; $('#mGeri').onclick=()=>R.musteriler(); firmaDosya(data,'akis'); } };
      q('sYn').onclick=()=>R.satis(); sayac();
    }catch(x){ bitir(); ms('Beklenmeyen hata: '+(x&&x.message||x)); } };
};

window.__yonSayac=sayac;
return R;
};
