/* AI Pro — Randevu takvimi: sektör şablonu, hizmet/kaynak ayarı, gelen randevular, müşteri bağlantısı */
(function(){
  const SB={
    gelinlik:{ad:'Gelinlik / Gelin mağazası',ac:'Prova ve ölçü randevusu',kaynak:'Prova odası',kaynaklar:['Prova odası 1','Prova odası 2'],hizmetler:[['Gelinlik prova',60],['Ölçü alma',45],['Son prova ve teslim',30]],gunler:[1,2,3,4,5,6],bas:'10:00',bit:'19:00',slot:60,ek:{e:'Düğün tarihi',s:null}},
    dugun:{ad:'Düğün salonu / Mekân',ac:'Mekân gezisi ve sözleşme görüşmesi',kaynak:'Salon',kaynaklar:['Salon 1'],hizmetler:[['Mekân gezisi',30],['Sözleşme görüşmesi',45],['Menü tadımı',60]],gunler:[1,2,3,4,5,6,7],bas:'10:00',bit:'18:00',slot:30,ek:{e:'Düğün tarihi',s:null}},
    kuafor:{ad:'Kuaför / Güzellik salonu',ac:'Personel seçerek randevu',kaynak:'Personel',kaynaklar:['Personel 1','Personel 2'],hizmetler:[['Saç kesimi',45],['Fön',30],['Saç boyama',120],['Bakım',60]],gunler:[1,2,3,4,5,6],bas:'09:30',bit:'19:00',slot:30,ek:null},
    surucu:{ad:'Sürücü kursu',ac:'Direksiyon dersi ve kayıt görüşmesi',kaynak:'Eğitmen',kaynaklar:['Eğitmen 1','Eğitmen 2'],hizmetler:[['Direksiyon dersi',50],['Sınav öncesi ders',50],['Kayıt görüşmesi',30]],gunler:[1,2,3,4,5,6],bas:'08:00',bit:'18:00',slot:50,ek:{e:'Ehliyet sınıfı',s:['B','A2','A','C','D']}},
    klinik:{ad:'Klinik / Muayenehane',ac:'Doktor seçerek muayene randevusu',kaynak:'Doktor',kaynaklar:['Doktor 1'],hizmetler:[['Muayene',20],['Kontrol',15]],gunler:[1,2,3,4,5],bas:'09:00',bit:'17:00',slot:15,ek:null}
  };
  const GADI=['','Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
  const AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'], GN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
  const pad=n=>String(n).padStart(2,'0');
  const bugun=()=>{ const d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
  const dt=s=>{ const [y,m,d]=String(s).slice(0,10).split('-').map(Number); return new Date(y,m-1,d); };
  const slugla=s=>String(s||'').toLowerCase().replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,32);
  const linkAl=slug=>{ const u=new URL('randevu.html',location.href); u.search='?f='+slug; return u.href; };
  const waNo=t=>{ let n=String(t||'').replace(/\D/g,''); if(n.length===11&&n[0]==='0') n='9'+n; else if(n.length===10) n='90'+n; return n; };

const SEKS={gelinlik:['👰','#E0457B'],dugun:['🎉','#8B5CF6'],kuafor:['💇','#F59E2B'],guzellik:['💇','#F59E2B'],surucu:['🚗','#2F5BD3'],klinik:['🩺','#12A594'],genel:['🏪','#64748B']};
  const sekK=(k,esc,ad,alt)=>'<button type="button" class="rvSbK" data-sb="'+k+'" style="--sc:'+(SEKS[k]||SEKS.genel)[1]+'"><i class="rvSi">'+(SEKS[k]||SEKS.genel)[0]+'</i><b>'+esc(ad)+'</b><span>'+esc(alt)+'</span><em>Seç ›</em></button>';
  const GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
  const ORN=[['Ayşe Y.','Bekliyor','11:00'],['Merve D.','Onaylandı','14:30'],['Selin A.','Bekliyor','16:00']];
  function onizle(k,esc,c,K,geri){ const T=SB[k]; const gn=T.gunler.map(g=>GUN[g]).join(', ');
    K.innerHTML='<div class="card"><div class="mdOz"><span class="pill warn">Örnek ekran</span> Bu ekran örnektir, kayıt yapılmaz.</div><h2>'+esc(T.ad)+'</h2><p class="muted">Sektörüne göre hazır gelen ayarlar böyle görünür. Sonra hepsini değiştirebilirsin.</p>'
      +'<div class="rvOz"><div><h3>Hizmetler</h3><ul class="rvOl">'+T.hizmetler.map(x=>'<li><b>'+esc(x[0])+'</b><span>'+x[1]+' dk</span></li>').join('')+'</ul></div><div><h3>'+esc(T.kaynak)+'</h3><ul class="rvOl">'+T.kaynaklar.map(x=>'<li><b>'+esc(x)+'</b></li>').join('')+'</ul><h3>Çalışma saatleri</h3><p class="muted">'+esc(gn)+'<br>'+T.bas+' - '+T.bit+'</p></div>'
      +'<div><h3>Gelen randevular (örnek)</h3><ul class="rvOl">'+ORN.map(x=>'<li><b>'+x[2]+' · '+x[0]+'</b><span class="pill '+(x[1]==='Bekliyor'?'warn':'good')+'">'+x[1]+'</span></li>').join('')+'</ul></div></div>'
      +'<div class="msg" style="margin:14px 0">'+(c.ban||'<b>Beğendin mi?</b> Ücretsiz üye ol: kart bilgisi istenmez, 7 gün her şey açık, süre bitince kendiliğinden kapanır.')+'</div><div class="rvBt"><button type="button" class="btn" id="rvOGeri">Başka sektör seç</button>'+(c.kapi?'<button type="button" class="btn pri" id="rvOUye">'+(c.kapiYazi||'Ücretsiz üye ol, dene')+'</button>':'')+'</div></div>';
    K.querySelector('#rvOGeri').onclick=geri; const u=K.querySelector('#rvOUye'); if(u) u.onclick=()=>c.kapi(); }
  const kucult=(file,maks)=>new Promise((ok,no)=>{ const u=URL.createObjectURL(file), im=new Image(); im.onload=()=>{ const o=Math.min(1,maks/Math.max(im.width,im.height)), cv=document.createElement('canvas'); cv.width=Math.round(im.width*o); cv.height=Math.round(im.height*o); const x=cv.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,cv.width,cv.height); x.drawImage(im,0,0,cv.width,cv.height); URL.revokeObjectURL(u); cv.toBlob(b=>b?ok(b):no(),'image/jpeg',.85); }; im.onerror=()=>{ URL.revokeObjectURL(u); no(); }; im.src=u; });
  const httpMi=s=>/^https?:\/\//i.test(String(s||'').trim());
  async function render(root,c){
    const esc=c.esc, sb=c.sb;
    root.innerHTML='<div class="head"><h1>Randevu takvimi</h1><p class="muted">Müşterin bağlantıdan randevu alır, burada görürsün.</p></div><div id="rvK"></div>';
    const K=root.querySelector('#rvK');
    if(!c.aktif){ const bas=()=>{ K.innerHTML=sec(esc)+'<div class="msg" style="margin-top:14px">'+(c.ban||'<b>Önce sektörünü seç, örnek ekranı gör.</b> Beğenirsen ücretsiz üye ol: kart gerekmez, 7 gün her şey açık.')+'</div>'; K.onclick=e=>{ const b=e.target.closest('[data-sb]'); if(b) onizle(b.dataset.sb,esc,c,K,bas); }; }; bas(); return; }
    let I=null, H=[], KY=[], R=[], sekme='liste', filtre='bek';
    const yukle=async()=>{
      const a=await sb.from('rv_isletme').select('*').maybeSingle();
      if(a.error){ K.innerHTML='<div class="card"><p class="muted">Randevu takvimi şu an açılamadı. Veritabanı kurulumu yapılmamış olabilir. Birazdan tekrar dene.</p></div>'; return false; }
      I=a.data; if(!I) return true;
      const [h,k,r]=await Promise.all([sb.from('rv_hizmet').select('*').eq('isletme_id',I.id).order('sira',{ascending:true}),sb.from('rv_kaynak').select('*').eq('isletme_id',I.id).order('sira',{ascending:true}),sb.from('rv_randevu').select('*').eq('isletme_id',I.id).order('tarih',{ascending:true})]);
      H=h.data||[]; KY=k.data||[]; R=r.data||[]; return true; };
    const ok=await yukle(); if(!ok) return;


    let TK=[], OD=[], TKYENI=null;
    const TLF=n=>Number(n||0).toLocaleString('tr-TR',{maximumFractionDigits:2})+' ₺';
    const TKD={gorusme:'Görüşme',rezerve:'Rezerve',sozlesme:'Sözleşme imzalandı',tamam:'Tamamlandı',iptal:'İptal'};
    const ODT={kapora:'Kapora',taksit:'Taksit',kalan:'Kalan ödeme',diger:'Diğer'};
    const tkOd=id=>OD.filter(o=>o.takip_id===id).reduce((s,o)=>s+Number(o.tutar),0);
    const tkTar=s=>{ if(!s) return 'Tarih yok'; const d=dt(s); return d.getDate()+' '+AY[d.getMonth()]+' '+d.getFullYear(); };
    async function takip(){
      const G=K.querySelector('#rvGv'); G.innerHTML='<p class="muted">Yükleniyor…</p>';
      const a=await sb.from('rv_takip').select('*').eq('isletme_id',I.id).order('olusturma',{ascending:false});
      if(a.error){ G.innerHTML='<div class="card"><p class="muted">Müşteri takip şu an açılamadı. Veritabanı kurulumu yapılmamış olabilir. Birazdan tekrar dene.</p></div>'; return; }
      TK=a.data||[]; OD=[];
      if(TK.length){ const b=await sb.from('rv_odeme').select('*').in('takip_id',TK.map(x=>x.id)).order('tarih',{ascending:true}); OD=b.data||[]; }
      if(TKYENI){ const y=TKYENI; TKYENI=null; tkForm(null,y); return; }
      tkListe();
    }
    function tkListe(){
      const G=K.querySelector('#rvGv'); const kapali=x=>x.durum==='iptal'||x.durum==='tamam';
      const acik=TK.filter(x=>!kapali(x)); const bor=TK.filter(x=>x.durum!=='iptal').reduce((s,x)=>s+Math.max(0,Number(x.toplam)-tkOd(x.id)),0);
      const sirali=TK.slice().sort((a,b)=>{ const ka=kapali(a)?1:0, kb=kapali(b)?1:0; if(ka!==kb) return ka-kb; return String(a.tarih||'9999').localeCompare(String(b.tarih||'9999')); });
      let h='<div class="tkS"><div><b>'+acik.length+'</b><span>Açık kayıt</span></div><div><b>'+TLF(bor)+'</b><span>Toplam kalan ödeme</span></div></div><div class="rvBt tkBt"><button type="button" class="btn pri" data-tk="yeni">+ Yeni kayıt</button>'+(TK.length?'<button type="button" class="btn" data-tk="csv">Kayıtları indir</button>':'')+'</div>';
      if(!TK.length) h+='<div class="card"><b>Henüz kayıt yok</b><p class="muted">Sözleşme tutarını, kaporayı ve taksitleri burada takip edersin. Randevu listesinde "Takip aç" düğmesiyle de başlatabilirsin.</p></div>';
      else h+=sirali.map(x=>{ const t=tkOd(x.id), k=Math.max(0,Number(x.toplam)-t); return '<div class="card tkK d-'+esc(x.durum)+'" data-id="'+x.id+'"><div class="tkB"><b>'+esc(x.ad)+'</b><span class="muted small">'+esc(tkTar(x.tarih))+(x.kisi?' · '+x.kisi+' kişi':'')+(x.paket?' · '+esc(x.paket):'')+'</span><span class="tkP">'+esc(TKD[x.durum]||x.durum)+'</span></div><div class="tkM"><span>Toplam <b>'+TLF(x.toplam)+'</b></span><span>Tahsil <b>'+TLF(t)+'</b></span><span>Kalan <b>'+TLF(k)+'</b></span></div><button type="button" class="btn sm" data-tk="ac">Aç</button></div>'; }).join('');
      G.innerHTML=h;
      G.onclick=e=>{ const b=e.target.closest('[data-tk]'); if(!b) return; const a=b.dataset.tk; if(a==='yeni') tkForm(null,null); else if(a==='csv') tkCsv(); else if(a==='ac') tkForm(b.closest('[data-id]').dataset.id,null); };
    }
    function tkForm(id,pre){
      const G=K.querySelector('#rvGv'); const x=id?TK.find(t=>t.id===id):null; const v=x||pre||{};
      const od=x?OD.filter(o=>o.takip_id===x.id):[]; const t=od.reduce((s,o)=>s+Number(o.tutar),0), kal=Math.max(0,Number(v.toplam||0)-t), wa=waNo(v.telefon);
      G.innerHTML='<form id="tkF" class="rvF"><div class="card"><h2>'+(x?esc(x.ad):'Yeni kayıt')+'</h2>'
        +'<label>Ad soyad<input id="tkAd" maxlength="80" required value="'+esc(v.ad||'')+'"></label>'
        +'<label>Telefon<input id="tkTl" type="tel" maxlength="20" value="'+esc(v.telefon||'')+'"></label>'
        +'<label>E-posta <span class="muted small">(isteğe bağlı)</span><input id="tkEp" type="email" maxlength="120" value="'+esc(v.eposta||'')+'"></label>'
        +'<label>Tarih <span class="muted small">(düğün, teslim ya da görüşme günü)</span><input id="tkTr" type="date" value="'+esc(v.tarih||'')+'"></label>'
        +'<label>Kişi sayısı<input id="tkKs" type="number" min="0" max="5000" value="'+esc(v.kisi==null?'':v.kisi)+'"></label>'
        +'<label>Paket ya da menü<input id="tkPk" maxlength="120" value="'+esc(v.paket||'')+'"></label>'
        +'<label>Anlaşılan toplam tutar (₺)<input id="tkTp" type="number" min="0" step="0.01" value="'+esc(v.toplam==null?'':v.toplam)+'"></label>'
        +'<label>Durum<select id="tkDr">'+Object.keys(TKD).map(k=>'<option value="'+k+'"'+((v.durum||'gorusme')===k?' selected':'')+'>'+TKD[k]+'</option>').join('')+'</select></label>'
        +'<label>Not<textarea id="tkNt" maxlength="1000" rows="3">'+esc(v.notu||'')+'</textarea></label><div id="tkHt"></div>'
        +'<div class="rvBt"><button type="button" class="btn" data-tk="geri">Listeye dön</button><button class="btn pri" type="submit">Kaydet</button></div>'
        +(wa?'<p class="small"><a href="https://wa.me/'+wa+'" target="_blank" rel="noopener">WhatsApp ile yaz</a></p>':'')+'</div></form>'
        +(x?'<div class="card tkOd"><h2>Ödemeler</h2><div class="tkS"><div><b>'+TLF(v.toplam)+'</b><span>Toplam</span></div><div><b>'+TLF(t)+'</b><span>Tahsil edilen</span></div><div><b>'+TLF(kal)+'</b><span>Kalan</span></div></div>'
          +(od.length?od.map(o=>'<div class="tkO"><span>'+esc(tkTar(o.tarih))+'</span><span>'+esc(ODT[o.tur]||o.tur)+(o.notu?' · '+esc(o.notu):'')+'</span><b>'+TLF(o.tutar)+'</b><button type="button" class="btn sm" data-tk="odesil" data-oid="'+o.id+'" aria-label="Ödemeyi sil">Sil</button></div>').join(''):'<p class="muted small">Henüz ödeme yok.</p>')
          +'<form id="tkOf" class="rvF tkOf"><label>Tarih<input id="oTr" type="date" required value="'+bugun()+'"></label><label>Tutar (₺)<input id="oTp" type="number" min="0.01" step="0.01" required></label><label>Tür<select id="oTu">'+Object.keys(ODT).map(k=>'<option value="'+k+'">'+ODT[k]+'</option>').join('')+'</select></label><label>Not<input id="oNt" maxlength="200" placeholder="Örn. nakit, IBAN"></label><button class="btn pri" type="submit">Ödeme ekle</button></form>'
          +'<div class="rvBt"><button type="button" class="btn" data-tk="sil">Bu kaydı sil</button></div></div>':'<p class="muted small">Ödeme eklemek için önce kaydı kaydet.</p>');
      G.onclick=async e=>{ const b=e.target.closest('[data-tk]'); if(!b) return; const a=b.dataset.tk;
        if(a==='geri'){ tkListe(); return; }
        if(a==='sil'){ if(!confirm('Bu kayıt ve ödemeleri silinsin mi?')) return; const r=await sb.from('rv_takip').delete().eq('id',x.id); if(r.error){ toast('Silinemedi'); return; } TK=TK.filter(z=>z.id!==x.id); OD=OD.filter(z=>z.takip_id!==x.id); toast('Silindi'); tkListe(); return; }
        if(a==='odesil'){ const oid=b.dataset.oid; b.disabled=true; const r=await sb.from('rv_odeme').delete().eq('id',oid); if(r.error){ toast('Silinemedi'); b.disabled=false; return; } OD=OD.filter(z=>z.id!==oid); tkForm(x.id,null); } };
      G.querySelector('#tkF').onsubmit=async e=>{ e.preventDefault(); const ht=G.querySelector('#tkHt'), bt=e.target.querySelector('.pri'); const g=s=>G.querySelector(s).value.trim();
        const p={ad:g('#tkAd'),telefon:g('#tkTl')||null,eposta:g('#tkEp')||null,tarih:g('#tkTr')||null,kisi:g('#tkKs')===''?null:Math.max(0,Math.min(5000,Math.round(+g('#tkKs')||0))),paket:g('#tkPk')||null,toplam:Math.max(0,+g('#tkTp')||0),durum:G.querySelector('#tkDr').value,notu:g('#tkNt')||null};
        if(p.ad.length<2){ ht.innerHTML='<div class="msg err">Ad soyad en az 2 harf olmalı.</div>'; return; } bt.disabled=true; ht.innerHTML='';
        const r=x?await sb.from('rv_takip').update(p).eq('id',x.id).select().single():await sb.from('rv_takip').insert(Object.assign({isletme_id:I.id},p)).select().single();
        if(r.error||!r.data){ bt.disabled=false; ht.innerHTML='<div class="msg err">Kaydedilemedi. Alanları kontrol edip tekrar dene.</div>'; return; }
        if(x) Object.assign(x,r.data); else TK.unshift(r.data); toast('Kaydedildi'); tkForm(r.data.id,null); };
      const of=G.querySelector('#tkOf'); if(of) of.onsubmit=async e=>{ e.preventDefault(); const bt=e.target.querySelector('.pri'); const tt=+G.querySelector('#oTp').value; if(!(tt>0)){ toast('Tutar yaz'); return; } bt.disabled=true;
        const r=await sb.from('rv_odeme').insert({takip_id:x.id,tarih:G.querySelector('#oTr').value||bugun(),tutar:tt,tur:G.querySelector('#oTu').value,notu:G.querySelector('#oNt').value.trim()||null}).select().single();
        if(r.error||!r.data){ bt.disabled=false; toast('Kaydedilemedi'); return; } OD.push(r.data); toast('Ödeme eklendi'); tkForm(x.id,null); };
    }
    function tkCsv(){ const q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"'; const r=[['Ad','Telefon','E-posta','Tarih','Kişi','Paket','Toplam','Tahsil','Kalan','Durum','Not']];
      TK.forEach(x=>{ const t=tkOd(x.id); r.push([x.ad,x.telefon,x.eposta,x.tarih,x.kisi,x.paket,x.toplam,t,Math.max(0,Number(x.toplam)-t),TKD[x.durum],x.notu]); });
      r.push([]); r.push(['Ödemeler']); r.push(['Müşteri','Tarih','Tutar','Tür','Not']); OD.forEach(o=>{ const x=TK.find(z=>z.id===o.takip_id); r.push([x?x.ad:'',o.tarih,o.tutar,ODT[o.tur]||o.tur,o.notu]); });
      const csv='\ufeff'+r.map(a=>a.map(q).join(';')).join('\r\n'); const bl=new Blob([csv],{type:'text/csv;charset=utf-8'}), u=URL.createObjectURL(bl), a=document.createElement('a'); a.href=u; a.download='musteri-takip-'+bugun()+'.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),2000); }

    function sec(esc){ return '<div class="card"><h2>İşletmeni seç</h2><p class="muted">Sektörüne göre hazır ayarlar gelir. Sonra hepsini değiştirebilirsin.</p><div class="rvSb">'+Object.keys(SB).map(k=>sekK(k,esc,SB[k].ad,SB[k].ac)).join('')+'</div></div>'; }

    function ilk(){
      K.innerHTML=sec(esc);
      K.onclick=e=>{ const b=e.target.closest('[data-sb]'); if(!b) return; form(b.dataset.sb); };
    }
    function form(k){
      const T=SB[k];
      K.innerHTML='<div class="card"><h2>'+esc(T.ad)+'</h2><p class="muted">Üç bilgi yeter. Hizmetler ve saatler hazır gelir, sonra düzenlersin.</p><form id="rvIlk" class="rvF"><label>İşletme adı<input id="rvAd" maxlength="80" required placeholder="Örn. Botanik Gelinlik"></label><label>Bağlantı adı<input id="rvSl" maxlength="40" required placeholder="botanik-gelinlik"><small class="muted">Bağlantın: …/randevu.html?f=<b id="rvSlG">botanik-gelinlik</b></small></label><label>Telefon<input id="rvTl" type="tel" maxlength="16" placeholder="05xx xxx xx xx"></label><div id="rvHt"></div><div class="rvBt"><button type="button" class="btn" id="rvGeri">Geri</button><button class="btn pri" type="submit">Randevu sayfamı oluştur</button></div></form></div>';
      const ad=K.querySelector('#rvAd'), sl=K.querySelector('#rvSl'), g=K.querySelector('#rvSlG'); let el=false;
      ad.oninput=()=>{ if(!el){ sl.value=slugla(ad.value); g.textContent=sl.value||'…'; } };
      sl.oninput=()=>{ el=true; sl.value=slugla(sl.value); g.textContent=sl.value||'…'; };
      K.querySelector('#rvGeri').onclick=()=>ilk();
      K.querySelector('#rvIlk').onsubmit=async e=>{ e.preventDefault(); const ht=K.querySelector('#rvHt'), b=e.target.querySelector('.pri'); const s=slugla(sl.value); if(s.length<3){ ht.innerHTML='<div class="msg err">Bağlantı adı en az 3 harf olmalı.</div>'; return; } b.disabled=true; ht.innerHTML='';
        const ins=await sb.from('rv_isletme').insert({ad:ad.value.trim(),slug:s,sektor:k,kaynak_etiket:T.kaynak,telefon:K.querySelector('#rvTl').value.trim()||null,gunler:T.gunler,bas:T.bas,bit:T.bit,slot_dk:T.slot,ek_etiket:T.ek?T.ek.e:null,ek_secenek:T.ek&&T.ek.s?T.ek.s:null}).select().single();
        if(ins.error||!ins.data){ b.disabled=false; ht.innerHTML='<div class="msg err">'+(/duplicate|unique/i.test(ins.error&&ins.error.message||'')?'Bu bağlantı adı alınmış. Başka bir ad dene.':'Kaydedilemedi. Birazdan tekrar dene.')+'</div>'; return; }
        const id=ins.data.id; await sb.from('rv_hizmet').insert(T.hizmetler.map((x,i)=>({isletme_id:id,ad:x[0],sure_dk:x[1],sira:i}))); await sb.from('rv_kaynak').insert(T.kaynaklar.map((x,i)=>({isletme_id:id,ad:x,sira:i})));
        await yukle(); sekme='ayar'; ana(); toast('Randevu sayfan hazır'); };
    }

    function ana(){
      const bek=R.filter(r=>r.durum==='bekliyor'&&String(r.tarih).slice(0,10)>=bugun()).length;
      const link=linkAl(I.slug);
      K.innerHTML='<div class="card rvLk"><div><b>Müşteri bağlantın</b><span class="muted small">Instagram biyografine koy.</span></div><input readonly id="rvLink" value="'+esc(link)+'" aria-label="Randevu bağlantısı"><div class="rvBt"><button type="button" class="btn pri" id="rvKop">Kopyala</button><a class="btn" href="'+esc(link)+'" target="_blank" rel="noopener">Önizle</a></div></div>'
        +'<div class="rvTab" role="tablist"><button type="button" data-t="liste" class="'+(sekme==='liste'?'on':'')+'">Randevular'+(bek?' <i>'+bek+'</i>':'')+'</button><button type="button" data-t="takip" class="'+(sekme==='takip'?'on':'')+'">Müşteri takip</button><button type="button" data-t="ayar" class="'+(sekme==='ayar'?'on':'')+'">Ayarlar</button></div><div id="rvGv"></div>';
      K.querySelector('#rvKop').onclick=async()=>{ const i=K.querySelector('#rvLink'); try{ await navigator.clipboard.writeText(i.value); toast('Bağlantı kopyalandı'); }catch(_){ i.select(); toast('Bağlantıyı seçtim, kopyala'); } };
      K.querySelector('.rvTab').onclick=e=>{ const b=e.target.closest('[data-t]'); if(!b) return; sekme=b.dataset.t; ana(); };
      K.onclick=null; sekme==='liste'?liste():sekme==='takip'?takip():ayar();
    }

    function liste(){
      const G=K.querySelector('#rvGv'), t=bugun();
      const F={bek:r=>r.durum==='bekliyor'&&String(r.tarih).slice(0,10)>=t,yak:r=>r.durum!=='iptal'&&String(r.tarih).slice(0,10)>=t,gec:r=>String(r.tarih).slice(0,10)<t||r.durum==='iptal'};
      const L=R.filter(F[filtre]).sort((a,b)=>filtre==='gec'?(String(b.tarih)+b.saat).localeCompare(String(a.tarih)+a.saat):(String(a.tarih)+a.saat).localeCompare(String(b.tarih)+b.saat));
      const gunB=s=>{ const d=dt(s), tt=bugun(); const yar=new Date(); yar.setDate(yar.getDate()+1); const ys=yar.getFullYear()+'-'+pad(yar.getMonth()+1)+'-'+pad(yar.getDate()); return (s===tt?'Bugün · ':s===ys?'Yarın · ':'')+d.getDate()+' '+AY[d.getMonth()]+' '+GN[d.getDay()]; };
      let h='<div class="rvFl">'+[['bek','Onay bekleyen'],['yak','Yaklaşan'],['gec','Geçmiş ve iptal']].map(x=>'<button type="button" data-f="'+x[0]+'" class="'+(filtre===x[0]?'on':'')+'">'+x[1]+'</button>').join('')+'</div>';
      if(!L.length) h+='<div class="card"><b>'+(filtre==='bek'?'Onay bekleyen randevu yok':'Randevu yok')+'</b><p class="muted">Bağlantını paylaşınca randevular burada görünür.</p></div>';
      else { let son=''; h+=L.map(r=>{ const g=String(r.tarih).slice(0,10); const bas=g!==son?'<h3 class="rvGn">'+esc(gunB(g))+'</h3>':''; son=g; const wa=waNo(r.telefon);
        return bas+'<div class="card rvR d-'+r.durum+'" data-id="'+r.id+'"><div class="rvS"><b>'+String(r.saat).slice(0,5)+'</b><span class="rvD">'+({bekliyor:'Bekliyor',onaylandi:'Onaylandı',iptal:'İptal'})[r.durum]+'</span></div><div class="rvB"><b>'+esc(r.ad)+'</b><span class="muted small">'+esc(r.hizmet_ad||'Hizmet')+(r.kaynak_ad&&KY.length>1?' · '+esc(r.kaynak_ad):'')+(r.ek?' · '+esc(r.ek):'')+'</span>'+(r.notu?'<span class="small">'+esc(r.notu)+'</span>':'')+'<span class="rvTl"><a href="tel:'+esc(r.telefon)+'">'+esc(r.telefon)+'</a>'+(wa?' · <a href="https://wa.me/'+wa+'" target="_blank" rel="noopener">WhatsApp</a>':'')+'</span></div><div class="rvA">'+(r.durum!=='onaylandi'&&r.durum!=='iptal'?'<button class="btn sm pri" data-a="onay">Onayla</button>':'')+(r.durum!=='iptal'?'<button class="btn sm" data-a="iptal">İptal et</button>':'<button class="btn sm" data-a="geri">Geri al</button>')+'<button class="btn sm" data-a="takip">Takip aç</button></div></div>'; }).join(''); }
      G.innerHTML=h;
      G.onclick=async e=>{ const f=e.target.closest('[data-f]'); if(f){ filtre=f.dataset.f; liste(); return; } const b=e.target.closest('[data-a]'); if(!b) return; const id=b.closest('[data-id]').dataset.id; if(b.dataset.a==='takip'){ const r0=R.find(x=>x.id===id)||{}; TKYENI={ad:r0.ad||'',telefon:r0.telefon||''}; sekme='takip'; ana(); return; } const d={onay:'onaylandi',iptal:'iptal',geri:'bekliyor'}[b.dataset.a]; b.disabled=true;
        const u=await sb.from('rv_randevu').update({durum:d}).eq('id',id); if(u.error){ toast('Kaydedilemedi'); b.disabled=false; return; } const r=R.find(x=>x.id===id); if(r) r.durum=d; ana(); };
    }

    function ayar(){
      const G=K.querySelector('#rvGv');
      const sat=(tur,x)=>'<div class="rvSt'+(tur==='h'?' rvH':'')+'" data-id="'+(x?x.id:'')+'"><input class="rvN" maxlength="80" value="'+esc(x?x.ad:'')+'" placeholder="'+(tur==='h'?'Hizmet adı':'Ad')+'" aria-label="Ad">'+(tur==='h'?'<label class="rvSr"><input class="rvM" type="number" min="5" max="480" step="5" value="'+(x?x.sure_dk:30)+'" aria-label="Süre (dakika)"> dk</label>':'')+'<button type="button" class="ajX" data-sil aria-label="Sil">&times;</button>'+(tur==='h'?'<input class="rvFy" maxlength="30" value="'+esc(x&&x.fiyat||'')+'" placeholder="Fiyat (örn. 750 TL)" aria-label="Fiyat"><input class="rvAc" maxlength="160" value="'+esc(x&&x.aciklama||'')+'" placeholder="Kısa açıklama (isteğe bağlı)" aria-label="Açıklama">':'')+'</div>';
      let LOGO=I.logo_url||null, GAL=(I.galeri||[]).slice(); const gorsel=(d,k)=>'<div class="rvIm"><img src="'+esc(d)+'" alt=""><button type="button" class="ajX" data-imsil="'+k+'" aria-label="Kaldır">&times;</button></div>';
      G.innerHTML='<form id="rvAy" class="rvF">'
        +'<div class="card"><h2>İşletme</h2><label>İşletme adı<input id="aAd" maxlength="80" required value="'+esc(I.ad)+'"></label><label>Telefon<input id="aTl" type="tel" maxlength="16" value="'+esc(I.telefon||'')+'"></label><label>Adres<input id="aAdr" maxlength="200" value="'+esc(I.adres||'')+'" placeholder="Mahalle, sokak, ilçe"></label><label>Harita bağlantısı <span class="muted small">(isteğe bağlı, boşsa adresten bulunur)</span><input id="aHr" type="text" inputmode="url" maxlength="300" value="'+esc(I.harita||'')+'" placeholder="https://maps.google.com/…"></label><label class="rvCk"><input type="checkbox" id="aAk"'+(I.aktif?' checked':'')+'> Randevu sayfası açık</label></div>'
        +'<div class="card"><h2>Logo ve fotoğraflar</h2><p class="muted small">Müşteri randevu sayfanın üstünde görür. Fotoğraflar otomatik küçültülür.</p><div class="rvLg"><div id="aLg">'+(LOGO?gorsel(LOGO,'logo'):'<span class="rvIb">Logo yok</span>')+'</div><label class="btn sm rvFi">Logo seç<input type="file" id="aLgF" accept="image/*" hidden></label></div><h3 class="rvGn">Galeri <span class="muted small" id="aGs"></span></h3><div class="rvGl" id="aGl"></div><label class="btn sm rvFi" id="aGb">+ Fotoğraf ekle<input type="file" id="aGf" accept="image/*" multiple hidden></label><div id="aGh"></div></div>'
        +'<div class="card"><h2>Hizmetler</h2><p class="muted small">Müşteri bunlardan birini seçer. Süre, o hizmetin takvimde kapladığı yerdir.</p><div id="aH">'+H.map(x=>sat('h',x)).join('')+'</div><button type="button" class="btn sm" id="aHe">+ Hizmet ekle</button></div>'
        +'<div class="card"><h2><span id="aKe">'+esc(I.kaynak_etiket)+'</span> listesi</h2><p class="muted small">Aynı saatte her biri ayrı randevu alır. Kaç tane varsa o kadar kişi aynı saate gelebilir.</p><label>Başlık<input id="aKt" maxlength="30" value="'+esc(I.kaynak_etiket)+'"></label><div id="aK">'+KY.map(x=>sat('k',x)).join('')+'</div><button type="button" class="btn sm" id="aKb">+ Ekle</button></div>'
        +'<div class="card"><h2>Çalışma günleri ve saatleri</h2><div class="rvGg">'+[1,2,3,4,5,6,7].map(n=>'<label class="rvGk"><input type="checkbox" data-gn="'+n+'"'+(I.gunler.includes(n)?' checked':'')+'><span>'+GADI[n]+'</span></label>').join('')+'</div><div class="rvSa"><label>Açılış<input type="time" id="aBs" value="'+String(I.bas).slice(0,5)+'"></label><label>Kapanış<input type="time" id="aBt" value="'+String(I.bit).slice(0,5)+'"></label><label>Randevu aralığı<select id="aSl">'+[10,15,20,30,45,50,60,90,120].map(n=>'<option value="'+n+'"'+(I.slot_dk===n?' selected':'')+'>'+n+' dk</option>').join('')+'</select></label><label>Kaç gün sonrasına kadar<select id="aIl">'+[7,14,30,60,90].map(n=>'<option value="'+n+'"'+(I.ileri_gun===n?' selected':'')+'>'+n+' gün</option>').join('')+'</select></label></div></div>'
        +'<div class="card"><h2>Müşteriye ek soru</h2><p class="muted small">İstersen randevu formuna bir soru daha ekle. Boş bırakırsan sorulmaz.</p><label>Soru<input id="aEk" maxlength="60" value="'+esc(I.ek_etiket||'')+'" placeholder="Örn. Düğün tarihi"></label><label>Seçenekler <span class="muted small">(virgülle ayır, boşsa serbest yazı)</span><input id="aEs" maxlength="120" value="'+esc((I.ek_secenek||[]).join(', '))+'" placeholder="Örn. B, A2, C"></label></div>'
        +'<div id="aHt"></div><button class="btn pri" type="submit">Ayarları kaydet</button></form>';
      const gal=()=>{ G.querySelector('#aGl').innerHTML=GAL.map((d,i)=>gorsel(d,i)).join(''); G.querySelector('#aGs').textContent='('+GAL.length+'/6)'; G.querySelector('#aGb').style.display=GAL.length>=6?'none':''; G.querySelector('#aLg').innerHTML=LOGO?gorsel(LOGO,'logo'):'<span class="rvIb">Logo yok</span>'; }; gal();
      const yukleGorsel=async(f,onek)=>{ const ht=G.querySelector('#aGh'); try{ const bl=await kucult(f,onek==='logo'?500:1200); const yol=(c.P&&c.P.id||'x')+'/'+onek+'-'+Date.now()+'-'+Math.random().toString(36).slice(2,6)+'.jpg'; const r=await sb.storage.from('randevu-gorsel').upload(yol,bl,{contentType:'image/jpeg'}); if(r.error) throw r.error; return sb.storage.from('randevu-gorsel').getPublicUrl(yol).data.publicUrl; }catch(_){ ht.innerHTML='<div class="msg err">Fotoğraf yüklenemedi. Resim dosyası mı, birazdan tekrar dene.</div>'; return null; } };
      G.querySelector('#aLgF').onchange=async e=>{ const f=e.target.files[0]; if(!f) return; G.querySelector('#aGh').innerHTML=''; const u=await yukleGorsel(f,'logo'); if(u){ LOGO=u; gal(); } e.target.value=''; };
      G.querySelector('#aGf').onchange=async e=>{ G.querySelector('#aGh').innerHTML=''; for(const f of [...e.target.files]){ if(GAL.length>=6) break; const u=await yukleGorsel(f,'galeri'); if(u){ GAL.push(u); gal(); } } e.target.value=''; };
      const ekle=(id,tur)=>{ G.querySelector(id).insertAdjacentHTML('beforeend',sat(tur,null)); const n=G.querySelectorAll(id+' .rvN'); n[n.length-1].focus(); };
      G.querySelector('#aHe').onclick=()=>ekle('#aH','h'); G.querySelector('#aKb').onclick=()=>ekle('#aK','k');
      G.querySelector('#aKt').oninput=e=>{ G.querySelector('#aKe').textContent=e.target.value||'Kaynak'; };
      G.onclick=e=>{ const s=e.target.closest('[data-sil]'); if(s){ s.closest('.rvSt').remove(); return; } const im=e.target.closest('[data-imsil]'); if(im){ if(im.dataset.imsil==='logo') LOGO=null; else GAL.splice(+im.dataset.imsil,1); gal(); } };
      G.querySelector('#rvAy').onsubmit=async e=>{ e.preventDefault(); const ht=G.querySelector('#aHt'), btn=e.target.querySelector('.pri'); ht.innerHTML='';
        const hs=[...G.querySelectorAll('#aH .rvSt')].map((el,i)=>({id:el.dataset.id,ad:el.querySelector('.rvN').value.trim(),sure_dk:Math.max(5,Math.min(480,+el.querySelector('.rvM').value||30)),fiyat:el.querySelector('.rvFy').value.trim()||null,aciklama:el.querySelector('.rvAc').value.trim()||null,sira:i})).filter(x=>x.ad);
        const ks=[...G.querySelectorAll('#aK .rvSt')].map((el,i)=>({id:el.dataset.id,ad:el.querySelector('.rvN').value.trim(),sira:i})).filter(x=>x.ad);
        const gun=[...G.querySelectorAll('[data-gn]:checked')].map(x=>+x.dataset.gn); const bas=G.querySelector('#aBs').value, bit=G.querySelector('#aBt').value;
        const hr=G.querySelector('#aHr').value.trim(); if(hr&&!httpMi(hr)){ ht.innerHTML='<div class="msg err">Harita bağlantısı https:// ile başlamalı.</div>'; return; } if(!hs.length){ ht.innerHTML='<div class="msg err">En az bir hizmet olmalı.</div>'; return; } if(!ks.length){ ht.innerHTML='<div class="msg err">En az bir '+esc(G.querySelector('#aKt').value||'kaynak').toLowerCase()+' olmalı.</div>'; return; } if(!gun.length){ ht.innerHTML='<div class="msg err">En az bir çalışma günü seç.</div>'; return; } if(!bas||!bit||bas>=bit){ ht.innerHTML='<div class="msg err">Kapanış saati açılıştan sonra olmalı.</div>'; return; }
        btn.disabled=true;
        const es=G.querySelector('#aEs').value.split(',').map(x=>x.trim()).filter(Boolean), ekE=G.querySelector('#aEk').value.trim();
        const u=await sb.from('rv_isletme').update({ad:G.querySelector('#aAd').value.trim(),telefon:G.querySelector('#aTl').value.trim()||null,adres:G.querySelector('#aAdr').value.trim()||null,harita:(httpMi(G.querySelector('#aHr').value)?G.querySelector('#aHr').value.trim():null),logo_url:LOGO,galeri:GAL,aktif:G.querySelector('#aAk').checked,kaynak_etiket:(G.querySelector('#aKt').value.trim()||'Kaynak'),gunler:gun,bas:bas,bit:bit,slot_dk:+G.querySelector('#aSl').value,ileri_gun:+G.querySelector('#aIl').value,ek_etiket:ekE||null,ek_secenek:ekE&&es.length?es:null}).eq('id',I.id);
        let hata=!!u.error;
        const eskiH=H.map(x=>x.id), yeniH=hs.filter(x=>x.id).map(x=>x.id), eskiK=KY.map(x=>x.id), yeniK=ks.filter(x=>x.id).map(x=>x.id);
        for(const id of eskiH.filter(x=>!yeniH.includes(x))){ const r=await sb.from('rv_hizmet').delete().eq('id',id); hata=hata||!!r.error; }
        for(const id of eskiK.filter(x=>!yeniK.includes(x))){ const r=await sb.from('rv_kaynak').delete().eq('id',id); hata=hata||!!r.error; }
        for(const x of hs){ const r=x.id?await sb.from('rv_hizmet').update({ad:x.ad,sure_dk:x.sure_dk,fiyat:x.fiyat,aciklama:x.aciklama,sira:x.sira}).eq('id',x.id):await sb.from('rv_hizmet').insert({isletme_id:I.id,ad:x.ad,sure_dk:x.sure_dk,fiyat:x.fiyat,aciklama:x.aciklama,sira:x.sira}); hata=hata||!!r.error; }
        for(const x of ks){ const r=x.id?await sb.from('rv_kaynak').update({ad:x.ad,sira:x.sira}).eq('id',x.id):await sb.from('rv_kaynak').insert({isletme_id:I.id,ad:x.ad,sira:x.sira}); hata=hata||!!r.error; }
        await yukle(); if(hata){ btn.disabled=false; ht.innerHTML='<div class="msg err">Bir kısmı kaydedilemedi. Sayfayı yenileyip kontrol et.</div>'; return; } toast('Kaydedildi'); ana(); };
    }

    if(!I) ilk(); else ana();
  }
  window.Randevu={render:render,SB:SB};
})();
