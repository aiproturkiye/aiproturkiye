/* AI Pro Tasarım stüdyosu: paylaşım görselini tarayıcıda çizer (canvas). Dosyalar cihazdan çıkmaz. */
(function(){
  const FORMATS = { post:{ad:'Gönderi 4:5',w:1080,h:1350}, kare:{ad:'Kare 1:1',w:1080,h:1080}, hikaye:{ad:'Hikaye 9:16',w:1080,h:1920} };
  const THEMES = [
    {ad:'Lacivert ve sarı', bg:'#0F1F4A', bg2:'#1A2D63', fg:'#FFFFFF', ac:'#FAE81C', acfg:'#0F1F4A'},
    {ad:'Beyaz ve lacivert', bg:'#FFFFFF', bg2:'#EEF1F8', fg:'#0F1F4A', ac:'#2F5BD3', acfg:'#FFFFFF'},
    {ad:'Siyah ve altın', bg:'#111111', bg2:'#232323', fg:'#FFFFFF', ac:'#E8C36A', acfg:'#111111'},
    {ad:'Kırmızı ve beyaz', bg:'#B5161F', bg2:'#8F1019', fg:'#FFFFFF', ac:'#FFFFFF', acfg:'#B5161F'},
    {ad:'Zümrüt', bg:'#0E5A44', bg2:'#0A4533', fg:'#F7F1DC', ac:'#F2C94C', acfg:'#0E3B2C'},
    {ad:'Pudra ve mor', bg:'#F8DCE5', bg2:'#F2C4D3', fg:'#4A1B45', ac:'#7B2D7A', acfg:'#FFFFFF'}
  ];
  const LAYOUTS = ['Merkez','Sol blok','Çerçeve','Alt panel','Daire','Şerit'];
  function headline(e){
    if(/Bayram/.test(e.ad)&&e.tur==='Dini'&&!/arefe/i.test(e.ad)) return 'Bayramınız kutlu olsun';
    if(/arefe/i.test(e.ad)) return 'Arefeniz hayırlı olsun';
    if(/Kandil/.test(e.ad)) return e.ad+' mübarek olsun';
    if(/Kadir/.test(e.ad)) return 'Kadir Geceniz mübarek olsun';
    if(/Kadınlar/.test(e.ad)) return 'Dünya Kadınlar Günü kutlu olsun';
    if(/Öğretmenler/.test(e.ad)) return 'Öğretmenler Günü kutlu olsun';
    if(/Haftası/.test(e.ad)) return e.ad;
    return e.ad+(/Bayramı|Günü/.test(e.ad)?' kutlu olsun':'');
  }
  function lines(c, text, maxW, size, weight){
    c.font = weight+' '+size+'px Montserrat, system-ui, sans-serif';
    const words = String(text).split(/\s+/).filter(Boolean), out=[]; let cur='';
    for(const w of words){ const t = cur?cur+' '+w:w; if(c.measureText(t).width<=maxW||!cur) cur=t; else { out.push(cur); cur=w; } }
    if(cur) out.push(cur); return out;
  }
  function fit(c, text, maxW, maxH, max, min, weight){
    for(let s=max; s>=min; s-=4){ const L=lines(c,text,maxW,s,weight); if(L.length*s*1.15<=maxH && L.every(l=>c.measureText(l).width<=maxW+1)) return {L,s}; }
    const L=lines(c,text,maxW,min,weight); return {L,s:min};
  }
  function drawText(c, text, x, y, maxW, maxH, o){
    o=Object.assign({max:140,min:44,weight:800,align:'left',color:'#fff',base:'top'},o||{});
    const f=fit(c,text,maxW,maxH,o.max,o.min,o.weight); c.fillStyle=o.color; c.textAlign=o.align; c.textBaseline='top'; c.font=o.weight+' '+f.s+'px Montserrat, system-ui, sans-serif';
    const lh=f.s*1.15, total=f.L.length*lh; let yy = o.base==='middle' ? y+(maxH-total)/2 : (o.base==='bottom'? y+maxH-total : y);
    f.L.forEach((l,i)=>c.fillText(l,x,yy+i*lh)); return {h:total,s:f.s};
  }
  function cover(c, img, x,y,w,h){ const r=Math.max(w/img.width,h/img.height), iw=img.width*r, ih=img.height*r; c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih); c.restore(); }
  function footer(c, S, T, align){
    const W=S.w,H=S.h,m=64, y=H-m-110;
    c.save();
    if(S.logo){ const lh=Math.min(110,S.logo.height), lw=lh*S.logo.width/S.logo.height, mw=Math.min(lw,380), h2=mw*S.logo.height/S.logo.width;
      const x = align==='center'?(W-mw)/2: m;
      const hx=T.bg.replace('#',''), lum=(parseInt(hx.substr(0,2),16)*.299+parseInt(hx.substr(2,2),16)*.587+parseInt(hx.substr(4,2),16)*.114)/255;
      if(lum<.55){ c.fillStyle='#FFFFFF'; c.beginPath(); (c.roundRect?c.roundRect(x-18,H-m-h2-14,mw+36,h2+28,18):c.rect(x-18,H-m-h2-14,mw+36,h2+28)); c.fill(); }
      c.drawImage(S.logo,x,H-m-h2,mw,h2);
      if(S.iletisim){ c.fillStyle=T.fg; c.globalAlpha=.9; c.font='600 30px Montserrat, system-ui, sans-serif'; c.textBaseline='bottom'; c.textAlign=align==='center'?'center':'right'; c.fillText(S.iletisim, align==='center'?W/2:W-m, align==='center'?H-m-h2-14:H-m); }
    } else {
      c.fillStyle=T.fg; c.textBaseline='bottom'; c.textAlign=align==='center'?'center':'left'; c.font='800 38px Montserrat, system-ui, sans-serif';
      c.fillText(S.firma, align==='center'?W/2:m, H-m-(S.iletisim?44:0));
      if(S.iletisim){ c.globalAlpha=.85; c.font='600 30px Montserrat, system-ui, sans-serif'; c.fillText(S.iletisim, align==='center'?W/2:m, H-m); }
    }
    c.restore();
  }
  function ciz(canvas, S){
    const F=FORMATS[S.format], T=THEMES[S.tema], W=F.w, H=F.h; canvas.width=W; canvas.height=H; S.w=W; S.h=H;
    const c=canvas.getContext('2d'); c.clearRect(0,0,W,H);
    c.fillStyle=T.bg; c.fillRect(0,0,W,H);
    if(S.foto){ cover(c,S.foto,0,0,W,H); c.fillStyle=T.bg; c.globalAlpha=S.layout===3?0:.62; c.fillRect(0,0,W,H); c.globalAlpha=1; }
    const m=72, tw=W-m*2, hs=S.baslik||'Başlığını yaz';
    switch(S.layout){
    case 0: { // Merkez
      c.fillStyle=T.ac; c.fillRect(0,0,W,22);
      c.beginPath(); c.arc(W/2,H*0.5,Math.min(W,H)*0.40,0,Math.PI*2); c.fillStyle=T.bg2; c.globalAlpha=S.foto?.55:1; c.fill(); c.globalAlpha=1;
      drawText(c,hs,W/2,H*0.5-Math.min(W,H)*0.28,Math.min(W,H)*0.56,Math.min(W,H)*0.56,{align:'center',color:T.fg,base:'middle',max:130});
      if(S.alt) drawText(c,S.alt,W/2,H*0.5+Math.min(W,H)*0.31,tw,80,{align:'center',color:T.ac,weight:700,max:40,min:26});
      footer(c,S,T,'center'); break; }
    case 1: { // Sol blok
      c.fillStyle=T.ac; c.fillRect(m,H*0.22,14,H*0.40);
      drawText(c,hs,m+50,H*0.22,tw-50,H*0.40,{color:T.fg,max:150,base:'middle'});
      if(S.alt) drawText(c,S.alt,m+50,H*0.66,tw-50,120,{color:T.ac,weight:700,max:44,min:26});
      c.fillStyle=T.ac; c.globalAlpha=.9; c.beginPath(); c.moveTo(W,0); c.lineTo(W,H*0.18); c.lineTo(W-H*0.18,0); c.closePath(); c.fill(); c.globalAlpha=1;
      footer(c,S,T,'left'); break; }
    case 2: { // Çerçeve
      if(S.foto){ c.fillStyle=T.bg; c.globalAlpha=.45; c.fillRect(0,0,W,H); c.globalAlpha=1; }
      c.strokeStyle=T.ac; c.lineWidth=10; c.strokeRect(40,40,W-80,H-80); c.lineWidth=3; c.strokeRect(64,64,W-128,H-128);
      drawText(c,hs,W/2,H*0.2,W-240,H*0.46,{align:'center',color:T.fg,max:140,base:'middle'});
      c.fillStyle=T.ac; c.fillRect(W/2-70,H*0.69,140,8);
      if(S.alt) drawText(c,S.alt,W/2,H*0.72,W-240,100,{align:'center',color:T.fg,weight:600,max:40,min:26});
      footer(c,S,T,'center'); break; }
    case 3: { // Alt panel
      const ph=H*0.46; if(!S.foto){ c.fillStyle=T.bg2; c.fillRect(0,0,W,H-ph); c.fillStyle=T.ac; for(let i=0;i<6;i++){ c.globalAlpha=.10; c.beginPath(); c.arc(W*(.1+i*.18),H*.2+(i%2)*H*.15,90+i*16,0,Math.PI*2); c.fill(); } c.globalAlpha=1; }
      c.fillStyle=T.ac; c.fillRect(0,H-ph-12,W,12); c.fillStyle=T.bg; c.fillRect(0,H-ph,W,ph);
      drawText(c,hs,m,H-ph+50,tw,ph*0.5,{color:T.fg,max:110,base:'top'});
      if(S.alt) drawText(c,S.alt,m,H-ph+50+ph*0.5-6,tw,70,{color:T.ac,weight:700,max:36,min:24});
      footer(c,S,T,'left'); break; }
    case 4: { // Daire
      c.fillStyle=T.ac; c.beginPath(); c.arc(W*0.78,H*0.2,Math.min(W,H)*0.34,0,Math.PI*2); c.fill();
      c.fillStyle=T.bg2; c.beginPath(); c.arc(W*0.1,H*0.9,Math.min(W,H)*0.22,0,Math.PI*2); c.globalAlpha=S.foto?.5:1; c.fill(); c.globalAlpha=1;
      drawText(c,hs,m,H*0.36,tw,H*0.34,{color:T.fg,max:140,base:'middle'});
      if(S.alt) drawText(c,S.alt,m,H*0.72,tw,100,{color:T.ac,weight:700,max:42,min:26});
      footer(c,S,T,'left'); break; }
    case 5: { // Şerit
      c.save(); c.translate(W/2,H*0.48); c.rotate(-0.12); c.fillStyle=T.ac; c.fillRect(-W,-H*0.17,W*2,H*0.34); c.restore();
      c.save(); c.translate(W/2,H*0.48); c.rotate(-0.12);
      const f=fit(c,hs,W-260,H*0.28,130,44,800); c.fillStyle=T.acfg; c.textAlign='center'; c.textBaseline='middle'; c.font='800 '+f.s+'px Montserrat, system-ui, sans-serif';
      const lh=f.s*1.15, t0=-(f.L.length-1)*lh/2; f.L.forEach((l,i)=>c.fillText(l,0,t0+i*lh)); c.restore();
      if(S.alt) drawText(c,S.alt,W/2,H*0.72,tw,100,{align:'center',color:T.fg,weight:700,max:42,min:26});
      footer(c,S,T,'center'); break; }
    }
  }
  function resimYukle(file){ return new Promise((ok,no)=>{ const u=URL.createObjectURL(file), i=new Image(); i.onload=()=>ok(i); i.onerror=()=>no(new Error('Görsel açılamadı')); i.src=u; }); }

  window.TasarimStudyo = { render: async function(root, ctx){
    const P=ctx.P, days=ctx.days||[];
    const ozel = days.filter(d=>/Özel|Dini|Resmî/.test(d.tur));
    root.innerHTML='<div class="head"><h1>Tasarım stüdyosu</h1><p class="muted">Konuyu seç, şablonu ve rengi seç, logonu ekle, indir. Hazır tasarımı ekibe yaptırmak istersen "AI Pro\'ya gönder"i kullan.</p></div>'+
    '<div class="grid g2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><div class="card stack">'+
     '<div><label for="tKonu">Konu</label><select id="tKonu"><option value="">Serbest metin yazacağım</option>'+ozel.map((d,i)=>'<option value="'+i+'">'+esc(d.ad)+' ('+d.bas_gun+' '+MON[d.ay]+')</option>').join('')+'</select></div>'+
     '<div><label for="tBas">Başlık</label><input id="tBas" maxlength="90" placeholder="Örn. Yeni sezon başladı"></div>'+
     '<div><label for="tAlt">Alt yazı</label><input id="tAlt" maxlength="70" placeholder="Örn. Randevu için bize yazın"></div>'+
     '<div class="grid g2"><div><label for="tFirma">Firma adı</label><input id="tFirma" maxlength="60"></div><div><label for="tIl">İletişim</label><input id="tIl" maxlength="40" placeholder="Telefon ya da @instagram"></div></div>'+
     '<div class="grid g2"><div><label for="tFmt">Boyut</label><select id="tFmt">'+Object.entries(FORMATS).map(([k,v])=>'<option value="'+k+'">'+v.ad+'</option>').join('')+'</select></div><div><label for="tTema">Renk</label><select id="tTema">'+THEMES.map((t,i)=>'<option value="'+i+'">'+esc(t.ad)+'</option>').join('')+'</select></div></div>'+
     '<div><label>Şablon</label><div class="row" id="tLay">'+LAYOUTS.map((l,i)=>'<button type="button" class="btn sm" data-l="'+i+'">'+l+'</button>').join('')+'</div></div>'+
     '<div class="grid g2"><div><label for="tLogo">Logo</label><input type="file" id="tLogo" accept="image/png,image/jpeg,image/webp"><button type="button" class="btn sm" id="tLogoSil" style="margin-top:6px" hidden>Logoyu kaldır</button></div><div><label for="tFoto">Arka plan fotoğrafı (isteğe bağlı)</label><input type="file" id="tFoto" accept="image/png,image/jpeg,image/webp"></div></div>'+
     '<div class="row"><button class="btn pri" id="tInd">PNG indir</button><button class="btn" id="tGon">AI Pro\'ya gönder</button></div><div id="tMsg"></div>'+
    '</div><div class="card" style="display:flex;justify-content:center;align-items:flex-start"><canvas id="tCv" style="max-width:100%;height:auto;border-radius:12px;border:1px solid var(--line);max-height:78vh"></canvas></div></div>';
    const S={format:'post',tema:0,layout:0,baslik:'',alt:'',firma:P.firma_adi||'',iletisim:P.telefon||'',logo:null,foto:null};
    $('#tFirma').value=S.firma; $('#tIl').value=S.iletisim;
    try{ const d=localStorage.getItem('aipro_logo'); if(d){ const i=new Image(); i.onload=()=>{S.logo=i; $('#tLogoSil').hidden=false; yeniden();}; i.src=d; } }catch(e){}
    const cv=$('#tCv'); let bekleyen=null;
    const yeniden=()=>{ cancelAnimationFrame(bekleyen); bekleyen=requestAnimationFrame(()=>ciz(cv,S)); };
    const aktifLay=()=>$$('#tLay button').forEach(b=>b.className='btn sm'+(+b.dataset.l===S.layout?' dark':''));
    try{ await Promise.all([document.fonts.load('800 60px Montserrat'),document.fonts.load('700 40px Montserrat'),document.fonts.load('600 30px Montserrat')]); }catch(e){}
    aktifLay(); yeniden();
    $('#tKonu').onchange=e=>{ const d=ozel[+e.target.value]; if(e.target.value!==''&&d){ S.baslik=headline(d); $('#tBas').value=S.baslik; } yeniden(); };
    $('#tBas').oninput=e=>{S.baslik=e.target.value;yeniden();}; $('#tAlt').oninput=e=>{S.alt=e.target.value;yeniden();};
    $('#tFirma').oninput=e=>{S.firma=e.target.value;yeniden();}; $('#tIl').oninput=e=>{S.iletisim=e.target.value;yeniden();};
    $('#tFmt').onchange=e=>{S.format=e.target.value;yeniden();}; $('#tTema').onchange=e=>{S.tema=+e.target.value;yeniden();};
    $('#tLay').onclick=e=>{ const b=e.target.closest('[data-l]'); if(!b) return; S.layout=+b.dataset.l; aktifLay(); yeniden(); };
    $('#tLogo').onchange=async e=>{ const f=e.target.files[0]; if(!f) return; try{ const i=await resimYukle(f); S.logo=i; $('#tLogoSil').hidden=false;
        try{ const t=document.createElement('canvas'); const r=Math.min(1,600/i.width); t.width=i.width*r; t.height=i.height*r; t.getContext('2d').drawImage(i,0,0,t.width,t.height); localStorage.setItem('aipro_logo',t.toDataURL('image/png')); }catch(_){}
        yeniden(); }catch(err){ $('#tMsg').innerHTML='<div class="msg err">'+esc(err.message)+'</div>'; } };
    $('#tLogoSil').onclick=()=>{ S.logo=null; $('#tLogoSil').hidden=true; $('#tLogo').value=''; try{localStorage.removeItem('aipro_logo');}catch(e){} yeniden(); };
    $('#tFoto').onchange=async e=>{ const f=e.target.files[0]; if(!f){ S.foto=null; yeniden(); return; } try{ S.foto=await resimYukle(f); yeniden(); }catch(err){ $('#tMsg').innerHTML='<div class="msg err">'+esc(err.message)+'</div>'; } };
    $('#tInd').onclick=()=>{ ciz(cv,S); cv.toBlob(b=>{ if(!b){ $('#tMsg').innerHTML='<div class="msg err">Görsel hazırlanamadı.</div>'; return; } const u=URL.createObjectURL(b), a=document.createElement('a'); a.href=u; a.download='ai-pro-tasarim.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),4000); },'image/png'); };
    $('#tGon').onclick=async()=>{ const b=$('#tGon'); b.disabled=true; const baslik='Tasarım isteği: '+(S.baslik||'serbest konu'); const aciklama='Şablon: '+LAYOUTS[S.layout]+' · Renk: '+THEMES[S.tema].ad+' · Boyut: '+FORMATS[S.format].ad+(S.alt?(' · Alt yazı: '+S.alt):'');
      const r=await ctx.talepGonder(baslik,aciklama); $('#tMsg').innerHTML='<div class="msg '+(r?'err':'ok')+'">'+esc(r||'Talebin AI Pro ekibine iletildi. "Ekstra talepler"den takip edebilirsin.')+'</div>'; b.disabled=false; };
  }};
})();
