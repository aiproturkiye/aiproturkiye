/* AI Pro — Canlı sohbet: ziyaretçi kutusu (sağ alt, Sorbi karşılar) + yönetici gelen kutusu */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const saat=z=>{ const d=new Date(z); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
  const gunSaat=z=>{ const d=new Date(z), b=new Date(); const ayni=d.toDateString()===b.toDateString(); return ayni?saat(z):d.getDate()+'.'+(d.getMonth()+1)+' '+saat(z); };
  const dep=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(_){ return null; } };
  const HOS='Merhaba, ben Sorbi. Size yardımcı olmak için buradayım.';
  const HIZLI=['Programlar ve fiyatlar','Web sitesi istiyorum','Otomasyon','Randevu sistemi'];
  const HATA={cok_fazla:'Çok fazla mesaj gönderdiniz. Biraz sonra tekrar deneyin.'};

  /* ---------- ziyaretçi kutusu ---------- */
  function kutu(c){
    if(document.getElementById('csF')) return;
    const sb=c.sb; let token=dep('aipro_cs'); if(!token||token.length<20){ token=(self.crypto&&crypto.randomUUID?crypto.randomUUID().replace(/-/g,''):(Math.random().toString(36).slice(2)+Date.now().toString(36)+Math.random().toString(36).slice(2)))+'x'.repeat(4); dep('aipro_cs',token); }
    let son=0, acik=false, okunmayan=0, zm=null, ilkGonderim=!!dep('aipro_cs_var');
    const F=document.createElement('button'); F.type='button'; F.id='csF'; F.className='csF'; F.setAttribute('aria-label','7/24 bize yazın'); F.innerHTML='<img src="img/sorbi-yuz.jpg" alt="" width="40" height="40"><span><b>7/24 bize yazın</b><small>Sorbi karşılar</small></span><i class="csB" hidden></i>';
    const P=document.createElement('section'); P.id='csP'; P.className='csP'; P.hidden=true; P.setAttribute('role','dialog'); P.setAttribute('aria-label','Canlı sohbet');
    P.innerHTML='<header><img src="img/sorbi-yuz.jpg" alt="" width="40" height="40"><div><b>Sorbi</b><small>AI Pro Türkiye asistanı</small></div><button type="button" class="csX" aria-label="Kapat">&times;</button></header><div class="csL" id="csL" aria-live="polite"></div><form class="csG" id="csG"><div class="csK" id="csK"><input id="csAd" maxlength="80" placeholder="Adınız (isteğe bağlı)" autocomplete="name"><input id="csIl" maxlength="120" placeholder="Telefon veya e-posta (cevap için)" autocomplete="tel"></div><div class="csY"><textarea id="csM" rows="1" maxlength="1000" placeholder="Mesajınızı yazın…" aria-label="Mesaj"></textarea><button type="submit" aria-label="Gönder"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg></button></div><p class="csE" id="csE" hidden></p></form>';
    document.body.appendChild(F); document.body.appendChild(P);
    const L=P.querySelector('#csL'), M=P.querySelector('#csM'), E=P.querySelector('#csE');
    const bal=(kim,metin,z)=>{ const d=document.createElement('div'); d.className='csT '+(kim==='ziyaretci'?'ben':'o'); d.innerHTML='<span></span><small>'+(kim==='yonetici'?'Ekibimiz':kim==='sorbi'?'Sorbi':'')+(z&&kim!=='ziyaretci'?' · ':'')+(z?saat(z):'')+'</small>'; d.firstChild.textContent=metin; L.appendChild(d); L.scrollTop=L.scrollHeight; };
    L.innerHTML=''; bal('sorbi',HOS,null);
    const hz=document.createElement('div'); hz.className='csQ'; if(!ilkGonderim){ HIZLI.forEach(t=>{ const b=document.createElement('button'); b.type='button'; b.textContent=t; b.onclick=()=>{ M.value=t; P.querySelector('#csG').requestSubmit(); }; hz.appendChild(b); }); L.appendChild(hz); }
    if(ilkGonderim) P.querySelector('#csK').hidden=true;
    const rozet=()=>{ const b=F.querySelector('.csB'); b.hidden=!okunmayan; b.textContent=okunmayan>9?'9+':okunmayan; };
    const getir=async()=>{ if(!dep('aipro_cs_var')) return; try{ const r=await sb.rpc('cs_oku',{p_token:token,p_sonra:son}); if(r.error||!r.data) return; r.data.forEach(m=>{ if(m.id>son) son=m.id; if(!L.querySelector('[data-m="'+m.id+'"]')){ bal(m.kim,m.metin,m.zaman); L.lastChild.dataset.m=m.id; if(!acik&&m.kim!=='ziyaretci') okunmayan++; } }); rozet(); }catch(_){} };
    const zamanla=()=>{ clearTimeout(zm); if(document.hidden||!dep('aipro_cs_var')) { zm=setTimeout(zamanla,30000); return; } zm=setTimeout(async()=>{ await getir(); zamanla(); },acik?5000:30000); };
    const ac=a=>{ acik=a; P.hidden=!a; F.classList.toggle('csGiz',a); if(a){ okunmayan=0; rozet(); getir(); L.scrollTop=L.scrollHeight; setTimeout(()=>M.focus(),50); } zamanla(); };
    F.onclick=()=>ac(true); P.querySelector('.csX').onclick=()=>ac(false);
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&acik) ac(false); });
    M.addEventListener('input',()=>{ M.style.height='auto'; M.style.height=Math.min(M.scrollHeight,110)+'px'; });
    M.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); P.querySelector('#csG').requestSubmit(); } });
    P.querySelector('#csG').onsubmit=async e=>{ e.preventDefault(); const m=M.value.trim(); if(!m) return; const b=P.querySelector('.csY button'); b.disabled=true; E.hidden=true;
      const r=await sb.rpc('cs_gonder',{p_token:token,p_metin:m,p_ad:P.querySelector('#csAd').value.trim()||null,p_iletisim:P.querySelector('#csIl').value.trim()||null,p_sayfa:location.pathname.slice(0,120)});
      b.disabled=false; if(r.error){ const k=Object.keys(HATA).find(x=>String(r.error.message).includes(x)); E.textContent=HATA[k]||'Mesaj gönderilemedi. Birazdan tekrar deneyin.'; E.hidden=false; return; }
      M.value=''; M.style.height='auto'; hz.remove(); dep('aipro_cs_var','1'); P.querySelector('#csK').hidden=true; await getir(); zamanla(); };
    if(ilkGonderim){ getir().then(()=>{ if(son&&L.children.length>1){} }); zamanla(); }
  }

  /* ---------- yönetici gelen kutusu ---------- */
  async function admin(root,c){
    const sb=c.sb; let S=[], sec=null, zm=null;
    root.innerHTML='<div class="head"><h1>Canlı sohbet</h1><p class="muted">Sitedeki "7/24 bize yazın" kutusundan gelen mesajlar. Cevabın ziyaretçinin ekranına birkaç saniyede düşer.</p></div><div class="csA"><div class="csAL card" id="csAL"></div><div class="csAT card" id="csAT"><p class="muted">Soldan bir sohbet seç.</p></div></div>';
    const AL=root.querySelector('#csAL'), AT=root.querySelector('#csAT');
    const liste=async()=>{ const r=await sb.from('canli_sohbet').select('*').order('son_zaman',{ascending:false}).limit(100); if(r.error){ AL.innerHTML='<p class="muted">Sohbetler açılamadı. SQL kurulumu yapılmamış olabilir.</p>'; return false; } S=r.data||[]; ciz(); const top=S.reduce((a,x)=>a+(x.okunmadi||0),0); document.title=(top?'('+top+') ':'')+document.title.replace(/^\(\d+\)\s/,''); return true; };
    const ciz=()=>{ AL.innerHTML=S.length?S.map(x=>'<button type="button" class="csAs'+(x.id===sec?' on':'')+'" data-id="'+x.id+'"><b>'+esc(x.ad||'Ziyaretçi')+'</b>'+(x.okunmadi?'<i>'+x.okunmadi+'</i>':'')+'<span class="muted small">'+esc(x.iletisim||'İletişim bırakmadı')+'</span><span class="muted small">'+gunSaat(x.son_zaman)+'</span></button>').join(''):'<p class="muted">Henüz mesaj yok.</p>'; };
    const ac=async id=>{ sec=id; const s=S.find(x=>x.id===id); ciz(); const r=await sb.from('canli_mesaj').select('*').eq('sohbet_id',id).order('id',{ascending:true}); const M=r.data||[];
      AT.innerHTML='<div class="csAb"><b>'+esc(s.ad||'Ziyaretçi')+'</b><span class="muted small">'+esc(s.iletisim||'')+(s.sayfa?' · '+esc(s.sayfa):'')+'</span></div><div class="csAm" id="csAm">'+M.map(m=>'<div class="csT '+(m.kim==='ziyaretci'?'o':'ben')+'"><span>'+esc(m.metin)+'</span><small>'+(m.kim==='sorbi'?'Sorbi · ':m.kim==='yonetici'?'Sen · ':'')+gunSaat(m.zaman)+'</small></div>').join('')+'</div><form class="csAf" id="csAf"><textarea id="csAy" rows="2" maxlength="1000" placeholder="Cevabını yaz…" required></textarea><button class="btn pri" type="submit">Gönder</button></form>';
      const am=AT.querySelector('#csAm'); am.scrollTop=am.scrollHeight;
      if(s.okunmadi){ await sb.from('canli_sohbet').update({okunmadi:0}).eq('id',id); s.okunmadi=0; ciz(); }
      AT.querySelector('#csAf').onsubmit=async e=>{ e.preventDefault(); const t=AT.querySelector('#csAy'), v=t.value.trim(); if(!v) return; const b=e.target.querySelector('button'); b.disabled=true; const i=await sb.from('canli_mesaj').insert({sohbet_id:id,kim:'yonetici',metin:v}); b.disabled=false; if(i.error){ c.toast('Gönderilemedi'); return; } await sb.from('canli_sohbet').update({son_zaman:new Date().toISOString()}).eq('id',id); await ac(id); }; };
    AL.onclick=e=>{ const b=e.target.closest('[data-id]'); if(b) ac(b.dataset.id); };
    const dongu=async()=>{ if(!document.getElementById('csAL')) return; const eski=sec; if(!document.hidden&&await liste()&&eski){ const s=S.find(x=>x.id===eski); const f=AT.querySelector('#csAy'); if(s&&(s.okunmadi||0)>0&&!(f&&f.value)) await ac(eski); } zm=setTimeout(dongu,6000); };
    await liste(); zm=setTimeout(dongu,6000);
  }
  window.Sohbet={kutu:kutu,admin:admin};
})();
