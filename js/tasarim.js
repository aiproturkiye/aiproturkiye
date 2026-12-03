/* AI Pro Tasarım stüdyosu: sürükle-bırak editör. Her şey tarayıcıda çizilir (canvas); dosyalar cihazdan çıkmaz. */
(function(){
  const KATS=['Sosyal medya','Baskı','İşletme','Video ve sunum'];
  const FORMATS={
    post:{ad:'Gönderi 4:5',w:1080,h:1350,not:'Instagram',kat:0},
    kare:{ad:'Kare 1:1',w:1080,h:1080,not:'Instagram, Facebook',kat:0},
    hikaye:{ad:'Hikaye 9:16',w:1080,h:1920,not:'Instagram, WhatsApp durumu',kat:0},
    fb:{ad:'Facebook gönderisi',w:1200,h:630,not:'Yatay',kat:0},
    fbkapak:{ad:'Facebook kapağı',w:1640,h:924,not:'Sayfa kapağı',kat:0},
    x:{ad:'X (Twitter) gönderisi',w:1600,h:900,not:'16:9 yatay',kat:0},
    linkedin:{ad:'LinkedIn gönderisi',w:1200,h:627,not:'Yatay',kat:0},
    pinterest:{ad:'Pinterest pini',w:1000,h:1500,not:'2:3 dikey',kat:0},
    afis:{ad:'Afiş A4 dikey',w:1240,h:1754,not:'Baskı için',kat:1},
    a3:{ad:'Afiş A3 dikey',w:1748,h:2480,not:'Baskı için',kat:1},
    brosur:{ad:'Broşür A4 yatay',w:1754,h:1240,not:'Baskı için',kat:1},
    flyer:{ad:'El ilanı A5',w:874,h:1240,not:'Baskı için',kat:1},
    davet:{ad:'Davetiye',w:1050,h:1470,not:'5:7 dikey',kat:1},
    sertifika:{ad:'Sertifika A4 yatay',w:1754,h:1240,not:'Baskı için',kat:1},
    kartpostal:{ad:'Kartpostal',w:1480,h:1050,not:'A6 yatay',kat:1},
    poster:{ad:'Poster 50 × 70 cm',w:1500,h:2100,not:'Baskı için',kat:1},
    kartvizit:{ad:'Kartvizit',w:1050,h:600,not:'9 × 5 cm',kat:2,kart:true},
    logo:{ad:'Logo alanı',w:1000,h:1000,not:'Kare',kat:2},
    menu:{ad:'Menü / fiyat listesi',w:1240,h:1754,not:'A4 dikey',kat:2},
    etiket:{ad:'Etiket / rozet',w:800,h:800,not:'Kare',kat:2},
    antetli:{ad:'Antetli kağıt',w:1240,h:1754,not:'A4 dikey',kat:2,belge:'antetli'},
    cv:{ad:'Özgeçmiş',w:1240,h:1754,not:'A4 dikey',kat:2,belge:'cv'},
    fatura:{ad:'Fatura / teklif',w:1240,h:1754,not:'A4 dikey',kat:2,belge:'fatura'},
    hediye:{ad:'Hediye çeki',w:1650,h:750,not:'Yatay kupon',kat:2},
    kapak:{ad:'YouTube kapağı',w:1280,h:720,not:'16:9 yatay',kat:3},
    ytbanner:{ad:'YouTube kanal bannerı',w:2560,h:1440,not:'16:9 yatay',kat:3},
    sunum:{ad:'Sunum slaytı',w:1920,h:1080,not:'16:9 yatay',kat:3},
    reel:{ad:'Instagram Reel',w:1080,h:1920,not:'Kapak ve başlık kartı',kat:3},
    tiktok:{ad:'TikTok videosu',w:1080,h:1920,not:'Kapak ve başlık kartı',kat:3},
    yvideo:{ad:'Yatay video',w:1920,h:1080,not:'Kapak ve başlık kartı',kat:3},
    mvideo:{ad:'Mobil video',w:1080,h:1920,not:'Kapak ve başlık kartı',kat:3}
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
    {ad:'Krem ve bordo',bg:'#F6EEDC',bg2:'#EBDDBF',fg:'#4A0E1B',ac:'#8C1C2F',acfg:'#FFFFFF'},
    {ad:'Adaçayı',bg:'#DDE5D3',bg2:'#CBD6BD',fg:'#26361F',ac:'#5C7A45',acfg:'#FFFFFF'},
    {ad:'Kum ve toprak',bg:'#F2E8DA',bg2:'#E6D5BD',fg:'#3B2A1E',ac:'#B5651D',acfg:'#FFFFFF'},
    {ad:'Siyah beyaz',bg:'#FFFFFF',bg2:'#EDEDED',fg:'#111111',ac:'#111111',acfg:'#FFFFFF'},
    {ad:'Gece mavisi ve mercan',bg:'#10223D',bg2:'#1B3358',fg:'#FFFFFF',ac:'#FF6B5B',acfg:'#FFFFFF'},
    {ad:'Bordo ve pudra',bg:'#5A1426',bg2:'#470F1E',fg:'#F9E7E4',ac:'#E8A9A0',acfg:'#470F1E'},
    {ad:'Turkuaz',bg:'#0F8B8D',bg2:'#0B6E70',fg:'#FFFFFF',ac:'#FFE08A',acfg:'#0B3C3D'},
    {ad:'Neon',bg:'#0A0A14',bg2:'#161628',fg:'#FFFFFF',ac:'#39FF88',acfg:'#0A0A14'},
    {ad:'Şeftali',bg:'#FFE5D4',bg2:'#FFD2B8',fg:'#5A2A14',ac:'#F2724B',acfg:'#FFFFFF'}
  ];
  const LAYOUTS=['Merkez','Sol blok','Çerçeve','Alt panel','Daire','Şerit','Üst bant','Köşe kart','Gölgeli','Rozet','Çapraz','İki renk','Kart','Çizgi','Neon','Çift şerit','Zarif','Büyük yazı','El yazısı','Dergi','Minimal','Poster','Hap etiket','İki sütun','Kutulu','Alıntı','Üst başlık','Çapraz şerit'];
  const CARD=['Klasik','Ortalı','Koyu lüks','Yan şerit','Çift renk','Köşe','Modern','Zarif serif','Arka yüz: logo','Arka yüz: desen'];
  const ANT=['Üst başlıklı','Yan şeritli','Alt iletişimli'], CV=['Üst bantlı','Yan sütunlu'], FAT=['Klasik','Modern'];
  const lays=f=>f.kart?CARD:f.belge==='antetli'?ANT:f.belge==='cv'?CV:f.belge==='fatura'?FAT:LAYOUTS;
  const FONTLAR=[['','Montserrat'],['Poppins','Poppins'],['Playfair Display','Playfair Display'],['Bebas Neue','Bebas Neue'],['Oswald','Oswald'],['Abril Fatface','Abril Fatface'],['Archivo Black','Archivo Black'],['Lora','Lora'],['Cormorant Garamond','Cormorant Garamond'],['Pacifico','Pacifico'],['Dancing Script','Dancing Script']];
  const FONTYUK=Promise.all(['500 40px Montserrat','700 40px Montserrat','800 40px Montserrat','500 40px Poppins','700 40px Poppins','800 40px Poppins','700 40px "Playfair Display"','900 40px "Playfair Display"','400 40px "Bebas Neue"','400 40px Pacifico','500 40px Oswald','700 40px Oswald','400 40px "Abril Fatface"','400 40px "Archivo Black"','500 40px Lora','700 40px Lora','600 40px "Cormorant Garamond"','700 40px "Cormorant Garamond"','700 40px "Dancing Script"'].map(f=>document.fonts?document.fonts.load(f).catch(()=>0):0));
  const MIRROR=[1,4,7,9,10];
  const BUILTIN=[['spor-hero','spor fitness salon'],['spor-a','spor fitness'],['spor-b','spor salon'],['spor-c','spor ekipman'],['saglik-b','sağlık klinik'],['saglik-blob1','sağlık doktor'],['saglik-blob3','sağlık bakım'],['tekstil-hero','tekstil kumaş'],['tekstil-a','tekstil giyim'],['tekstil-b','tekstil mağaza'],['tekstil-c','tekstil giyim'],['tekstil-blob1','kumaş renk'],['tekstil-blob3','giyim mağaza'],['spor-blob1','spor']].map(a=>({ad:a[0],etiket:a[1],thumb:'sablon/img/'+a[0]+'.jpg',url:'sablon/img/'+a[0]+'.jpg'}));
  const IC={
    sablon:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    ogeler:'<circle cx="8" cy="8" r="4.5"/><rect x="13" y="12" width="8" height="8" rx="1.5"/><path d="M3 21l4.5-7 4.5 7z"/>',
    yazi:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    marka:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    foto:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    yukle:'<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/>',
    arka:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 12h18M12 3v18" opacity=".5"/>',
    proje:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>'
  };
  const RAIL=[['sablon','Şablonlar'],['ogeler','Öğeler'],['yazi','Yazı'],['marka','Marka'],['foto','Fotoğraflar'],['yukle','Yüklemelerim'],['arka','Arka plan'],['proje','Projelerim']];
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
  const FONT=(w,s,f)=>w+' '+s+'px '+(f?'"'+f+'", ':'')+'Montserrat, system-ui, sans-serif';
  const scratch=document.createElement('canvas').getContext('2d');
  const disp=i=>i.up?String(i.text).toLocaleUpperCase('tr-TR'):i.text;
  function setF(c,weight,size,ls,font){ c.font=FONT(weight,size,font); if('letterSpacing' in c) c.letterSpacing=(ls||0)+'px'; }
  function wrap(c,text,maxW,size,weight,ls,font){
    setF(c,weight,size,ls,font); const out=[];
    String(text).split('\n').forEach(par=>{ const words=par.split(/\s+/).filter(Boolean); let cur=''; if(!words.length){ out.push(''); return; }
      for(const w of words){ const t=cur?cur+' '+w:w; if(c.measureText(t).width<=maxW||!cur) cur=t; else{ out.push(cur); cur=w; } } if(cur) out.push(cur); });
    return out;
  }
  function fitSize(text,w,h,max,min,weight,font){ for(let s=max;s>=min;s-=4){ const L=wrap(scratch,text,w,s,weight,0,font); if(L.length*s*1.15<=h&&L.every(l=>scratch.measureText(l).width<=w+1)) return s; } return min; }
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
    if(F.kart) return cardBuild(li,Th,F,fl); if(F.belge) return belgeBuild(li,Th,F,fl);
    const W=F.w,H=F.h,it=[]; const hd=fl.baslik||'Başlığını yaz', sb=fl.alt||'', fm=fl.firma||'', tl=fl.iletisim||'';
    const foot=(x,y,col,al,w)=>{ if(fm) it.push(T('firma',fm,x,y,34,col,{align:al,w:w||800,weight:800})); if(tl) it.push(T('tel',tl,x,y+(fm?46:0),30,col,{align:al,w:w||800,weight:600})); };
    const logo=(x,y,w)=>it.push(mk({t:'logo',x,y,w}));
    const head=(x,y,w,h,col,al,max,o)=>{ const fo=o&&o.font, s=fitSize(hd,w,h,max||150,40,(o&&o.weight)||800,fo); it.push(T('baslik',hd,x,y,s,col,Object.assign({align:al,w},o||{}))); return s; };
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
    } else if(li===15){
      it.push(Rc(0,0,W,H*.13,Th.ac)); it.push(Rc(0,H*.87,W,H*.13,Th.ac)); if(fm) it.push(T('firma',fm,W/2,H*.065,40,Th.acfg,{w:W*.8,weight:800,up:true,ls:4})); if(tl) it.push(T('tel',tl,W/2,H*.935,42,Th.acfg,{w:W*.8,weight:800}));
      logo(W*.2,H*.22,220*u); head(W/2,H*.5,W*.84,H*.34,Th.fg,'center',150,{shadow:'alt',gp:70}); sub(W/2,H*.72,W*.78,Th.fg,'center');
    } else if(li===16){
      it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-90,h:H-90,color:Th.ac,lw:4})); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-124,h:H-124,color:Th.ac,lw:2}));
      logo(W/2,H*.14,200*u); head(W/2,H*.45,W*.7,H*.28,Th.fg,'center',120,{font:'Playfair Display',weight:700}); it.push(Rc(W/2-60*u,H*.62,120*u,3,Th.ac));
      sub(W/2,H*.7,W*.64,Th.fg,'center',40,{font:'Cormorant Garamond',weight:700,ls:3}); foot(W/2,H*.88,Th.fg,'center');
    } else if(li===17){
      it.push(Rc(W*.08,H*.08,W*.2,14*u,Th.ac)); logo(W*.8,H*.1,200*u);
      head(W*.5,H*.42,W*.84,H*.5,Th.fg,'left',260,{font:'Bebas Neue',weight:400,up:true}); sub(W*.5,H*.76,W*.8,Th.ac,'left',46,{font:'Oswald',weight:500,up:true,ls:3});
      it.push(Rc(W*.08,H*.84,W*.84,4,Th.fg,{alpha:.4})); foot(W*.5,H*.9,Th.fg,'left',W*.84);
    } else if(li===18){
      it.push(Ci(W*.5,H*.46,Math.min(W,H)*.86,Th.bg2)); logo(W/2,H*.11,210*u);
      head(W/2,H*.44,W*.76,H*.3,Th.ac,'center',170,{font:'Pacifico',weight:400,shadow:'alt',gp:30}); sub(W/2,H*.64,W*.7,Th.fg,'center',44,{font:'Poppins',weight:500,up:true,ls:4}); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===19){
      it.push(Rc(0,0,W,H*.04,Th.ac)); head(W*.5,H*.3,W*.86,H*.4,Th.fg,'left',210,{font:'Abril Fatface',weight:400}); it.push(Rc(W*.07,H*.58,W*.86,4,Th.fg));
      sub(W*.5,H*.7,W*.86,Th.fg,'left',46,{font:'Lora',weight:500}); logo(W*.2,H*.9,200*u); foot(W*.7,H*.9,Th.fg,'right',W*.5);
    } else if(li===20){
      it.push(Rc(W*.08,H*.08,W*.84,3,Th.fg)); it.push(Ci(W*.9,H*.14,34*u,Th.ac)); logo(W*.2,H*.14,190*u);
      head(W*.5,H*.66,W*.84,H*.26,Th.fg,'left',100,{font:'Poppins',weight:500}); sub(W*.5,H*.8,W*.84,Th.fg,'left',38,{font:'Poppins',weight:500}); foot(W*.5,H*.9,Th.fg,'left',W*.84);
    } else if(li===21){
      it.push(Rc(0,0,W,H*.12,Th.ac)); logo(W*.2,H*.06,190*u);
      head(W/2,H*.45,W*.9,H*.5,Th.fg,'center',250,{font:'Archivo Black',weight:400,up:true}); it.push(Rc(W*.3,H*.76,W*.4,10,Th.ac));
      sub(W/2,H*.82,W*.84,Th.fg,'center',46,{font:'Oswald',weight:500,up:true,ls:3}); foot(W/2,H*.91,Th.fg,'center');
    } else if(li===22){
      for(let k=0;k<4;k++) it.push(Ci(W*.1+k*W*.267,H*.1,26*u,Th.ac)); logo(W/2,H*.2,210*u);
      it.push(Rc(W*.08,H*.34,W*.84,H*.2,Th.ac,{radius:999,shadow:'alt',gp:50})); head(W/2,H*.44,W*.7,H*.14,Th.acfg,'center',110,{font:'Poppins',weight:800});
      sub(W/2,H*.64,W*.74,Th.fg,'center',44,{font:'Poppins',weight:500}); foot(W/2,H*.88,Th.fg,'center');
    } else if(li===23){
      it.push(Rc(0,0,W*.52,H,Th.ac)); head(W*.26,H*.45,W*.4,H*.5,Th.acfg,'left',120,{font:'Oswald',weight:700,up:true});
      logo(W*.76,H*.15,200*u); sub(W*.76,H*.5,W*.38,Th.fg,'left',40,{font:'Lora',weight:500}); foot(W*.76,H*.85,Th.fg,'left',W*.38);
    } else if(li===24){
      it.push(Rc(W*.1,H*.28,W*.8,H*.44,Th.bg,{radius:12,alpha:.9,shadow:'cevre',gp:50})); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W*.74,h:H*.38,color:Th.ac,lw:3}));
      head(W/2,H*.46,W*.62,H*.2,Th.fg,'center',110,{font:'Lora',weight:700}); sub(W/2,H*.61,W*.6,Th.fg,'center',38,{font:'Lora',weight:500}); logo(W/2,H*.14,210*u); foot(W/2,H*.86,Th.fg,'center');
    } else if(li===25){
      it.push(T('dekor','\u201C',W*.5,H*.2,Math.round(420*u),Th.ac,{font:'Playfair Display',weight:900,w:W*.5}));
      head(W/2,H*.5,W*.78,H*.34,Th.fg,'center',100,{font:'Playfair Display',weight:700}); it.push(Rc(W/2-50*u,H*.7,100*u,5,Th.ac));
      sub(W/2,H*.77,W*.7,Th.fg,'center',40,{font:'Cormorant Garamond',weight:700,up:true,ls:4}); logo(W*.86,H*.08,180*u); foot(W/2,H*.9,Th.fg,'center');
    } else if(li===26){
      it.push(Rc(0,0,W,H*.16,Th.bg2)); logo(W*.14,H*.08,190*u); if(fm) it.push(T('firma',fm,W*.6,H*.08,36,Th.fg,{align:'right',w:W*.7,weight:700}));
      head(W*.5,H*.38,W*.84,H*.3,Th.fg,'left',150,{font:'Oswald',weight:700,up:true}); sub(W*.5,H*.58,W*.8,Th.fg,'left',44,{font:'Lora',weight:500});
      it.push(Ci(W*.88,H*.86,Math.min(W,H)*.45,Th.ac)); if(tl) it.push(T('tel',tl,W*.5,H*.9,36,Th.fg,{align:'left',w:W*.6,weight:700}));
    } else {
      it.push(Po(W/2,H*.18,W*1.1,H*.1,POLY.bant,Th.ac)); it.push(Po(W/2,H*.82,W*1.1,H*.1,POLY.bant,Th.bg2,{fx:true})); logo(W*.2,H*.07,190*u);
      head(W/2,H*.5,W*.8,H*.3,Th.fg,'center',140,{font:'Poppins',weight:800,up:true}); sub(W/2,H*.68,W*.76,Th.fg,'center',42,{font:'Poppins',weight:500}); foot(W/2,H*.91,Th.fg,'center');
    }
    return it;
  }

  /* ---- kartvizit: küçük puntolu şablonlar ---- */
  function cardBuild(li,Th,F,fl){
    const W=F.w,H=F.h,it=[]; const nm=fl.baslik||'Ad Soyad', un=fl.alt||'', fm=fl.firma||'', ic=fl.iletisim||'';
    const logo=(x,y,w)=>it.push(mk({t:'logo',x,y,w}));
    const name=(x,y,w,col,al,sz,o)=>it.push(T('baslik',nm,x,y,sz,col,Object.assign({align:al,w},o||{})));
    const unv=(x,y,w,col,al,sz,o)=>{ if(un) it.push(T('alt',un,x,y,sz,col,Object.assign({align:al,w,weight:500},o||{}))); };
    const inf=(x,y,w,col,al,sz,o)=>{ if(ic) it.push(T('tel',ic,x,y,sz,col,Object.assign({align:al,w,weight:500},o||{}))); };
    const frm=(x,y,w,col,al,sz,o)=>{ if(fm) it.push(T('firma',fm,x,y,sz,col,Object.assign({align:al,w,weight:800},o||{}))); };
    if(li===0){ it.push(Rc(0,0,26,H,Th.ac)); logo(W*.84,H*.2,150); name(W*.4,H*.3,W*.6,Th.fg,'left',56); unv(W*.4,H*.43,W*.6,Th.ac,'left',28); it.push(Rc(W*.1,H*.52,90,5,Th.ac)); inf(W*.4,H*.7,W*.6,Th.fg,'left',29); frm(W*.75,H*.92,W*.4,Th.fg,'right',22,{up:true,ls:3}); }
    else if(li===1){ logo(W/2,H*.2,170); name(W/2,H*.44,W*.8,Th.fg,'center',52,{font:'Poppins',weight:700}); unv(W/2,H*.54,W*.8,Th.ac,'center',26,{font:'Poppins',weight:500,up:true,ls:4}); it.push(Rc(W/2-40,H*.62,80,3,Th.ac)); inf(W/2,H*.78,W*.8,Th.fg,'center',27,{font:'Poppins'}); frm(W/2,H*.94,W*.8,Th.fg,'center',20,{font:'Poppins',up:true,ls:5}); }
    else if(li===2){ it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-60,h:H-60,color:Th.ac,lw:3})); frm(W/2,H*.2,W*.6,Th.ac,'center',24,{up:true,ls:8,font:'Cormorant Garamond',weight:700}); name(W/2,H*.42,W*.8,Th.fg,'center',68,{font:'Playfair Display',weight:700}); unv(W/2,H*.55,W*.8,Th.ac,'center',24,{font:'Cormorant Garamond',weight:700,up:true,ls:6}); inf(W/2,H*.77,W*.8,Th.fg,'center',26,{font:'Cormorant Garamond',weight:700}); logo(W*.9,H*.2,110); }
    else if(li===3){ it.push(Rc(W*.7,0,W*.3,H,Th.ac)); logo(W*.85,H*.5,170); name(W*.36,H*.3,W*.55,Th.fg,'left',52); unv(W*.36,H*.42,W*.55,Th.ac,'left',27); inf(W*.36,H*.7,W*.55,Th.fg,'left',27); frm(W*.36,H*.9,W*.55,Th.fg,'left',22,{up:true,ls:3}); }
    else if(li===4){ it.push(Rc(0,0,W,H*.36,Th.ac)); frm(W*.4,H*.18,W*.6,Th.acfg,'left',36,{up:true,ls:3}); logo(W*.86,H*.18,140); name(W*.4,H*.53,W*.6,Th.fg,'left',50); unv(W*.4,H*.63,W*.6,Th.fg,'left',27); inf(W*.4,H*.83,W*.6,Th.fg,'left',26); }
    else if(li===5){ it.push(Po(W-W*.17,H*.28,W*.34,H*.56,[[0,0],[1,0],[1,1]],Th.ac)); logo(W*.14,H*.16,140); name(W*.42,H*.5,W*.6,Th.fg,'left',54); unv(W*.42,H*.61,W*.6,Th.ac,'left',27); inf(W*.42,H*.8,W*.6,Th.fg,'left',27); frm(W*.7,H*.94,W*.5,Th.fg,'right',20,{up:true,ls:4}); }
    else if(li===6){ name(W*.5,H*.28,W*.84,Th.fg,'left',84,{font:'Oswald',weight:700,up:true}); unv(W*.5,H*.42,W*.84,Th.ac,'left',28,{font:'Oswald',weight:500,up:true,ls:5}); it.push(Rc(W*.08,H*.52,W*.84,3,Th.fg,{alpha:.35})); inf(W*.33,H*.75,W*.5,Th.fg,'left',27,{font:'Oswald',weight:500}); logo(W*.84,H*.76,140); frm(W*.5,H*.93,W*.84,Th.fg,'left',20,{up:true,ls:6,weight:500}); }
    else if(li===7){ frm(W/2,H*.12,W*.8,Th.fg,'center',22,{font:'Cormorant Garamond',weight:700,up:true,ls:8}); name(W/2,H*.35,W*.8,Th.fg,'center',64,{font:'Cormorant Garamond',weight:700}); unv(W/2,H*.47,W*.8,Th.ac,'center',24,{font:'Cormorant Garamond',weight:700,up:true,ls:7}); [-34,0,34].forEach(d=>it.push(Ci(W/2+d,H*.57,9,Th.ac))); inf(W/2,H*.76,W*.8,Th.fg,'center',26,{font:'Cormorant Garamond',weight:700}); logo(W*.9,H*.14,100); }
    else if(li===8){ it.push(Rc(0,0,W,H,Th.bg2)); it.push(Ci(W/2,H/2,H*.8,Th.ac,{alpha:.18})); logo(W/2,H*.44,300); frm(W/2,H*.8,W*.8,Th.fg,'center',32,{up:true,ls:8}); }
    else { it.push(Rc(0,0,W,H,Th.ac)); for(let i=0;i<7;i++) for(let j=0;j<4;j++) it.push(Ci(W*(.08+.14*i),H*(.1+.27*j),64,Th.bg,{alpha:.12})); logo(W/2,H*.45,280); frm(W/2,H*.82,W*.8,Th.acfg,'center',32,{up:true,ls:8}); }
    return it;
  }

  /* ---- belgeler: antetli kağıt, özgeçmiş, fatura ---- */
  function belgeBuild(li,Th,F,fl){
    const W=F.w,H=F.h,it=[]; const hd=fl.baslik||(F.belge==='fatura'?'FATURA':'Başlığını yaz'), sb=fl.alt||'', fm=fl.firma||'', tl=fl.iletisim||''; const u=W/1080;
    const logo=(x,y,w)=>it.push(mk({t:'logo',x,y,w}));
    const D=(text,x,y,size,col,o)=>it.push(T('dekor',text,x,y,size,col,Object.assign({align:'left',w:W*.84,weight:500},o||{})));
    if(F.belge==='antetli'){
      const gov=(x,y,w,al)=>it.push(T('baslik',hd,x,y,44,Th.fg,{align:al||'left',w,weight:700}));
      if(li===0){ logo(W*.17,H*.065,200*u); if(fm) it.push(T('firma',fm,W*.6,H*.065,40,Th.fg,{align:'right',w:W*.7,weight:800})); it.push(Rc(W*.07,H*.115,W*.86,4,Th.ac)); gov(W*.5,H*.19,W*.86); D('Mektup metnini buraya yazabilirsin.',W*.5,H*.3,34,Th.fg,{w:W*.86}); it.push(Rc(W*.07,H*.93,W*.86,3,Th.ac)); if(tl) it.push(T('tel',tl,W*.5,H*.96,28,Th.fg,{align:'center',w:W*.86,weight:600})); }
      else if(li===1){ it.push(Rc(0,0,W*.26,H,Th.bg2)); it.push(Rc(0,0,W*.012,H,Th.ac)); logo(W*.13,H*.08,W*.17); if(fm) it.push(T('firma',fm,W*.13,H*.17,34,Th.fg,{align:'center',w:W*.22,weight:800})); if(tl) it.push(T('tel',tl,W*.13,H*.88,26,Th.fg,{align:'center',w:W*.22,weight:600})); gov(W*.62,H*.1,W*.64); D('Mektup metnini buraya yazabilirsin.',W*.62,H*.2,34,Th.fg,{w:W*.64}); }
      else { it.push(Rc(0,H*.91,W,H*.09,Th.ac)); logo(W/2,H*.07,220*u); if(fm) it.push(T('firma',fm,W/2,H*.13,34,Th.fg,{align:'center',w:W*.8,weight:800,up:true,ls:4})); gov(W*.5,H*.21,W*.86); D('Mektup metnini buraya yazabilirsin.',W*.5,H*.31,34,Th.fg,{w:W*.86}); if(tl) it.push(T('tel',tl,W*.5,H*.955,28,Th.acfg,{align:'center',w:W*.86,weight:700})); }
    } else if(F.belge==='cv'){
      const kutu=(y,ad,sat)=>{ D(ad,W*.5,y,34,Th.ac,{weight:800,up:true,ls:4}); it.push(Rc(W*.08,y+34,W*.84,3,Th.ac,{alpha:.5})); D(sat,W*.5,y+150,30,Th.fg,{w:W*.84,weight:500}); };
      if(li===0){ it.push(Rc(0,0,W,H*.2,Th.ac)); it.push(T('baslik',hd,W*.5,H*.085,92,Th.acfg,{align:'left',w:W*.84,weight:800})); if(sb) it.push(T('alt',sb,W*.5,H*.14,38,Th.acfg,{align:'left',w:W*.84,weight:500})); if(tl) it.push(T('tel',tl,W*.5,H*.245,30,Th.fg,{align:'left',w:W*.84,weight:500}));
        kutu(H*.31,'Deneyim','Şirket adı, Pozisyon (2020 - 2024)\nYaptığın işi bir iki cümleyle anlat.'); kutu(H*.55,'Eğitim','Üniversite, Bölüm (2014 - 2018)'); kutu(H*.75,'Beceriler','Beceri 1  ·  Beceri 2  ·  Beceri 3'); }
      else { it.push(Rc(0,0,W*.34,H,Th.ac)); logo(W*.17,H*.08,W*.2); it.push(T('baslik',hd,W*.17,H*.2,56,Th.acfg,{align:'center',w:W*.29,weight:800})); if(sb) it.push(T('alt',sb,W*.17,H*.27,30,Th.acfg,{align:'center',w:W*.29,weight:500})); if(tl) it.push(T('tel',tl,W*.17,H*.4,26,Th.acfg,{align:'center',w:W*.29,weight:500}));
        const k2=(y,ad,sat)=>{ D(ad,W*.67,y,34,Th.ac,{weight:800,up:true,ls:4,w:W*.58}); it.push(Rc(W*.4,y+34,W*.52,3,Th.ac,{alpha:.5})); D(sat,W*.67,y+120,28,Th.fg,{w:W*.58}); };
        k2(H*.1,'Deneyim','Şirket adı, Pozisyon (2020 - 2024)\nYaptığın işi bir iki cümleyle anlat.'); k2(H*.4,'Eğitim','Üniversite, Bölüm (2014 - 2018)'); k2(H*.65,'Beceriler','Beceri 1  ·  Beceri 2  ·  Beceri 3'); }
    } else {
      const tablo=(y)=>{ it.push(Rc(W*.08,y,W*.84,70*u,Th.ac)); D('Açıklama',W*.12+W*.2,y+35*u,30,Th.acfg,{w:W*.4,weight:800}); D('Adet',W*.62,y+35*u,30,Th.acfg,{w:W*.12,weight:800,align:'center'}); D('Tutar',W*.82,y+35*u,30,Th.acfg,{w:W*.18,weight:800,align:'right'}); for(let k=1;k<=7;k++) it.push(Rc(W*.08,y+70*u+k*95*u,W*.84,2,Th.fg,{alpha:.25})); it.push(Rc(W*.55,y+70*u+7*95*u+40*u,W*.37,90*u,Th.bg2,{radius:10})); D('TOPLAM',W*.64,y+70*u+7*95*u+85*u,32,Th.fg,{w:W*.2,weight:800}); };
      if(li===0){ logo(W*.17,H*.07,220*u); it.push(T('baslik',hd,W*.9-W*.2,H*.07,64,Th.fg,{align:'right',w:W*.45,weight:800,up:true})); if(fm) it.push(T('firma',fm,W*.5,H*.14,36,Th.fg,{align:'left',w:W*.84,weight:800})); if(tl) it.push(T('tel',tl,W*.5,H*.18,28,Th.fg,{align:'left',w:W*.84,weight:500})); D('Müşteri: ...............\nTarih: ...............',W*.5,H*.26,30,Th.fg,{w:W*.84}); tablo(H*.33); }
      else { it.push(Rc(0,0,W,H*.16,Th.ac)); logo(W*.17,H*.08,200*u); it.push(T('baslik',hd,W*.9-W*.25,H*.08,64,Th.acfg,{align:'right',w:W*.5,weight:800,up:true})); if(fm) it.push(T('firma',fm,W*.5,H*.2,36,Th.fg,{align:'left',w:W*.84,weight:800})); if(tl) it.push(T('tel',tl,W*.5,H*.235,28,Th.fg,{align:'left',w:W*.84,weight:500})); D('Müşteri: ...............   Tarih: ...............',W*.5,H*.29,30,Th.fg,{w:W*.84}); tablo(H*.34); }
    }
    return it;
  }
  function mirror(items,W){ items.forEach(i=>{ i.x=W-i.x; if(i.align==='left') i.align='right'; else if(i.align==='right') i.align='left'; if(i.kind==='poly') i.fx=!i.fx; }); }

  window.TasarimStudyo={ render(root,ctx){
    const P=ctx.P||{}, days=(ctx.days||[]).filter(d=>/Özel|Dini|Resmî/.test(d.tur));
    const S={started:false,fmt:'post',th:0,li:0,flip:false,fld:{baslik:'',alt:'',firma:P.firma_adi||'',iletisim:P.telefon||''},
      items:[],sel:null,bg:{foto:null,dim:.35,renk:null},logo:null,tab:'sablon',fotoMod:'bg',hist:[],ups:[],lib:null,ara:'',ad:'',pid:null,projeler:null,marka:[]};
    try{ S.marka=JSON.parse(localStorage.getItem('aipro_marka')||'[]')||[]; }catch(_){ S.marka=[]; }
    const F=()=>FORMATS[S.fmt], Th=()=>THEMES[S.th], ThE=()=>Object.assign({},THEMES[S.th],S.bg.foto?{fg:'#FFFFFF'}:{});
    const $=s=>root.querySelector(s);
    const mir=li=>!F().kart&&!F().belge&&MIRROR.includes(li);
    let cv=null,c=null,drag=null,yenile=()=>{};

    /* ---- Projelerim: cihazda (IndexedDB) saklanır ---- */
    const DBAD='aipro_td_'+(P.id||'x');
    const DB={ open(){ return new Promise((res,rej)=>{ const r=indexedDB.open(DBAD,1); r.onupgradeneeded=()=>r.result.createObjectStore('proje',{keyPath:'id'}); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); },
      async all(){ try{ const d=await this.open(); return await new Promise(res=>{ const q=d.transaction('proje').objectStore('proje').getAll(); q.onsuccess=()=>res((q.result||[]).sort((a,b)=>b.t-a.t)); q.onerror=()=>res([]); }); }catch(_){ return []; } },
      async put(o){ const d=await this.open(); return new Promise((res,rej)=>{ const t=d.transaction('proje','readwrite'); t.objectStore('proje').put(o); t.oncomplete=()=>res(); t.onerror=()=>rej(t.error); }); },
      async del(id){ const d=await this.open(); return new Promise(res=>{ const t=d.transaction('proje','readwrite'); t.objectStore('proje').delete(id); t.oncomplete=()=>res(); t.onerror=()=>res(); }); } };
    function imgData(im,max){ const r=Math.min(1,max/Math.max(im.width,im.height)), o=document.createElement('canvas'); o.width=Math.max(1,Math.round(im.width*r)); o.height=Math.max(1,Math.round(im.height*r)); o.getContext('2d').drawImage(im,0,0,o.width,o.height); return /^data:image\/png|\.png(\?|$)/i.test(im.src||'')?o.toDataURL('image/png'):o.toDataURL('image/jpeg',.86); }
    async function kaydet(){
      const sel=S.sel; S.sel=null; const f=F(), tc=document.createElement('canvas'); tc.width=340; tc.height=Math.round(340*f.h/f.w); draw(tc.getContext('2d'),f.w,f.h,340/f.w,false); S.sel=sel;
      const items=S.items.map(i=>{ const o=Object.assign({},i); if(i.t==='image'){ o.img=null; o.src=imgData(i.img,1200); } return o; });
      const bg=Object.assign({},S.bg,{foto:null,fsrc:S.bg.foto?imgData(S.bg.foto,1400):null});
      if(!S.pid) S.pid='p'+Date.now(); if(!S.ad) S.ad=(S.fld.baslik||'Adsız tasarım').slice(0,40);
      const rec={id:S.pid,ad:S.ad,fmt:S.fmt,th:S.th,li:S.li,flip:S.flip,fld:S.fld,items,bg,thumb:tc.toDataURL('image/jpeg',.8),t:Date.now()};
      try{ await DB.put(rec); S.projeler=null; const ad=$('#tdAd'); if(ad&&!ad.value) ad.value=S.ad; return true; }catch(_){ alert('Kaydedilemedi: tarayıcı depolamaya izin vermiyor.'); return false; } }
    async function projeAc(rec){
      S.fmt=rec.fmt; S.th=rec.th; S.li=rec.li; S.flip=rec.flip; S.fld=rec.fld; S.pid=rec.id; S.ad=rec.ad; S.bg=Object.assign({foto:null,dim:.35,renk:null},rec.bg); S.bg.foto=rec.bg.fsrc?await loadImg(rec.bg.fsrc):null; delete S.bg.fsrc;
      S.items=[]; for(const i of rec.items){ const o=Object.assign({},i); if(o.t==='image'){ o.img=await loadImg(o.src); delete o.src; if(!o.img) continue; } S.items.push(o); UID=Math.max(UID,(o.id||0)+1); }
      editor(true); }

    /* ---- başlangıç ekranı ---- */
    function baslangic(){
      S.started=false; root.innerHTML='<div class="tdBas"><h1>Tasarım stüdyosu</h1><p class="muted">Ne tasarlayalım? Boyutu seç, şablonlar hazır gelir.</p><input id="tdAra" type="search" placeholder="Ara: gönderi, hikaye, kartvizit, afiş..." autocomplete="off"><div id="tdHizli"></div><div id="tdSon"></div><div id="tdK"></div></div>';
      const SAMPLE={baslik:'Başlığını yaz',alt:'Alt yazı',firma:P.firma_adi||'Firma adı',iletisim:''};
      const KARTT={kartvizit:1,antetli:1,cv:1,fatura:1};
      const onTema=(k,n)=>KARTT[k]?(n%2?1:20):[0,2,7,16,5,17,3,15,1,14][n%10];
      const boy=k=>{ const f=FORMATS[k], r=f.w/f.h; let h=150, w=Math.round(h*r); if(w>250){ w=250; h=Math.round(w/r); } return [w,h]; };
      const kart=(k,n)=>{ const f=FORMATS[k], [w,h]=boy(k); return '<button class="tdKart" data-f="'+k+'"><span class="tdOnizle"><canvas data-pv="'+k+'" data-n="'+n+'" width="'+w*2+'" height="'+h*2+'" style="width:'+w+'px;height:'+h+'px"></canvas></span><b>'+esc(f.ad)+'</b><small>'+f.w+' × '+f.h+' px · '+esc(f.not)+'</small></button>'; };
      const pvCiz=()=>{ root.querySelectorAll('canvas[data-pv]').forEach(tc=>{ const k=tc.dataset.pv, n=+tc.dataset.n, f=FORMATS[k]; const sv={items:S.items,th:S.th,bg:S.bg,sel:S.sel,snap:S.snap,fmt:S.fmt}; try{ S.fmt=k; S.th=onTema(k,n); S.bg={foto:null,dim:.35,renk:null}; S.sel=null; S.snap=null; const fl=f.kart?{baslik:'Ad Soyad',alt:'Unvan',firma:SAMPLE.firma,iletisim:'0555 000 00 00\nad@firma.com\nwww.firma.com'}:f.belge==='cv'?{baslik:'Ad Soyad',alt:'Unvan',firma:'',iletisim:'0555 000 00 00 · ad@firma.com'}:SAMPLE; S.items=build(0,THEMES[S.th],f,fl); tc.getContext('2d').clearRect(0,0,tc.width,tc.height); draw(tc.getContext('2d'),f.w,f.h,tc.width/f.w,false); }catch(_){} finally{ S.items=sv.items; S.th=sv.th; S.bg=sv.bg; S.sel=sv.sel; S.snap=sv.snap; S.fmt=sv.fmt; } }); };
      const ciz2=q=>{ q=(q||'').toLowerCase(); let h='',n=0; KATS.forEach((kn,ki)=>{ const ks=Object.keys(FORMATS).filter(k=>FORMATS[k].kat===ki&&(!q||(FORMATS[k].ad+' '+FORMATS[k].not+' '+kn).toLowerCase().includes(q))); if(ks.length) h+='<h2 class="tdKat">'+kn+'</h2><div class="tdSiraW"><button class="tdOk l" data-sk="-1" aria-label="Sola kaydır">‹</button><div class="tdSira">'+ks.map(k=>kart(k,n++)).join('')+'</div><button class="tdOk r" data-sk="1" aria-label="Sağa kaydır">›</button></div>'; }); $('#tdK').innerHTML=h||'<p class="muted">Bulunamadı.</p>'; pvCiz(); };
      $('#tdHizli').innerHTML='<div class="tdHiz">'+[['kartvizit','Kartvizit'],['post','Gönderi'],['hikaye','Hikaye'],['logo','Logo'],['sunum','Sunum'],['afis','Afiş'],['davet','Davetiye'],['flyer','El ilanı'],['cv','Özgeçmiş'],['kapak','YouTube kapağı']].map(a=>'<button data-f="'+a[0]+'"><i>'+esc(a[1].charAt(0))+'</i><span>'+esc(a[1])+'</span></button>').join('')+'</div>';
      ciz2(''); $('#tdAra').oninput=e=>ciz2(e.target.value);
      yenile=pvCiz; FONTYUK.then(()=>{ if(root.isConnected&&!S.started) pvCiz(); });
      root.querySelector('.tdBas').onclick=e=>{ const sk=e.target.closest('[data-sk]'); if(sk){ const r=sk.parentNode.querySelector('.tdSira'); r.scrollBy({left:+sk.dataset.sk*r.clientWidth*.8,behavior:'smooth'}); return; } const b=e.target.closest('[data-f]'); if(b){ S.fmt=b.dataset.f; S.pid=null; S.ad=''; S.bg={foto:null,dim:.35,renk:null}; S.items=[]; S.li=0; S.flip=false; S.th=KARTT[S.fmt]?1:0; S.fld.baslik=''; S.fld.alt=''; if(FORMATS[S.fmt].kart){ S.fld.baslik=S.fld.baslik||''; } editor(); } };
      DB.all().then(L=>{ const el=$('#tdSon'); if(!el||!L.length) return; el.innerHTML='<h2 class="tdKat">Son tasarımlarım</h2><div class="tdSiraW"><div class="tdSira">'+L.slice(0,10).map(r=>'<button class="tdKart" data-p="'+esc(r.id)+'"><span class="tdOnizle"><img src="'+r.thumb+'" alt=""></span><b>'+esc(r.ad)+'</b><small>'+esc((FORMATS[r.fmt]||{}).ad||'')+'</small></button>').join('')+'</div></div>'; el.onclick=e=>{ const b=e.target.closest('[data-p]'); if(b){ const r=L.find(x=>x.id===b.dataset.p); if(r) projeAc(r); } }; });
    }

    /* ---- çizim ---- */
    function gol(c2,i){
      if(i.shadow==='yok'||!i.shadow) return;
      const a=0.25+i.gp/100*0.65, bl=10+i.gp*0.5, base=i.t==='text'?i.size:Math.min(i.w||60,i.h||i.w||60)*0.25, off=Math.max(5,base*0.09)*(i.t==='text'?1:1.6);
      c2.shadowColor=i.sc?rgba(i.sc,Math.min(1,a+.1)):'rgba(0,0,0,'+a+')'; c2.shadowBlur=bl*(i.shadow==='cevre'?1.4:1); c2.shadowOffsetX=0; c2.shadowOffsetY=i.shadow==='alt'?off:i.shadow==='ust'?-off:0;
    }
    function bbox(i){
      if(i.t==='text'){ const L=wrap(scratch,disp(i),i.w,i.size,i.weight,i.ls,i.font); const h=Math.max(1,L.length)*i.size*1.15; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h,L}; }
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
        else if(i.t==='text'){ const b=bbox(i); gol(c2,i); c2.fillStyle=i.color; c2.textBaseline='top'; setF(c2,i.weight,i.size,i.ls,i.font); c2.textAlign=i.align==='left'?'left':i.align==='right'?'right':'center';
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
    function boyutla(){ if(!cv) return; const f=F(); if(cv.width!==f.w||cv.height!==f.h){ cv.width=f.w; cv.height=f.h; } const sah=$('#tdSahne'); const mob=innerWidth<=860; const ozH=($('#tdOz')||{}).offsetHeight||0; const maxH=mob?Math.max(240,innerHeight*.46-ozH):Math.max(300,innerHeight-150-ozH); const kw=Math.max(200,(sah?sah.clientWidth:600)-28); const wMax=Math.min(kw,maxH*f.w/f.h); cv.style.width=wMax+'px'; cv.style.height=(wMax*f.h/f.w)+'px'; ciz(); }
    function ciz(){ if(!c) return; draw(c,F().w,F().h,1,true); if(S.tab==='sablon') thumbCiz(); }
    function thumbCiz(){ root.querySelectorAll('canvas[data-th]').forEach(tc=>{ const li=+tc.dataset.th, f=F(); const sv={items:S.items,sel:S.sel,snap:S.snap}; S.items=build(li,ThE(),f,S.fld); if(S.flip&&mir(li)) mirror(S.items,f.w); S.sel=null; S.snap=null; const sc=tc.width/f.w; tc.height=Math.round(f.h*sc); const tx=tc.getContext('2d'); draw(tx,f.w,f.h,sc,false); S.items=sv.items; S.sel=sv.sel; S.snap=sv.snap; }); }
    function snapshot(){ S.hist.push({items:S.items.map(i=>Object.assign({},i)),th:S.th,li:S.li,fmt:S.fmt,flip:S.flip,fld:Object.assign({},S.fld),bg:Object.assign({},S.bg)}); if(S.hist.length>50) S.hist.shift(); }
    function geri(){ const h=S.hist.pop(); if(!h) return; const fk=S.fmt!==h.fmt; S.items=h.items; S.th=h.th; S.li=h.li; S.fmt=h.fmt; S.flip=h.flip; S.fld=h.fld; S.bg=h.bg; S.sel=null; if(fk) $('#tdBoyut').textContent=F().ad; boyutla(); panel(); oz(); ciz(); }
    function uygula(li,flip){ snapshot(); const keep=S.items.filter(i=>(i.t==='image')||(i.t==='text'&&!i.role)); S.li=li; if(flip!=null) S.flip=flip; const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(y,F().w); S.items=y.concat(keep); S.sel=null; if(S.tab==='sablon') panel(); oz(); ciz(); }
    function yenidenKur(){ const keep=S.items.filter(x=>x.t==='image'||(x.t==='text'&&!x.role)); const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(y,F().w); S.items=y.concat(keep); }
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
      if(S.tab==='sablon'){ p.innerHTML='<h3>Şablonlar</h3><div class="tdIzgara">'+lays(F()).map((n,k)=>'<button class="tdTh'+(k===S.li?' on':'')+'" data-li="'+k+'"><canvas data-th="'+k+'" width="140"></canvas><span>'+n+'</span></button>').join('')+'</div><p class="muted small">Şablona tıklayınca yazın ve logon otomatik yerleşir. Sonra istediğini sürükle.</p>'; thumbCiz(); }
      else if(S.tab==='ogeler'){ p.innerHTML='<h3>Öğeler</h3><div class="tdOge">'+[['rect','Dikdörtgen'],['yuvar','Yuvarlatılmış'],['circle','Daire'],['cizgi','Çizgi'],['ucgen','Üçgen'],['yildiz','Yıldız'],['eskenar','Eşkenar dörtgen'],['frame','Çerçeve']].map(a=>'<button data-sh="'+a[0]+'"><i class="s-'+a[0]+'"></i><span>'+a[1]+'</span></button>').join('')+'</div>'; }
      else if(S.tab==='yazi'){ p.innerHTML='<h3>Yazı</h3><label for="tsKonu">Konu</label><select id="tsKonu"><option value="">Serbest metin yazacağım</option>'+days.map((d,k)=>'<option value="'+k+'">'+esc(d.ad)+'</option>').join('')+'</select>'+
        '<label for="tsB">'+(F().kart||F().belge==='cv'?'Ad soyad':'Başlık')+'</label><textarea id="tsB" rows="2" maxlength="140" placeholder="'+(F().kart||F().belge==='cv'?'Örn. Ayşe Yılmaz':'Örn. Yeni sezon başladı')+'">'+esc(f.baslik)+'</textarea><label for="tsA">'+(F().kart||F().belge==='cv'?'Unvan':'Alt yazı')+'</label><input id="tsA" maxlength="160" placeholder="'+(F().kart||F().belge==='cv'?'Örn. Satış müdürü':'Örn. Randevu için bize yazın')+'" value="'+esc(f.alt)+'">'+
        '<div class="tdIki"><div><label for="tsF">Firma adı</label><input id="tsF" value="'+esc(f.firma)+'"></div><div><label for="tsT">İletişim</label>'+(F().kart||F().belge?'<textarea id="tsT" rows="3" placeholder="Telefon\nE-posta\nWeb adresi">'+esc(f.iletisim)+'</textarea>':'<input id="tsT" value="'+esc(f.iletisim)+'">')+'</div></div>'+
        '<h3 style="margin-top:16px">Yazı stilleri</h3><div class="tdStil">'+[['b','Başlık ekle'],['a','Alt başlık ekle'],['g','Gölgeli başlık'],['n','Neon yazı'],['e','Etiket (büyük harf)'],['r','Kampanya etiketi'],['m','Metin paragrafı']].map(a=>'<button data-st="'+a[0]+'" class="st-'+a[0]+'">'+a[1]+'</button>').join('')+'</div>'; }
      else if(S.tab==='marka'){ p.innerHTML='<h3>Marka</h3><label>Logo</label><p class="small">'+(S.logo?'Logon yerleşti. Tuvalde sürükleyip yerini ve boyutunu değiştirebilirsin.':'Henüz logon yok. Yükleyince bu cihazda hatırlanır.')+'</p><label class="btn" style="display:inline-block;cursor:pointer">Logo yükle<input type="file" id="tsLogo" accept="image/*" hidden></label><div class="row" style="margin-top:10px"><button class="btn" id="tsLogoEkle">Tuvale logo ekle</button>'+(S.logo?'<button class="btn" id="tsLogoSil">Logoyu kaldır</button>':'')+'</div>'+
        '<label style="margin-top:18px">Marka renklerim</label><p class="muted small">Renge tıkla: seçili yazı ya da şekle uygulanır. Seçili öğe yoksa arka plan olur.</p><div class="tdRenkler">'+S.marka.map((r,k)=>'<button data-mr="'+k+'" title="'+r+'" style="background:'+r+'"></button>').join('')+'</div><div class="row" style="margin-top:10px"><input type="color" id="mrC" value="#2F5BD3" style="width:60px;height:38px;padding:2px"><button class="btn sm" id="mrEkle">Renk ekle</button>'+(S.marka.length?'<button class="btn sm" id="mrTemizle">Temizle</button>':'')+'</div>'; }
      else if(S.tab==='foto'){ p.innerHTML='<h3>Fotoğraflar</h3>'+fotoPanel(); }
      else if(S.tab==='yukle'){ p.innerHTML='<h3>Yüklemelerim</h3><label class="btn" style="display:inline-block;cursor:pointer">Fotoğraf yükle<input type="file" id="tsFoto" accept="image/*" multiple hidden></label><div class="tdSeg" style="margin-top:10px"><button data-fm="bg" class="'+(S.fotoMod==='bg'?'on':'')+'">Arka plan yap</button><button data-fm="ekle" class="'+(S.fotoMod==='ekle'?'on':'')+'">Üstüne ekle</button></div><div class="tdFotolar">'+(S.ups.length?S.ups.map((x,k)=>'<button data-uk="'+k+'"><img src="'+esc(x.url)+'" alt=""></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Yüklediğin fotoğraflar burada görünür. Cihazından çıkmaz.</p>')+'</div>'; }
      else if(S.tab==='proje'){ if(S.projeler===null){ p.innerHTML='<h3>Projelerim</h3><p class="muted small">Yükleniyor...</p>'; return; } p.innerHTML='<h3>Projelerim</h3><p class="muted small">Kaydettiğin tasarımlar bu cihazda saklanır. Yedek için PNG indirmeyi unutma.</p>'+(S.projeler.length?'<div class="tdPrj">'+S.projeler.map(r=>'<div class="tdPr"><img src="'+r.thumb+'" alt=""><b>'+esc(r.ad)+'</b><small>'+new Date(r.t).toLocaleDateString("tr-TR")+'</small><span><button class="btn sm" data-pa="'+esc(r.id)+'">Aç</button><button class="btn sm" data-ps="'+esc(r.id)+'">Sil</button></span></div>').join('')+'</div>':'<p class="muted">Henüz kayıtlı tasarım yok. Üstteki Kaydet düğmesini kullan.</p>'); }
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
      if(i.t==='text'){ h+='<input id="oT" class="ozGen" value="'+esc(i.text)+'" aria-label="Yazı"><span class="ozG"><button data-s="-8" aria-label="Küçült">A−</button><input id="oS" type="number" min="16" max="400" value="'+i.size+'" aria-label="Boyut"><button data-s="8" aria-label="Büyüt">A+</button></span><input type="color" id="oC" value="'+i.color+'" aria-label="Renk"><select id="oF" aria-label="Yazı tipi" class="ozSel">'+FONTLAR.map(f=>'<option value="'+f[0]+'"'+((i.font||'')===f[0]?' selected':'')+'>'+f[1]+'</option>').join('')+'</select><span class="ozG"><button data-k="b" class="'+(i.weight>=800?'on':'')+'"><b>B</b></button><button data-al="left" class="'+(i.align==='left'?'on':'')+'">Sol</button><button data-al="center" class="'+(i.align==='center'?'on':'')+'">Orta</button><button data-al="right" class="'+(i.align==='right'?'on':'')+'">Sağ</button></span>'; }
      else if(i.t==='shape'){ h+='<input type="color" id="oC" value="'+i.color+'" aria-label="Renk"><label class="ozL">Saydamlık <input type="range" id="oA" min="10" max="100" value="'+Math.round((i.alpha==null?1:i.alpha)*100)+'"></label>'; }
      else{ h+='<label class="ozL">Boyut <input type="range" id="oB" min="60" max="1400" value="'+Math.round(i.w)+'"></label>'+(i.t==='image'?'<label class="ozL">Köşe <input type="range" id="oR" min="0" max="100" value="'+Math.round((i.rad||0)*100)+'"></label>':''); }
      h+='<span class="ozG"><span class="ozE">Gölge</span>'+sg('yok','Yok')+sg('alt','Alt')+sg('ust','Üst')+sg('cevre','Çevre')+'</span>'+(i.shadow&&i.shadow!=='yok'?'<label class="ozL">Güç <input type="range" id="oG" min="0" max="100" value="'+i.gp+'"></label><input type="color" id="oGc" value="'+(i.sc||'#000000')+'" aria-label="Gölge rengi">':'');
      h+='<span class="ozG"><button data-a="on">Öne al</button><button data-a="arka">Arkaya</button><button data-a="ort">Ortala</button><button data-a="kop">Kopyala</button><button data-a="sil" class="bad">Sil</button></span>';
      const aktif=document.activeElement&&p.contains(document.activeElement)?document.activeElement.id:null; p.innerHTML=h; if(aktif){ const e=p.querySelector('#'+aktif); if(e) e.focus(); } boyutla(); ciz();
    }

    /* ---- editör ---- */
    function editor(keep){
      S.started=true; S.th=S.th||0;
      root.innerHTML='<div class="td"><div class="tdTop"><button class="btn sm" id="tdYeni">← Boyutlar</button><select id="tdFmt" aria-label="Boyut">'+Object.keys(FORMATS).map(k=>'<option value="'+k+'"'+(k===S.fmt?' selected':'')+'>'+FORMATS[k].ad+'</option>').join('')+'</select><input id="tdAd" placeholder="Tasarım adı" maxlength="60" value="'+esc(S.ad)+'" aria-label="Tasarım adı"><b id="tdBoyut" hidden>'+F().ad+'</b><span class="sp"></span><button class="btn sm" id="tsGeri">Geri al</button><button class="btn sm" id="tsFark">Farklı tasarım ver</button><button class="btn sm" id="tdKaydet">Kaydet</button><button class="btn sm pri" id="tsInd">PNG indir</button><button class="btn sm dark" id="tsGon">AI Pro\'ya gönder</button></div>'+
      '<div class="tdBody"><nav class="tdRail" id="tdRail">'+RAIL.map(r=>'<button data-k="'+r[0]+'" aria-label="'+r[1]+'">'+ic(r[0])+'<span>'+r[1]+'</span></button>').join('')+'</nav><section class="tdPanel" id="tdPanel"></section><section class="tdSahne" id="tdSahne"><div class="tdOz" id="tdOz"></div><div class="tdTuval"><canvas id="tdC"></canvas></div></section></div></div>';
      cv=$('#tdC'); c=cv.getContext('2d'); baglaTuval();
      if(!keep){ S.items=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(S.items,F().w); } S.sel=null; S.hist=[]; S.tab='sablon';
      boyutla(); panel(); oz(); ciz();
      yenile=()=>{ oz(); ciz(); }; FONTYUK.then(()=>{ if(root.isConnected&&S.started) yenile(); });
    }

    /* ---- olaylar ---- */
    async function fotoUygula(im,mod){ if(!im) return; snapshot(); if(mod==='bg'){ S.bg.foto=im; yaziRengi(); } else{ const n=mk({t:'image',img:im,x:F().w/2,y:F().h/2,w:F().w*.6,rad:0}); S.items.push(n); S.sel=n.id; } panel(); oz(); ciz(); }
    function ekle(it){ snapshot(); S.items.push(it); S.sel=it.id; oz(); ciz(); }
    root.addEventListener('click',async e=>{ const b=e.target.closest('button'); if(!b||!S.started&&!b.dataset.f) return;
      if(b.id==='tdKaydet'){ if(await kaydet()){ b.textContent='Kaydedildi ✓'; setTimeout(()=>{ b.textContent='Kaydet'; },1500); } return; }
      if(b.dataset.pa){ const r=(S.projeler||[]).find(x=>x.id===b.dataset.pa); if(r) projeAc(r); return; }
      if(b.dataset.ps){ await DB.del(b.dataset.ps); S.projeler=await DB.all(); panel(); return; }
      if(b.dataset.mr!=null){ const col=S.marka[+b.dataset.mr]; snapshot(); const i=cur(); if(i&&i.t!=='logo'&&i.t!=='image'){ i.color=col; } else S.bg.renk=col; oz(); ciz(); return; }
      if(b.id==='mrEkle'){ const v=$('#mrC').value; if(!S.marka.includes(v)&&S.marka.length<12){ S.marka.push(v); try{ localStorage.setItem('aipro_marka',JSON.stringify(S.marka)); }catch(_){} } panel(); return; }
      if(b.id==='mrTemizle'){ S.marka=[]; try{ localStorage.removeItem('aipro_marka'); }catch(_){} panel(); return; }
      if(b.id==='tdYeni'){ baslangic(); cv=null; c=null; return; }
      if(b.closest('#tdRail')){ S.tab=b.dataset.k; if(S.tab==='proje'&&S.projeler===null){ panel(); S.projeler=await DB.all(); } panel(); boyutla(); if(S.tab==='foto'&&S.lib===null){ S.lib=[]; try{ S.lib=(ctx.kutuphane?await ctx.kutuphane():[])||[]; }catch(_){ S.lib=[]; } if(S.tab==='foto') panel(); } return; }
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
      if(b.id==='tsFark'){ const NL=lays(F()).length; let li=Math.floor(Math.random()*NL); if(li===S.li) li=(li+1)%NL; let th=Math.floor(Math.random()*THEMES.length); if(th===S.th) th=(th+1)%THEMES.length; snapshot(); S.th=th; S.bg.renk=null; S.hist.pop(); uygula(li,Math.random()<.5); return; }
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
    root.addEventListener('change',e=>{ const t=e.target; if(t.id==='tdFmt'){ snapshot(); const was=lays(F()); S.fmt=t.value; if(lays(F())!==was) S.li=0; else S.li=Math.min(S.li,lays(F()).length-1); boyutla(); S.hist.pop(); uygula(S.li); }
      if(t.id==='tsFoto'||t.id==='tsLogo'){ const fs=[...t.files]; fs.forEach(f=>{ if(f.size>12*1024*1024){ alert(f.name+' 12 MB üstünde'); return; } const rd=new FileReader(); rd.onload=async()=>{ const im=await loadImg(rd.result); if(!im) return;
          if(t.id==='tsLogo'){ snapshot(); S.logo=im; try{ localStorage.setItem('aipro_logo',rd.result); }catch(_){} if(!S.items.some(x=>x.t==='logo')) S.items.push(mk({t:'logo',x:F().w/2,y:F().h*.12,w:230})); panel(); ciz(); }
          else{ S.ups.push({im,url:rd.result}); if(fs.length===1) fotoUygula(im,S.fotoMod); panel(); } }; rd.readAsDataURL(f); }); t.value=''; } });
    root.addEventListener('input',e=>{ const t=e.target, i=cur();
      if(t.id==='tdAra'||t.id==='tdAra2') return;
      if(t.id==='tdAd'){ S.ad=t.value; return; }
      if(t.id==='fAra'){ S.ara=t.value; clearTimeout(S._ft); S._ft=setTimeout(()=>{ const g=$('#fG'); if(g){ const L=fotoKaynak(); g.innerHTML=L.length?L.map((x,k)=>'<button data-fk="'+k+'" title="'+esc(x.etiket||x.ad)+'"><img src="'+esc(x.thumb)+'" alt="" loading="lazy"></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Sonuç yok.</p>'; } },150); return; }
      if(t.id==='tsKonu'){ const d=days[+t.value]; if(d){ S.fld.baslik=headline(d); S.ara=d.ad.replace(/ Günü| Bayramı| Haftası/g,'').trim(); $('#tsB').value=S.fld.baslik; alanGuncelle(); ciz(); } return; }
      if(['tsB','tsA','tsF','tsT'].includes(t.id)){ S.fld[{tsB:'baslik',tsA:'alt',tsF:'firma',tsT:'iletisim'}[t.id]]=t.value; alanGuncelle(); ciz(); return; }
      if(t.id==='tsDim'){ S.bg.dim=t.value/100; ciz(); return; }
      if(t.id==='bR'){ S.bg.renk=t.value; ciz(); return; }
      if(!i) return;
      if(t.id==='oT'){ i.text=t.value; if(i.role==='baslik') S.fld.baslik=t.value; ciz(); }
      else if(t.id==='oS'){ const v=+t.value; if(v>=16&&v<=400){ i.size=v; ciz(); } }
      else if(t.id==='oC'){ i.color=t.value; ciz(); } else if(t.id==='oF'){ i.font=t.value||null; ciz(); }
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
