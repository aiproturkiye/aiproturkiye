/* AI Pro Tasarım stüdyosu: sürükle-bırak editör. Her şey tarayıcıda çizilir (canvas); dosyalar cihazdan çıkmaz. */
(function(){
  const FORMATS={
    post:{ad:'Gönderi 4:5',w:1080,h:1350,not:'Instagram'},
    kare:{ad:'Kare 1:1',w:1080,h:1080,not:'Instagram, Facebook'},
    hikaye:{ad:'Hikaye 9:16',w:1080,h:1920,not:'Instagram, WhatsApp'},
    kapak:{ad:'YouTube kapağı',w:1280,h:720,not:'16:9 yatay'},
    fb:{ad:'Facebook gönderisi',w:1200,h:630,not:'Yatay'},
    afis:{ad:'Afiş A4 dikey',w:1240,h:1754,not:'Baskı için'},
    davet:{ad:'Davetiye',w:1050,h:1470,not:'5:7 dikey'},
    sertifika:{ad:'Sertifika A4 yatay',w:1754,h:1240,not:'Baskı için'}
  };
  const THEMES=[
    {ad:'Lacivert ve sarı',bg:'#0F1F4A',bg2:'#1A2D63',fg:'#FFFFFF',ac:'#FAE81C',acfg:'#0F1F4A'},
    {ad:'Beyaz ve lacivert',bg:'#FFFFFF',bg2:'#EEF1F8',fg:'#0F1F4A',ac:'#2F5BD3',acfg:'#FFFFFF'},
    {ad:'Siyah ve altın',bg:'#111111',bg2:'#232323',fg:'#FFFFFF',ac:'#E8C36A',acfg:'#111111'},
    {ad:'Kırmızı ve beyaz',bg:'#B5161F',bg2:'#8F1019',fg:'#FFFFFF',ac:'#FFFFFF',acfg:'#B5161F'},
    {ad:'Zümrüt',bg:'#0E5A44',bg2:'#0A4533',fg:'#F7F1DC',ac:'#F2C94C',acfg:'#0E3B2C'},
    {ad:'Pudra ve mor',bg:'#F8DCE5',bg2:'#F2C4D3',fg:'#4A1B45',ac:'#7B2D7A',acfg:'#FFFFFF'},
    {ad:'Turuncu ve lacivert',bg:'#F58220',bg2:'#E06D0C',fg:'#FFFFFF',ac:'#0F1F4A',acfg:'#FFFFFF'},
    {ad:'Mavi',bg:'#2F5BD3',bg2:'#2147A8',fg:'#FFFFFF',ac:'#FAE81C',acfg:'#0F1F4A'},
    {ad:'Gece mor',bg:'#1B1033',bg2:'#2B1A52',fg:'#FFFFFF',ac:'#FF5FA2',acfg:'#FFFFFF'},
    {ad:'Krem ve bordo',bg:'#F6EEDC',bg2:'#EBDDBF',fg:'#4A0E1B',ac:'#8C1C2F',acfg:'#FFFFFF'}
  ];
  const LAYOUTS=['Merkez','Sol blok','Çerçeve','Alt panel','Daire','Şerit','Üst bant','Köşe kart','Gölgeli','Rozet','Çapraz','İki renk','Kart','Çizgi','Neon','Çift şerit'];
  const MIRROR=[1,4,7,9,10];
  const BUILTIN=[['spor-hero','spor fitness salon'],['spor-a','spor fitness'],['spor-b','spor salon'],['spor-c','spor ekipman'],['saglik-b','sağlık klinik'],['saglik-blob1','sağlık doktor'],['saglik-blob3','sağlık bakım'],['tekstil-hero','tekstil kumaş'],['tekstil-a','tekstil giyim'],['tekstil-b','tekstil mağaza'],['tekstil-c','tekstil giyim'],['tekstil-blob1','kumaş renk'],['tekstil-blob3','giyim mağaza'],['spor-blob1','spor']].map(a=>({ad:a[0],etiket:a[1],thumb:'sablon/img/'+a[0]+'.jpg',url:'sablon/img/'+a[0]+'.jpg'}));
  const IC={
    sablon:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    ogeler:'<circle cx="8" cy="8" r="4.5"/><rect x="13" y="12" width="8" height="8" rx="1.5"/><path d="M3 21l4.5-7 4.5 7z"/>',
    yazi:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    logo:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    foto:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    yukle:'<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/>',
    arka:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 12h18M12 3v18" opacity=".5"/>'
  };
  const RAIL=[['sablon','Şablonlar'],['ogeler','Öğeler'],['yazi','Yazı'],['logo','Logo'],['foto','Fotoğraflar'],['yukle','Yüklemelerim'],['arka','Arka plan']];
  const ic=k=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>';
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
  const disp=i=>i.up?String(i.text).toLocaleUpperCase('tr-TR'):i.text;
  function setF(c,weight,size,ls){ c.font=FONT(weight,size); if('letterSpacing' in c) c.letterSpacing=(ls||0)+'px'; }
  function wrap(c,text,maxW,size,weight,ls){
    setF(c,weight,size,ls); const out=[];
    String(text).split('\n').forEach(par=>{ const words=par.split(/\s+/).filter(Boolean); let cur=''; if(!words.length){ out.push(''); return; }
      for(const w of words){ const t=cur?cur+' '+w:w; if(c.measureText(t).width<=maxW||!cur) cur=t; else{ out.push(cur); cur=w; } } if(cur) out.push(cur); });
    return out;
  }
  function fitSize(text,w,h,max,min,weight){ for(let s=max;s>=min;s-=4){ const L=wrap(scratch,text,w,s,weight,0); if(L.length*s*1.15<=h&&L.every(l=>scratch.measureText(l).width<=w+1)) return s; } return min; }
  function lum(hex){ const n=parseInt(hex.slice(1),16); return (0.299*(n>>16)+0.587*((n>>8)&255)+0.114*(n&255))/255; }
  function rgba(hex,a){ const n=parseInt(hex.slice(1),16); return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
  function loadImg(src){ return new Promise(r=>{ const i=new Image(); if(!/^data:|^blob:/.test(src)) i.crossOrigin='anonymous'; i.onload=()=>r(i); i.onerror=()=>r(null); i.src=src; }); }
  function rrect(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
  const POLY={ucgen:[[.5,0],[1,1],[0,1]],yildiz:(()=>{ const p=[]; for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, r=k%2?0.2:0.5; p.push([.5+r*Math.cos(a)/0.5*0.5,.5+r*Math.sin(a)/0.5*0.5]); } return p; })(),eskenar:[[.5,0],[1,.5],[.5,1],[0,.5]],bant:[[0,.3],[1,0],[1,.7],[0,1]]};

  /* ---- şablonlar: öğe listesi üretir ---- */
  let UID=1; const mk=o=>Object.assign({id:UID++,x:0,y:0,shadow:'yok',gp:50},o);
  function T(role,text,x,y,size,color,o){ return mk(Object.assign({t:'text',role,text,x,y,size,color,weight:800,align:'center',w:900},o||{})); }
  function Rc(x,y,w,h,color,o){ return mk(Object.assign({t:'shape',kind:'rect',x:x+w/2,y:y+h/2,w,h,color,radius:0,alpha:1},o||{})); }
  function Ci(cx,cy,d,color,o){ return mk(Object.assign({t:'shape',kind:'circle',x:cx,y:cy,w:d,h:d,color,alpha:1},o||{})); }
  function Po(cx,cy,w,h,pts,color,o){ return mk(Object.assign({t:'shape',kind:'poly',pts,x:cx,y:cy,w,h,color,alpha:1},o||{})); }
  function build(li,Th,F,fl){
    const W=F.w,H=F.h,it=[]; const hd=fl.baslik||'Başlığını yaz', sb=fl.alt||'', fm=fl.firma||'', tl=fl.iletisim||'';
    const foot=(x,y,col,al,w)=>{ if(fm) it.push(T('firma',fm,x,y,34,col,{align:al,w:w||800,weight:800})); if(tl) it.push(T('tel',tl,x,y+(fm?46:0),30,col,{align:al,w:w||800,weight:600})); };
    const logo=(x,y,w)=>it.push(mk({t:'logo',x,y,w}));
    const head=(x,y,w,h,col,al,max,o)=>{ const s=fitSize(hd,w,h,max||150,40,800); it.push(T('baslik',hd,x,y,s,col,Object.assign({align:al,w},o||{}))); return s; };
    const sub=(x,y,w,col,al,sz,o)=>{ if(sb) it.push(T('alt',sb,x,y,sz||44,col,Object.assign({align:al,w,weight:500},o||{}))); };
    const u=W/1080, hh=H;
    if(li===0){
      it.push(Rc(0,0,W,18,Th.ac)); it.push(Ci(W/2,H*.5,Math.min(W,H)*.82,Th.bg2));
      logo(W/2,H*.11,230*u); head(W/2,H*.47,W*.8,H*.3,Th.fg,'center',150,{shadow:'alt',gp:40}); sub(W/2,H*.68,W*.74,Th.fg,'center'); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===1){
      it.push(Rc(0,0,34,H,Th.ac)); logo(W*.2,H*.9,230*u);
      head(W*.52,H*.38,W*.78,H*.4,Th.fg,'left'); sub(W*.52,H*.64,W*.74,Th.fg,'left'); it.push(Rc(W*.13,H*.78,160,10,Th.ac)); foot(W*.7,H*.9,Th.fg,'left',W*.5);
    } else if(li===2){
      it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-110,h:H-110,color:Th.ac,lw:10}));
      logo(W/2,H*.15,230*u); head(W/2,H*.47,W*.7,H*.3,Th.fg,'center'); sub(W/2,H*.66,W*.66,Th.fg,'center'); foot(W/2,H*.86,Th.fg,'center');
    } else if(li===3){
      const ph=H*.36; it.push(Rc(0,H-ph,W,ph,Th.ac,{shadow:'ust',gp:45})); logo(W*.2,H*.1,230*u);
      head(W/2,H*.3,W*.84,H*.34,Th.fg,'center',140,{shadow:'alt',gp:40}); sub(W/2,H-ph+ph*.2,W*.8,Th.acfg,'center',44); foot(W/2,H-ph+ph*.62,Th.acfg,'center');
    } else if(li===4){
      const d=Math.min(W,H)*.78; it.push(Ci(W/2,H*.43,d,Th.ac,{shadow:'alt',gp:55})); logo(W*.8,H*.09,210*u);
      head(W/2,H*.43,d*.7,d*.56,Th.acfg,'center',130); sub(W/2,H*.43+d/2+50,W*.8,Th.fg,'center'); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===5){
      logo(W/2,H*.12,230*u); it.push(Rc(0,H*.33,W,H*.3,Th.ac,{shadow:'alt',gp:55})); head(W/2,H*.48,W*.82,H*.22,Th.acfg,'center',130);
      sub(W/2,H*.7,W*.78,Th.fg,'center'); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===6){
      const bh=H*.17; it.push(Rc(0,0,W,bh,Th.ac,{shadow:'alt',gp:50})); logo(W*.2,bh/2,200*u); if(fm) it.push(T('firma',fm,W*.62,bh/2,40,Th.acfg,{align:'left',w:W*.46,weight:800}));
      head(W*.5,H*.5,W*.84,H*.36,Th.fg,'left',140); sub(W*.5,H*.7,W*.82,Th.fg,'left'); if(tl) it.push(T('tel',tl,W*.5,H*.9,38,Th.ac,{align:'left',w:W*.82,weight:800}));
    } else if(li===7){
      it.push(Ci(W*.92,H*.08,Math.min(W,H)*.5,Th.ac)); logo(W*.2,H*.09,220*u);
      head(W*.5,H*.42,W*.84,H*.34,Th.fg,'left',140);
      it.push(mk({t:'shape',kind:'rect',x:W*.5,y:H*.78,w:W*.86,h:H*.2,color:Th.bg2,radius:34,alpha:1,shadow:'alt',gp:50}));
      sub(W*.5,H*.745,W*.76,Th.fg,'left',40); foot(W*.5,H*.8,Th.ac,'left',W*.76);
    } else if(li===8){
      it.push(Ci(W*.1,H*.06,Math.min(W,H)*.6,Th.ac)); it.push(Ci(W*.92,H*.96,Math.min(W,H)*.55,Th.bg2));
      logo(W/2,H*.12,230*u); head(W/2,H*.44,W*.84,H*.32,Th.fg,'center',160,{shadow:'alt',gp:90});
      if(sb){ it.push(Rc(W*.12,H*.62,W*.76,86*u,Th.ac,{radius:999,shadow:'alt',gp:55})); it.push(T('alt',sb,W/2,H*.62+43*u,40*u,Th.acfg,{w:W*.7,weight:700})); }
      foot(W/2,H*.88,Th.fg,'center');
    } else if(li===9){
      const d=Math.min(W,H)*.3; it.push(Ci(W*.8,H*.16,d,Th.ac,{shadow:'alt',gp:65})); it.push(T(null,'YENİ',W*.8,H*.16,Math.round(d*.27),Th.acfg,{w:d*.9}));
      head(W*.5,H*.5,W*.84,H*.38,Th.fg,'left',150,{shadow:'alt',gp:45}); sub(W*.5,H*.72,W*.82,Th.fg,'left'); foot(W*.5,H*.88,Th.fg,'left',W*.6); logo(W*.82,H*.9,220*u);
    } else if(li===10){
      it.push(Po(W/2,H*.56,W*1.05,H*.24,POLY.bant,Th.ac,{shadow:'alt',gp:60})); logo(W*.2,H*.1,220*u);
      head(W/2,H*.56,W*.78,H*.2,Th.acfg,'center',130); sub(W/2,H*.76,W*.8,Th.fg,'center'); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===11){
      it.push(Rc(0,0,W,H*.52,Th.ac)); logo(W/2,H*.11,230*u);
      it.push(Rc(W*.08,H*.28,W*.84,H*.3,'#FFFFFF',{radius:36,shadow:'alt',gp:75}));
      head(W/2,H*.43,W*.72,H*.22,lum(Th.bg)<.5?Th.bg:'#0F1F4A','center',120); sub(W/2,H*.68,W*.78,Th.fg,'center'); foot(W/2,H*.88,Th.fg,'center');
    } else if(li===12){
      logo(W/2,H*.1,220*u); it.push(Rc(W*.07,H*.2,W*.86,H*.62,Th.bg2,{radius:44,shadow:'cevre',gp:70}));
      it.push(Rc(W*.15,H*.27,120*u,10,Th.ac)); head(W/2,H*.45,W*.7,H*.26,Th.fg,'center',130); sub(W/2,H*.64,W*.7,Th.fg,'center',40); foot(W/2,H*.9,Th.fg,'center');
      it.push(Ci(W*.86,H*.78,W*.16,Th.ac,{shadow:'alt',gp:50}));
    } else if(li===13){
      it.push(Rc(W*.08,H*.07,W*.84,5,Th.ac)); it.push(Rc(W*.08,H*.93,W*.84,5,Th.ac));
      if(fm) it.push(T('firma',fm,W*.08+W*.42,H*.11,30,Th.ac,{align:'left',w:W*.84*.5,weight:700,up:true,ls:6})); logo(W*.82,H*.12,190*u);
      head(W*.5,H*.47,W*.84,H*.4,Th.fg,'left',150); sub(W*.5,H*.7,W*.8,Th.fg,'left',42); if(tl) it.push(T('tel',tl,W*.5,H*.88,34,Th.ac,{align:'left',w:W*.84,weight:700,ls:2}));
    } else if(li===14){
      it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-120,h:H-120,color:Th.ac,lw:8,shadow:'cevre',sc:Th.ac,gp:95}));
      logo(W/2,H*.15,230*u); head(W/2,H*.47,W*.7,H*.3,Th.ac,'center',140,{shadow:'cevre',sc:Th.ac,gp:95}); sub(W/2,H*.66,W*.66,Th.fg,'center'); foot(W/2,H*.86,Th.fg,'center');
    } else {
      it.push(Rc(0,0,W,H*.13,Th.ac)); it.push(Rc(0,H*.87,W,H*.13,Th.ac)); if(fm) it.push(T('firma',fm,W/2,H*.065,40,Th.acfg,{w:W*.8,weight:800,up:true,ls:4})); if(tl) it.push(T('tel',tl,W/2,H*.935,42,Th.acfg,{w:W*.8,weight:800}));
      logo(W*.2,H*.22,220*u); head(W/2,H*.5,W*.84,H*.34,Th.fg,'center',150,{shadow:'alt',gp:70}); sub(W/2,H*.72,W*.78,Th.fg,'center');
    }
    return it;
  }
  function mirror(items,W){ items.forEach(i=>{ i.x=W-i.x; if(i.align==='left') i.align='right'; else if(i.align==='right') i.align='left'; if(i.kind==='poly') i.fx=!i.fx; }); }

  window.TasarimStudyo={ render(root,ctx){
    const P=ctx.P||{}, days=(ctx.days||[]).filter(d=>/Özel|Dini|Resmî/.test(d.tur));
    const S={started:false,fmt:'post',th:0,li:0,flip:false,fld:{baslik:'',alt:'',firma:P.firma_adi||'',iletisim:P.telefon||''},
      items:[],sel:null,bg:{foto:null,dim:.35,renk:null},logo:null,tab:'sablon',fotoMod:'bg',hist:[],ups:[],lib:null,ara:''};
    const F=()=>FORMATS[S.fmt], Th=()=>THEMES[S.th], ThE=()=>Object.assign({},THEMES[S.th],S.bg.foto?{fg:'#FFFFFF'}:{});
    const $=s=>root.querySelector(s);
    let cv=null,c=null,drag=null;

    /* ---- başlangıç ekranı ---- */
    function baslangic(){
      S.started=false; root.innerHTML='<div class="tdBas"><h1>Tasarım stüdyosu</h1><p class="muted">Ne tasarlayalım? Boyutu seç, şablonlar hazır gelir.</p><input id="tdAra" type="search" placeholder="Ara: gönderi, hikaye, kapak, afiş..." autocomplete="off"><div class="tdKartlar" id="tdK"></div></div>';
      const ciz=q=>{ q=(q||'').toLowerCase(); $('#tdK').innerHTML=Object.keys(FORMATS).filter(k=>!q||(FORMATS[k].ad+' '+FORMATS[k].not).toLowerCase().includes(q)).map(k=>{ const f=FORMATS[k], r=f.w/f.h, w=r>=1?100:Math.round(100*r), h=r>=1?Math.round(100/r):100; return '<button class="tdKart" data-f="'+k+'"><span class="tdOnizle"><i style="width:'+w+'px;height:'+h+'px"></i></span><b>'+esc(f.ad)+'</b><small>'+f.w+' × '+f.h+' px · '+esc(f.not)+'</small></button>'; }).join('')||'<p class="muted">Bulunamadı.</p>'; };
      ciz(''); $('#tdAra').oninput=e=>ciz(e.target.value);
      $('#tdK').onclick=e=>{ const b=e.target.closest('[data-f]'); if(b){ S.fmt=b.dataset.f; editor(); } };
    }

    /* ---- çizim ---- */
    function gol(c2,i){
      if(i.shadow==='yok'||!i.shadow) return;
      const a=0.25+i.gp/100*0.65, bl=10+i.gp*0.5, base=i.t==='text'?i.size:Math.min(i.w||60,i.h||i.w||60)*0.25, off=Math.max(5,base*0.09)*(i.t==='text'?1:1.6);
      c2.shadowColor=i.sc?rgba(i.sc,Math.min(1,a+.1)):'rgba(0,0,0,'+a+')'; c2.shadowBlur=bl*(i.shadow==='cevre'?1.4:1); c2.shadowOffsetX=0; c2.shadowOffsetY=i.shadow==='alt'?off:i.shadow==='ust'?-off:0;
    }
    function bbox(i){
      if(i.t==='text'){ const L=wrap(scratch,disp(i),i.w,i.size,i.weight,i.ls); const h=Math.max(1,L.length)*i.size*1.15; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h,L}; }
      if(i.t==='logo'){ if(!S.logo) return {x:i.x-i.w/2,y:i.y-i.w/4,w:i.w,h:i.w/2}; const h=i.w*S.logo.height/S.logo.width; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h}; }
      if(i.t==='image'){ const h=i.w*i.img.height/i.img.width; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h}; }
      return {x:i.x-i.w/2,y:i.y-i.h/2,w:i.w,h:i.h};
    }
    function koyu(){ return S.bg.foto?true:lum(S.bg.renk||Th().bg)<0.45; }
    function draw(c2,W,H,scale,ui){
      c2.save(); c2.scale(scale,scale); c2.clearRect(0,0,W,H);
      const t=Th(); if(S.bg.renk){ c2.fillStyle=S.bg.renk; } else{ const g=c2.createLinearGradient(0,0,W,H); g.addColorStop(0,t.bg); g.addColorStop(1,t.bg2); c2.fillStyle=g; } c2.fillRect(0,0,W,H);
      if(S.bg.foto){ const im=S.bg.foto, r=Math.max(W/im.width,H/im.height), iw=im.width*r, ih=im.height*r; c2.drawImage(im,(W-iw)/2,(H-ih)/2,iw,ih); c2.fillStyle='rgba(0,0,0,'+S.bg.dim+')'; c2.fillRect(0,0,W,H); }
      S.items.forEach(i=>{ c2.save();
        if(i.t==='shape'){ c2.globalAlpha=i.alpha==null?1:i.alpha; c2.fillStyle=i.color; c2.strokeStyle=i.color; gol(c2,i);
          if(i.kind==='circle'){ c2.beginPath(); c2.arc(i.x,i.y,i.w/2,0,7); c2.fill(); }
          else if(i.kind==='frame'){ c2.lineWidth=i.lw||10; c2.strokeRect(i.x-i.w/2,i.y-i.h/2,i.w,i.h); }
          else if(i.kind==='poly'){ c2.beginPath(); i.pts.forEach((p,k)=>{ const px=i.x-i.w/2+(i.fx?1-p[0]:p[0])*i.w, py=i.y-i.h/2+p[1]*i.h; k?c2.lineTo(px,py):c2.moveTo(px,py); }); c2.closePath(); c2.fill(); }
          else{ rrect(c2,i.x-i.w/2,i.y-i.h/2,i.w,i.h,i.radius||0); c2.fill(); } }
        else if(i.t==='text'){ const b=bbox(i); gol(c2,i); c2.fillStyle=i.color; c2.textBaseline='top'; setF(c2,i.weight,i.size,i.ls); c2.textAlign=i.align==='left'?'left':i.align==='right'?'right':'center';
          const tx=i.align==='left'?b.x:i.align==='right'?b.x+b.w:i.x; b.L.forEach((l,k)=>c2.fillText(l,tx,b.y+k*i.size*1.15+i.size*0.075)); }
        else if(i.t==='logo'||i.t==='image'){ const im=i.t==='logo'?S.logo:i.img; const b=bbox(i);
          if(!im){ if(ui){ c2.setLineDash([14,10]); c2.lineWidth=4; c2.strokeStyle=koyu()?'#fff':'#0F1F4A'; c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]); c2.fillStyle=c2.strokeStyle; c2.font=FONT(700,28); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('LOGO',i.x,i.y); } }
          else{ if(i.t==='logo'&&koyu()){ const p=b.h*0.18; c2.fillStyle='#fff'; rrect(c2,b.x-p,b.y-p,b.w+2*p,b.h+2*p,p*1.2); c2.fill(); }
            gol(c2,i); if(i.rad){ rrect(c2,b.x,b.y,b.w,b.h,i.rad*Math.min(b.w,b.h)/2); c2.save(); c2.clip(); c2.drawImage(im,b.x,b.y,b.w,b.h); c2.restore(); } else c2.drawImage(im,b.x,b.y,b.w,b.h); } }
        c2.restore(); });
      if(ui){
        if(S.snap){ c2.strokeStyle='rgba(47,91,211,.9)'; c2.lineWidth=3; if(S.snap.x){ c2.beginPath(); c2.moveTo(W/2,0); c2.lineTo(W/2,H); c2.stroke(); } if(S.snap.y){ c2.beginPath(); c2.moveTo(0,H/2); c2.lineTo(W,H/2); c2.stroke(); } }
        const i=S.items.find(x=>x.id===S.sel); if(i){ const b=bbox(i); c2.strokeStyle='#2F5BD3'; c2.lineWidth=4; c2.setLineDash([16,10]); c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]); c2.fillStyle='#2F5BD3'; c2.beginPath(); c2.arc(b.x+b.w,b.y+b.h,22,0,7); c2.fill(); c2.strokeStyle='#fff'; c2.lineWidth=4; c2.stroke(); } }
      c2.restore();
    }
    function boyutla(){ if(!cv) return; const f=F(); cv.width=f.w; cv.height=f.h; const sah=$('#tdSahne'); const mob=innerWidth<=860; const ozH=($('#tdOz')||{}).offsetHeight||0; const maxH=mob?Math.max(240,innerHeight*.46-ozH):Math.max(300,innerHeight-150-ozH); const kw=Math.max(200,(sah?sah.clientWidth:600)-28); const wMax=Math.min(kw,maxH*f.w/f.h); cv.style.width=wMax+'px'; cv.style.height=(wMax*f.h/f.w)+'px'; }
    function ciz(){ if(!c) return; draw(c,F().w,F().h,1,true); if(S.tab==='sablon') thumbCiz(); }
    function thumbCiz(){ root.querySelectorAll('canvas[data-th]').forEach(tc=>{ const li=+tc.dataset.th, f=F(); const sv={items:S.items,sel:S.sel,snap:S.snap}; S.items=build(li,ThE(),f,S.fld); if(S.flip&&MIRROR.includes(li)) mirror(S.items,f.w); S.sel=null; S.snap=null; const sc=tc.width/f.w; tc.height=Math.round(f.h*sc); const tx=tc.getContext('2d'); draw(tx,f.w,f.h,sc,false); S.items=sv.items; S.sel=sv.sel; S.snap=sv.snap; }); }
    function snapshot(){ S.hist.push({items:S.items.map(i=>Object.assign({},i)),th:S.th,li:S.li,fmt:S.fmt,flip:S.flip,fld:Object.assign({},S.fld),bg:Object.assign({},S.bg)}); if(S.hist.length>50) S.hist.shift(); }
    function geri(){ const h=S.hist.pop(); if(!h) return; const fk=S.fmt!==h.fmt; S.items=h.items; S.th=h.th; S.li=h.li; S.fmt=h.fmt; S.flip=h.flip; S.fld=h.fld; S.bg=h.bg; S.sel=null; if(fk) $('#tdBoyut').textContent=F().ad; boyutla(); panel(); oz(); ciz(); }
    function uygula(li,flip){ snapshot(); const keep=S.items.filter(i=>(i.t==='image')||(i.t==='text'&&!i.role)); S.li=li; if(flip!=null) S.flip=flip; const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&MIRROR.includes(S.li)) mirror(y,F().w); S.items=y.concat(keep); S.sel=null; if(S.tab==='sablon') panel(); oz(); ciz(); }
    function yenidenKur(){ const keep=S.items.filter(x=>x.t==='image'||(x.t==='text'&&!x.role)); const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&MIRROR.includes(S.li)) mirror(y,F().w); S.items=y.concat(keep); }
    function alanGuncelle(){ const gerek=r=>!S.items.some(x=>x.role===r); if((S.fld.alt&&gerek('alt'))||(S.fld.firma&&gerek('firma'))||(S.fld.iletisim&&gerek('tel'))){ yenidenKur(); return; } S.items.forEach(i=>{ if(i.role==='baslik') i.text=S.fld.baslik||'Başlığını yaz'; if(i.role==='alt') i.text=S.fld.alt; if(i.role==='firma') i.text=S.fld.firma; if(i.role==='tel') i.text=S.fld.iletisim; }); }
    function renkGecis(eski,yeni){ const m={}; ['bg','bg2','fg','ac','acfg'].forEach(k=>{ if(S.bg.foto&&k==='fg') return; m[eski[k].toUpperCase()]=yeni[k]; }); S.items.forEach(i=>{ if(i.color){ const k=i.color.toUpperCase(); if(m[k]) i.color=m[k]; } if(i.sc){ const k=i.sc.toUpperCase(); if(m[k]) i.sc=m[k]; } }); }
    function yaziRengi(){ const fg=S.bg.foto?'#FFFFFF':Th().fg, eski=S.bg.foto?Th().fg:'#FFFFFF'; if(eski.toUpperCase()===fg.toUpperCase()) return; S.items.forEach(i=>{ if(i.t==='text'&&i.role&&(i.color||'').toUpperCase()===eski.toUpperCase()) i.color=fg; }); }

    /* ---- sürükleme ---- */
    function pos(e){ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}; }
    function baglaTuval(){
      cv.addEventListener('pointerdown',e=>{ const p=pos(e); const sc=cv.width/cv.getBoundingClientRect().width;
        const cur=S.items.find(x=>x.id===S.sel); if(cur){ const b=bbox(cur); if(Math.hypot(p.x-(b.x+b.w),p.y-(b.y+b.h))<34*Math.max(1,sc*.7)){ snapshot(); drag={m:'olcek',i:cur,s0:cur.size,w0:cur.w,h0:cur.h,d0:Math.hypot(p.x-cur.x,p.y-cur.y)}; cv.setPointerCapture(e.pointerId); return; } }
        let hit=null; for(let k=S.items.length-1;k>=0;k--){ const i=S.items[k]; const b=bbox(i); if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){ hit=i; break; } }
        S.sel=hit?hit.id:null; if(hit){ snapshot(); drag={m:'tasi',i:hit,dx:p.x-hit.x,dy:p.y-hit.y}; cv.setPointerCapture(e.pointerId); } oz(); ciz(); });
      cv.addEventListener('pointermove',e=>{ if(!drag) return; const p=pos(e), i=drag.i;
        if(drag.m==='tasi'){ let x=p.x-drag.dx,y=p.y-drag.dy; S.snap={x:Math.abs(x-F().w/2)<14,y:Math.abs(y-F().h/2)<14}; if(S.snap.x) x=F().w/2; if(S.snap.y) y=F().h/2; i.x=x; i.y=y; }
        else{ const k=Math.max(.15,Math.hypot(p.x-i.x,p.y-i.y)/Math.max(10,drag.d0)); if(i.t==='text') i.size=Math.max(16,Math.min(400,Math.round(drag.s0*k))); else{ i.w=Math.max(30,drag.w0*k); if(i.h) i.h=drag.h0*k; } }
        ciz(); });
      const bit=()=>{ if(drag){ drag=null; S.snap=null; oz(); ciz(); } };
      cv.addEventListener('pointerup',bit); cv.addEventListener('pointercancel',bit);
      cv.addEventListener('dblclick',()=>{ const t=$('#oT'); if(t){ t.focus(); t.select(); } });
    }

    /* ---- yan panel ---- */
    const cur=()=>S.items.find(x=>x.id===S.sel);
    function fotoKaynak(){ const L=(S.lib||[]).concat(BUILTIN); const q=S.ara.trim().toLowerCase(); return q?L.filter(x=>(x.ad+' '+x.etiket).toLowerCase().includes(q)):L; }
    function etiketler(){ const m={}; (S.lib||[]).concat(BUILTIN).forEach(x=>String(x.etiket||'').split(/[,\s]+/).filter(t=>t.length>2).forEach(t=>{ t=t.toLowerCase(); m[t]=(m[t]||0)+1; })); return Object.keys(m).sort((a,b)=>m[b]-m[a]).slice(0,12); }
    function fotoPanel(){
      const g=fotoKaynak();
      return '<div class="tdSeg"><button data-fm="bg" class="'+(S.fotoMod==='bg'?'on':'')+'">Arka plan yap</button><button data-fm="ekle" class="'+(S.fotoMod==='ekle'?'on':'')+'">Üstüne ekle</button></div>'+
      '<input id="fAra" type="search" placeholder="Fotoğraf ara: bayrak, 29 Ekim, spor..." value="'+esc(S.ara)+'" style="width:100%;margin-top:8px">'+
      '<div class="tdChip">'+etiketler().map(t=>'<button data-et="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div>'+
      '<div class="tdFotolar" id="fG">'+(g.length?g.map((x,k)=>'<button data-fk="'+k+'" title="'+esc(x.etiket||x.ad)+'"><img src="'+esc(x.thumb)+'" alt="" loading="lazy"></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Sonuç yok.</p>')+'</div>';
    }
    function panel(){
      root.querySelectorAll('#tdRail button').forEach(b=>b.classList.toggle('on',b.dataset.k===S.tab));
      const p=$('#tdPanel'), f=S.fld;
      if(S.tab==='sablon'){ p.innerHTML='<h3>Şablonlar</h3><div class="tdIzgara">'+LAYOUTS.map((n,k)=>'<button class="tdTh'+(k===S.li?' on':'')+'" data-li="'+k+'"><canvas data-th="'+k+'" width="140"></canvas><span>'+n+'</span></button>').join('')+'</div><p class="muted small">Şablona tıklayınca yazın ve logon otomatik yerleşir. Sonra istediğini sürükle.</p>'; thumbCiz(); }
      else if(S.tab==='ogeler'){ p.innerHTML='<h3>Öğeler</h3><div class="tdOge">'+[['rect','Dikdörtgen'],['yuvar','Yuvarlatılmış'],['circle','Daire'],['cizgi','Çizgi'],['ucgen','Üçgen'],['yildiz','Yıldız'],['eskenar','Eşkenar dörtgen'],['frame','Çerçeve']].map(a=>'<button data-sh="'+a[0]+'"><i class="s-'+a[0]+'"></i><span>'+a[1]+'</span></button>').join('')+'</div>'; }
      else if(S.tab==='yazi'){ p.innerHTML='<h3>Yazı</h3><label for="tsKonu">Konu</label><select id="tsKonu"><option value="">Serbest metin yazacağım</option>'+days.map((d,k)=>'<option value="'+k+'">'+esc(d.ad)+'</option>').join('')+'</select>'+
        '<label for="tsB">Başlık</label><textarea id="tsB" rows="2" maxlength="140" placeholder="Örn. Yeni sezon başladı">'+esc(f.baslik)+'</textarea><label for="tsA">Alt yazı</label><input id="tsA" maxlength="160" placeholder="Örn. Randevu için bize yazın" value="'+esc(f.alt)+'">'+
        '<div class="tdIki"><div><label for="tsF">Firma adı</label><input id="tsF" value="'+esc(f.firma)+'"></div><div><label for="tsT">İletişim</label><input id="tsT" value="'+esc(f.iletisim)+'"></div></div>'+
        '<h3 style="margin-top:16px">Yazı stilleri</h3><div class="tdStil">'+[['b','Başlık ekle'],['a','Alt başlık ekle'],['g','Gölgeli başlık'],['n','Neon yazı'],['e','Etiket (büyük harf)'],['r','Kampanya etiketi'],['m','Metin paragrafı']].map(a=>'<button data-st="'+a[0]+'" class="st-'+a[0]+'">'+a[1]+'</button>').join('')+'</div>'; }
      else if(S.tab==='logo'){ p.innerHTML='<h3>Logo</h3><p>'+(S.logo?'Logon yerleşti. Tuvalde sürükleyip yerini ve boyutunu değiştirebilirsin.':'Henüz logon yok. Yükleyince bu cihazda hatırlanır.')+'</p><label class="btn" style="display:inline-block;cursor:pointer">Logo yükle<input type="file" id="tsLogo" accept="image/*" hidden></label><div class="row" style="margin-top:10px"><button class="btn" id="tsLogoEkle">Tuvale logo ekle</button>'+(S.logo?'<button class="btn" id="tsLogoSil">Logoyu kaldır</button>':'')+'</div>'; }
      else if(S.tab==='foto'){ p.innerHTML='<h3>Fotoğraflar</h3>'+fotoPanel(); }
      else if(S.tab==='yukle'){ p.innerHTML='<h3>Yüklemelerim</h3><label class="btn" style="display:inline-block;cursor:pointer">Fotoğraf yükle<input type="file" id="tsFoto" accept="image/*" multiple hidden></label><div class="tdSeg" style="margin-top:10px"><button data-fm="bg" class="'+(S.fotoMod==='bg'?'on':'')+'">Arka plan yap</button><button data-fm="ekle" class="'+(S.fotoMod==='ekle'?'on':'')+'">Üstüne ekle</button></div><div class="tdFotolar">'+(S.ups.length?S.ups.map((x,k)=>'<button data-uk="'+k+'"><img src="'+esc(x.url)+'" alt=""></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Yüklediğin fotoğraflar burada görünür. Cihazından çıkmaz.</p>')+'</div>'; }
      else{ p.innerHTML='<h3>Arka plan</h3><label>Renk takımı</label><div class="tdRenkler">'+THEMES.map((t,k)=>'<button data-th2="'+k+'" title="'+esc(t.ad)+'" class="'+(k===S.th&&!S.bg.renk?'on':'')+'" style="background:linear-gradient(135deg,'+t.bg+' 50%,'+t.ac+' 50%)"></button>').join('')+'</div>'+
        '<label for="bR">Düz renk</label><div class="row"><input type="color" id="bR" value="'+(S.bg.renk||Th().bg)+'" style="width:60px;height:38px;padding:2px"><button class="btn sm" id="bRs">Düz rengi kaldır</button></div>'+
        (S.bg.foto?'<label for="tsDim">Fotoğraf karartma</label><input type="range" id="tsDim" min="0" max="80" value="'+Math.round(S.bg.dim*100)+'"><button class="btn sm" id="tsFotoSil" style="margin-top:8px">Arka plan fotoğrafını kaldır</button>':'')+
        '<button class="btn" id="tsAyna" style="margin-top:14px">Yönü çevir (sol/sağ)</button>'; }
    }

    /* ---- seçili öğe çubuğu ---- */
    function oz(){
      const i=cur(), p=$('#tdOz'); if(!p) return;
      if(!i){ p.innerHTML='<span class="muted small">Tuvaldeki bir yazıya, logoya ya da şekle dokun. Sürükleyerek taşı, köşedeki mavi noktayla büyüt. Silmek için Delete tuşu.</span>'; boyutla(); ciz(); return; }
      const sg=(k,ad)=>'<button data-g="'+k+'" class="'+(i.shadow===k?'on':'')+'">'+ad+'</button>';
      let h='';
      if(i.t==='text'){ h+='<input id="oT" class="ozGen" value="'+esc(i.text)+'" aria-label="Yazı"><span class="ozG"><button data-s="-8" aria-label="Küçült">A−</button><input id="oS" type="number" min="16" max="400" value="'+i.size+'" aria-label="Boyut"><button data-s="8" aria-label="Büyüt">A+</button></span><input type="color" id="oC" value="'+i.color+'" aria-label="Renk"><span class="ozG"><button data-k="b" class="'+(i.weight>=800?'on':'')+'"><b>B</b></button><button data-al="left" class="'+(i.align==='left'?'on':'')+'">Sol</button><button data-al="center" class="'+(i.align==='center'?'on':'')+'">Orta</button><button data-al="right" class="'+(i.align==='right'?'on':'')+'">Sağ</button></span>'; }
      else if(i.t==='shape'){ h+='<input type="color" id="oC" value="'+i.color+'" aria-label="Renk"><label class="ozL">Saydamlık <input type="range" id="oA" min="10" max="100" value="'+Math.round((i.alpha==null?1:i.alpha)*100)+'"></label>'; }
      else{ h+='<label class="ozL">Boyut <input type="range" id="oB" min="60" max="1400" value="'+Math.round(i.w)+'"></label>'+(i.t==='image'?'<label class="ozL">Köşe <input type="range" id="oR" min="0" max="100" value="'+Math.round((i.rad||0)*100)+'"></label>':''); }
      h+='<span class="ozG"><span class="ozE">Gölge</span>'+sg('yok','Yok')+sg('alt','Alt')+sg('ust','Üst')+sg('cevre','Çevre')+'</span>'+(i.shadow&&i.shadow!=='yok'?'<label class="ozL">Güç <input type="range" id="oG" min="0" max="100" value="'+i.gp+'"></label><input type="color" id="oGc" value="'+(i.sc||'#000000')+'" aria-label="Gölge rengi">':'');
      h+='<span class="ozG"><button data-a="on">Öne al</button><button data-a="arka">Arkaya</button><button data-a="ort">Ortala</button><button data-a="kop">Kopyala</button><button data-a="sil" class="bad">Sil</button></span>';
      const aktif=document.activeElement&&p.contains(document.activeElement)?document.activeElement.id:null; p.innerHTML=h; if(aktif){ const e=p.querySelector('#'+aktif); if(e) e.focus(); } boyutla(); ciz();
    }

    /* ---- editör ---- */
    function editor(){
      S.started=true; S.th=S.th||0;
      root.innerHTML='<div class="td"><div class="tdTop"><button class="btn sm" id="tdYeni">← Boyutlar</button><select id="tdFmt" aria-label="Boyut">'+Object.keys(FORMATS).map(k=>'<option value="'+k+'"'+(k===S.fmt?' selected':'')+'>'+FORMATS[k].ad+'</option>').join('')+'</select><b id="tdBoyut" hidden>'+F().ad+'</b><span class="sp"></span><button class="btn sm" id="tsGeri">Geri al</button><button class="btn sm" id="tsFark">Farklı tasarım ver</button><button class="btn sm pri" id="tsInd">PNG indir</button><button class="btn sm dark" id="tsGon">AI Pro\'ya gönder</button></div>'+
      '<div class="tdBody"><nav class="tdRail" id="tdRail">'+RAIL.map(r=>'<button data-k="'+r[0]+'" aria-label="'+r[1]+'">'+ic(r[0])+'<span>'+r[1]+'</span></button>').join('')+'</nav><section class="tdPanel" id="tdPanel"></section><section class="tdSahne" id="tdSahne"><div class="tdOz" id="tdOz"></div><div class="tdTuval"><canvas id="tdC"></canvas></div></section></div></div>';
      cv=$('#tdC'); c=cv.getContext('2d'); baglaTuval();
      S.items=build(S.li,ThE(),F(),S.fld); if(S.flip&&MIRROR.includes(S.li)) mirror(S.items,F().w); S.sel=null; S.hist=[];
      boyutla(); panel(); oz(); ciz();
      (async()=>{ try{ await Promise.all([document.fonts.load(FONT(800,40)),document.fonts.load(FONT(500,40)),document.fonts.load(FONT(700,40))]); }catch(_){} ciz(); })();
    }

    /* ---- olaylar ---- */
    async function fotoUygula(im,mod){ if(!im) return; snapshot(); if(mod==='bg'){ S.bg.foto=im; yaziRengi(); } else{ const n=mk({t:'image',img:im,x:F().w/2,y:F().h/2,w:F().w*.6,rad:0}); S.items.push(n); S.sel=n.id; } panel(); oz(); ciz(); }
    function ekle(it){ snapshot(); S.items.push(it); S.sel=it.id; oz(); ciz(); }
    root.addEventListener('click',async e=>{ const b=e.target.closest('button'); if(!b||!S.started&&!b.dataset.f) return;
      if(b.id==='tdYeni'){ baslangic(); cv=null; c=null; return; }
      if(b.closest('#tdRail')){ S.tab=b.dataset.k; panel(); boyutla(); if(S.tab==='foto'&&S.lib===null){ S.lib=[]; try{ S.lib=(ctx.kutuphane?await ctx.kutuphane():[])||[]; }catch(_){ S.lib=[]; } if(S.tab==='foto') panel(); } return; }
      if(b.dataset.li!=null){ uygula(+b.dataset.li); return; }
      if(b.dataset.th2!=null){ snapshot(); const eski=Th(); S.th=+b.dataset.th2; S.bg.renk=null; renkGecis(eski,Th()); panel(); ciz(); return; }
      if(b.dataset.fm){ S.fotoMod=b.dataset.fm; panel(); return; }
      if(b.dataset.et){ S.ara=b.dataset.et; panel(); return; }
      if(b.dataset.fk!=null){ const x=fotoKaynak()[+b.dataset.fk]; if(x){ const im=await loadImg(x.url); if(!im) return alert('Fotoğraf açılamadı'); fotoUygula(im,S.fotoMod); } return; }
      if(b.dataset.uk!=null){ fotoUygula(S.ups[+b.dataset.uk].im,S.fotoMod); return; }
      if(b.dataset.sh){ const k=b.dataset.sh, W=F().w,H=F().h, a=Th().ac; let n;
        if(k==='rect') n=Rc(W*.3,H*.4,W*.4,H*.2,a); else if(k==='yuvar') n=Rc(W*.3,H*.4,W*.4,H*.16,a,{radius:60}); else if(k==='circle') n=Ci(W/2,H/2,W*.4,a); else if(k==='cizgi') n=Rc(W*.2,H*.5,W*.6,10,a); else if(k==='frame') n=mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W*.7,h:H*.6,color:a,lw:10});
        else n=Po(W/2,H/2,W*.3,W*.3,k==='ucgen'?POLY.ucgen:k==='yildiz'?POLY.yildiz:POLY.eskenar,a);
        ekle(n); return; }
      if(b.dataset.st){ const k=b.dataset.st, W=F().w,H=F().h, t=Th(), fg=ThE().fg; let n;
        if(k==='b') n=T(null,'Başlığını yaz',W/2,H/2,110,fg,{w:W*.84}); else if(k==='a') n=T(null,'Alt başlık yazısı',W/2,H/2,56,fg,{w:W*.8,weight:500});
        else if(k==='g') n=T(null,'Gölgeli başlık',W/2,H/2,120,fg,{w:W*.84,shadow:'alt',gp:90}); else if(k==='n') n=T(null,'NEON YAZI',W/2,H/2,110,t.ac,{w:W*.84,shadow:'cevre',sc:t.ac,gp:95});
        else if(k==='e') n=T(null,'etiket yazısı',W/2,H/2,48,t.ac,{w:W*.8,weight:700,up:true,ls:8}); else if(k==='m') n=T(null,'Buraya birkaç satırlık açıklama yazabilirsin.',W/2,H/2,40,fg,{w:W*.76,weight:500,align:'left'});
        else{ snapshot(); const pill=Rc(W*.25,H*.5-45*W/1080,W*.5,90*W/1080,t.ac,{radius:999,shadow:'alt',gp:55}); const tx=T(null,'KAMPANYA',W/2,H*.5,40*W/1080,t.acfg,{w:W*.46,weight:800,ls:4}); S.items.push(pill,tx); S.sel=tx.id; oz(); ciz(); return; }
        ekle(n); return; }
      if(b.id==='tsFotoSil'){ snapshot(); S.bg.foto=null; yaziRengi(); panel(); ciz(); return; }
      if(b.id==='bRs'){ snapshot(); S.bg.renk=null; panel(); ciz(); return; }
      if(b.id==='tsLogoEkle'){ if(!S.items.some(i=>i.t==='logo')) ekle(mk({t:'logo',x:F().w/2,y:F().h*.12,w:230})); return; }
      if(b.id==='tsLogoSil'){ S.logo=null; try{ localStorage.removeItem('aipro_logo'); }catch(_){} panel(); ciz(); return; }
      if(b.id==='tsAyna'){ uygula(S.li,!S.flip); return; }
      if(b.id==='tsFark'){ let li=Math.floor(Math.random()*LAYOUTS.length); if(li===S.li) li=(li+1)%LAYOUTS.length; let th=Math.floor(Math.random()*THEMES.length); if(th===S.th) th=(th+1)%THEMES.length; snapshot(); S.th=th; S.bg.renk=null; S.hist.pop(); uygula(li,Math.random()<.5); return; }
      if(b.id==='tsGeri'){ geri(); return; }
      if(b.id==='tsInd'){ const o=document.createElement('canvas'); o.width=F().w; o.height=F().h; const sel=S.sel; S.sel=null; draw(o.getContext('2d'),F().w,F().h,1,false); S.sel=sel; o.toBlob(bl=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download='ai-pro-tasarim.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); },'image/png'); return; }
      if(b.id==='tsGon'){ ctx.talepAc&&ctx.talepAc({baslik:'Tasarım talebi',ipucu:'Ne tasarlansın? Ekibe not bırak.',ozet:'Konu/başlık: '+(S.fld.baslik||'-')+'\nAlt yazı: '+(S.fld.alt||'-')+'\nBoyut: '+F().ad+'\nRenk: '+Th().ad}); return; }
      const i=cur(), a=b.dataset.a;
      if(a&&i){ snapshot(); if(a==='sil'){ S.items=S.items.filter(x=>x.id!==i.id); S.sel=null; } else if(a==='on'){ S.items=S.items.filter(x=>x.id!==i.id).concat(i); } else if(a==='arka'){ S.items=[i].concat(S.items.filter(x=>x.id!==i.id)); } else if(a==='ort'){ i.x=F().w/2; } else if(a==='kop'){ const n=Object.assign({},i,{id:UID++,x:i.x+40,y:i.y+40}); if(n.role) n.role=null; S.items.push(n); S.sel=n.id; } oz(); ciz(); return; }
      if(!i) return;
      if(b.dataset.s){ snapshot(); i.size=Math.max(16,Math.min(400,i.size+ +b.dataset.s)); oz(); ciz(); return; }
      if(b.dataset.k==='b'){ snapshot(); i.weight=i.weight>=800?500:800; oz(); ciz(); return; }
      if(b.dataset.al){ i.align=b.dataset.al; oz(); ciz(); return; }
      if(b.dataset.g){ snapshot(); i.shadow=b.dataset.g; oz(); ciz(); return; } });
    root.addEventListener('change',e=>{ const t=e.target; if(t.id==='tdFmt'){ snapshot(); S.fmt=t.value; boyutla(); S.hist.pop(); uygula(S.li); }
      if(t.id==='tsFoto'||t.id==='tsLogo'){ const fs=[...t.files]; fs.forEach(f=>{ if(f.size>12*1024*1024){ alert(f.name+' 12 MB üstünde'); return; } const rd=new FileReader(); rd.onload=async()=>{ const im=await loadImg(rd.result); if(!im) return;
          if(t.id==='tsLogo'){ snapshot(); S.logo=im; try{ localStorage.setItem('aipro_logo',rd.result); }catch(_){} if(!S.items.some(x=>x.t==='logo')) S.items.push(mk({t:'logo',x:F().w/2,y:F().h*.12,w:230})); panel(); ciz(); }
          else{ S.ups.push({im,url:rd.result}); if(fs.length===1) fotoUygula(im,S.fotoMod); panel(); } }; rd.readAsDataURL(f); }); t.value=''; } });
    root.addEventListener('input',e=>{ const t=e.target, i=cur();
      if(t.id==='tdAra'||t.id==='tdAra2') return;
      if(t.id==='fAra'){ S.ara=t.value; clearTimeout(S._ft); S._ft=setTimeout(()=>{ const g=$('#fG'); if(g){ const L=fotoKaynak(); g.innerHTML=L.length?L.map((x,k)=>'<button data-fk="'+k+'" title="'+esc(x.etiket||x.ad)+'"><img src="'+esc(x.thumb)+'" alt="" loading="lazy"></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Sonuç yok.</p>'; } },150); return; }
      if(t.id==='tsKonu'){ const d=days[+t.value]; if(d){ S.fld.baslik=headline(d); S.ara=d.ad.replace(/ Günü| Bayramı| Haftası/g,'').trim(); $('#tsB').value=S.fld.baslik; alanGuncelle(); ciz(); } return; }
      if(['tsB','tsA','tsF','tsT'].includes(t.id)){ S.fld[{tsB:'baslik',tsA:'alt',tsF:'firma',tsT:'iletisim'}[t.id]]=t.value; alanGuncelle(); ciz(); return; }
      if(t.id==='tsDim'){ S.bg.dim=t.value/100; ciz(); return; }
      if(t.id==='bR'){ S.bg.renk=t.value; ciz(); return; }
      if(!i) return;
      if(t.id==='oT'){ i.text=t.value; if(i.role==='baslik') S.fld.baslik=t.value; ciz(); }
      else if(t.id==='oS'){ const v=+t.value; if(v>=16&&v<=400){ i.size=v; ciz(); } }
      else if(t.id==='oC'){ i.color=t.value; ciz(); }
      else if(t.id==='oA'){ i.alpha=t.value/100; ciz(); }
      else if(t.id==='oB'){ const r=i.h?i.h/i.w:0; i.w=+t.value; if(r) i.h=i.w*r; ciz(); }
      else if(t.id==='oR'){ i.rad=t.value/100; ciz(); }
      else if(t.id==='oG'){ i.gp=+t.value; ciz(); }
      else if(t.id==='oGc'){ i.sc=t.value; ciz(); } });
    const tus=e=>{ if(!document.body.contains(root)||!S.started) return; const tag=(e.target.tagName||'').toLowerCase(); const yazi=tag==='input'||tag==='textarea'||tag==='select'||e.target.isContentEditable; const i=cur();
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){ if(yazi&&tag!=='select') return; e.preventDefault(); geri(); return; }
      if(!i||yazi) return;
      if(e.key==='Delete'||e.key==='Backspace'){ e.preventDefault(); snapshot(); S.items=S.items.filter(x=>x.id!==i.id); S.sel=null; oz(); ciz(); }
      else if(e.key==='Escape'){ S.sel=null; oz(); ciz(); }
      else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'){ e.preventDefault(); snapshot(); const n=Object.assign({},i,{id:UID++,x:i.x+40,y:i.y+40,role:null}); S.items.push(n); S.sel=n.id; oz(); ciz(); }
      else if(e.key.startsWith('Arrow')){ e.preventDefault(); const st=e.shiftKey?20:4; if(!e._k){ snapshot(); } if(e.key==='ArrowLeft') i.x-=st; if(e.key==='ArrowRight') i.x+=st; if(e.key==='ArrowUp') i.y-=st; if(e.key==='ArrowDown') i.y+=st; ciz(); } };
    document.addEventListener('keydown',tus);
    addEventListener('resize',()=>{ if(document.body.contains(cv)){ boyutla(); ciz(); } });

    /* ---- açılış ---- */
    (async()=>{
      try{ const u=ctx.logoUrl?await ctx.logoUrl():null; if(u) S.logo=await loadImg(u); }catch(_){}
      if(!S.logo){ try{ const d=localStorage.getItem('aipro_logo'); if(d) S.logo=await loadImg(d); }catch(_){} }
    })();
    baslangic();
  }};
})();
