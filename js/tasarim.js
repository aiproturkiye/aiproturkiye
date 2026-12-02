/* AI Pro Tasarım stüdyosu: sürükle-bırak editör. Her şey tarayıcıda çizilir (canvas); dosyalar cihazdan çıkmaz. */
(function(){
  const FORMATS={post:{ad:'Gönderi 4:5',w:1080,h:1350},kare:{ad:'Kare 1:1',w:1080,h:1080},hikaye:{ad:'Hikaye 9:16',w:1080,h:1920}};
  const THEMES=[
    {ad:'Lacivert ve sarı',bg:'#0F1F4A',bg2:'#1A2D63',fg:'#FFFFFF',ac:'#FAE81C',acfg:'#0F1F4A'},
    {ad:'Beyaz ve lacivert',bg:'#FFFFFF',bg2:'#EEF1F8',fg:'#0F1F4A',ac:'#2F5BD3',acfg:'#FFFFFF'},
    {ad:'Siyah ve altın',bg:'#111111',bg2:'#232323',fg:'#FFFFFF',ac:'#E8C36A',acfg:'#111111'},
    {ad:'Kırmızı ve beyaz',bg:'#B5161F',bg2:'#8F1019',fg:'#FFFFFF',ac:'#FFFFFF',acfg:'#B5161F'},
    {ad:'Zümrüt',bg:'#0E5A44',bg2:'#0A4533',fg:'#F7F1DC',ac:'#F2C94C',acfg:'#0E3B2C'},
    {ad:'Pudra ve mor',bg:'#F8DCE5',bg2:'#F2C4D3',fg:'#4A1B45',ac:'#7B2D7A',acfg:'#FFFFFF'},
    {ad:'Turuncu ve lacivert',bg:'#F58220',bg2:'#E06D0C',fg:'#FFFFFF',ac:'#0F1F4A',acfg:'#FFFFFF'},
    {ad:'Mavi',bg:'#2F5BD3',bg2:'#2147A8',fg:'#FFFFFF',ac:'#FAE81C',acfg:'#0F1F4A'}
  ];
  const LAYOUTS=['Merkez','Sol blok','Çerçeve','Alt panel','Daire','Şerit','Üst bant','Köşe kart'];
  const FOTOLAR=['spor-hero','spor-a','spor-b','spor-c','saglik-b','saglik-blob1','saglik-blob3','tekstil-hero','tekstil-a','tekstil-b','tekstil-c','tekstil-blob1','tekstil-blob3','spor-blob1'];
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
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
  const FONT=(w,s)=>w+' '+s+'px Montserrat, system-ui, sans-serif';
  const scratch=document.createElement('canvas').getContext('2d');
  function wrap(c,text,maxW,size,weight){
    c.font=FONT(weight,size); const out=[];
    String(text).split('\n').forEach(par=>{ const words=par.split(/\s+/).filter(Boolean); let cur=''; if(!words.length){ out.push(''); return; }
      for(const w of words){ const t=cur?cur+' '+w:w; if(c.measureText(t).width<=maxW||!cur) cur=t; else{ out.push(cur); cur=w; } } if(cur) out.push(cur); });
    return out;
  }
  function fitSize(text,w,h,max,min,weight){ for(let s=max;s>=min;s-=4){ const L=wrap(scratch,text,w,s,weight); if(L.length*s*1.15<=h&&L.every(l=>scratch.measureText(l).width<=w+1)) return s; } return min; }
  function lum(hex){ const n=parseInt(hex.slice(1),16); return (0.299*(n>>16)+0.587*((n>>8)&255)+0.114*(n&255))/255; }
  function loadImg(src){ return new Promise(r=>{ const i=new Image(); if(!/^data:|^blob:/.test(src)) i.crossOrigin='anonymous'; i.onload=()=>r(i); i.onerror=()=>r(null); i.src=src; }); }
  function rrect(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }

  /* ---- şablonlar: öğe listesi üretir ---- */
  let UID=1; const mk=(o)=>Object.assign({id:UID++,x:0,y:0,shadow:'yok',gp:50},o);
  function T(role,text,x,y,size,color,o){ return mk(Object.assign({t:'text',role,text,x,y,size,color,weight:800,align:'center',w:900},o||{})); }
  function Rc(x,y,w,h,color,o){ return mk(Object.assign({t:'shape',kind:'rect',x:x+w/2,y:y+h/2,w,h,color,radius:0,alpha:1},o||{})); }
  function Ci(cx,cy,d,color,o){ return mk(Object.assign({t:'shape',kind:'circle',x:cx,y:cy,w:d,h:d,color,alpha:1},o||{})); }
  function build(li,Th,F,fl){
    const W=F.w,H=F.h,it=[]; const hd=fl.baslik||'Başlığını yaz', sb=fl.alt||'', fm=fl.firma||'', tl=fl.iletisim||'';
    const foot=(x,y,col,al,w)=>{ if(fm) it.push(T('firma',fm,x,y,34,col,{align:al,w:w||800,weight:800})); if(tl) it.push(T('tel',tl,x,y+(fm?46:0),30,col,{align:al,w:w||800,weight:600})); };
    const logo=(x,y,w)=>it.push(mk({t:'logo',x,y,w}));
    const head=(x,y,w,h,col,al,max)=>{ const s=fitSize(hd,w,h,max||150,48,800); it.push(T('baslik',hd,x,y,s,col,{align:al,w})); return s; };
    const sub=(x,y,w,col,al,sz)=>{ if(sb) it.push(T('alt',sb,x,y,sz||44,col,{align:al,w,weight:500})); };
    if(li===0){
      it.push(Rc(0,0,W,18,Th.ac)); it.push(Ci(W/2,H*.5,W*.82,Th.bg2));
      logo(W/2,H*.11,230); head(W/2,H*.47,W*.8,H*.3,Th.fg,'center'); sub(W/2,H*.68,W*.74,Th.fg,'center'); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===1){
      it.push(Rc(0,0,34,H,Th.ac)); logo(W*.2,H*.9,230);
      head(W*.52,H*.38,W*.78,H*.4,Th.fg,'left'); sub(W*.52,H*.64,W*.74,Th.fg,'left'); it.push(Rc(W*.13,H*.78,160,10,Th.ac)); foot(W*.52,H*.9,Th.fg,'left',W*.5);
      it[it.length-1].x=W*.7;
    } else if(li===2){
      it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-110,h:H-110,color:Th.ac,lw:10}));
      logo(W/2,H*.15,230); head(W/2,H*.47,W*.7,H*.3,Th.fg,'center'); sub(W/2,H*.66,W*.66,Th.fg,'center'); foot(W/2,H*.86,Th.fg,'center');
    } else if(li===3){
      const ph=H*.36; it.push(Rc(0,H-ph,W,ph,Th.ac)); logo(W*.2,H*.1,230);
      head(W/2,H*.3,W*.84,H*.34,Th.fg,'center',140); sub(W/2,H-ph+ph*.2,W*.8,Th.acfg,'center',44); foot(W/2,H-ph+ph*.62,Th.acfg,'center');
    } else if(li===4){
      const d=W*.78; it.push(Ci(W/2,H*.43,d,Th.ac)); logo(W*.8,H*.09,210);
      head(W/2,H*.43,d*.7,d*.56,Th.acfg,'center',130); sub(W/2,H*.43+d/2+50,W*.8,Th.fg,'center'); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===5){
      logo(W/2,H*.12,230); it.push(Rc(0,H*.33,W,H*.3,Th.ac)); head(W/2,H*.48,W*.82,H*.22,Th.acfg,'center',130);
      sub(W/2,H*.7,W*.78,Th.fg,'center'); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===6){
      const bh=H*.17; it.push(Rc(0,0,W,bh,Th.ac)); logo(W*.2,bh/2,200); if(fm) it.push(T('firma',fm,W*.62,bh/2,40,Th.acfg,{align:'left',w:W*.46,weight:800}));
      head(W*.5,H*.5,W*.84,H*.36,Th.fg,'left',140); sub(W*.5,H*.7,W*.82,Th.fg,'left'); if(tl) it.push(T('tel',tl,W*.5,H*.9,38,Th.ac,{align:'left',w:W*.82,weight:800}));
    } else {
      it.push(Ci(W*.92,H*.08,W*.5,Th.ac)); logo(W*.2,H*.09,220);
      head(W*.5,H*.42,W*.84,H*.34,Th.fg,'left',140);
      it.push(mk({t:'shape',kind:'rect',x:W*.5,y:H*.78,w:W*.86,h:H*.2,color:Th.bg2,radius:34,alpha:1}));
      sub(W*.5,H*.745,W*.76,Th.fg,'left',40); foot(W*.5,H*.8,Th.ac,'left',W*.76);
    }
    return it;
  }
  function mirror(items,W){ items.forEach(i=>{ i.x=W-i.x; if(i.align==='left') i.align='right'; else if(i.align==='right') i.align='left'; }); }

  window.TasarimStudyo={ render(root,ctx){
    const P=ctx.P||{}, days=(ctx.days||[]).filter(d=>/Özel|Dini|Resmî/.test(d.tur));
    const S={fmt:'post',th:0,li:0,flip:false,fld:{baslik:'',alt:'',firma:P.firma_adi||'',iletisim:P.telefon||''},
      items:[],sel:null,bg:{foto:null,dim:.35},logo:null,tab:'sablon',fotoMod:'bg',hist:[]};
    const F=()=>FORMATS[S.fmt], Th=()=>THEMES[S.th], ThE=()=>Object.assign({},THEMES[S.th],S.bg.foto?{fg:'#FFFFFF'}:{});
    root.innerHTML=`<div class="tsHead"><h1>Tasarım stüdyosu</h1><p class="muted">Şablon seç, yazıyı ve logoyu parmağınla ya da fareyle sürükle, indir.</p></div>
    <div class="ts"><div class="tsSol"><div class="tsCanvasKutu" id="tsKutu"><canvas id="tsC"></canvas></div>
      <div class="tsAlt"><button class="btn" id="tsFark">Farklı tasarım ver</button><button class="btn" id="tsGeri">Geri al</button><button class="btn pri" id="tsInd">PNG indir</button><button class="btn" id="tsGon">AI Pro'ya gönder</button></div></div>
    <div class="tsSag"><div class="tsTabs" id="tsTabs"><button data-k="sablon">Şablon</button><button data-k="yazi">Yazı</button><button data-k="foto">Fotoğraf</button><button data-k="logo">Logo</button><button data-k="bicim">Biçim</button></div>
      <div class="tsPanel" id="tsPanel"></div><div class="tsSecili" id="tsSecili"></div></div></div>`;
    const $=s=>root.querySelector(s), cv=$('#tsC'), c=cv.getContext('2d');

    /* ---- çizim ---- */
    function gol(c2,i,scale){
      if(i.shadow==='yok') return;
      const a=0.25+i.gp/100*0.65, bl=(10+i.gp*0.4)*scale, off=Math.max(4,(i.size||60)*0.09)*(i.t==='text'?1:0.6)*scale*(i.t==='text'?1:1.6);
      c2.shadowColor='rgba(0,0,0,'+a+')'; c2.shadowBlur=bl; c2.shadowOffsetX=0; c2.shadowOffsetY=i.shadow==='alt'?off:i.shadow==='ust'?-off:0;
    }
    function bbox(i){
      if(i.t==='text'){ const L=wrap(scratch,i.text,i.w,i.size,i.weight); const h=Math.max(1,L.length)*i.size*1.15; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h,L}; }
      if(i.t==='logo'){ if(!S.logo) return {x:i.x-i.w/2,y:i.y-i.w/4,w:i.w,h:i.w/2}; const h=i.w*S.logo.height/S.logo.width; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h}; }
      if(i.t==='image'){ const h=i.w*i.img.height/i.img.width; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h}; }
      return {x:i.x-i.w/2,y:i.y-i.h/2,w:i.w,h:i.h};
    }
    function koyu(){ return S.bg.foto?true:lum(Th().bg)<0.45; }
    function draw(c2,W,H,scale,ui){
      c2.save(); c2.scale(scale,scale); c2.clearRect(0,0,W,H);
      const t=Th(); const g=c2.createLinearGradient(0,0,W,H); g.addColorStop(0,t.bg); g.addColorStop(1,t.bg2); c2.fillStyle=g; c2.fillRect(0,0,W,H);
      if(S.bg.foto){ const im=S.bg.foto, r=Math.max(W/im.width,H/im.height), iw=im.width*r, ih=im.height*r; c2.drawImage(im,(W-iw)/2,(H-ih)/2,iw,ih); c2.fillStyle='rgba(0,0,0,'+S.bg.dim+')'; c2.fillRect(0,0,W,H); }
      S.items.forEach(i=>{ c2.save(); c2.globalAlpha=1;
        if(i.t==='shape'){ c2.globalAlpha=i.alpha==null?1:i.alpha; c2.fillStyle=i.color; c2.strokeStyle=i.color; gol(c2,i,1);
          if(i.kind==='circle'){ c2.beginPath(); c2.arc(i.x,i.y,i.w/2,0,7); c2.fill(); }
          else if(i.kind==='frame'){ c2.lineWidth=i.lw||10; c2.strokeRect(i.x-i.w/2,i.y-i.h/2,i.w,i.h); }
          else{ rrect(c2,i.x-i.w/2,i.y-i.h/2,i.w,i.h,i.radius||0); c2.fill(); } }
        else if(i.t==='text'){ const b=bbox(i); gol(c2,i,1); c2.fillStyle=i.color; c2.textBaseline='top'; c2.font=FONT(i.weight,i.size); c2.textAlign=i.align==='left'?'left':i.align==='right'?'right':'center';
          const tx=i.align==='left'?b.x:i.align==='right'?b.x+b.w:i.x; b.L.forEach((l,k)=>c2.fillText(l,tx,b.y+k*i.size*1.15+i.size*0.075)); }
        else if(i.t==='logo'||i.t==='image'){ const im=i.t==='logo'?S.logo:i.img; const b=bbox(i);
          if(!im){ if(ui){ c2.setLineDash([14,10]); c2.lineWidth=4; c2.strokeStyle=koyu()?'#fff':'#0F1F4A'; c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]); c2.fillStyle=c2.strokeStyle; c2.font=FONT(700,28); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('LOGO',i.x,i.y); } }
          else{ if(i.t==='logo'&&koyu()){ const p=b.h*0.18; c2.fillStyle='#fff'; rrect(c2,b.x-p,b.y-p,b.w+2*p,b.h+2*p,p*1.2); c2.fill(); }
            gol(c2,i,1); if(i.rad){ rrect(c2,b.x,b.y,b.w,b.h,i.rad*Math.min(b.w,b.h)/2); c2.save(); c2.clip(); c2.drawImage(im,b.x,b.y,b.w,b.h); c2.restore(); } else c2.drawImage(im,b.x,b.y,b.w,b.h); } }
        c2.restore(); });
      if(ui){
        if(S.snap){ c2.strokeStyle='rgba(47,91,211,.9)'; c2.lineWidth=3; if(S.snap.x){ c2.beginPath(); c2.moveTo(W/2,0); c2.lineTo(W/2,H); c2.stroke(); } if(S.snap.y){ c2.beginPath(); c2.moveTo(0,H/2); c2.lineTo(W,H/2); c2.stroke(); } }
        const i=S.items.find(x=>x.id===S.sel); if(i){ const b=bbox(i); c2.strokeStyle='#2F5BD3'; c2.lineWidth=4; c2.setLineDash([16,10]); c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]); c2.fillStyle='#2F5BD3'; c2.beginPath(); c2.arc(b.x+b.w,b.y+b.h,22,0,7); c2.fill(); c2.strokeStyle='#fff'; c2.lineWidth=4; c2.stroke(); } }
      c2.restore();
    }
    function boyutla(){ const f=F(); cv.width=f.w; cv.height=f.h; const kutu=$('#tsKutu'); const mob=innerWidth<=860; const maxH=mob?innerHeight*.5:innerHeight-190; const wMax=Math.min(kutu.parentElement.clientWidth||600, maxH*f.w/f.h); cv.style.width=wMax+'px'; cv.style.height=(wMax*f.h/f.w)+'px'; }
    function ciz(){ draw(c,F().w,F().h,1,true); thumbCiz(); }
    function thumbCiz(){ root.querySelectorAll('canvas[data-th]').forEach(tc=>{ const li=+tc.dataset.th; const f=F(); const save={items:S.items,sel:S.sel,snap:S.snap}; S.items=build(li,ThE(),f,S.fld); if(S.flip&&[1,4,7].includes(li)) mirror(S.items,f.w); S.items.forEach(i=>{ if(i.t==='logo') i.t='logo'; }); S.sel=null; S.snap=null; const sc=tc.width/f.w; tc.height=f.h*sc; tc.getContext('2d').clearRect(0,0,tc.width,tc.height); draw(tc.getContext('2d'),f.w,f.h,sc,false); S.items=save.items; S.sel=save.sel; S.snap=save.snap; }); }
    function snapshot(){ S.hist.push({items:S.items.map(i=>Object.assign({},i)),th:S.th,li:S.li,fmt:S.fmt,flip:S.flip,fld:Object.assign({},S.fld),bg:Object.assign({},S.bg)}); if(S.hist.length>40) S.hist.shift(); }
    function geri(){ const h=S.hist.pop(); if(!h) return; S.items=h.items; S.th=h.th; S.li=h.li; S.fmt=h.fmt; S.flip=h.flip; S.fld=h.fld; S.bg=h.bg; S.sel=null; boyutla(); panel(); ciz(); }
    function uygula(li,flip){ snapshot(); const keep=S.items.filter(i=>(i.t==='image')||(i.t==='text'&&!i.role)); S.li=li; if(flip!=null) S.flip=flip; const yeni=build(S.li,ThE(),F(),S.fld); if(S.flip&&[1,4,7].includes(S.li)) mirror(yeni,F().w); S.items=yeni.concat(keep); S.sel=null; panel(); ciz(); }
    function yaziRengi(){ const fg=S.bg.foto?'#FFFFFF':Th().fg, eski=S.bg.foto?Th().fg:'#FFFFFF'; S.items.forEach(i=>{ if(i.t==='text'&&i.role&&(i.color||'').toUpperCase()===eski.toUpperCase()&&!(i.color==='#FFFFFF'&&Th().fg==='#FFFFFF')) i.color=fg; }); }
    function alanGuncelle(){ S.items.forEach(i=>{ if(i.role==='baslik') i.text=S.fld.baslik||'Başlığını yaz'; if(i.role==='alt') i.text=S.fld.alt; if(i.role==='firma') i.text=S.fld.firma; if(i.role==='tel') i.text=S.fld.iletisim; }); }

    /* ---- sürükleme ---- */
    let drag=null;
    function pos(e){ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}; }
    cv.addEventListener('pointerdown',e=>{ const p=pos(e); const sc=cv.width/cv.getBoundingClientRect().width;
      const cur=S.items.find(x=>x.id===S.sel); if(cur){ const b=bbox(cur); if(Math.hypot(p.x-(b.x+b.w),p.y-(b.y+b.h))<34*Math.max(1,sc*.7)){ snapshot(); drag={m:'olcek',i:cur,p0:p,s0:cur.size,w0:cur.w,h0:cur.h,d0:Math.hypot(p.x-cur.x,p.y-cur.y)}; cv.setPointerCapture(e.pointerId); return; } }
      let hit=null; for(let k=S.items.length-1;k>=0;k--){ const i=S.items[k]; const b=bbox(i); if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){ hit=i; break; } }
      S.sel=hit?hit.id:null; if(hit){ snapshot(); drag={m:'tasi',i:hit,dx:p.x-hit.x,dy:p.y-hit.y}; cv.setPointerCapture(e.pointerId); } secili(); ciz(); });
    cv.addEventListener('pointermove',e=>{ if(!drag) return; const p=pos(e), i=drag.i;
      if(drag.m==='tasi'){ let x=p.x-drag.dx,y=p.y-drag.dy; S.snap={x:Math.abs(x-F().w/2)<14,y:Math.abs(y-F().h/2)<14}; if(S.snap.x) x=F().w/2; if(S.snap.y) y=F().h/2; i.x=x; i.y=y; }
      else{ const k=Math.max(.15,Math.hypot(p.x-i.x,p.y-i.y)/Math.max(10,drag.d0)); if(i.t==='text') i.size=Math.max(16,Math.min(400,Math.round(drag.s0*k))); else{ i.w=Math.max(30,drag.w0*k); if(i.h) i.h=drag.h0*k; } }
      ciz(); });
    const bit=()=>{ if(drag){ drag=null; S.snap=null; secili(); ciz(); } };
    cv.addEventListener('pointerup',bit); cv.addEventListener('pointercancel',bit);

    /* ---- paneller ---- */
    function sw(id,val){ return THEMES.map((t,k)=>'').join(''); }
    function panel(){
      root.querySelectorAll('#tsTabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===S.tab));
      const p=$('#tsPanel'); const f=S.fld;
      if(S.tab==='sablon'){ p.innerHTML='<div class="tsIzgara">'+LAYOUTS.map((n,k)=>'<button class="tsTh'+(k===S.li?' on':'')+'" data-li="'+k+'"><canvas data-th="'+k+'" width="150"></canvas><span>'+n+'</span></button>').join('')+'</div><p class="muted small">Seçince yazın ve logon otomatik yerleşir. Sonra istediğini sürükle.</p>'; }
      else if(S.tab==='yazi'){
        p.innerHTML='<label for="tsKonu">Konu</label><select id="tsKonu"><option value="">Serbest metin yazacağım</option>'+days.map((d,k)=>'<option value="'+k+'">'+esc(d.ad)+'</option>').join('')+'</select>'+
        '<label for="tsB">Başlık</label><textarea id="tsB" rows="2" maxlength="140" placeholder="Örn. Yeni sezon başladı">'+esc(f.baslik)+'</textarea>'+
        '<label for="tsA">Alt yazı</label><input id="tsA" maxlength="160" placeholder="Örn. Randevu için bize yazın" value="'+esc(f.alt)+'">'+
        '<div class="tsIki"><div><label for="tsF">Firma adı</label><input id="tsF" value="'+esc(f.firma)+'"></div><div><label for="tsT">İletişim</label><input id="tsT" value="'+esc(f.iletisim)+'"></div></div>'+
        '<button class="btn" id="tsYeniYazi">+ Yeni yazı kutusu ekle</button>';
      }
      else if(S.tab==='foto'){
        p.innerHTML='<div class="tsSeg"><button data-fm="bg" class="'+(S.fotoMod==='bg'?'on':'')+'">Arka plan yap</button><button data-fm="ekle" class="'+(S.fotoMod==='ekle'?'on':'')+'">Üstüne ekle</button></div>'+
        '<div class="tsFotolar">'+FOTOLAR.map(n=>'<button data-ft="'+n+'"><img src="sablon/img/'+n+'.jpg" alt="" loading="lazy"></button>').join('')+'</div>'+
        '<label class="btn" style="display:inline-block;cursor:pointer;margin-top:8px">Kendi fotoğrafını yükle<input type="file" id="tsFoto" accept="image/*" hidden></label>'+
        (S.bg.foto?'<label for="tsDim">Arka plan karartma</label><input type="range" id="tsDim" min="0" max="80" value="'+Math.round(S.bg.dim*100)+'"><button class="btn sm" id="tsFotoSil">Arka plan fotoğrafını kaldır</button>':'');
      }
      else if(S.tab==='logo'){
        p.innerHTML='<p>'+(S.logo?'Logon yerleşti. Sahnede sürükleyip yerini ve boyutunu değiştirebilirsin.':'Henüz logon yok. Yükleyince firmana kaydedilir.')+'</p><label class="btn" style="display:inline-block;cursor:pointer">Logo yükle<input type="file" id="tsLogo" accept="image/*" hidden></label>'+
        '<div class="row" style="margin-top:10px"><button class="btn" id="tsLogoEkle">Sahneye logo ekle</button>'+(S.logo?'<button class="btn" id="tsLogoSil">Logoyu kaldır</button>':'')+'</div>';
      }
      else{
        p.innerHTML='<label for="tsFmt">Boyut</label><select id="tsFmt">'+Object.keys(FORMATS).map(k=>'<option value="'+k+'"'+(k===S.fmt?' selected':'')+'>'+FORMATS[k].ad+'</option>').join('')+'</select>'+
        '<label>Renk</label><div class="tsRenkler">'+THEMES.map((t,k)=>'<button data-th2="'+k+'" title="'+esc(t.ad)+'" class="'+(k===S.th?'on':'')+'" style="background:linear-gradient(135deg,'+t.bg+' 50%,'+t.ac+' 50%)"></button>').join('')+'</div>'+
        '<button class="btn" id="tsAyna">Yönü çevir (sol/sağ)</button>';
      }
      if(S.tab==='sablon') thumbCiz(); secili();
    }
    function secili(){
      const i=S.items.find(x=>x.id===S.sel), p=$('#tsSecili'); if(!i){ p.innerHTML='<p class="muted small">Sahnedeki bir öğeye dokun: yazı, logo ya da fotoğraf. Sürükleyerek taşı, köşedeki mavi noktayla büyüt.</p>'; return; }
      let h='<div class="tsSecBas"><b>'+({text:'Yazı',logo:'Logo',image:'Fotoğraf',shape:'Şekil'}[i.t])+'</b><span><button class="btn sm" data-a="on">Öne al</button><button class="btn sm" data-a="ort">Ortala</button><button class="btn sm bad" data-a="sil">Sil</button></span></div>';
      if(i.t==='text'){ h+='<label for="sT">Yazı</label><textarea id="sT" rows="2">'+esc(i.text)+'</textarea><label for="sS">Boyut</label><input type="range" id="sS" min="20" max="300" value="'+i.size+'"><label for="sW">Satır genişliği</label><input type="range" id="sW" min="200" max="1040" value="'+i.w+'">'+
        '<div class="tsIki"><div><label for="sC">Renk</label><input type="color" id="sC" value="'+i.color+'"></div><div><label>Hizalama</label><div class="tsSeg"><button data-al="left" class="'+(i.align==='left'?'on':'')+'">Sol</button><button data-al="center" class="'+(i.align==='center'?'on':'')+'">Orta</button><button data-al="right" class="'+(i.align==='right'?'on':'')+'">Sağ</button></div></div></div><label><input type="checkbox" id="sK"'+(i.weight>=800?' checked':'')+'> Kalın</label>'; }
      else if(i.t==='shape'){ h+='<label for="sC">Renk</label><input type="color" id="sC" value="'+i.color+'">'; }
      else{ h+='<label for="sS">Boyut</label><input type="range" id="sS" min="60" max="1100" value="'+Math.round(i.w)+'">'; if(i.t==='image') h+='<label for="sR">Köşe yuvarlama</label><input type="range" id="sR" min="0" max="100" value="'+Math.round((i.rad||0)*100)+'">'; }
      h+='<label>Gölge</label><div class="tsSeg"><button data-g="yok" class="'+(i.shadow==='yok'?'on':'')+'">Yok</button><button data-g="alt" class="'+(i.shadow==='alt'?'on':'')+'">Alt</button><button data-g="ust" class="'+(i.shadow==='ust'?'on':'')+'">Üst</button><button data-g="cevre" class="'+(i.shadow==='cevre'?'on':'')+'">Çevre</button></div>'+(i.shadow!=='yok'?'<label for="sG">Gölge gücü</label><input type="range" id="sG" min="0" max="100" value="'+i.gp+'">':'');
      p.innerHTML=h;
    }
    const cur=()=>S.items.find(x=>x.id===S.sel);

    /* ---- olaylar ---- */
    root.addEventListener('click',async e=>{ const b=e.target.closest('button'); if(!b) return;
      if(b.closest('#tsTabs')){ S.tab=b.dataset.k; panel(); return; }
      if(b.dataset.li!=null){ uygula(+b.dataset.li); return; }
      if(b.dataset.th2!=null){ snapshot(); S.th=+b.dataset.th2; panel(); ciz(); return; }
      if(b.dataset.fm){ S.fotoMod=b.dataset.fm; panel(); return; }
      if(b.dataset.ft){ const im=await loadImg('sablon/img/'+b.dataset.ft+'.jpg'); if(!im) return; snapshot(); if(S.fotoMod==='bg'){ S.bg.foto=im; yaziRengi(); } else{ S.items.push(mk({t:'image',img:im,x:F().w/2,y:F().h/2,w:F().w*.6,rad:0})); S.sel=S.items[S.items.length-1].id; } panel(); ciz(); return; }
      if(b.id==='tsFotoSil'){ snapshot(); S.bg.foto=null; yaziRengi(); panel(); ciz(); return; }
      if(b.id==='tsYeniYazi'){ snapshot(); const n=T(null,'Yeni yazı',F().w/2,F().h/2,90,Th().fg,{w:800}); S.items.push(n); S.sel=n.id; secili(); ciz(); return; }
      if(b.id==='tsLogoEkle'){ if(!S.items.some(i=>i.t==='logo')){ snapshot(); const n=mk({t:'logo',x:F().w/2,y:F().h*.12,w:230}); S.items.push(n); S.sel=n.id; secili(); ciz(); } return; }
      if(b.id==='tsLogoSil'){ S.logo=null; try{ localStorage.removeItem('aipro_logo'); }catch(_){} panel(); ciz(); return; }
      if(b.id==='tsAyna'){ uygula(S.li,!S.flip); return; }
      if(b.id==='tsFark'){ let li=Math.floor(Math.random()*LAYOUTS.length); if(li===S.li) li=(li+1)%LAYOUTS.length; let th=Math.floor(Math.random()*THEMES.length); if(th===S.th) th=(th+1)%THEMES.length; snapshot(); S.th=th; S.hist.pop(); uygula(li,Math.random()<.5); return; }
      if(b.id==='tsGeri'){ geri(); return; }
      if(b.id==='tsInd'){ const o=document.createElement('canvas'); o.width=F().w; o.height=F().h; const sel=S.sel; S.sel=null; draw(o.getContext('2d'),F().w,F().h,1,false); S.sel=sel; o.toBlob(bl=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download='ai-pro-tasarim.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); },'image/png'); return; }
      if(b.id==='tsGon'){ ctx.talepAc&&ctx.talepAc({baslik:'Tasarım talebi',ipucu:'Ne tasarlansın? Yazın, görselin için ekibe not bırakın.',ozet:'Konu/başlık: '+(S.fld.baslik||'-')+'\nAlt yazı: '+(S.fld.alt||'-')+'\nBoyut: '+F().ad+'\nRenk: '+Th().ad}); return; }
      const a=b.dataset.a, i=cur();
      if(a&&i){ snapshot(); if(a==='sil'){ S.items=S.items.filter(x=>x.id!==i.id); S.sel=null; } else if(a==='on'){ S.items=S.items.filter(x=>x.id!==i.id).concat(i); } else if(a==='ort'){ i.x=F().w/2; } secili(); ciz(); return; }
      if(b.dataset.al&&i){ i.align=b.dataset.al; secili(); ciz(); return; }
      if(b.dataset.g&&i){ snapshot(); i.shadow=b.dataset.g; secili(); ciz(); return; } });
    root.addEventListener('input',async e=>{ const t=e.target, i=cur();
      if(t.id==='tsKonu'){ const d=days[+t.value]; if(d){ S.fld.baslik=headline(d); $('#tsB').value=S.fld.baslik; alanGuncelle(); ciz(); } return; }
      if(t.id==='tsB'||t.id==='tsA'||t.id==='tsF'||t.id==='tsT'){ S.fld[{tsB:'baslik',tsA:'alt',tsF:'firma',tsT:'iletisim'}[t.id]]=t.value; const roleItem=S.items.some(x=>x.role==='baslik'); alanGuncelle(); if((t.id==='tsA'||t.id==='tsF'||t.id==='tsT')&&!S.items.some(x=>x.role===({tsA:'alt',tsF:'firma',tsT:'tel'}[t.id]))) { const keep=S.items.filter(x=>x.t==='image'||(x.t==='text'&&!x.role)); const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&[1,4,7].includes(S.li)) mirror(y,F().w); S.items=y.concat(keep); } ciz(); return; }
      if(t.id==='tsDim'){ S.bg.dim=t.value/100; ciz(); return; }
      if(t.id==='tsFmt'){ snapshot(); S.fmt=t.value; boyutla(); S.hist.pop(); uygula(S.li); return; }
      if(t.id==='tsFoto'||t.id==='tsLogo'){ const f=t.files[0]; if(!f) return; if(f.size>12*1024*1024){ alert('Dosya 12 MB üstünde'); return; } const rd=new FileReader(); rd.onload=async()=>{ const im=await loadImg(rd.result); if(!im) return; snapshot();
          if(t.id==='tsLogo'){ S.logo=im; try{ localStorage.setItem('aipro_logo',rd.result); }catch(_){} if(!S.items.some(x=>x.t==='logo')) S.items.push(mk({t:'logo',x:F().w/2,y:F().h*.12,w:230})); }
          else if(S.fotoMod==='bg'){ S.bg.foto=im; yaziRengi(); } else{ const n=mk({t:'image',img:im,x:F().w/2,y:F().h/2,w:F().w*.6,rad:0}); S.items.push(n); S.sel=n.id; }
          panel(); ciz(); }; rd.readAsDataURL(f); return; }
      if(!i) return;
      if(t.id==='sT'){ i.text=t.value; if(i.role==='baslik') S.fld.baslik=t.value; ciz(); }
      else if(t.id==='sS'){ if(i.t==='text') i.size=+t.value; else{ const r=i.h?i.h/i.w:0; i.w=+t.value; if(r) i.h=i.w*r; } ciz(); }
      else if(t.id==='sW'){ i.w=+t.value; ciz(); }
      else if(t.id==='sC'){ i.color=t.value; ciz(); }
      else if(t.id==='sR'){ i.rad=t.value/100; ciz(); }
      else if(t.id==='sG'){ i.gp=+t.value; ciz(); }
      else if(t.id==='sK'){ i.weight=t.checked?800:500; ciz(); } });

    /* ---- başlangıç ---- */
    (async()=>{
      try{ await Promise.all([document.fonts.load(FONT(800,40)),document.fonts.load(FONT(500,40))]); }catch(_){}
      try{ const u=ctx.logoUrl?await ctx.logoUrl():null; if(u) S.logo=await loadImg(u); }catch(_){}
      if(!S.logo){ try{ const d=localStorage.getItem('aipro_logo'); if(d) S.logo=await loadImg(d); }catch(_){} }
      S.items=build(0,ThE(),F(),S.fld); boyutla(); panel(); ciz();
    })();
    root.querySelector('#tsTabs').addEventListener('click',()=>{});
    addEventListener('resize',()=>{ if(document.body.contains(cv)){ boyutla(); ciz(); } });
  }};
})();
