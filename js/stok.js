/* AI Pro — Stok: ürün/malzeme kartı, giriş (maliyetli), çıkış, mevcut stok, stok değeri, kritik uyarı */
(function(){
  const BIRIM=['adet','metre','kg','litre','paket','kutu','çift','top','düzine'];
  const NEDEN=['Satış','Üretimde kullanıldı','Fire / zayiat','Hediye / numune','Diğer'];
  const pad=n=>String(n).padStart(2,'0');
  const bugun=()=>{ const d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
  const gunOnce=n=>{ const d=new Date(); d.setDate(d.getDate()-n); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
  const tl=n=>Number(n||0).toLocaleString('tr-TR',{style:'currency',currency:'TRY'});
  const say=n=>(Math.round(Number(n||0)*1000)/1000).toLocaleString('tr-TR',{maximumFractionDigits:3});
  const gt=s=>{ const a=String(s).slice(0,10).split('-'); return a[2]+'.'+a[1]+'.'+a[0]; };
  const ondalik=v=>{ const n=parseFloat(String(v).replace(',','.')); return isFinite(n)?n:NaN; };
  let DEMO=null;
  const kucult=(file)=>new Promise((res,rej)=>{ if(!file) return res(null); const fr=new FileReader(); fr.onerror=()=>rej(); fr.onload=()=>{ const im=new Image(); im.onerror=()=>rej(); im.onload=()=>{ const m=480, k=Math.min(1,m/Math.max(im.width,im.height)); const c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); res(c.toDataURL('image/jpeg',0.72)); }; im.src=fr.result; }; fr.readAsDataURL(file); });
  const demo=()=>{ const u=[{id:'d1',kod:'KMS-001',ad:'Saten kumaş',birim:'metre',kategori:'Kumaş',kritik:20},{id:'d2',kod:'KMS-002',ad:'Tül',birim:'metre',kategori:'Kumaş',kritik:30},{id:'d3',ad:'Boncuk',birim:'paket',kategori:'Süs malzemesi',kritik:10},{id:'d4',ad:'Gizli fermuar',birim:'adet',kategori:'Aksesuar',kritik:15}];
    const h=[['d1','giris',120,85,28,'Örnek Kumaş Ltd.'],['d1','cikis',45,null,20,'','Üretimde kullanıldı'],['d1','giris',60,92,6,'Örnek Kumaş Ltd.'],['d2','giris',80,40,25,'Tül Toptan'],['d2','cikis',55,null,9,'','Üretimde kullanıldı'],['d3','giris',30,65,22,'Süs Dünyası'],['d3','cikis',24,null,3,'','Satış'],['d4','giris',60,12.5,18,'Aksesuar Evi'],['d4','cikis',48,null,4,'','Üretimde kullanıldı']];
    return {u:u,h:h.map((x,i)=>({id:'dh'+i,urun_id:x[0],tur:x[1],miktar:x[2],birim_fiyat:x[3],tarih:gunOnce(x[4]),taraf:x[5]||null,neden:x[6]||null,aciklama:null,olusturma:gunOnce(x[4])+'T09:00:00'}))}; };

  async function render(root,c){
    const esc=c.esc, sb=c.sb, GUEST=!c.aktif;
    let U=[], H=[], arama='', sadeceKritik=false, hUrun='', hTur='', hDonem='30', sekme='durum';
    root.innerHTML='<div class="head"><h1>Stok</h1><p class="muted">Ürün ve malzemelerini kaydet, giriş ve çıkışlarını işle. Kaç tane kaldığını, kaça mal olduğunu ve stok değerini gör.</p></div><div id="stK"></div>';
    const K=root.querySelector('#stK');
    if(GUEST){ if(!DEMO) DEMO=demo(); U=DEMO.u; H=DEMO.h; }
    const yukle=async()=>{ if(GUEST) return true;
      const [u,h]=await Promise.all([sb.from('stok_urun').select('*').order('ad',{ascending:true}),sb.from('stok_hareket').select('*').order('tarih',{ascending:false}).limit(2000)]);
      if(u.error||h.error){ K.innerHTML='<div class="card"><p class="muted">Stok şu an açılamadı. Veritabanı kurulumu yapılmamış olabilir. Birazdan tekrar dene.</p></div>'; return false; }
      U=u.data||[]; H=h.data||[]; return true; };
    if(!await yukle()) return;

    const hesap=()=>{ const m={}; U.forEach(u=>{ m[u.id]={giris:0,cikis:0,tutar:0,sonG:null}; }); H.forEach(h=>{ const a=m[h.urun_id]; if(!a) return; const q=+h.miktar; if(h.tur==='giris'){ a.giris+=q; a.tutar+=q*(+h.birim_fiyat||0); if(!a.sonG||h.tarih>a.sonG) a.sonG=h.tarih; } else a.cikis+=q; });
      U.forEach(u=>{ const a=m[u.id]; a.mevcut=Math.round((a.giris-a.cikis)*1000)/1000; a.ort=a.giris?a.tutar/a.giris:0; a.deger=a.mevcut*a.ort; a.kritikMi=u.kritik!=null&&a.mevcut<=+u.kritik; }); return m; };

    function ana(){
      const M=hesap(), top=U.reduce((a,u)=>a+Math.max(0,M[u.id].deger),0), krit=U.filter(u=>M[u.id].kritikMi).length;
      K.innerHTML=(GUEST?'<div class="msg" style="margin:0 0 14px">'+(c.ban||'<b>Deneme modu.</b> Örnek bir atölye verisiyle gösteriyoruz. Yazdıkların bu sayfada geçici kalır. Kendi stokunu kalıcı kaydetmek için ücretsiz 7 gün üye ol.')+'</div>':'')
        +'<div class="rvTab" id="stT"><button type="button" data-g="gelir">Gelir gider</button><button type="button" class="on">Stok</button></div>'
        +'<div class="stOz"><div class="stKt"><b>'+U.length+'</b><span>Ürün ve malzeme</span></div><div class="stKt"><b>'+tl(top)+'</b><span>Toplam stok değeri</span></div><div class="stKt'+(krit?' k':'')+'"><b>'+krit+'</b><span>Kritik seviyede</span></div></div>'
        +'<div class="stEy"><button type="button" class="btn pri" data-e="giris">＋ Stok girişi</button><button type="button" class="btn" data-e="cikis">－ Stok çıkışı</button><button type="button" class="btn" data-e="urun">Yeni ürün</button><button type="button" class="btn" data-e="excel">Excel\'e indir</button></div>'
        +'<div class="rvTab" id="stS"><button type="button" data-s="durum" class="'+(sekme==='durum'?'on':'')+'">Stok durumu</button><button type="button" data-s="hareket" class="'+(sekme==='hareket'?'on':'')+'">Giriş ve çıkış kayıtları</button></div><div id="stG"></div>';
      K.querySelector('#stT').onclick=e=>{ const b=e.target.closest('[data-g]'); if(b) c.go(b.dataset.g); };
      K.querySelector('#stS').onclick=e=>{ const b=e.target.closest('[data-s]'); if(b){ sekme=b.dataset.s; ana(); } };
      K.querySelector('.stEy').onclick=e=>{ const b=e.target.closest('[data-e]'); if(!b) return; if(b.dataset.e==='excel') return excel(); if(b.dataset.e==='urun') return formUrun(); formHareket(b.dataset.e); };
      sekme==='durum'?durum(M):hareket();
    }

    function durum(M){
      const G=K.querySelector('#stG'); let L=U.filter(u=>(!arama||(u.ad+' '+(u.kod||'')+' '+(u.kategori||'')).toLocaleLowerCase('tr').includes(arama.toLocaleLowerCase('tr')))&&(!sadeceKritik||M[u.id].kritikMi));
      let h='<div class="stAr"><input id="stA" type="search" placeholder="Ürün ara" value="'+esc(arama)+'" aria-label="Ürün ara"><label class="rvCk"><input type="checkbox" id="stKr"'+(sadeceKritik?' checked':'')+'> Yalnızca kritik olanlar</label></div>';
      if(!U.length) h+='<div class="card"><b>Henüz ürün yok</b><p class="muted">"Yeni ürün" düğmesiyle ilk ürününü ekle. İlk stok miktarını da aynı yerde girebilirsin.</p></div>';
      else h+='<div class="card"><div class="geTb"><table class="tbl"><thead><tr><th>Ürün</th><th>Kategori</th><th>Mevcut</th><th>Ort. maliyet</th><th>Stok değeri</th><th>Son giriş</th><th></th></tr></thead><tbody>'+(L.length?L.map(u=>{ const a=M[u.id]; return '<tr data-id="'+u.id+'"><td data-l="Ürün">'+(u.foto?'<img class="stFt" src="'+esc(u.foto)+'" alt=""> ':'')+'<b>'+esc(u.ad)+'</b>'+(u.kod?' <span class="muted small">'+esc(u.kod)+'</span>':'')+(a.mevcut<=0?' <span class="pill bad">Tükendi</span>':a.kritikMi?' <span class="pill warn">Kritik</span>':'')+'</td><td data-l="Kategori">'+esc(u.kategori||'–')+'</td><td data-l="Mevcut"><b>'+say(a.mevcut)+'</b> '+esc(u.birim)+(u.kritik!=null?'<br><span class="muted small">Kritik: '+say(u.kritik)+'</span>':'')+'</td><td data-l="Ort. maliyet">'+(a.giris?tl(a.ort)+' / '+esc(u.birim):'–')+'</td><td data-l="Stok değeri">'+tl(Math.max(0,a.deger))+'</td><td data-l="Son giriş">'+(a.sonG?gt(a.sonG):'–')+'</td><td class="stBt"><button class="btn sm" data-a="giris">Giriş</button> <button class="btn sm" data-a="cikis">Çıkış</button> <button class="btn sm" data-a="gec">Geçmiş</button> <button class="btn sm" data-a="duz">Düzenle</button> <button class="btn sm bad" data-a="sil">Sil</button></td></tr>'; }).join(''):'<tr><td colspan="7" class="muted">Aramana uyan ürün yok.</td></tr>')+'</tbody></table></div><p class="muted small" style="margin:10px 0 0">Ortalama maliyet, bugüne kadar yaptığın girişlerin miktara göre ortalamasıdır. Stok değeri = mevcut miktar × ortalama maliyet.</p></div>';
      G.innerHTML=h;
      const ai=G.querySelector('#stA'); if(ai){ ai.oninput=()=>{ arama=ai.value; const p=ai.selectionStart; durum(M); const y=K.querySelector('#stA'); y.focus(); try{ y.setSelectionRange(p,p); }catch(_){} }; G.querySelector('#stKr').onchange=e=>{ sadeceKritik=e.target.checked; durum(M); }; }
      G.onclick=async e=>{ const b=e.target.closest('[data-a]'); if(!b) return; const id=b.closest('[data-id]').dataset.id;
        if(b.dataset.a==='giris'||b.dataset.a==='cikis') return formHareket(b.dataset.a,id);
        if(b.dataset.a==='gec'){ hUrun=id; hTur=''; hDonem='tum'; sekme='hareket'; return ana(); }
        if(b.dataset.a==='duz') return formDuzenle(id);
        if(b.dataset.a==='sil'){ const u=U.find(x=>x.id===id); if(!confirm('"'+u.ad+'" ve tüm giriş-çıkış kayıtları silinsin mi?')) return; await sil('urun',id); } };
    }

    function hareket(){
      const G=K.querySelector('#stG'), UM={}; U.forEach(u=>UM[u.id]=u);
      const bas=hDonem==='tum'?'0000-00-00':gunOnce(+hDonem);
      const L=H.filter(h=>UM[h.urun_id]&&(!hUrun||h.urun_id===hUrun)&&(!hTur||h.tur===hTur)&&String(h.tarih).slice(0,10)>=bas).sort((a,b)=>String(b.tarih).localeCompare(String(a.tarih))||String(b.olusturma).localeCompare(String(a.olusturma)));
      const gT=L.filter(h=>h.tur==='giris').reduce((a,h)=>a+h.miktar*(h.birim_fiyat||0),0);
      G.innerHTML='<div class="stAr"><select id="fU" aria-label="Ürün"><option value="">Tüm ürünler</option>'+U.map(u=>'<option value="'+u.id+'"'+(hUrun===u.id?' selected':'')+'>'+esc(u.ad)+'</option>').join('')+'</select><select id="fT" aria-label="Tür"><option value="">Giriş ve çıkış</option><option value="giris"'+(hTur==='giris'?' selected':'')+'>Yalnızca giriş</option><option value="cikis"'+(hTur==='cikis'?' selected':'')+'>Yalnızca çıkış</option></select><select id="fD" aria-label="Dönem">'+[['7','Son 7 gün'],['30','Son 30 gün'],['90','Son 90 gün'],['365','Son 1 yıl'],['tum','Tümü']].map(x=>'<option value="'+x[0]+'"'+(hDonem===x[0]?' selected':'')+'>'+x[1]+'</option>').join('')+'</select></div>'
        +'<div class="card"><div class="geTb"><table class="tbl"><thead><tr><th>Tarih</th><th>Ürün</th><th>Tür</th><th>Miktar</th><th>Birim fiyat</th><th>Tutar</th><th>Kimden / neden</th><th></th></tr></thead><tbody>'+(L.length?L.slice(0,300).map(h=>{ const u=UM[h.urun_id], gi=h.tur==='giris'; return '<tr data-id="'+h.id+'"><td data-l="Tarih">'+gt(h.tarih)+'</td><td data-l="Ürün">'+esc(u.ad)+'</td><td data-l="Tür"><span class="pill '+(gi?'good':'bad')+'">'+(gi?'Giriş':'Çıkış')+'</span></td><td data-l="Miktar" class="'+(gi?'geIn':'geOut')+'">'+(gi?'+ ':'− ')+say(h.miktar)+' '+esc(u.birim)+'</td><td data-l="Birim fiyat">'+(gi&&h.birim_fiyat!=null?tl(h.birim_fiyat):'–')+'</td><td data-l="Tutar">'+(gi&&h.birim_fiyat!=null?tl(h.miktar*h.birim_fiyat):'–')+'</td><td data-l="Kimden / neden">'+esc((gi?h.taraf:h.neden)||'')+(h.aciklama?'<br><span class="muted small">'+esc(h.aciklama)+'</span>':'')+'</td><td><button class="btn sm bad" data-a="sil">Sil</button></td></tr>'; }).join(''):'<tr><td colspan="8" class="muted">Bu seçimde kayıt yok.</td></tr>')+'</tbody></table></div>'+(L.length?'<p class="muted small" style="margin:10px 0 0">Seçilen kayıtlarda toplam giriş tutarı: <b>'+tl(gT)+'</b></p>':'')+'</div>';
      G.querySelector('#fU').onchange=e=>{ hUrun=e.target.value; hareket(); }; G.querySelector('#fT').onchange=e=>{ hTur=e.target.value; hareket(); }; G.querySelector('#fD').onchange=e=>{ hDonem=e.target.value; hareket(); };
      G.onclick=async e=>{ const b=e.target.closest('[data-a=sil]'); if(!b) return; const id=b.closest('[data-id]').dataset.id; const h=H.find(x=>x.id===id); if(h.tur==='giris'){ const M=hesap(); if(M[h.urun_id]&&M[h.urun_id].mevcut-h.miktar<0){ toast('Bu girişi silersen stok eksiye düşer. Önce ilgili çıkışı sil.'); return; } } if(!confirm('Bu kayıt silinsin mi?')) return; await sil('hareket',id); };
    }

    async function sil(tur,id){
      if(GUEST){ if(tur==='urun'){ DEMO.u=U=U.filter(x=>x.id!==id); DEMO.h=H=H.filter(x=>x.urun_id!==id); } else { DEMO.h=H=H.filter(x=>x.id!==id); } toast('Silindi'); ana(); return; }
      const r=await sb.from(tur==='urun'?'stok_urun':'stok_hareket').delete().eq('id',id); if(r.error){ toast('Silinemedi'); return; } await yukle(); toast('Silindi'); ana(); }

    const modal=(baslik,govde,hazir)=>{ const o=document.createElement('div'); o.className='stO'; o.innerHTML='<div class="stM" role="dialog" aria-modal="true" aria-label="'+esc(baslik)+'"><div class="stMu"><h2>'+esc(baslik)+'</h2><button type="button" class="ajX" aria-label="Kapat">&times;</button></div>'+govde+'</div>'; document.body.appendChild(o);
      const kapat=()=>{ o.remove(); document.removeEventListener('keydown',tus); }, tus=e=>{ if(e.key==='Escape') kapat(); }; document.addEventListener('keydown',tus);
      o.onclick=e=>{ if(e.target===o||e.target.closest('.stMu .ajX')) kapat(); }; hazir(o,kapat); const f=o.querySelector('input,select'); if(f) f.focus(); return kapat; };

    function formDuzenle(id){
      const u=U.find(x=>x.id===id); if(!u) return;
      modal('Ürünü düzenle','<form class="rvF" novalidate><label>Ürün adı<input id="dA" maxlength="100" value="'+esc(u.ad)+'"></label><div class="stIk"><label>Ürün kodu <span class="muted small">(isteğe bağlı)</span><input id="dK" maxlength="40" value="'+esc(u.kod||'')+'"></label><label>Kategori <span class="muted small">(isteğe bağlı)</span><input id="dC" maxlength="60" value="'+esc(u.kategori||'')+'"></label></div>'+(u.foto?'<div><img class="stFt big" src="'+esc(u.foto)+'" alt=""> <label class="rvCk"><input type="checkbox" id="dSil"> Fotoğrafı kaldır</label></div>':'')+'<label>'+(u.foto?'Yeni fotoğraf':'Fotoğraf')+' <span class="muted small">(isteğe bağlı)</span><input id="dF" type="file" accept="image/*"></label><div id="dH"></div><button class="btn pri" type="submit">Kaydet</button></form>',(o,kapat)=>{
        o.querySelector('form').onsubmit=async e=>{ e.preventDefault(); const ht=o.querySelector('#dH'), v=i=>o.querySelector(i).value.trim(); const ad=v('#dA'), kd=v('#dK')||null;
          if(!ad){ ht.innerHTML='<div class="msg err">Ürün adını yaz.</div>'; return; }
          if(U.some(x=>x.id!==id&&(x.ad.toLocaleLowerCase('tr')===ad.toLocaleLowerCase('tr')||(kd&&(x.kod||'').toLocaleLowerCase('tr')===kd.toLocaleLowerCase('tr'))))){ ht.innerHTML='<div class="msg err">Bu ad ya da kod başka üründe var.</div>'; return; }
          let ft=u.foto||null; const sl=o.querySelector('#dSil'); if(sl&&sl.checked) ft=null;
          try{ const y=await kucult(o.querySelector('#dF').files[0]); if(y) ft=y; }catch(_){ ht.innerHTML='<div class="msg err">Fotoğraf okunamadı. Başka bir fotoğraf dene.</div>'; return; }
          const g={ad:ad,kod:kd,kategori:v('#dC')||null,foto:ft}; const btn=e.target.querySelector('.pri'); btn.disabled=true;
          if(GUEST){ Object.assign(u,g); kapat(); toast('Kaydedildi'); ana(); return; }
          const r=await sb.from('stok_urun').update(g).eq('id',id); if(r.error){ btn.disabled=false; ht.innerHTML='<div class="msg err">Kaydedilemedi. Birazdan tekrar dene.</div>'; return; }
          await yukle(); kapat(); toast('Kaydedildi'); ana(); }; }); }

    function formUrun(){
      const kat=[...new Set(U.map(u=>u.kategori).filter(Boolean))];
      modal('Yeni ürün / malzeme','<form class="rvF" novalidate><label>Ürün adı<input id="nA" maxlength="100" required placeholder="Örn. Saten kumaş"></label><div class="stIk"><label>Ürün kodu <span class="muted small">(isteğe bağlı)</span><input id="nKd" maxlength="40" placeholder="Örn. KMS-001"></label><label>Fotoğraf <span class="muted small">(isteğe bağlı)</span><input id="nFt" type="file" accept="image/*"></label></div><div class="stIk"><label>Birim<select id="nB">'+BIRIM.map(b=>'<option>'+b+'</option>').join('')+'</select></label><label>Kategori <span class="muted small">(isteğe bağlı)</span><input id="nK" maxlength="60" list="nKl" placeholder="Örn. Kumaş"><datalist id="nKl">'+kat.map(k=>'<option value="'+esc(k)+'">').join('')+'</datalist></label></div><label>Kritik seviye <span class="muted small">(bu miktara inince uyarı çıkar, isteğe bağlı)</span><input id="nC" type="text" inputmode="decimal" placeholder="Örn. 20"></label><h3 class="stH">İlk stok <span class="muted small">(şimdi elinde varsa)</span></h3><div class="stIk"><label>Miktar<input id="nM" type="text" inputmode="decimal" placeholder="0"></label><label>Birim maliyet (₺)<input id="nF" type="text" inputmode="decimal" placeholder="0,00"></label></div><div id="nH"></div><button class="btn pri" type="submit">Ürünü kaydet</button></form>',(o,kapat)=>{
        o.querySelector('form').onsubmit=async e=>{ e.preventDefault(); const ht=o.querySelector('#nH'), v=i=>o.querySelector(i).value.trim(); const ad=v('#nA'); if(!ad){ ht.innerHTML='<div class="msg err">Ürün adını yaz.</div>'; return; }
          const kr=v('#nC')?ondalik(v('#nC')):null, mk=v('#nM')?ondalik(v('#nM')):0, fy=v('#nF')?ondalik(v('#nF')):null;
          if((kr!==null&&(isNaN(kr)||kr<0))||isNaN(mk)||mk<0||(fy!==null&&(isNaN(fy)||fy<0))){ ht.innerHTML='<div class="msg err">Sayıları kontrol et. Örnek: 12,5</div>'; return; }
          if(U.some(u=>u.ad.toLocaleLowerCase('tr')===ad.toLocaleLowerCase('tr'))){ ht.innerHTML='<div class="msg err">Bu isimde bir ürün zaten var.</div>'; return; }
          const kd=v('#nKd')||null; if(kd&&U.some(u=>(u.kod||'').toLocaleLowerCase('tr')===kd.toLocaleLowerCase('tr'))){ ht.innerHTML='<div class="msg err">Bu ürün kodu başka üründe var.</div>'; return; } let ft=null; try{ ft=await kucult(o.querySelector('#nFt').files[0]); }catch(_){ ht.innerHTML='<div class="msg err">Fotoğraf okunamadı. Başka bir fotoğraf dene.</div>'; return; } const urun={ad:ad,birim:v('#nB'),kategori:v('#nK')||null,kritik:kr,kod:kd,foto:ft}; const btn=e.target.querySelector('.pri'); btn.disabled=true;
          if(GUEST){ urun.id='d'+Date.now(); DEMO.u.push(urun); U=DEMO.u; if(mk>0) DEMO.h.push({id:'dh'+Date.now(),urun_id:urun.id,tur:'giris',miktar:mk,birim_fiyat:fy,tarih:bugun(),taraf:null,neden:null,aciklama:'İlk stok',olusturma:new Date().toISOString()}); H=DEMO.h; kapat(); toast('Ürün eklendi'); ana(); return; }
          const r=await sb.from('stok_urun').insert(urun).select().single(); if(r.error||!r.data){ btn.disabled=false; ht.innerHTML='<div class="msg err">Kaydedilemedi. Birazdan tekrar dene.</div>'; return; }
          if(mk>0){ const q=await sb.from('stok_hareket').insert({urun_id:r.data.id,tur:'giris',miktar:mk,birim_fiyat:fy,tarih:bugun(),aciklama:'İlk stok'}); if(q.error) toast('Ürün eklendi ama ilk stok kaydedilemedi'); }
          await yukle(); kapat(); toast('Ürün eklendi'); ana(); }; }); }

    function formHareket(tur,urunId){
      if(!U.length){ toast('Önce bir ürün ekle'); return formUrun(); }
      const M=hesap(), gi=tur==='giris';
      modal(gi?'Stok girişi':'Stok çıkışı','<form class="rvF" novalidate><label>Ürün<select id="hU">'+U.map(u=>'<option value="'+u.id+'"'+(u.id===urunId?' selected':'')+'>'+esc(u.ad)+'</option>').join('')+'</select></label><p class="muted small" id="hMv" style="margin:-6px 0 12px"></p><div class="stIk"><label>Miktar<input id="hM" type="text" inputmode="decimal" placeholder="0" required></label><label>Tarih<input id="hT" type="date" value="'+bugun()+'" required></label></div>'
        +(gi?'<div class="stIk"><label>Birim maliyet (₺) <span class="muted small">(kaça aldın)</span><input id="hF" type="text" inputmode="decimal" placeholder="0,00"></label><label>Kimden aldın? <span class="muted small">(isteğe bağlı)</span><input id="hX" maxlength="120" placeholder="Firma ya da kişi"></label></div>':'<label>Neden çıktı?<select id="hN">'+NEDEN.map(n=>'<option>'+n+'</option>').join('')+'</select></label>')
        +'<label>Not <span class="muted small">(isteğe bağlı)</span><input id="hA" maxlength="200"></label><div id="hH"></div><button class="btn pri" type="submit">'+(gi?'Girişi kaydet':'Çıkışı kaydet')+'</button></form>',(o,kapat)=>{
        const sel=o.querySelector('#hU'), mv=()=>{ const u=U.find(x=>x.id===sel.value), a=M[sel.value]; mv.u=u; o.querySelector('#hMv').textContent='Şu an stokta: '+say(a.mevcut)+' '+u.birim+(a.giris?' · Ortalama maliyet: '+tl(a.ort):''); }; sel.onchange=mv; mv();
        o.querySelector('form').onsubmit=async e=>{ e.preventDefault(); const ht=o.querySelector('#hH'), q=i=>o.querySelector(i), v=i=>q(i).value.trim(); const mk=ondalik(v('#hM')), fy=gi&&v('#hF')?ondalik(v('#hF')):null; const mevcut=M[sel.value].mevcut;
          if(!(mk>0)){ ht.innerHTML='<div class="msg err">Miktarı yaz. Örnek: 12,5</div>'; return; } if(gi&&fy!==null&&(isNaN(fy)||fy<0)){ ht.innerHTML='<div class="msg err">Maliyeti kontrol et. Örnek: 85,50</div>'; return; } if(!v('#hT')){ ht.innerHTML='<div class="msg err">Tarihi seç.</div>'; return; }
          if(!gi&&mk>mevcut){ ht.innerHTML='<div class="msg err">Stokta yalnızca '+say(mevcut)+' '+esc(mv.u.birim)+' var. Daha fazla çıkış yapamazsın.</div>'; return; }
          const kayit={urun_id:sel.value,tur:tur,miktar:mk,birim_fiyat:gi?fy:null,tarih:v('#hT'),taraf:gi?(v('#hX')||null):null,neden:gi?null:q('#hN').value,aciklama:v('#hA')||null}; const btn=e.target.querySelector('.pri'); btn.disabled=true;
          if(GUEST){ kayit.id='dh'+Date.now(); kayit.olusturma=new Date().toISOString(); DEMO.h.unshift(kayit); H=DEMO.h; kapat(); toast('Kaydedildi'); ana(); return; }
          const r=await sb.from('stok_hareket').insert(kayit); if(r.error){ btn.disabled=false; ht.innerHTML='<div class="msg err">'+(/stok_yetersiz/.test(r.error.message||'')?'Stok yetersiz. Sayfayı yenileyip tekrar dene.':'Kaydedilemedi. Birazdan tekrar dene.')+'</div>'; return; }
          await yukle(); kapat(); toast('Kaydedildi'); ana(); }; }); }

    function excel(){
      if(GUEST){ toast('Excel\'e indirmek için ücretsiz 7 gün üye ol'); return; }
      const M=hesap(), UM={}; U.forEach(u=>{ UM[u.id]=u; }); const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"'; const n=x=>String(Math.round(x*100)/100).replace('.',',');
      const r1=[['Ürün','Ürün kodu','Kategori','Birim','Mevcut','Ortalama maliyet (TL)','Stok değeri (TL)','Kritik seviye']].concat(U.map(u=>[u.ad,u.kod||'',u.kategori||'',u.birim,String(M[u.id].mevcut).replace('.',','),n(M[u.id].ort),n(Math.max(0,M[u.id].deger)),u.kritik==null?'':String(u.kritik).replace('.',',')]));
      const r2=[['Tarih','Ürün','Tür','Miktar','Birim fiyat (TL)','Tutar (TL)','Kimden / neden','Not']].concat(H.filter(h=>UM[h.urun_id]).map(h=>[h.tarih,UM[h.urun_id].ad,h.tur==='giris'?'Giriş':'Çıkış',String(h.miktar).replace('.',','),h.birim_fiyat==null?'':n(+h.birim_fiyat),h.birim_fiyat==null?'':n(h.miktar*h.birim_fiyat),(h.tur==='giris'?h.taraf:h.neden)||'',h.aciklama||'']));
      const csv='﻿'+r1.map(r=>r.map(q).join(';')).join('\r\n')+'\r\n\r\n'+r2.map(r=>r.map(q).join(';')).join('\r\n');
      const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})); a.download='stok-'+bugun()+'.csv'; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },500); }

    ana();
  }
  window.Stok={render:render};
})();
