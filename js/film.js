/* AI Pro Film stüdyosu: tarayıcıda çalışan basit kurgu programı. Videolar cihazdan çıkmaz, sunucuya yüklenmez. */
(function(){
  'use strict';
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const FMT={dikey:{ad:'Dikey 9:16',w:9,h:16},yatay:{ad:'Yatay 16:9',w:16,h:9},kare:{ad:'Kare 1:1',w:1,h:1},post:{ad:'Gönderi 4:5',w:4,h:5}};
  const QUAL=[['720','720p (hızlı)',720],['1080','1080p Full HD',1080],['2160','4K Ultra HD',2160]];
  const FILT={yok:['Orijinal','',null],canli:['Canlı','saturate(1.35) contrast(1.08)',null],sicak:['Sıcak','sepia(.25) saturate(1.2) brightness(1.04)','rgba(255,150,40,.10)'],soguk:['Soğuk','saturate(.95) hue-rotate(-8deg) brightness(1.02)','rgba(60,120,255,.10)'],sinema:['Sinema','contrast(1.18) saturate(.9) brightness(.96)','rgba(0,60,80,.12)'],bw:['Siyah beyaz','grayscale(1) contrast(1.1)',null],retro:['Retro','sepia(.55) contrast(.95) saturate(1.1)','rgba(120,60,20,.08)'],parlak:['Parlak','brightness(1.12) contrast(1.05) saturate(1.1)',null],mat:['Mat','contrast(.9) saturate(.85) brightness(1.05)','rgba(255,255,255,.06)']};
  const GEC={yok:'Yok',kararma:'Kararma',kayma:'Kayma',yakin:'Yakınlaşma',parla:'Parlama',don:'Dönme'};
  const IC={medya:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M10 9l5 3-5 3z"/>',yazi:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',ogeler:'<circle cx="8" cy="8" r="4.5"/><rect x="13" y="12" width="8" height="8" rx="1.5"/>',ses:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',filtre:'<circle cx="9" cy="10" r="5.5"/><circle cx="15" cy="10" r="5.5"/><circle cx="12" cy="15" r="5.5"/>',gecis:'<path d="M4 5v14l7-7zM20 5v14l-7-7z"/>'};
  const ic=k=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>';
  const fmtT=t=>{ t=Math.max(0,t); const m=Math.floor(t/60), s=t-m*60; return m+':'+(s<10?'0':'')+s.toFixed(1); };
  const loadImg=src=>new Promise(r=>{ const i=new Image(); i.onload=()=>r(i); i.onerror=()=>r(null); i.src=src; });
  const sc=document.createElement('canvas').getContext('2d');
  const FILTOK='filter' in sc;
  let UID=1; const nid=()=>UID++;

  const ico=p=>'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
  const P_PLAY='<path d="M8 5l11 7-11 7z" fill="currentColor"/>', P_PAUSE='<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>';
  const IX={ana:'<path d="M15 6l-6 6 6 6"/>',geri:'<path d="M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3"/>',ileri:'<path d="M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3"/>',bol:'<path d="M12 3v18M8 6H5v12h3M16 6h3v12h-3"/>',sil:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',art:'<path d="M12 5v14M5 12h14"/>',eks:'<path d="M5 12h14"/>',dalga:'<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2"/>',oto:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',video:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',yazi:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',muzik:'<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="16" r="2.5"/>'};
  window.FilmStudyo={ render(root,ctx){
    ctx=ctx||{};
    root.innerHTML='<div class="fkHost"></div>'; const host=root.firstChild;
    const S={ad:'Adsız film',fmt:(ctx&&FMT[ctx.fmt]?ctx.fmt:'dikey'),media:[],clips:[],ov:[],music:[],sel:null,t:0,total:0,playing:false,zoom:70,hist:[],redo:[],tab:'medya',logo:null,exporting:false,hepsi:false};
    const $=s=>root.querySelector(s);
    let cv,c2,AC=null,master=null,dest=null,raf=null,last=0,tlDrag=null,ovDrag=null,lib=null;
    const M=id=>S.media.find(m=>m.id===id);
    const len=c=>(c.out-c.in)/(c.sp||1);
    const fm=()=>FMT[S.fmt];
    function sizeFor(short){ const f=fm(); let W,H; if(f.w<f.h){ W=short; H=short*f.h/f.w; } else { H=short; W=short*f.w/f.h; } return [Math.round(W/2)*2,Math.round(H/2)*2]; }
    function layout(){ let t=0; S.clips.forEach(c=>{ c.start=t; t+=len(c); }); S.total=t; }
    const act=(t)=>S.clips.find(c=>t>=c.start&&t<c.start+len(c))||(t>=S.total&&S.clips.length?S.clips[S.clips.length-1]:null);

    /* ---------- geri al ---------- */
    function snap(){ S.hist.push(JSON.stringify({clips:S.clips,ov:S.ov,music:S.music,fmt:S.fmt})); if(S.hist.length>60) S.hist.shift(); S.redo=[]; }
    function geri(){ const h=S.hist.pop(); if(!h) return; S.redo.push(JSON.stringify({clips:S.clips,ov:S.ov,music:S.music,fmt:S.fmt})); load(h); }
    function ileri(){ const h=S.redo.pop(); if(!h) return; S.hist.push(JSON.stringify({clips:S.clips,ov:S.ov,music:S.music,fmt:S.fmt})); load(h); }
    function load(h){ const o=JSON.parse(h); S.clips=o.clips; S.ov=o.ov; S.music=o.music; S.fmt=o.fmt; S.sel=null; $('#fkFmt').value=S.fmt; layout(); S.t=Math.min(S.t,S.total); all(); }

    /* ---------- ses motoru ---------- */
    function ensureAudio(){ if(AC) return; AC=new (window.AudioContext||window.webkitAudioContext)(); master=AC.createGain(); dest=AC.createMediaStreamDestination(); master.connect(AC.destination); master.connect(dest); }
    function node(el){ ensureAudio(); if(!el._g){ try{ const s=AC.createMediaElementSource(el); el._g=AC.createGain(); s.connect(el._g); el._g.connect(master); }catch(_){ el._g={gain:{value:1}}; } } return el._g; }
    const mEls=new Map();
    function musicEl(m){ let e=mEls.get(m.id); if(!e){ e=new Audio(M(m.mid).url); e.preload='auto'; mEls.set(m.id,e); } return e; }

    /* ---------- çizim ---------- */
    function wrap(g,text,maxW){ const out=[]; String(text).split('\n').forEach(par=>{ const ws=par.split(/\s+/).filter(Boolean); if(!ws.length){ out.push(''); return; } let cur=''; ws.forEach(w=>{ const t=cur?cur+' '+w:w; if(g.measureText(t).width<=maxW||!cur) cur=t; else{ out.push(cur); cur=w; } }); if(cur) out.push(cur); }); return out; }
    function ovBox(g,o,W,H){ const k=Math.min(W,H)/1080;
      if(o.k==='text'){ g.font=(o.weight||800)+' '+Math.round(o.size*k)+'px Montserrat, system-ui, sans-serif'; const L=wrap(g,o.text||'',o.w*W); const lh=o.size*k*1.18, h=L.length*lh; return {L,lh,x:o.x*W-o.w*W/2,y:o.y*H-h/2,w:o.w*W,h}; }
      if(o.k==='logo'&&S.logo){ const w=o.w*W, h=w*S.logo.height/S.logo.width; return {x:o.x*W-w/2,y:o.y*H-h/2,w,h}; }
      const w=o.w*W, h=(o.k==='circle'?o.w:o.h)*W; return {x:o.x*W-w/2,y:o.y*H-h/2,w,h}; }
    function drawOv(g,o,W,H,t,ui){ const k=Math.min(W,H)/1080, b=ovBox(g,o,W,H); let a=1, sc2=1;
      const p=Math.min(1,(t-o.start)/.4); if(o.anim==='pop'){ sc2=.6+.4*(1-Math.pow(1-p,3)); a=p; } else if(o.anim==='belir'){ a=p; } else if(o.anim==='kay'){ }
      const q=Math.min(1,(o.start+o.dur-t)/.3); a=Math.min(a,Math.max(0,q));
      g.save(); g.globalAlpha=Math.max(0,a); const cx=b.x+b.w/2, cy=b.y+b.h/2; g.translate(cx,cy); g.scale(sc2,sc2); if(o.anim==='kay') g.translate(-(1-p)*W*.25,0); g.translate(-cx,-cy);
      if(o.gol){ g.shadowColor='rgba(0,0,0,.55)'; g.shadowBlur=14*k; g.shadowOffsetY=5*k; }
      if(o.k==='text'){ if(o.bg){ const pad=22*k; g.fillStyle=o.bgc||'rgba(0,0,0,.55)'; g.beginPath(); (g.roundRect?g.roundRect(b.x-pad,b.y-pad*.6,b.w+2*pad,b.h+pad*1.2,18*k):g.rect(b.x-pad,b.y-pad*.6,b.w+2*pad,b.h+pad*1.2)); g.fill(); }
        g.fillStyle=o.color; g.textBaseline='middle'; g.textAlign=o.align==='left'?'left':o.align==='right'?'right':'center'; g.font=(o.weight||800)+' '+Math.round(o.size*k)+'px Montserrat, system-ui, sans-serif';
        const tx=o.align==='left'?b.x:o.align==='right'?b.x+b.w:b.x+b.w/2; b.L.forEach((l,i)=>g.fillText(l,tx,b.y+i*b.lh+b.lh/2)); }
      else if(o.k==='logo'){ if(S.logo) g.drawImage(S.logo,b.x,b.y,b.w,b.h); else if(ui){ g.strokeStyle='#fff'; g.setLineDash([10,8]); g.strokeRect(b.x,b.y,b.w,b.h); } }
      else if(o.k==='circle'){ g.fillStyle=o.color; g.beginPath(); g.arc(cx,cy,b.w/2,0,7); g.fill(); }
      else{ g.fillStyle=o.color; g.beginPath(); (g.roundRect?g.roundRect(b.x,b.y,b.w,b.h,(o.r||0)*k):g.rect(b.x,b.y,b.w,b.h)); g.fill(); }
      g.restore(); }
    function frameOf(c){ const m=M(c.mid); if(!m) return null; if(m.kind==='image') return {im:m.el,w:m.w,h:m.h}; const v=m.el; if(v.readyState<2) return null; return {im:v,w:v.videoWidth||m.w,h:v.videoHeight||m.h}; }
    function draw(g,W,H,t,ui){
      g.save(); g.setTransform(1,0,0,1,0,0); g.fillStyle='#000'; g.fillRect(0,0,W,H);
      const c=act(t); if(c){ const fr=frameOf(c); if(fr){ const f=FILT[c.filt]||FILT.yok; let p=1; if(c.gec&&c.gec!=='yok'){ const lt=Math.min(t,S.total)-c.start; if(lt<(c.gs||.5)&&S.clips[0]!==c) p=Math.max(0,lt/(c.gs||.5)); }
        const e=1-Math.pow(1-p,3); g.save();
        if(p<1){ if(c.gec==='kararma') g.globalAlpha=e; else if(c.gec==='kayma') g.translate((1-e)*W,0); else if(c.gec==='yakin'){ g.globalAlpha=e; g.translate(W/2,H/2); g.scale(1.4-.4*e,1.4-.4*e); g.translate(-W/2,-H/2); } else if(c.gec==='don'){ g.globalAlpha=e; g.translate(W/2,H/2); g.rotate((1-e)*.35); g.scale(1.3-.3*e,1.3-.3*e); g.translate(-W/2,-H/2); } }
        const cover=Math.max(W/fr.w,H/fr.h), cont=Math.min(W/fr.w,H/fr.h);
        if(c.fit==='sigdir'){ if(FILTOK) g.filter='blur('+Math.round(W/40)+'px) brightness(.55)'; g.drawImage(fr.im,(W-fr.w*cover)/2,(H-fr.h*cover)/2,fr.w*cover,fr.h*cover); g.filter='none'; }
        if(FILTOK&&f[1]) g.filter=f[1]; const s2=c.fit==='sigdir'?cont:cover; g.drawImage(fr.im,(W-fr.w*s2)/2,(H-fr.h*s2)/2,fr.w*s2,fr.h*s2); if(FILTOK) g.filter='none';
        if(f[2]){ g.fillStyle=f[2]; g.fillRect(0,0,W,H); }
        g.restore(); if(p<1&&c.gec==='parla'){ g.fillStyle='rgba(255,255,255,'+(.85*(1-e))+')'; g.fillRect(0,0,W,H); } } }
      S.ov.forEach(o=>{ if(t>=o.start&&t<o.start+o.dur) drawOv(g,o,W,H,t,ui); });
      if(ui){ const o=S.sel&&S.sel.k==='ov'&&S.ov.find(x=>x.id===S.sel.id); if(o&&t>=o.start&&t<o.start+o.dur){ const b=ovBox(g,o,W,H); g.strokeStyle='#2F5BD3'; g.lineWidth=Math.max(2,W/300); g.setLineDash([12,8]); g.strokeRect(b.x-6,b.y-6,b.w+12,b.h+12); g.setLineDash([]); } }
      g.restore(); }
    function render(){ if(!c2) return; draw(c2,cv.width,cv.height,S.t,true); $('#fkZ').innerHTML='<b>'+fmtT(S.t)+'</b> / '+fmtT(S.total); const ph=$('#fkPh'); if(ph) ph.style.left=(S.t*S.zoom)+'px'; }

    /* ---------- oynatma ---------- */
    function sync(playing){
      const c=act(S.t); S.media.forEach(m=>{ if(m.kind==='video'&&(!c||c.mid!==m.id)&&!m.el.paused) m.el.pause(); });
      if(c){ const m=M(c.mid); if(m&&m.kind==='video'){ const exp=c.in+(Math.min(S.t,S.total)-c.start)*(c.sp||1); const el=m.el;
          if(playing){ if(el._cid!==c.id||Math.abs(el.currentTime-exp)>.35){ el._cid=c.id; try{ el.currentTime=exp; }catch(_){} } el.playbackRate=c.sp||1; if(el.paused) el.play().catch(()=>{}); const g=node(el); g.gain.value=c.mute?0:(c.vol==null?1:c.vol); }
          else{ el._cid=c.id; if(Math.abs(el.currentTime-exp)>.04){ try{ el.currentTime=exp; }catch(_){} } if(!el.paused) el.pause(); } } }
      S.music.forEach(m=>{ const e=musicEl(m), L=m.out-m.in, lt=S.t-m.start; if(playing&&lt>=0&&lt<L&&S.t<S.total+.05){ const exp=m.in+lt; if(Math.abs(e.currentTime-exp)>.4||e.paused){ if(Math.abs(e.currentTime-exp)>.4) try{ e.currentTime=exp; }catch(_){} e.play().catch(()=>{}); } let g=m.vol==null?.8:m.vol; if(m.fi>0) g*=Math.min(1,lt/m.fi); if(m.fo>0) g*=Math.min(1,(L-lt)/m.fo); node(e).gain.value=Math.max(0,g); } else if(!e.paused) e.pause(); }); }
    function stopAll(){ S.media.forEach(m=>{ if(m.kind==='video') m.el.pause(); }); mEls.forEach(e=>e.pause()); }
    function play(){ if(S.playing||!S.total) return; ensureAudio(); if(AC.state==='suspended') AC.resume(); if(S.t>=S.total-.05) S.t=0; S.playing=true; last=performance.now(); $('#fkPlay').innerHTML=ico(P_PAUSE); raf=requestAnimationFrame(tick); }
    function pause(){ S.playing=false; cancelAnimationFrame(raf); stopAll(); const b=$('#fkPlay'); if(b) b.innerHTML=ico(P_PLAY); render(); }
    function tick(ts){ if(!S.playing) return; const dt=(ts-last)/1000; last=ts; S.t+=Math.min(dt,.2); if(S.t>=S.total){ S.t=S.total; pause(); return; } sync(true); render(); raf=requestAnimationFrame(tick); }
    function seek(t){ S.t=Math.max(0,Math.min(t,S.total)); if(S.playing){ stopAll(); sync(true); } else { sync(false); } render(); const c=act(S.t); const m=c&&M(c.mid); if(m&&m.kind==='video'){ m.el.onseeked=()=>render(); } }

    /* ---------- içe aktarma ---------- */
    async function ekleDosya(f){
      const url=URL.createObjectURL(f), t=f.type||''; let m=null;
      if(t.startsWith('video/')){ const v=document.createElement('video'); v.preload='auto'; v.playsInline=true; v.src=url; await new Promise(r=>{ v.onloadedmetadata=r; v.onerror=r; }); if(!v.duration||!isFinite(v.duration)){ alert(f.name+' açılamadı. Bu tarayıcı bu video biçimini desteklemiyor olabilir (MP4/H.264 ya da WebM dene).'); return null; }
        try{ v.currentTime=Math.min(.3,v.duration/2); await new Promise(r=>{ v.onseeked=r; setTimeout(r,1200); }); }catch(_){} let th=''; try{ const tc=document.createElement('canvas'); tc.width=96; tc.height=Math.max(1,Math.round(96*v.videoHeight/Math.max(1,v.videoWidth))); tc.getContext('2d').drawImage(v,0,0,tc.width,tc.height); th=tc.toDataURL('image/jpeg',.6); }catch(_){}
        v.onseeked=null; v.currentTime=0; m={size:f.size,id:nid(),kind:'video',name:f.name,url,el:v,dur:v.duration,w:v.videoWidth,h:v.videoHeight,thumb:th}; }
      else if(t.startsWith('image/')){ const im=await loadImg(url); if(!im){ alert(f.name+' açılamadı'); return null; } const tc=document.createElement('canvas'); tc.width=96; tc.height=Math.max(1,Math.round(96*im.height/im.width)); tc.getContext('2d').drawImage(im,0,0,tc.width,tc.height); m={size:f.size,id:nid(),kind:'image',name:f.name,url,el:im,dur:Infinity,w:im.width,h:im.height,thumb:tc.toDataURL('image/jpeg',.6)}; }
      else if(t.startsWith('audio/')){ const a=new Audio(url); a.preload='metadata'; await new Promise(r=>{ a.onloadedmetadata=r; a.onerror=r; setTimeout(r,4000); }); if(!a.duration||!isFinite(a.duration)){ alert(f.name+' açılamadı'); return null; } m={size:f.size,id:nid(),kind:'audio',name:f.name,url,el:a,dur:a.duration}; }
      else{ alert(f.name+': desteklenmeyen dosya'); return null; }
      S.media.push(m); return m; }
    async function dosyalar(fs){ const ek=[]; for(const f of fs){ if(f.size>2*1024*1024*1024){ alert(f.name+' çok büyük (2 GB üstü)'); continue; } const m=await ekleDosya(f); if(m) ek.push(m); } panel(); return ek; }
    function klibeEkle(m){ snap(); const d=m.kind==='image'?4:m.dur; S.clips.push({id:nid(),mid:m.id,in:0,out:d,sp:1,vol:1,fit:'doldur',filt:'yok',gec:'yok',gs:.5}); layout(); sel('clip',S.clips[S.clips.length-1].id); all(); }
    function muzigeEkle(m,start){ snap(); const L=Math.min(m.dur,Math.max(5,S.total||m.dur)); S.music.push({id:nid(),mid:m.id,start:start||0,in:0,out:L,vol:.8,fi:0,fo:0}); sel('music',S.music[S.music.length-1].id); all(); }

    /* ---------- seçim / düzenleme ---------- */
    const cur=()=>{ if(!S.sel) return null; const l=S.sel.k==='clip'?S.clips:S.sel.k==='ov'?S.ov:S.music; return l.find(x=>x.id===S.sel.id)||null; };
    function sel(k,id){ S.sel=k?{k,id}:null; detay(); tl(); render(); }
    function bol(){ const t=S.t; let c=S.sel&&S.sel.k==='clip'?cur():null; if(!c||t<=c.start+.1||t>=c.start+len(c)-.1) c=S.clips.find(x=>t>x.start+.1&&t<x.start+len(x)-.1); if(!c) return alert('Böl: imleci bir klibin ortasına getir.'); snap(); const sp=c.sp||1, at=c.in+(t-c.start)*sp; const n=Object.assign({},c,{id:nid(),in:at,gec:'yok'}); c.out=at; S.clips.splice(S.clips.indexOf(c)+1,0,n); layout(); sel('clip',n.id); all(); }
    function sil(){ const o=cur(); if(!o) return; snap(); const k=S.sel.k; if(k==='clip') S.clips=S.clips.filter(x=>x!==o); else if(k==='ov') S.ov=S.ov.filter(x=>x!==o); else{ S.music=S.music.filter(x=>x!==o); const e=mEls.get(o.id); if(e){ e.pause(); mEls.delete(o.id); } } S.sel=null; layout(); S.t=Math.min(S.t,S.total); all(); }
    function yaziEkle(o){ snap(); const n=Object.assign({id:nid(),k:'text',text:'Yazını yaz',start:S.t,dur:Math.max(1,Math.min(3,(S.total-S.t)||3)),x:.5,y:.5,w:.8,size:90,color:'#FFFFFF',weight:800,align:'center',gol:true,bg:false,anim:'belir'},o||{}); S.ov.push(n); sel('ov',n.id); all(); }
    function bicim(k){ const n={ id:nid(),k, start:S.t,dur:Math.max(1,Math.min(4,(S.total-S.t)||4)),x:.5,y:.5,color:'#FAE81C',anim:'yok' };
      if(k==='rect'){ n.w=.5; n.h=.12; n.r=24; } else if(k==='circle'){ n.w=.25; } else if(k==='logo'){ n.w=.28; n.y=.12; n.gol=false; if(!S.logo) alert('Logon henüz yüklenmedi. Yönetim\'den firma logonu ekletebilirsin.'); } snap(); S.ov.push(n); sel('ov',n.id); all(); }

    /* ---------- otomatik kurgu ---------- */
    function otoKurgu(o){
      const kaynak=S.media.filter(m=>m.kind!=='audio'); if(!kaynak.length) return alert('Önce medya sekmesinden video ya da fotoğraf ekle.');
      snap(); S.fmt=o.fmt; $('#fkFmt').value=S.fmt; const D=o.sure, tmin={hizli:1.2,orta:2,sakin:3.2}[o.tempo], tmax={hizli:2.4,orta:3.6,sakin:5.5}[o.tempo];
      const lists=kaynak.map(m=>{ if(m.kind==='image') return [{m,in:0,out:Math.min(3.2,tmax)}]; const seg=Math.min(m.dur,(tmin+tmax)/2), k=Math.max(1,Math.min(Math.floor(m.dur/seg),8)), L=[]; for(let i=0;i<k;i++){ const st=k===1?0:(m.dur-seg)*i/(k-1); L.push({m,in:st,out:Math.min(m.dur,st+seg)}); } return L; });
      const sirali=[]; let guard=0; while(sirali.reduce((a,s)=>a+(s.out-s.in),0)<D&&guard<400){ lists.forEach(L=>{ const s=L.shift(); if(s){ sirali.push(s); } }); if(!lists.some(L=>L.length)) { if(!sirali.length) break; lists.forEach((L,i)=>{}); const again=kaynak.map(m=>m.kind==='image'?[{m,in:0,out:Math.min(3.2,tmax)}]:[{m,in:0,out:Math.min(m.dur,tmax)}]); again.forEach((L,i)=>lists[i]=L); } guard++; }
      S.clips=[]; let acc=0; const gecs=['kararma','yakin','kayma','don']; sirali.forEach((s,i)=>{ if(acc>=D-.05) return; let l=s.out-s.in; if(acc+l>D) l=D-acc; if(l<.3) return; S.clips.push({id:nid(),mid:s.m.id,in:s.in,out:s.in+l,sp:1,vol:o.muzik?0.35:1,fit:'doldur',filt:o.filtre,gec:i===0?'yok':(o.tempo==='sakin'?'kararma':gecs[i%gecs.length]),gs:o.tempo==='hizli'?.25:.45}); acc+=l; });
      S.ov=[]; S.music=[]; layout();
      if(o.baslik){ S.ov.push({id:nid(),k:'text',text:o.baslik,start:0,dur:Math.min(3.5,S.total),x:.5,y:fm().w<fm().h?.8:.82,w:.84,size:96,color:'#FFFFFF',weight:800,align:'center',gol:true,bg:false,anim:'pop'}); }
      if(o.muzik){ const mm=M(+o.muzik); if(mm) S.music.push({id:nid(),mid:mm.id,start:0,in:0,out:Math.min(mm.dur,S.total),vol:.8,fi:.8,fo:Math.min(2,S.total/3)}); }
      S.sel=null; S.t=0; all(); }
    function otoDlg(){
      const d=document.createElement('div'); d.className='mdl'; const ses=S.media.filter(m=>m.kind==='audio');
      d.innerHTML='<div class="mdlK" role="dialog" aria-modal="true" style="width:min(520px,100%)"><h2>Otomatik kurgu</h2><p class="muted small">Eklediğin video ve fotoğraflardan hızlıca bir kurgu çıkarır. Sonra istediğin yeri elle düzeltebilirsin.</p><div class="tdIki"><div><label>Format</label><select id="oF">'+Object.keys(FMT).map(k=>'<option value="'+k+'"'+(k===S.fmt?' selected':'')+'>'+FMT[k].ad+'</option>').join('')+'</select></div><div><label>Süre</label><select id="oS"><option value="15">15 saniye</option><option value="30" selected>30 saniye</option><option value="45">45 saniye</option><option value="60">60 saniye</option></select></div><div><label>Tempo</label><select id="oT"><option value="hizli">Hızlı</option><option value="orta" selected>Orta</option><option value="sakin">Sakin</option></select></div><div><label>Filtre</label><select id="oR">'+Object.keys(FILT).map(k=>'<option value="'+k+'">'+FILT[k][0]+'</option>').join('')+'</select></div></div><label>Başlık yazısı (isteğe bağlı)</label><input id="oB" maxlength="80" placeholder="Örn. Yeni sezon başladı" style="width:100%"><label>Müzik</label><select id="oM"><option value="">Müziksiz</option>'+ses.map(m=>'<option value="'+m.id+'">'+esc(m.name)+'</option>').join('')+'</select>'+(ses.length?'':'<p class="muted small">Müzik için Ses sekmesinden bir müzik ekle, sonra buradan seç.</p>')+'<div class="row" style="margin-top:14px"><button class="btn pri" id="oOk">Kurgula</button><button class="btn" id="oIp">Vazgeç</button></div></div>';
      document.body.appendChild(d); d.onclick=e=>{ if(e.target===d) d.remove(); }; d.querySelector('#oIp').onclick=()=>d.remove();
      d.querySelector('#oOk').onclick=()=>{ const g=id=>d.querySelector(id).value; const o={fmt:g('#oF'),sure:+g('#oS'),tempo:g('#oT'),filtre:g('#oR'),baslik:g('#oB').trim(),muzik:g('#oM')}; d.remove(); otoKurgu(o); }; }

    /* ---------- dışa aktar ---------- */
    async function disaAktar(q){
      if(!S.total) return alert('Önce kurguya bir klip ekle.'); pause(); ensureAudio(); if(AC.state==='suspended') await AC.resume();
      const [W,H]=sizeFor(QUAL.find(x=>x[0]===q)[2]); const ec=document.createElement('canvas'); ec.width=W; ec.height=H; const eg=ec.getContext('2d');
      const stream=ec.captureStream(30); dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
      const mimes=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']; const mime=mimes.find(x=>window.MediaRecorder&&MediaRecorder.isTypeSupported(x))||''; if(!window.MediaRecorder) return alert('Bu tarayıcı dışa aktarmayı desteklemiyor. Chrome ya da Edge kullan.');
      const bps={720:6e6,1080:12e6,2160:35e6}[QUAL.find(x=>x[0]===q)[2]]; const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:bps}:{videoBitsPerSecond:bps}); const parts=[]; rec.ondataavailable=e=>{ if(e.data&&e.data.size) parts.push(e.data); };
      const bar=document.createElement('div'); bar.className='mdl'; bar.innerHTML='<div class="mdlK" style="width:min(460px,100%);text-align:center"><h2>Dışa aktarılıyor</h2><p class="muted small">Video, süresi kadar zamanda hazırlanır. Bu sekmeyi açık tut ve başka sekmeye geçme.</p><div class="fkBar"><i id="fkPr"></i></div><p id="fkPt" class="small">0%</p><button class="btn" id="fkIptal">Vazgeç</button></div>'; document.body.appendChild(bar);
      let iptal=false; bar.querySelector('#fkIptal').onclick=()=>{ iptal=true; };
      S.exporting=true; master.disconnect(AC.destination); const t0=performance.now(); S.t=0; S.media.forEach(m=>{ if(m.kind==='video') m.el._cid=null; });
      const done=new Promise(r=>{ rec.onstop=r; }); rec.start(400);
      await new Promise(res=>{ const step=()=>{ const t=(performance.now()-t0)/1000; if(iptal||t>=S.total){ res(); return; } S.t=t; sync(true); draw(eg,W,H,t,false); render(); const p=Math.min(100,t/S.total*100); bar.querySelector('#fkPr').style.width=p+'%'; bar.querySelector('#fkPt').textContent='%'+Math.round(p); requestAnimationFrame(step); }; step(); });
      if(!iptal){ draw(eg,W,H,S.total,false); await new Promise(r=>setTimeout(r,250)); } rec.stop(); await done; stopAll(); master.connect(AC.destination); S.exporting=false; S.t=0; bar.remove(); render();
      if(iptal) return; const ext=/mp4/.test(rec.mimeType||mime)?'mp4':'webm'; const bl=new Blob(parts,{type:rec.mimeType||mime||'video/webm'}); const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download=(String(S.ad||'film').trim().replace(/[ğĞ]/g,'g').replace(/[üÜ]/g,'u').replace(/[şŞ]/g,'s').replace(/[ıİ]/g,'i').replace(/[öÖ]/g,'o').replace(/[çÇ]/g,'c').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'film')+'.'+ext; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),8000);
      if(ext==='webm') setTimeout(()=>alert('Video WebM olarak indi. Instagram için MP4 gerekirse Chrome\'un güncel sürümünü kullan ya da dosyayı bir dönüştürücüden geçir.'),300); }

    /* ---------- arayüz ---------- */
    function shell(){
      host.innerHTML='<div class="fk"><div class="fkTop"><div class="fkTL"><button class="fkIb" id="fkAna" title="Ana sayfa">'+ico(IX.ana)+'<span>Ana sayfa</span></button><b class="fkBas">Film stüdyosu</b></div><input id="fkAd" class="fkAd" value="'+esc(S.ad)+'" maxlength="60" aria-label="Film adı"><div class="fkTR"><select id="fkQ" aria-label="Kalite">'+QUAL.map(q=>'<option value="'+q[0]+'"'+(q[0]==='1080'?' selected':'')+'>'+q[1]+'</option>').join('')+'</select><button class="fkEx" id="fkDisa">Dışa aktar</button></div></div>'+
      '<div class="fkOrta"><section class="fkSol"><nav class="fkRail" id="fkRail">'+[['medya','Medya'],['ses','Ses'],['yazi','Yazı'],['ogeler','Öğeler'],['filtre','Filtre'],['gecis','Geçiş']].map(r=>'<button data-k="'+r[0]+'">'+ic(r[0])+'<span>'+r[1]+'</span></button>').join('')+'</nav><div class="fkPanel" id="fkPanel"></div></section>'+
      '<section class="fkOnizle"><div class="fkPH">Oynatıcı</div><div class="fkTuval"><canvas id="fkC"></canvas></div><div class="fkKum"><span id="fkZ" class="fkZ"><b>0:00.0</b> / 0:00.0</span><span class="fkOrt"><button class="fkIb" id="fkBas2" title="Başa">'+ico('<path d="M6 5v14M19 5L9 12l10 7z"/>')+'</button><button class="fkIb fkPl" id="fkPlay" title="Oynat / durdur (boşluk)">'+ico(P_PLAY)+'</button></span><span class="fkOr"><select id="fkFmt" aria-label="Oran">'+Object.keys(FMT).map(k=>'<option value="'+k+'"'+(k===S.fmt?' selected':'')+'>'+FMT[k].ad+'</option>').join('')+'</select></span></div></section><section class="fkDetay" id="fkDetay"></section></div>'+
      '<div class="fkAlt"><div class="fkArac"><button class="fkIb" id="fkGeri" title="Geri al (Ctrl+Z)">'+ico(IX.geri)+'</button><button class="fkIb" id="fkIleri" title="İleri al">'+ico(IX.ileri)+'</button><i class="fkAy"></i><button class="fkIb" id="fkBol" title="İmleç yerinden böl">'+ico(IX.bol)+'<span>Böl</span></button><button class="fkIb" id="fkSil" title="Seçileni sil (Delete)">'+ico(IX.sil)+'<span>Sil</span></button><i class="fkAy"></i><button class="fkIb" id="fkOto" title="Eklediğin videolardan otomatik kurgu">'+ico(IX.oto)+'<span>Otomatik kurgu</span></button><span class="sp"></span><button class="fkIb" data-zm="-30" title="Uzaklaştır">'+ico(IX.eks)+'</button><input type="range" id="fkZm" min="20" max="240" value="'+S.zoom+'" aria-label="Yakınlaştır"><button class="fkIb" data-zm="30" title="Yakınlaştır">'+ico(IX.art)+'</button></div>'+
      '<div class="fkTlW"><div class="fkTlH" id="fkTlH"></div><div class="fkTl" id="fkTl"></div></div></div></div>';
      cv=$('#fkC'); c2=cv.getContext('2d'); boyut();
    }
    function boyut(){ const f=fm(); const mob=innerWidth<=860; const ozl=$('.fkOnizle'); const maxH=mob?Math.max(200,innerHeight*.36):Math.max(160,(ozl?ozl.clientHeight:400)-120); const wrapW=Math.max(160,($('.fkOnizle')?$('.fkOnizle').clientWidth:500)-28); const [W,H]=sizeFor(540); if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; } let w=Math.min(wrapW,maxH*f.w/f.h); cv.style.width=w+'px'; cv.style.height=(w*f.h/f.w)+'px'; }
    function all(){ boyut(); panel(); detay(); tl(); render(); }
    const kutuTab=t=>{ S.tab=t; root.querySelectorAll('#fkRail button').forEach(b=>b.classList.toggle('on',b.dataset.k===t)); panel(); };
    function panel(){ const p=$('#fkPanel'); if(!p) return; root.querySelectorAll('#fkRail button').forEach(b=>b.classList.toggle('on',b.dataset.k===S.tab)); const t=S.tab;
      if(t==='medya'){ p.innerHTML='<h3>Medya</h3><label class="btn" style="display:inline-block;cursor:pointer">+ Video / fotoğraf ekle<input type="file" id="fkF" accept="video/*,image/*" multiple hidden></label><p class="muted small">Dosyalar cihazında kalır, sunucuya yüklenmez.</p><div class="fkMedya">'+S.media.filter(m=>m.kind!=='audio').map(m=>'<button data-ma="'+m.id+'" title="Kurguya ekle: '+esc(m.name)+'"><img src="'+m.thumb+'" alt=""><small>'+(m.kind==='video'?fmtT(m.dur):'Foto')+'</small></button>').join('')+'</div>'+(S.media.some(m=>m.kind!=='audio')?'<p class="muted small">Kurguya eklemek için küçük resme tıkla.</p>':''); }
      else if(t==='yazi'){ p.innerHTML='<h3>Yazı</h3><div class="tdStil">'+[['b','Başlık ekle'],['a','Alt yazı ekle'],['g','Kutulu yazı'],['e','Etiket (büyük harf)'],['n','Neon yazı']].map(a=>'<button data-ys="'+a[0]+'" class="st-'+(a[0]==='g'?'r':a[0]==='n'?'n':a[0])+'">'+a[1]+'</button>').join('')+'</div><p class="muted small">Yazıyı videonun üstünde sürükleyerek taşıyabilirsin.</p>'; }
      else if(t==='ogeler'){ p.innerHTML='<h3>Öğeler</h3><div class="tdOge">'+[['rect','Dikdörtgen'],['circle','Daire'],['logo','Firma logosu']].map(a=>'<button data-sh="'+a[0]+'"><i class="s-'+(a[0]==='logo'?'yildiz':a[0]==='rect'?'yuvar':a[0])+'"></i><span>'+a[1]+'</span></button>').join('')+'</div>'; }
      else if(t==='ses'){ p.innerHTML='<h3>Ses</h3><label class="btn" style="display:inline-block;cursor:pointer">+ Müzik dosyası ekle<input type="file" id="fkA" accept="audio/*" multiple hidden></label><h3 style="margin-top:14px">Kütüphane</h3><div id="fkMk" class="fkMuz"><p class="muted small">Yükleniyor...</p></div><h3 style="margin-top:14px">Eklediğim müzikler</h3><div class="fkMuz">'+(S.media.filter(m=>m.kind==='audio').map(m=>'<div><span>'+esc(m.name)+'</span><button class="btn sm" data-mz="'+m.id+'">Ekle</button></div>').join('')||'<p class="muted small">Henüz yok.</p>')+'</div>'; muzikListe(); }
      else if(t==='filtre'){ const c=S.sel&&S.sel.k==='clip'?cur():null; p.innerHTML='<h3>Filtre</h3><label class="mdlHak"><input type="checkbox" id="fkHep"'+(S.hepsi?' checked':'')+'><span>Tüm kliplere uygula</span></label><div class="fkFiltre">'+Object.keys(FILT).map(k=>'<button data-ft="'+k+'" class="'+(c&&c.filt===k?'on':'')+'"><i style="'+(FILT[k][1]?'filter:'+FILT[k][1]:'')+'"></i><span>'+FILT[k][0]+'</span></button>').join('')+'</div>'+(c?'':'<p class="muted small">Bir klip seç ya da yukarıdan hepsine uygula.</p>'); }
      else if(t==='gecis'){ const c=S.sel&&S.sel.k==='clip'?cur():null; p.innerHTML='<h3>Geçiş</h3><p class="muted small">Seçili klibin başlangıcında uygulanır.</p><div class="fkFiltre">'+Object.keys(GEC).map(k=>'<button data-gc="'+k+'" class="'+(c&&c.gec===k?'on':'')+'"><span>'+GEC[k]+'</span></button>').join('')+'</div><label class="mdlHak"><input type="checkbox" id="fkHep2"><span>Tüm kliplere uygula</span></label>'; } }
    async function muzikListe(){ const el=$('#fkMk'); if(!el) return; if(lib===null){ lib=[]; try{ lib=(ctx.kutuphane?await ctx.kutuphane('muzik'):[])||[]; }catch(_){ lib=[]; } if(S.tab!=='ses') return; }
      const e2=$('#fkMk'); if(!e2) return; e2.innerHTML=lib.length?lib.map((x,i)=>'<div><span>'+esc(x.ad)+'<small class="muted"> '+esc(x.etiket||'')+'</small></span><button class="btn sm" data-lk="'+i+'">Ekle</button></div>').join(''):'<p class="muted small">Kütüphanede henüz müzik yok.</p>'; }
    function detay(){ const p=$('#fkDetay'); if(!p) return; const o=cur();
      if(!o){ const q=QUAL.find(x=>x[0]===(($('#fkQ')&&$('#fkQ').value)||'1080'))||QUAL[1]; const R=(a,b)=>'<div class="fkRow"><span>'+a+'</span><b>'+b+'</b></div>'; p.innerHTML='<h3>Ayrıntılar</h3>'+R('Ad',esc(S.ad))+R('Oran',fm().ad)+R('Çözünürlük',q[1])+R('Kare hızı','30 fps')+R('Süre',fmtT(S.total))+R('Klip sayısı',S.clips.length)+R('Dosyalar','Cihazında kalır')+'<p class="muted small" style="margin-top:14px">Zaman çizgisinde ya da videoda bir öğeye tıkla, ayarları burada çıksın. Silmek için Delete, oynatmak için boşluk tuşu.</p>'; return; }
      const k=S.sel.k; let h='<h3>'+(k==='clip'?'Klip':k==='ov'?(o.k==='text'?'Yazı':o.k==='logo'?'Logo':'Şekil'):'Müzik')+'</h3>';
      if(k==='clip'){ const m=M(o.mid); h+='<p class="small muted">'+esc(m?m.name:'')+'</p><label>Hız</label><select id="dSp">'+[.5,.75,1,1.5,2].map(v=>'<option value="'+v+'"'+(o.sp===v?' selected':'')+'>'+v+'x</option>').join('')+'</select>'+(m&&m.kind==='video'?'<label>Ses seviyesi</label><input type="range" id="dVol" min="0" max="100" value="'+Math.round((o.vol==null?1:o.vol)*100)+'"><label class="mdlHak"><input type="checkbox" id="dMute"'+(o.mute?' checked':'')+'><span>Sessiz</span></label>':'<label>Süre (sn)</label><input type="number" id="dDur" min="0.5" max="60" step="0.5" value="'+len(o).toFixed(1)+'">')+'<label>Yerleşim</label><select id="dFit"><option value="doldur"'+(o.fit==='doldur'?' selected':'')+'>Ekranı doldur</option><option value="sigdir"'+(o.fit==='sigdir'?' selected':'')+'>Sığdır (bulanık zemin)</option></select><label>Geçiş süresi</label><input type="range" id="dGs" min="1" max="15" value="'+Math.round((o.gs||.5)*10)+'">'; }
      else if(k==='ov'){ if(o.k==='text') h+='<label>Metin</label><textarea id="dT" rows="3">'+esc(o.text)+'</textarea><label>Boyut</label><input type="range" id="dSz" min="24" max="260" value="'+o.size+'"><div class="row"><input type="color" id="dCl" value="'+o.color+'" aria-label="Renk"><button class="btn sm'+(o.weight>=800?' on':'')+'" data-dw="1"><b>B</b></button><button class="btn sm" data-al="left">Sol</button><button class="btn sm" data-al="center">Orta</button><button class="btn sm" data-al="right">Sağ</button></div><label class="mdlHak"><input type="checkbox" id="dBg"'+(o.bg?' checked':'')+'><span>Arka plan kutusu</span></label>'; else h+='<label>Boyut</label><input type="range" id="dW" min="5" max="100" value="'+Math.round(o.w*100)+'">'+(o.k!=='logo'?'<input type="color" id="dCl" value="'+o.color+'">':'');
        h+='<label class="mdlHak"><input type="checkbox" id="dGol"'+(o.gol?' checked':'')+'><span>Gölge</span></label><label>Giriş efekti</label><select id="dAn"><option value="yok"'+(o.anim==='yok'?' selected':'')+'>Yok</option><option value="belir"'+(o.anim==='belir'?' selected':'')+'>Belirme</option><option value="pop"'+(o.anim==='pop'?' selected':'')+'>Büyüyerek</option><option value="kay"'+(o.anim==='kay'?' selected':'')+'>Kayarak</option></select><div class="tdIki"><div><label>Başlangıç (sn)</label><input type="number" id="dSt" min="0" step="0.1" value="'+o.start.toFixed(1)+'"></div><div><label>Süre (sn)</label><input type="number" id="dDu" min="0.3" step="0.1" value="'+o.dur.toFixed(1)+'"></div></div>'; }
      else{ const m=M(o.mid); h+='<p class="small muted">'+esc(m?m.name:'')+'</p><label>Ses seviyesi</label><input type="range" id="dMv" min="0" max="100" value="'+Math.round((o.vol==null?.8:o.vol)*100)+'"><label>Yumuşak giriş (sn)</label><input type="range" id="dFi" min="0" max="50" value="'+Math.round((o.fi||0)*10)+'"><label>Yumuşak çıkış (sn)</label><input type="range" id="dFo" min="0" max="50" value="'+Math.round((o.fo||0)*10)+'">'; }
      h+='<div class="row" style="margin-top:12px"><button class="btn sm bad" id="dSil">Sil</button></div>'; p.innerHTML=h; }

    /* ---------- zaman çizgisi ---------- */
    function lanes(list,getS,getE){ const ends=[], out=new Map(); list.slice().sort((a,b)=>getS(a)-getS(b)).forEach(x=>{ let i=0; while(ends[i]!==undefined&&ends[i]>getS(x)+.001) i++; ends[i]=getE(x); out.set(x.id,i); }); return out; }
    function tl(){ const T=$('#fkTl'); if(!T) return; const z=S.zoom, tot=Math.max(S.total+4,16), width=tot*z; let h='<div class="fkTlIc" style="width:'+width+'px"><div class="fkRuler" id="fkRuler">';
      const step=z>=120?1:z>=50?2:5; for(let s=0;s<=tot;s+=step) h+='<i style="left:'+s*z+'px"><b>'+(s>=60?Math.floor(s/60)+':'+('0'+(s%60)).slice(-2):s+'s')+'</b></i>'; h+='</div>';
      h+='<div class="fkSatir fkV">'+(S.clips.length?'':'<div class="fkIpucu">Videolarını buraya sürükle ya da Medya sekmesinden ekle</div>')+S.clips.map(c=>{ const m=M(c.mid); return '<div class="fkKlip'+(S.sel&&S.sel.id===c.id?' on':'')+'" data-k="clip" data-id="'+c.id+'" style="left:'+c.start*z+'px;width:'+Math.max(14,len(c)*z)+'px;'+(m&&m.thumb?'background-image:url('+m.thumb+')':'')+'"><u data-e="l"></u><span>'+esc(m?m.name:'')+(c.sp&&c.sp!==1?' · '+c.sp+'x':'')+'</span><u data-e="r"></u></div>'; }).join('')+'</div>';
      h+='<div class="fkSatir fkAu">'+S.clips.filter(c=>{ const m=M(c.mid); return m&&m.kind==='video'&&!c.mute; }).map(c=>{ const m=M(c.mid); return '<div class="fkAb'+(S.sel&&S.sel.id===c.id?' on':'')+'" data-k="clip" data-id="'+c.id+'" style="left:'+c.start*z+'px;width:'+Math.max(14,len(c)*z)+'px"><canvas class="fkWv" data-mid="'+m.id+'" data-in="'+c.in+'" data-out="'+c.out+'" data-col="#7FB2FF"></canvas></div>'; }).join('')+'</div>';
      const ol=lanes(S.ov,o=>o.start,o=>o.start+o.dur), nol=Math.max(1,...[...ol.values()].map(v=>v+1)); h+='<div class="fkSatir fkO" style="height:'+(nol*26+6)+'px">'+S.ov.map(o=>'<div class="fkBlok ov'+(S.sel&&S.sel.id===o.id?' on':'')+'" data-k="ov" data-id="'+o.id+'" style="left:'+o.start*z+'px;width:'+Math.max(14,o.dur*z)+'px;top:'+(ol.get(o.id)*26+3)+'px"><u data-e="l"></u><span>'+esc(o.k==='text'?o.text:o.k==='logo'?'Logo':'Şekil')+'</span><u data-e="r"></u></div>').join('')+'</div>';
      const ml=lanes(S.music,m=>m.start,m=>m.start+(m.out-m.in)), nml=Math.max(1,...[...ml.values()].map(v=>v+1)); h+='<div class="fkSatir fkM" style="height:'+(nml*26+6)+'px">'+S.music.map(m=>{ const mm=M(m.mid); return '<div class="fkBlok mz'+(S.sel&&S.sel.id===m.id?' on':'')+'" data-k="music" data-id="'+m.id+'" style="left:'+m.start*z+'px;width:'+Math.max(14,(m.out-m.in)*z)+'px;top:'+(ml.get(m.id)*26+3)+'px"><canvas class="fkWv" data-mid="'+m.mid+'" data-in="'+m.in+'" data-out="'+m.out+'" data-col="#5EE0D2"></canvas><u data-e="l"></u><span>'+esc(mm?mm.name:'')+'</span><u data-e="r"></u></div>'; }).join('')+'</div>';
      h+='<div class="fkPh" id="fkPh" style="left:'+S.t*z+'px"></div></div>'; const sx=T.scrollLeft; T.innerHTML=h; T.scrollLeft=sx;
      const H=$('#fkTlH'); if(H){ const R=(ik,ad,hh)=>'<div class="fkSatir fkHd" style="height:'+hh+'px">'+ico(ik)+'<span>'+ad+'</span></div>'; H.innerHTML='<div class="fkRulerH"></div>'+R(IX.video,'Video',52)+R(IX.dalga,'Video sesi',34)+R(IX.yazi,'Yazı ve öğeler',nol*26+6)+R(IX.muzik,'Müzik',nml*26+6); }
      wave(); }
    function wave(){ const T=$('#fkTl'); if(!T) return; T.querySelectorAll('canvas.fkWv').forEach(cn=>{ const m=M(+cn.dataset.mid); if(!m) return; if(m.peaks===undefined) peaks(m); const P=m.peaks; const w=Math.min(6000,Math.max(8,Math.round(cn.parentNode.offsetWidth||8))), hh=26; cn.width=w; cn.height=hh; const g=cn.getContext('2d'); g.clearRect(0,0,w,hh); g.fillStyle=cn.dataset.col; const a=+cn.dataset.in, b=+cn.dataset.out; if(!P){ g.globalAlpha=.4; g.fillRect(0,hh/2-1,w,2); return; } for(let x=0;x<w;x+=2){ const t=a+(x/w)*(b-a); const v=P[Math.min(P.length-1,Math.floor(t*20))]||0; const bh=Math.max(1.5,v*hh); g.fillRect(x,(hh-bh)/2,1.4,bh); } }); }
    async function peaks(m){ m.peaks=null; try{ if(!m.size||m.size>150e6||m.kind==='image') return; const ab=await (await fetch(m.url)).arrayBuffer(); const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext; if(!OC) return; const buf=await new OC(1,44100,44100).decodeAudioData(ab); const d=buf.getChannelData(0), per=Math.max(1,Math.floor(buf.sampleRate/20)), n=Math.ceil(d.length/per), P=new Float32Array(n); let mx=.001; for(let i=0;i<n;i++){ let a=0; const e=Math.min(d.length,(i+1)*per); for(let j=i*per;j<e;j+=8){ const v=Math.abs(d[j]); if(v>a) a=v; } P[i]=a; if(a>mx) mx=a; } for(let i=0;i<n;i++) P[i]=Math.min(1,P[i]/mx*1.05); m.peaks=P; tl(); }catch(_){ m.peaks=null; } }
    function tlPointer(e){ const T=$('#fkTl'); const rect=T.getBoundingClientRect(); const x=e.clientX-rect.left+T.scrollLeft; return x/S.zoom; }
    function baglaTl(){ const T=$('#fkTl');
      T.addEventListener('pointerdown',e=>{ const blok=e.target.closest('[data-k]'); const cr=e.target.closest('#fkRuler');
        if(cr||(!blok&&e.target.closest('.fkSatir'))){ if(!blok){ if(!cr&&e.target.closest('.fkSatir')) sel(null); const mv=ev=>{ seek(tlPointer(ev)); }; mv(e); const up=()=>{ window.removeEventListener('pointermove',mv); window.removeEventListener('pointerup',up); }; window.addEventListener('pointermove',mv); window.addEventListener('pointerup',up); return; } }
        if(!blok) return; const k=blok.dataset.k, id=+blok.dataset.id; const o=(k==='clip'?S.clips:k==='ov'?S.ov:S.music).find(x=>x.id===id); if(!o) return; sel(k,id); const edge=e.target.dataset.e||null; snap(); S.hist.pop(); const pre=JSON.stringify({clips:S.clips,ov:S.ov,music:S.music,fmt:S.fmt}); const t0=tlPointer(e); const orig=JSON.parse(JSON.stringify(o)); let moved=false; const el=blok;
        const mv=ev=>{ const dt=tlPointer(ev)-t0; if(Math.abs(dt)*S.zoom>2) moved=true; if(!moved) return; const m=k==='clip'?M(o.mid):M(o.mid);
          if(k==='clip'){ if(edge==='l'){ const ni=Math.max(0,Math.min(orig.out-.2,orig.in+dt*(o.sp||1))); const mm=M(o.mid); o.in=mm&&mm.kind==='image'?0:ni; if(mm&&mm.kind==='image') o.out=Math.max(.5,orig.out-dt*(o.sp||1)); layout(); }
            else if(edge==='r'){ const mm=M(o.mid); const mx=mm.kind==='image'?60:mm.dur; o.out=Math.max(o.in+.2,Math.min(mx,orig.out+dt*(o.sp||1))); layout(); }
            else{ el.style.transform='translateX('+dt*S.zoom+'px)'; el.style.zIndex=5; const mid=orig.start+len(orig)/2+dt; let idx=0; S.clips.forEach(x=>{ if(x!==o&&x.start+len(x)/2<mid) idx++; }); o._to=idx; return; }
            el.style.left=o.start*S.zoom+'px'; el.style.width=Math.max(14,len(o)*S.zoom)+'px'; tlLight(); }
          else if(k==='ov'||k==='music'){ const L=k==='ov'?o.dur:(o.out-o.in); if(edge==='l'){ const ns=Math.max(0,Math.min(orig.start+L-.3,orig.start+dt)); const d2=ns-orig.start; o.start=ns; if(k==='ov') o.dur=orig.dur-d2; else o.in=orig.in+d2; }
            else if(edge==='r'){ if(k==='ov') o.dur=Math.max(.3,orig.dur+dt); else o.out=Math.max(o.in+.3,Math.min(m?m.dur:1e9,orig.out+dt)); }
            else o.start=Math.max(0,orig.start+dt); el.style.left=o.start*S.zoom+'px'; el.style.width=Math.max(14,(k==='ov'?o.dur:(o.out-o.in))*S.zoom)+'px'; render(); } };
        const up=()=>{ window.removeEventListener('pointermove',mv); window.removeEventListener('pointerup',up); if(moved){ if(k==='clip'&&o._to!=null){ const from=S.clips.indexOf(o); S.clips.splice(from,1); S.clips.splice(Math.min(o._to,S.clips.length),0,o); } delete o._to; S.hist.push(pre); if(S.hist.length>60) S.hist.shift(); S.redo=[]; layout(); S.t=Math.min(S.t,S.total); all(); } };
        window.addEventListener('pointermove',mv); window.addEventListener('pointerup',up); }); }
    function tlLight(){ const T=$('#fkTl'); if(!T) return; S.clips.forEach(c=>{ const el=T.querySelector('[data-k=clip][data-id="'+c.id+'"]'); if(el&&!el.style.transform){ el.style.left=c.start*S.zoom+'px'; el.style.width=Math.max(14,len(c)*S.zoom)+'px'; } }); }

    /* ---------- önizleme üzerinde sürükleme ---------- */
    function baglaTuval(){
      cv.addEventListener('pointerdown',e=>{ const r=cv.getBoundingClientRect(), x=(e.clientX-r.left)*cv.width/r.width, y=(e.clientY-r.top)*cv.height/r.height; let hit=null; for(let i=S.ov.length-1;i>=0;i--){ const o=S.ov[i]; if(S.t<o.start||S.t>=o.start+o.dur) continue; const b=ovBox(c2,o,cv.width,cv.height); if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){ hit=o; break; } }
        if(hit){ sel('ov',hit.id); snap(); ovDrag={o:hit,dx:x/cv.width-hit.x,dy:y/cv.height-hit.y}; cv.setPointerCapture(e.pointerId); } else { const c=act(S.t); if(c) sel('clip',c.id); else sel(null); } });
      cv.addEventListener('pointermove',e=>{ if(!ovDrag) return; const r=cv.getBoundingClientRect(); let nx=(e.clientX-r.left)/r.width-ovDrag.dx, ny=(e.clientY-r.top)/r.height-ovDrag.dy; if(Math.abs(nx-.5)<.015) nx=.5; ovDrag.o.x=nx; ovDrag.o.y=ny; render(); });
      const bit=()=>{ ovDrag=null; }; cv.addEventListener('pointerup',bit); cv.addEventListener('pointercancel',bit); }

    /* ---------- olaylar ---------- */
    host.addEventListener('click',async e=>{ const b=e.target.closest('button'); if(!b) return;
      if(b.id==='fkAna'){ if(S.clips.length&&!confirm('Kurgun kaydedilmedi, çıkmak istiyor musun?')) return; if(ctx.ana) ctx.ana(); return; }
      if(b.dataset.zm){ const z=$('#fkZm'); z.value=Math.max(20,Math.min(240,+z.value+(+b.dataset.zm))); S.zoom=+z.value; tl(); render(); return; }
      if(b.id==='fkPlay'){ S.playing?pause():play(); return; }
      if(b.id==='fkBas2'){ pause(); seek(0); return; }
      if(b.id==='fkOto'){ otoDlg(); return; }
      if(b.id==='fkGeri'){ geri(); return; } if(b.id==='fkIleri'){ ileri(); return; }
      if(b.id==='fkDisa'){ disaAktar($('#fkQ').value); return; }
      if(b.id==='fkBol'){ bol(); return; } if(b.id==='fkSil'||b.id==='dSil'){ sil(); return; }
      if(b.closest('#fkRail')){ kutuTab(b.dataset.k); return; }
      if(b.dataset.ma){ const m=M(+b.dataset.ma); if(m) klibeEkle(m); return; }
      if(b.dataset.mz){ const m=M(+b.dataset.mz); if(m) muzigeEkle(m,Math.min(S.t,S.total)); return; }
      if(b.dataset.lk!=null){ const x=lib[+b.dataset.lk]; b.disabled=true; try{ const bl=await (await fetch(x.url)).blob(); const f=new File([bl],x.ad+'.mp3',{type:bl.type||'audio/mpeg'}); const m=await ekleDosya(f); if(m) muzigeEkle(m,0); }catch(_){ alert('Müzik yüklenemedi'); } b.disabled=false; return; }
      if(b.dataset.ys){ const k=b.dataset.ys; const o={b:{text:'Başlığını yaz',size:110},a:{text:'Alt yazı yazısı',size:60,weight:500},g:{text:'KAMPANYA',size:70,bg:true,bgc:'#FAE81C',color:'#0F1F4A',gol:false},e:{text:'etiket yazısı',size:56,weight:700,color:'#FAE81C'},n:{text:'NEON YAZI',size:110,color:'#FFFFFF',gol:true}}[k]; if(k==='e') o.text='ETİKET YAZISI'; yaziEkle(Object.assign({},o)); return; }
      if(b.dataset.sh){ bicim(b.dataset.sh); return; }
      if(b.dataset.ft){ snap(); const h=$('#fkHep')&&$('#fkHep').checked; S.hepsi=!!h; const c=S.sel&&S.sel.k==='clip'?cur():null; if(h) S.clips.forEach(x=>x.filt=b.dataset.ft); else if(c) c.filt=b.dataset.ft; else return alert('Önce bir klip seç ya da "Tüm kliplere uygula"yı işaretle.'); panel(); render(); return; }
      if(b.dataset.gc){ snap(); const h=$('#fkHep2')&&$('#fkHep2').checked; const c=S.sel&&S.sel.k==='clip'?cur():null; if(h) S.clips.forEach((x,i)=>{ if(i) x.gec=b.dataset.gc; }); else if(c) c.gec=b.dataset.gc; else return alert('Önce bir klip seç.'); panel(); tl(); seekGec(); return; }
      if(b.dataset.dw){ const o=cur(); if(o){ snap(); o.weight=o.weight>=800?500:800; detay(); render(); } return; }
      if(b.dataset.al){ const o=cur(); if(o){ o.align=b.dataset.al; render(); } return; } });
    function seekGec(){ const c=S.sel&&S.sel.k==='clip'?cur():null; if(c) seek(c.start+.15); }
    host.addEventListener('change',async e=>{ const t=e.target;
      if(t.id==='fkF'){ const ek=await dosyalar([...t.files]); t.value=''; ek.forEach(m=>{ if(m.kind!=='audio') klibeEkle(m); }); return; }
      if(t.id==='fkA'){ await dosyalar([...t.files]); t.value=''; return; }
      if(t.id==='fkFmt'){ snap(); S.fmt=t.value; boyut(); render(); return; }
      if(t.id==='fkQ'){ detay(); return; }
      const o=cur(); if(!o) return; snap();
      if(t.id==='dSp'){ const old=len(o); o.sp=+t.value; layout(); all(); } else if(t.id==='dFit'){ o.fit=t.value; render(); } else if(t.id==='dMute'){ o.mute=t.checked; } else if(t.id==='dBg'){ o.bg=t.checked; render(); } else if(t.id==='dGol'){ o.gol=t.checked; render(); } else if(t.id==='dAn'){ o.anim=t.value; render(); } else if(t.id==='dDur'){ o.out=o.in+Math.max(.5,+t.value)*(o.sp||1); layout(); all(); }
      else if(t.id==='dSt'){ o.start=Math.max(0,+t.value); tl(); render(); } else if(t.id==='dDu'){ o.dur=Math.max(.3,+t.value); tl(); render(); } });
    host.addEventListener('input',e=>{ const t=e.target; if(t.id==='fkAd'){ S.ad=t.value; if(!cur()) detay(); return; } if(t.id==='fkZm'){ S.zoom=+t.value; tl(); render(); return; } const o=cur(); if(!o) return;
      if(t.id==='dT'){ o.text=t.value; render(); tl(); } else if(t.id==='dSz'){ o.size=+t.value; render(); } else if(t.id==='dCl'){ o.color=t.value; render(); } else if(t.id==='dW'){ o.w=t.value/100; render(); }
      else if(t.id==='dVol'){ o.vol=t.value/100; } else if(t.id==='dGs'){ o.gs=t.value/10; } else if(t.id==='dMv'){ o.vol=t.value/100; } else if(t.id==='dFi'){ o.fi=t.value/10; } else if(t.id==='dFo'){ o.fo=t.value/10; } });
    const tus=e=>{ if(!host.isConnected||document.querySelector('.mdl')) return; const tag=(e.target.tagName||'').toLowerCase(); const yazi=tag==='input'&&!['range','checkbox','color'].includes(e.target.type)||tag==='textarea'||tag==='select';
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){ if(yazi) return; e.preventDefault(); e.shiftKey?ileri():geri(); return; } if(yazi) return;
      if(e.key===' '){ e.preventDefault(); S.playing?pause():play(); } else if((e.key==='Delete'||e.key==='Backspace')&&cur()){ e.preventDefault(); sil(); } else if(e.key==='ArrowLeft'){ seek(S.t-(e.shiftKey?1:1/30)); } else if(e.key==='ArrowRight'){ seek(S.t+(e.shiftKey?1:1/30)); } };
    document.addEventListener('keydown',tus);
    host.addEventListener('dragover',e=>{ if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
    host.addEventListener('drop',async e=>{ if(!(e.dataTransfer&&e.dataTransfer.files.length)) return; e.preventDefault(); const ek=await dosyalar([...e.dataTransfer.files]); ek.forEach(m=>{ if(m.kind==='audio') muzigeEkle(m,Math.min(S.t,S.total)); else klibeEkle(m); }); });
    addEventListener('resize',()=>{ if(host.isConnected&&cv){ boyut(); render(); } });
    addEventListener('beforeunload',e=>{ if(host.isConnected&&S.clips.length){ e.preventDefault(); e.returnValue=''; } });

    shell(); baglaTuval(); baglaTl(); kutuTab('medya'); detay(); tl(); render();
    (async()=>{ try{ const u=ctx.logoUrl?await ctx.logoUrl():null; if(u) S.logo=await loadImg(u); }catch(_){} })();
    window.__film=S;
  }};
})();
