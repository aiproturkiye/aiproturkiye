/* AI Pro — İş ajandası: iş ekleme, tekrar, ekranda hatırlatma ("yaptın mı?") */
(function(){
  const TUR={ofis:'Ofis işi',sosyal:'Sosyal medya',diger:'Diğer'};
  const HIZLI={ofis:['Müşteriyi ara','Fatura / ödeme kontrolü','Teklif hazırla','Toplantı','Sipariş takibi'],sosyal:['Instagram paylaşımı','Hikaye paylaş','Reklam kontrolü','Yorum ve mesajlara cevap ver','Video çek'],diger:[]};
  const TEK={yok:'Tekrar yok',gunluk:'Her gün',haftaici:'Hafta içi her gün',haftalik:'Her hafta',aylik:'Her ay'};
  const pad=n=>String(n).padStart(2,'0');
  const gun=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const bugun=()=>gun(new Date());
  const simdi=()=>{ const d=new Date(); return pad(d.getHours())+':'+pad(d.getMinutes()); };
  const dt=s=>{ const [y,m,d]=String(s).slice(0,10).split('-').map(Number); return new Date(y,m-1,d); };
  const ekle=(s,n)=>{ const d=dt(s); d.setDate(d.getDate()+n); return gun(d); };
  const AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'], GN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
  const tstr=s=>{ const t=bugun(); if(s===t) return 'Bugün'; if(s===ekle(t,1)) return 'Yarın'; if(s===ekle(t,-1)) return 'Dün'; const d=dt(s); return d.getDate()+' '+AY[d.getMonth()]+' '+GN[d.getDay()]; };
  function sonraki(r){ const t=bugun(); let s=String(r.tarih).slice(0,10); const adim=()=>{ if(r.tekrar==='gunluk') s=ekle(s,1); else if(r.tekrar==='haftaici'){ s=ekle(s,1); while([0,6].includes(dt(s).getDay())) s=ekle(s,1); } else if(r.tekrar==='haftalik') s=ekle(s,7); else if(r.tekrar==='aylik'){ const d=dt(s); d.setMonth(d.getMonth()+1); s=gun(d); } else s=ekle(s,1); };
    do{ adim(); }while(s<=t); return s; }
  const vadeli=(r,t,n)=>{ const g=String(r.tarih).slice(0,10); return g<t||(g===t&&(!r.saat||String(r.saat).slice(0,5)<=n)); };
  async function liste(c){ const {data,error}=await c.sb.from('ajanda_isleri').select('*').order('tarih',{ascending:true}); if(error) return {error}; return {rows:data||[]}; }
  async function tamam(c,r){ const simdiZ=new Date().toISOString(); if(r.tekrar&&r.tekrar!=='yok') return c.sb.from('ajanda_isleri').update({tarih:sonraki(r),yapildi_zaman:simdiZ}).eq('id',r.id); return c.sb.from('ajanda_isleri').update({durum:'yapildi',yapildi_zaman:simdiZ}).eq('id',r.id); }
  const yarina=(c,r)=>c.sb.from('ajanda_isleri').update({tarih:ekle(bugun(),1)}).eq('id',r.id);
  const degisti=()=>{ try{ window.dispatchEvent(new Event('ajanda-degisti')); }catch(_){} };

  /* ---------------- sayfa ---------------- */
  async function render(root,c){
    const esc=c.esc; let tur='ofis', rows=[], filtre=null;
    root.innerHTML='<div class="head"><h1>İş ajandası</h1><p class="muted">Ofis ve sosyal medya işlerini yaz. Vakti gelince panelde sana "yaptın mı?" diye sorar, yapmadıysan tekrar hatırlatır.</p></div>'
      +'<div class="ajSum" id="ajSum"></div><div class="ajHafta" id="ajHf"></div>'
      +'<div class="card ajForm"><h2>Yeni iş ekle</h2><form id="ajF"><div class="ajTur" id="ajTur">'+Object.keys(TUR).map(k=>'<button type="button" data-t="'+k+'" class="'+(k===tur?'on':'')+'">'+TUR[k]+'</button>').join('')+'</div>'
      +'<div class="ajHz" id="ajHz"></div>'
      +'<input id="ajB" placeholder="Ne yapılacak? Örn. Instagram paylaşımı" maxlength="120" required>'
      +'<div class="ajSat"><label>Gün<input type="date" id="ajT" value="'+bugun()+'" required></label><label>Saat (isteğe bağlı)<input type="time" id="ajS"></label><label>Tekrar<select id="ajR">'+Object.keys(TEK).map(k=>'<option value="'+k+'">'+TEK[k]+'</option>').join('')+'</select></label></div>'
      +'<input id="ajN" placeholder="Not (isteğe bağlı)" maxlength="300"><button class="btn pri" type="submit">Ajandaya ekle</button></form></div>'
      +'<div id="ajL"></div>';
    const hz=()=>{ root.querySelector('#ajHz').innerHTML=(HIZLI[tur]||[]).map(x=>'<button type="button" data-h="'+esc(x)+'">'+esc(x)+'</button>').join(''); };
    hz();
    const yukle=async()=>{ const r=await liste(c); const L=root.querySelector('#ajL'); if(r.error){ L.innerHTML='<div class="card"><p class="muted">Ajanda şu an açılamadı. Birazdan tekrar dene.</p></div>'; return; } rows=r.rows; ciz(); };
    const ciz=()=>{ const t=bugun(), n=simdi(); const hepsi=rows.filter(r=>r.durum!=='yapildi'); const bek=hepsi.filter(r=>!filtre||String(r.tarih).slice(0,10)===filtre||(filtre===t&&String(r.tarih).slice(0,10)<t)).sort((a,b)=>(String(a.tarih)+(a.saat||'')).localeCompare(String(b.tarih)+(b.saat||'')));
      const gec=bek.filter(r=>String(r.tarih).slice(0,10)<t), bug=bek.filter(r=>String(r.tarih).slice(0,10)===t), yak=bek.filter(r=>String(r.tarih).slice(0,10)>t);
      const yap=rows.filter(r=>r.durum==='yapildi').sort((a,b)=>String(b.yapildi_zaman||'').localeCompare(String(a.yapildi_zaman||''))).slice(0,8);
      { const d0=dt(t), mon=ekle(t,-((d0.getDay()+6)%7)); let hf=''; for(let i=0;i<7;i++){ const g=ekle(mon,i), dd=dt(g), sy=hepsi.filter(r=>String(r.tarih).slice(0,10)===g||(g===t&&String(r.tarih).slice(0,10)<t)).length; hf+='<button class="ajGn'+(g===t?' bugun':'')+(filtre===g?' on':'')+'" data-g="'+g+'"><small>'+GN[dd.getDay()]+'</small><b>'+dd.getDate()+'</b><i class="'+(sy?'var':'')+'">'+(sy||'')+'</i></button>'; }
        root.querySelector('#ajHf').innerHTML='<div class="ajGnl">'+hf+'</div>'+(filtre?'<button class="ajTum" data-g="">Tüm işleri göster</button>':''); }
      root.querySelector('#ajSum').innerHTML='<div class="ajK'+(gec.length?' kirmizi':'')+'"><b>'+gec.length+'</b><span>Geciken</span></div><div class="ajK"><b>'+bug.length+'</b><span>Bugün</span></div><div class="ajK"><b>'+yak.length+'</b><span>Yaklaşan</span></div>';
      const sat=r=>{ const gc=String(r.tarih).slice(0,10)<t; return '<li class="ajR'+(gc?' gec':'')+'" data-id="'+r.id+'"><button class="ajOk" data-a="ok" aria-label="Yaptım" title="">&#10003;</button><div class="ajM"><b>'+esc(r.baslik)+'</b><span class="muted small">'+(r.aciklama?esc(r.aciklama)+' · ':'')+tstr(String(r.tarih).slice(0,10))+(r.saat?' '+String(r.saat).slice(0,5):'')+(r.tekrar&&r.tekrar!=='yok'?' · '+TEK[r.tekrar]:'')+'</span></div><span class="ajP '+r.tur+'">'+(TUR[r.tur]||'')+'</span>'+(String(r.tarih).slice(0,10)<=t?'<button class="btn sm" data-a="yarin">Yarına</button>':'')+'<button class="ajX" data-a="sil" aria-label="Sil">&times;</button></li>'; };
      const blok=(b,h,L)=>L.length?'<div class="card ajBlk"><h3>'+h+'</h3><ul class="ajUl">'+L.map(sat).join('')+'</ul></div>':'';
      let h=blok(0,'Geciken işler',gec)+blok(0,'Bugün',bug)+blok(0,'Yaklaşan',yak);
      if(!bek.length) h+='<div class="card ajBos"><b>'+(filtre?'Bu güne iş yazılmamış':'Bekleyen iş yok')+'</b><span class="muted">'+(filtre?'Üstteki formdan bu güne bir iş ekleyebilirsin.':'Yukarıdan ilk işini ekle, vakti gelince sana hatırlatırım.')+'</span></div>';
      if(yap.length) h+='<div class="card ajBlk"><h3>Yapılanlar</h3><ul class="ajUl yapildi">'+yap.map(r=>'<li class="ajR"><span class="ajTik">&#10003;</span><div class="ajM"><b>'+esc(r.baslik)+'</b></div><button class="ajX" data-a="sil" data-id="'+r.id+'" aria-label="Sil">&times;</button></li>').join('')+'</ul></div>';
      root.querySelector('#ajL').innerHTML=h; };
    root.querySelector('#ajHf').onclick=e=>{ const b=e.target.closest('[data-g]'); if(!b) return; filtre=b.dataset.g&&b.dataset.g!==filtre?b.dataset.g:null; ciz(); };
    root.querySelector('#ajTur').onclick=e=>{ const b=e.target.closest('[data-t]'); if(!b) return; tur=b.dataset.t; root.querySelectorAll('#ajTur button').forEach(x=>x.classList.toggle('on',x===b)); hz(); };
    root.querySelector('#ajHz').onclick=e=>{ const b=e.target.closest('[data-h]'); if(!b) return; const i=root.querySelector('#ajB'); i.value=b.dataset.h; i.focus(); };
    root.querySelector('#ajF').onsubmit=async e=>{ e.preventDefault(); const ba=root.querySelector('#ajB').value.trim(); if(!ba) return;
      const {error}=await c.sb.from('ajanda_isleri').insert({baslik:ba,aciklama:root.querySelector('#ajN').value.trim()||null,tur:tur,tarih:root.querySelector('#ajT').value,saat:root.querySelector('#ajS').value||null,tekrar:root.querySelector('#ajR').value,durum:'bekliyor'});
      if(error){ c.toast(c.hata?c.hata(error):'Kaydedilemedi'); return; }
      root.querySelector('#ajB').value=''; root.querySelector('#ajN').value=''; root.querySelector('#ajS').value=''; root.querySelector('#ajR').value='yok'; c.toast('Ajandaya eklendi'); degisti(); yukle(); };
    root.querySelector('#ajL').onclick=async e=>{ const b=e.target.closest('[data-a]'); if(!b) return; const li=b.closest('li'); const id=li&&(li.dataset.id||b.dataset.id); const r=rows.find(x=>String(x.id)===String(id)); if(!r) return; const a=b.dataset.a;
      if(a==='ok'){ await tamam(c,r); c.toast('Tamam, işaretlendi ✓'); } else if(a==='yarin'){ await yarina(c,r); c.toast('Yarına ertelendi'); } else if(a==='sil'){ if(!confirm('Bu iş silinsin mi?')) return; await c.sb.from('ajanda_isleri').delete().eq('id',r.id); }
      degisti(); yukle(); };
    yukle();
  }

  /* ---------------- ekranda hatırlatma ---------------- */
  let C=null, kutu=null, sus={}, cache=[], cacheZ=0, zamanlayici=null, kapali=false;
  async function veri(zorla){ if(!C) return []; if(!zorla&&Date.now()-cacheZ<4*60000) return cache; const r=await liste(C); if(r.error){ kapali=true; return []; } cache=r.rows; cacheZ=Date.now(); return cache; }
  function kapat(){ if(kutu){ kutu.remove(); kutu=null; } }
  async function kontrol(zorla){ if(!C||kapali) return; const rows=(await veri(zorla)).filter(r=>r.durum!=='yapildi'); const t=bugun(), n=simdi(), ms=Date.now();
    const due=rows.filter(r=>vadeli(r,t,n)&&!(sus[r.id]&&sus[r.id]>ms));
    if(!due.length||document.querySelector('.ajForm')){ kapat(); return; } due.sort((a,b)=>(String(a.tarih)+(a.saat||'')).localeCompare(String(b.tarih)+(b.saat||'')));
    if(!kutu){ kutu=document.createElement('div'); kutu.className='ajHt'; kutu.setAttribute('role','alert'); document.body.appendChild(kutu);
      kutu.onclick=async e=>{ const b=e.target.closest('[data-q]'); if(!b) return; const q=b.dataset.q, r=cache.find(x=>String(x.id)===String(b.dataset.id));
        if(q==='ok'&&r){ await tamam(C,r); C.toast('Tamam ✓'); degisti(); await kontrol(true); }
        else if(q==='yarin'&&r){ await yarina(C,r); degisti(); await kontrol(true); }
        else if(q==='sonra'){ (kutu._due||[]).forEach(x=>{ sus[x.id]=Date.now()+30*60000; }); kapat(); }
        else if(q==='git'){ kapat(); C.go&&C.go('ajanda'); } }; }
    kutu._due=due; const esc=C.esc, ilk=due.slice(0,3);
    kutu.innerHTML='<div class="ajHb"><b>İş ajandan</b><span>'+due.length+' iş seni bekliyor. Yaptın mı?</span></div>'+ilk.map(r=>'<div class="ajHr"><div><b>'+esc(r.baslik)+'</b><small>'+(TUR[r.tur]||'')+' · '+tstr(String(r.tarih).slice(0,10))+(r.saat?' '+String(r.saat).slice(0,5):'')+'</small></div><button class="btn sm pri" data-q="ok" data-id="'+r.id+'">Yaptım</button><button class="btn sm" data-q="yarin" data-id="'+r.id+'">Yarına</button></div>').join('')+(due.length>3?'<small class="ajMore">+ '+(due.length-3)+' iş daha</small>':'')+'<div class="ajHa"><button class="btn sm" data-q="sonra">30 dk sonra sor</button><button class="btn sm" data-q="git">Ajandayı aç</button></div>'; }
  function baslat(c){ C=c; kapali=false; clearInterval(zamanlayici); setTimeout(()=>kontrol(true),1500); zamanlayici=setInterval(()=>kontrol(false),60000);
    if(!window.__ajDin){ window.__ajDin=1; window.addEventListener('ajanda-degisti',()=>{ cacheZ=0; if(kutu) kontrol(true); }); } }
  window.Ajanda={render,baslat,kontrol,_s:()=>({sus})};
})();
