/* AI Pro Ses stüdyosu: tarayıcıda çalışır, ses dosyası hiçbir yere yüklenmez. Motor: js/motor.js */
(function(){
  const SR = 44100, MAX_SES = 300, MAX_MUZIK = 900;
  let loaded = null;
  function yukle(src){ return new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=()=>no(new Error(src+' yüklenemedi')); document.head.appendChild(s); }); }
  async function hazirla(){ if(loaded) return loaded; loaded=(async()=>{ await yukle('js/vendor/lame.min.js'); await yukle('js/motor.js'); })(); return loaded; }
  async function coz(bufOrBlob){
    const ab = await bufOrBlob.arrayBuffer();
    const AC = window.AudioContext||window.webkitAudioContext; const ac = new AC();
    let b; try{ b = await ac.decodeAudioData(ab); } finally { ac.close(); }
    return b;
  }
  async function yenidenOrnekle(b, ch){
    const n = Math.ceil(b.duration*SR); const oc = new OfflineAudioContext(ch, n, SR);
    const s = oc.createBufferSource(); s.buffer=b; s.connect(oc.destination); s.start();
    return oc.startRendering();
  }
  const bekle = ms => new Promise(r=>setTimeout(r,ms));
  const sn = s => { s=Math.round(s); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };

  window.SesStudyo = { render: async function(root, ctx){
    const el = (h)=>{ root.innerHTML = h; };
    el('<div class="head"><h1>Ses stüdyosu</h1><p class="muted">Sesini yükle ya da kaydet, istersen müzik ekle. Gürültüyü temizler, sesi dengeler, müziği sesin altına oturtur ve yayına hazır dosyayı çıkarır. Dosyaların bu cihazdan dışarı çıkmaz.</p></div><div id="sBody"><p class="muted">Yükleniyor...</p></div>');
    try{ await hazirla(); }catch(e){ $('#sBody').innerHTML='<div class="msg err">Ses motoru yüklenemedi: '+esc(e.message)+'</div>'; return; }
    const M = window.Motor; let ses=null, muzik=null, sonuc=null, kayit=null, rec=null;
    const TARZ = M.TARZ, TEM = M.TEMIZLE, SEV = M.SEVIYE;
    const temKeys = ['hafif','standart','guclu','cokguclu'];
    $('#sBody').innerHTML =
    '<div class="grid g2"><div class="stack">'+
     '<div class="card"><h2 style="margin-bottom:8px">1. Ses</h2><div class="row"><input type="file" id="fSes" accept="audio/*,video/*" style="flex:1"><button class="btn" id="bRec">Mikrofonla kaydet</button></div><p class="muted small" style="margin-top:6px">En fazla '+sn(MAX_SES)+' dakika. Mp3, wav, m4a, ses içeren video dosyaları açılır.</p><div id="sesBilgi" class="small" style="margin-top:8px"></div></div>'+
     '<div class="card"><h2 style="margin-bottom:8px">2. Müzik (isteğe bağlı)</h2><input type="file" id="fMuz" accept="audio/*"><div id="muzBilgi" class="small" style="margin-top:8px"></div></div>'+
    '</div><div class="card stack"><h2>3. Ayarlar</h2>'+
     '<div><label for="oTarz">Ses karakteri</label><select id="oTarz">'+TARZ.map((t,i)=>'<option value="'+i+'">'+esc(t.ad)+'</option>').join('')+'</select></div>'+
     '<div><label for="oTem">Gürültü temizleme</label><select id="oTem"><option value="yok">Kapalı</option>'+temKeys.map(k=>'<option value="'+k+'"'+(k==='standart'?' selected':'')+'>'+esc(TEM[k].ad)+'</option>').join('')+'</select></div>'+
     '<div><label for="oMuz">Müzik seviyesi</label><select id="oMuz"><option value="19">Çok kısık</option><option value="15" selected>Dengeli</option><option value="11">Yüksek</option></select></div>'+
     '<div><label for="oSev">Yayın ortamı</label><select id="oSev">'+Object.entries(SEV).map(([k,v])=>'<option value="'+k+'">'+esc(v.ad)+'</option>').join('')+'</select></div>'+
     '<button class="btn pri" id="bUret" disabled>Hazırla</button><div id="durum"></div></div></div>'+
    '<div class="card" id="cikti" style="margin-top:16px" hidden></div>';

    const durum = (t,k)=>{ $('#durum').innerHTML = t?'<div class="msg '+(k||'info')+'" style="margin:8px 0 0">'+esc(t)+'</div>':''; };
    const guncelle = ()=>{ $('#bUret').disabled = !ses; };

    async function sesAl(blob, ad){
      durum('Ses okunuyor...');
      try{
        const b = await coz(blob);
        if(b.duration > MAX_SES) throw new Error('Ses '+sn(MAX_SES)+' dakikadan uzun. Kısaltıp tekrar dene.');
        const r = await yenidenOrnekle(b,1); ses = r.getChannelData(0).slice();
        $('#sesBilgi').innerHTML = '<b>'+esc(ad)+'</b> · süre '+sn(b.duration); durum(''); guncelle();
      }catch(e){ ses=null; durum(e.message && /decode|EncodingError/i.test(e.message)?'Bu dosya açılamadı. Mp3 ya da wav dene.':(e.message||'Dosya açılamadı'),'err'); guncelle(); }
    }
    $('#fSes').onchange = e=>{ const f=e.target.files[0]; if(f) sesAl(f,f.name); };
    $('#fMuz').onchange = async e=>{ const f=e.target.files[0]; if(!f){ muzik=null; $('#muzBilgi').textContent=''; return; }
      try{ const b=await coz(f); if(b.duration>MAX_MUZIK) throw new Error('Müzik çok uzun.'); const r=await yenidenOrnekle(b,2); muzik={L:r.getChannelData(0).slice(),R:r.getChannelData(1).slice()}; $('#muzBilgi').innerHTML='<b>'+esc(f.name)+'</b> · süre '+sn(b.duration); }
      catch(err){ muzik=null; durum(err.message||'Müzik açılamadı','err'); } };
    $('#bRec').onclick = async ()=>{
      const b=$('#bRec');
      if(rec){ rec.stop(); return; }
      try{
        const st = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
        const chunks=[]; rec = new MediaRecorder(st); rec.ondataavailable=ev=>chunks.push(ev.data);
        rec.onstop = ()=>{ st.getTracks().forEach(t=>t.stop()); rec=null; b.textContent='Mikrofonla kaydet'; sesAl(new Blob(chunks,{type:chunks[0]&&chunks[0].type||'audio/webm'}),'Mikrofon kaydı'); };
        rec.start(); b.textContent='Kaydı durdur';
      }catch(e){ durum('Mikrofon açılamadı. Tarayıcı izin istediğinde "İzin ver"e bas.','err'); }
    };
    $('#bUret').onclick = async ()=>{
      const btn=$('#bUret'); btn.disabled=true; $('#cikti').hidden=true;
      try{
        durum('Ses işleniyor, ses uzunluğuna göre biraz sürebilir...'); await bekle(60);
        const z = M.tarzUygula(M.varsayilanZincir(), Object.assign({}, TARZ[+$('#oTarz').value], {temizle:$('#oTem').value}));
        z.muzik.altDb = +$('#oMuz').value;
        const sv = SEV[$('#oSev').value]; z.seviye = {tur:$('#oSev').value, hedef:sv.hedef, tavan:sv.tavan};
        const r = M.uret(ses, SR, muzik, z);
        sonuc = r; durum('');
        const wav = new Blob([M.wav16([r.L,r.R], SR)],{type:'audio/wav'}); const url = URL.createObjectURL(wav);
        const c=$('#cikti'); c.hidden=false;
        c.innerHTML='<h2 style="margin-bottom:8px">Hazır</h2><audio controls src="'+url+'" style="width:100%"></audio><p class="muted small" style="margin:8px 0">Süre '+sn(r.sure)+' · seviye '+r.lufs.toFixed(1)+' LUFS · tepe '+r.tepeDb.toFixed(1)+' dB</p><div class="row"><button class="btn pri" id="dMp3">MP3 indir</button><a class="btn" id="dWav" download="ai-pro-ses.wav" href="'+url+'">WAV indir</a></div><div id="mp3d"></div>';
        $('#dMp3').onclick = async ()=>{ const b2=$('#dMp3'); b2.disabled=true; b2.textContent='Hazırlanıyor...'; await bekle(40);
          try{ const parts=M.mp3Kodla(r.L,r.R,SR,192); const u=URL.createObjectURL(new Blob(parts,{type:'audio/mpeg'})); const a=document.createElement('a'); a.href=u; a.download='ai-pro-ses.mp3'; document.body.appendChild(a); a.click(); a.remove(); }
          catch(e){ $('#mp3d').innerHTML='<div class="msg err">'+esc(e.message)+'</div>'; }
          b2.disabled=false; b2.textContent='MP3 indir'; };
        c.scrollIntoView({behavior:'smooth'});
      }catch(e){ durum('İşlem sırasında sorun oldu: '+(e.message||e),'err'); }
      btn.disabled=false; guncelle();
    };
  }};
})();
