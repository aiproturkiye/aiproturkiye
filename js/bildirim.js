/* AI Pro — Bildirim zili: yeni randevu, yeni çağrı talebi, okunmamış canlı sohbet (panel açıkken) */
(function(){
  const POLL=30000, LS='aipro_bl_ses';
  const sn=()=>{ try{ return localStorage.getItem(LS)!=='0'; }catch(_){ return true; } };
  const gecen=t=>{ const d=Math.max(0,Math.round((Date.now()-new Date(t).getTime())/60000)); if(d<1) return 'şimdi'; if(d<60) return d+' dk önce'; if(d<1440) return Math.floor(d/60)+' sa önce'; return Math.floor(d/1440)+' gün önce'; };
  const pad=n=>String(n).padStart(2,'0'); const bugun=()=>{ const d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
  const TUR={teklif:'Fiyat teklifi isteği',geri_arama:'Geri arama isteği',mesaj:'Yeni mesaj',randevu:'Randevu isteği'};
  let C=null, L=[], bilinen=null, acik=false, ses=null, baslik=document.title;

  async function cek(){
    const o=[];
    if(C.ADM){
      const r=await C.sb.from('canli_sohbet').select('id,ad,okunmadi,son_zaman').gt('okunmadi',0).order('son_zaman',{ascending:false}).limit(20);
      const pi=await C.sb.from('program_uyelik').select('id,program,istek_zaman').or('durum.eq.istek,odeme_bekliyor.eq.true').order('istek_zaman',{ascending:false}).limit(20);
      (pi.data||[]).forEach(x=>o.push({id:'p'+x.id,tur:'Program isteği',ad:'Yeni program isteği',alt:x.program,zaman:x.istek_zaman,git:'y_programlar'}));
      (r.data||[]).forEach(s=>o.push({id:'s'+s.id+'-'+s.okunmadi,tur:'Canlı sohbet',ad:(s.ad||'Ziyaretçi')+' yazdı',alt:s.okunmadi+' okunmamış mesaj',zaman:s.son_zaman,git:'y_sohbet'}));
    } else {
      const [a,b]=await Promise.all([
        C.sb.from('rv_randevu').select('id,ad,tarih,saat,hizmet_ad,olusturma').eq('durum','bekliyor').gte('tarih',bugun()).order('olusturma',{ascending:false}).limit(20),
        C.sb.from('cm_talep').select('id,tur,ad,mesaj,olusturma').eq('durum','yeni').in('tur',['teklif','geri_arama','mesaj','randevu']).order('olusturma',{ascending:false}).limit(20)]);
      (a.data||[]).forEach(r=>o.push({id:'r'+r.id,tur:'Yeni randevu',ad:r.ad+' randevu istedi',alt:String(r.tarih).slice(8,10)+'.'+String(r.tarih).slice(5,7)+' '+String(r.saat).slice(0,5)+(r.hizmet_ad?' · '+r.hizmet_ad:''),zaman:r.olusturma,git:'rvtakvim'}));
      (b.data||[]).forEach(t=>o.push({id:'t'+t.id,tur:'Çağrı Merkezi',ad:(TUR[t.tur]||'Yeni talep')+(t.ad?' · '+t.ad:''),alt:t.mesaj||'',zaman:t.olusturma,git:'cmpanel'}));
    }
    return o.sort((x,y)=>new Date(y.zaman)-new Date(x.zaman));
  }

  function bip(){ if(!sn()) return; try{ ses=ses||new (window.AudioContext||window.webkitAudioContext)(); const o=ses.createOscillator(), g=ses.createGain(); o.type='sine'; o.frequency.value=880; g.gain.value=.08; o.connect(g); g.connect(ses.destination); o.start(); o.stop(ses.currentTime+.18); }catch(_){} }

  function ciz(){
    document.querySelectorAll('.blB .blN').forEach(e=>{ e.textContent=L.length>9?'9+':String(L.length); e.hidden=!L.length; });
    document.title=(L.length?'('+L.length+') ':'')+baslik;
    if(acik) panel();
  }

  function panel(){
    let p=document.getElementById('blP'); if(!p){ p=document.createElement('div'); p.id='blP'; p.className='blP'; document.body.appendChild(p); }
    const izin=('Notification' in window)&&Notification.permission==='default';
    p.innerHTML='<div class="blU"><b>Bildirimler</b><button type="button" class="blX" aria-label="Kapat">&times;</button></div>'
      +(L.length?'<div class="blL">'+L.slice(0,12).map((x,i)=>'<button type="button" class="blI" data-i="'+i+'"><span class="blT">'+C.esc(x.tur)+' <em>'+gecen(x.zaman)+'</em></span><b>'+C.esc(x.ad)+'</b>'+(x.alt?'<span class="blA">'+C.esc(String(x.alt).slice(0,90))+'</span>':'')+'</button>').join('')+'</div>':'<p class="blB0">Şu an yeni bir şey yok. Yeni randevu, talep veya mesaj gelince burada görünür.</p>')
      +'<div class="blAl">'+(izin?'<button type="button" class="btn sm" data-a="izin">Telefon/tarayıcı bildirimi aç</button>':'')+'<label class="rvCk"><input type="checkbox" id="blS"'+(sn()?' checked':'')+'> Ses çal</label></div>'
      +'<p class="muted small" style="margin:8px 0 0">Bildirimler panel açıkken gelir. Sayfa kapalıyken gelmesi için e-posta veya WhatsApp bağlantısı ayrıca kurulur.</p>';
    p.onclick=async e=>{
      if(e.target.closest('.blX')) return kapat();
      const i=e.target.closest('[data-i]'); if(i){ const x=L[+i.dataset.i]; kapat(); C.go(x.git); return; }
      if(e.target.closest('[data-a=izin]')){ try{ await Notification.requestPermission(); }catch(_){} panel(); }
    };
    const s=p.querySelector('#blS'); if(s) s.onchange=()=>{ try{ localStorage.setItem(LS,s.checked?'1':'0'); }catch(_){} };
  }
  function ac(){ acik=true; panel(); setTimeout(()=>document.addEventListener('click',dis),0); }
  function kapat(){ acik=false; const p=document.getElementById('blP'); if(p) p.remove(); document.removeEventListener('click',dis); }
  function dis(e){ if(!e.target.closest('#blP')&&!e.target.closest('.blB')) kapat(); }

  async function tur(){
    let n; try{ n=await cek(); }catch(_){ return; }
    const ids=new Set(n.map(x=>x.id)), yeni=bilinen?n.filter(x=>!bilinen.has(x.id)):[];
    L=n; bilinen=ids; ciz();
    if(yeni.length){ bip(); try{ if('Notification' in window&&Notification.permission==='granted'){ new Notification(yeni.length>1?yeni.length+' yeni bildirim':yeni[0].tur,{body:yeni.length>1?'AI Pro panelini aç':yeni[0].ad,icon:'img/sorbi-yuz.jpg'}); } }catch(_){} }
  }

  function baslat(c){
    C=c; if(c.MISAFIR||!c.sb) return;
    const bt='<button type="button" class="blB" aria-label="Bildirimler"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg><span class="blN" hidden></span></button>';
    const ekle=()=>{ ['#tb','.mbar','.pgU'].forEach(sl=>{ const h=document.querySelector(sl); if(!h||h.querySelector('.blB')) return; const sp=h.querySelector('.pgSp'), nsb=h.querySelector('.nsB'); if(sp) sp.insertAdjacentHTML('afterend',bt); else if(nsb) nsb.insertAdjacentHTML('beforebegin',bt); else h.insertAdjacentHTML('beforeend',bt); h.querySelector('.blB').onclick=e=>{ e.stopPropagation(); acik?kapat():ac(); }; }); ciz(); };
    let zt=null; new MutationObserver(()=>{ clearTimeout(zt); zt=setTimeout(ekle,120); }).observe(document.body,{childList:true,subtree:true}); ekle();
    tur(); setInterval(tur,POLL); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) tur(); });
  }
  window.Bildirim={baslat:baslat};
})();
