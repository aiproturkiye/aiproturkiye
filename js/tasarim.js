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
    kartvizit:{ad:'Kartvizit',w:1063,h:638,not:'9 × 5,4 cm · ön ve arka yüz',kat:2,kart:true,cift:true},
    brosur:{ad:'Broşür (3 katlı)',w:1980,h:1400,not:'A4 yatay · dış ve iç yüz',kat:1,brosur:true,cift:true},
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
    {ad:'Şeftali',bg:'#FFE5D4',bg2:'#FFD2B8',fg:'#5A2A14',ac:'#F2724B',acfg:'#FFFFFF'},
    {ad:'Beyaz ve sarı',bg:'#FFFFFF',bg2:'#F3F3F3',fg:'#2E2E2E',ac:'#F5C400',acfg:'#2E2E2E'},
    {ad:'Beyaz ve kırmızı',bg:'#FFFFFF',bg2:'#F3F3F3',fg:'#2E2E2E',ac:'#D8182E',acfg:'#FFFFFF'},
    {ad:'Beyaz ve turkuaz',bg:'#FFFFFF',bg2:'#F3F3F3',fg:'#2E2E2E',ac:'#2BB3B8',acfg:'#FFFFFF'},
    {ad:'Beyaz ve yeşil',bg:'#FFFFFF',bg2:'#F3F3F3',fg:'#2E2E2E',ac:'#2E9E5B',acfg:'#FFFFFF'},
    {ad:'Beyaz ve turuncu',bg:'#FFFFFF',bg2:'#F3F3F3',fg:'#2E2E2E',ac:'#F08A1C',acfg:'#FFFFFF'}
  ];
  const LAYOUTS=['Merkez','Sol blok','Çerçeve','Alt panel','Daire','Şerit','Üst bant','Köşe kart','Gölgeli','Rozet','Çapraz','İki renk','Kart','Çizgi','Neon','Çift şerit','Zarif','Büyük yazı','El yazısı','Dergi','Minimal','Poster','Hap etiket','İki sütun','Kutulu','Alıntı','Üst başlık','Çapraz şerit'];
  const ANT=['Üst başlıklı','Yan şeritli','Alt iletişimli'], CV=['Üst bantlı','Yan sütunlu'], FAT=['Klasik','Modern'];
  const lays=f=>f.brosur?BRO:f.kart?CARD:f.belge==='antetli'?ANT:f.belge==='cv'?CV:f.belge==='fatura'?FAT:LAYOUTS;
  const FONTLAR=[['','Montserrat'],['Poppins','Poppins'],['Playfair Display','Playfair Display'],['Bebas Neue','Bebas Neue'],['Oswald','Oswald'],['Abril Fatface','Abril Fatface'],['Archivo Black','Archivo Black'],['Lora','Lora'],['Cormorant Garamond','Cormorant Garamond'],['Pacifico','Pacifico'],['Dancing Script','Dancing Script']];
  const FONTYUK=Promise.all(['500 40px Montserrat','700 40px Montserrat','800 40px Montserrat','500 40px Poppins','700 40px Poppins','800 40px Poppins','700 40px "Playfair Display"','900 40px "Playfair Display"','400 40px "Bebas Neue"','400 40px Pacifico','500 40px Oswald','700 40px Oswald','400 40px "Abril Fatface"','400 40px "Archivo Black"','500 40px Lora','700 40px Lora','600 40px "Cormorant Garamond"','700 40px "Cormorant Garamond"','700 40px "Dancing Script"'].map(f=>document.fonts?document.fonts.load(f).catch(()=>0):0));
  const MIRROR=[1,4,7,9,10];
  const BUILTIN=[['spor-hero','spor fitness salon'],['spor-a','spor fitness'],['spor-b','spor salon'],['spor-c','spor ekipman'],['saglik-b','sağlık klinik'],['saglik-blob1','sağlık doktor'],['saglik-blob3','sağlık bakım'],['tekstil-hero','tekstil kumaş'],['tekstil-a','tekstil giyim'],['tekstil-b','tekstil mağaza'],['tekstil-c','tekstil giyim'],['tekstil-blob1','kumaş renk'],['tekstil-blob3','giyim mağaza'],['spor-blob1','spor'],['surucu-1','araba otomobil sürücü yol sonbahar mavi ehliyet sürücü kursu'],['surucu-2','araba sürücü direksiyon ehliyet sürücü kursu torpido'],['surucu-3','araba sürücü vites direksiyon ehliyet sürücü kursu'],['surucu-4','araba gösterge hız torpido sürücü kursu'],['surucu-5','araba otoyol yol hız sürüş'],['surucu-6','araba anahtar teslim ehliyet kiralık'],['surucu-7','araba far lüks otomobil galeri'],['surucu-8','araba anahtar teslim galeri satış'],['surucu-9','araba kırmızı otomobil stüdyo galeri'],['surucu-10','araba sürücü direksiyon kadın yol ehliyet sürücü kursu']].map(a=>({ad:a[0],etiket:a[1],thumb:'sablon/img/'+a[0]+'.jpg',url:'sablon/img/'+a[0]+'.jpg'}));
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
    if(F.brosur) return brosurBuild(li,Th,F,fl,KSIDE); if(F.kart) return cardBuild(li,Th,F,fl,KSIDE); if(F.belge) return belgeBuild(li,Th,F,fl);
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

  /* ---- kartvizit: ön + arka yüzlü, küçük puntolu şablonlar ---- */
  let KSIDE='on';
  const CARD=['Designer kahve','Zenkyren lacivert','Drake çerçeveli','Lojistik turuncu','Monarch monogram','Izgara yeşil','Matere turkuaz','Midnight','Montero','Minosel','Malistx','Montana altın','Vantena','Siyah altın çerçeve','Bordo hukuk','Altındam yeşil','Eczane kırmızı','Monogram daire','Bej zarif','Pembe güzellik'];
  const CARDTH=[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1];
  const CARDMAP=[30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49];
  const GLIF={
    tel:['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'],
    mail:['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z','M22 6l-10 7L2 6'],
    web:['M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z','M2 12h20','M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
    pin:['M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z','M12 7a3 3 0 1 0 0 6a3 3 0 1 0 0-6z'],
    ig:['M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z','M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z','M17.5 6.5h.01']
  };
  function iconOf(s){ if(/^@[\w.]+$/.test(s)||/instagram/i.test(s)) return 'ig'; if(/\S+@\S+\.\S+/.test(s)) return 'mail'; if(/^(https?:\/\/|www\.)|\.(com|net|org|tr|io|co)\b/i.test(s)) return 'web'; if(/^[+\d\s()\-]{7,}$/.test(s)) return 'tel'; return 'pin'; }
  function kLines(fl){ const ln=(fl.iletisim||'').split(/\n+/).map(s=>s.trim()).filter(Boolean).slice(0,5); return ln.length?ln:['0555 000 00 00','ad@firma.com','www.firma.com']; }
  function webOf(fl){ const l=kLines(fl).find(s=>!/@/.test(s)&&/\.[a-z]{2,}/i.test(s)); return l?(/^https?:/i.test(l)?l:'https://'+l):'https://www.firma.com'; }
  const QRC={};
  function qrOf(text){ if(QRC[text]) return QRC[text]; let q=null; try{ if(typeof qrcode==='function'){ q=qrcode(0,'M'); q.addData(text||'https://'); q.make(); } }catch(_){ q=null; } if(Object.keys(QRC).length>40) for(const k in QRC) delete QRC[k]; return (QRC[text]=q); }
  const SAMP=[
    ['Murat Meriç','Grafik Tasarımcı','Meriç Tasarım Stüdyosu','Yaratıcı Çözümler','0532 412 36 85','merictasarim.com','Tunalı Hilmi Cd. No:48, Çankaya/Ankara'],
    ['Ahmet Zorlu','Yazılım Mühendisi','Zorlu Yazılım','Kodla Geleceği','0533 218 47 09','zorluyazilim.com','Maslak Mh. Büyükdere Cd. No:128, Sarıyer/İstanbul'],
    ['Av. Hakan Tepe','Avukat','Tepe Hukuk Bürosu','Hakkınızı Savunuruz','0505 331 62 74','tepehukuk.com','Kızılay Mh. Atatürk Blv. No:76, Çankaya/Ankara'],
    ['Serhat Çelik','Operasyon Müdürü','Çelik Lojistik','Zamanında Teslimat','0536 704 18 25','celiklojistik.com','Ostim OSB Mh. 1203. Sk. No:9, Yenimahalle/Ankara'],
    ['Serhat Özgüven','Genel Müdür','Özgüven Holding','Güven ve Başarı','0542 876 30 41','ozguvenholding.com','Levent Mh. Büyükdere Cd. No:201, Beşiktaş/İstanbul'],
    ['Can Öztürk','Teknoloji Danışmanı','Öztürk Teknoloji','Akıllı Sistemler','0555 129 84 63','ozturkteknoloji.com','Çayyolu Mh. 2431. Sk. No:15, Çankaya/Ankara'],
    ['Mehmet Kara','Proje Yöneticisi','Kara Mühendislik','Sağlam Temeller','0537 645 22 18','karamuhendislik.com','Batıkent Mh. 1892. Cd. No:34, Yenimahalle/Ankara'],
    ['Burak Şahin','Finans Müdürü','Şahin Danışmanlık','Doğru Yatırım','0541 303 57 96','sahindanismanlik.com','Ataşehir Mh. Barbaros Blv. No:52, Ataşehir/İstanbul'],
    ['Ahmet Yılmaz','Mimar','Yılmaz Mimarlık','Mekana Ruh Katarız','0530 782 41 60','yilmazmimarlik.com','Bahçelievler Mh. Emek Cd. No:27, Çankaya/Ankara'],
    ['Zeynep Arslan','İç Mimar','Arslan İç Mimarlık','Evinize Dokunuş','0544 216 93 07','arslanicmimarlik.com','Nişantaşı Mh. Teşvikiye Cd. No:18, Şişli/İstanbul'],
    ['Emre Doğan','Fotoğrafçı','Doğan Medya','Anı Yakalıyoruz','0538 459 20 71','doganmedya.com','Moda Cd. No:64, Kadıköy/İstanbul'],
    ['Dt. Elif Aksoy','Diş Hekimi','Aksoy Diş Kliniği','Gülüşünüz Emin Ellerde','0531 927 08 35','aksoydis.com','Bilkent Center No:5, Çankaya/Ankara'],
    ['Onur Aydın','Satış Müdürü','Aydın Otomotiv','Yolunuz Açık Olsun','0539 560 14 82','aydinotomotiv.com','Sanayi Mh. Eskişehir Yolu No:112, Yenimahalle/Ankara'],
    ['Gökhan Polat','Emlak Danışmanı','Polat Gayrimenkul','Hayalinizdeki Ev','0543 118 76 29','polatgayrimenkul.com','Etiler Mh. Nispetiye Cd. No:90, Beşiktaş/İstanbul'],
    ['Av. Derya Kaplan','Avukat','Kaplan Hukuk & Danışmanlık','Adalet İçin','0506 842 53 17','kaplanhukuk.com','Söğütözü Mh. 2178. Cd. No:3, Çankaya/Ankara'],
    ['Tolga Erdem','Kuyumcu','Erdem Kuyumculuk','Değerin Işıltısı','0535 297 61 04','erdemkuyumculuk.com','Kapalıçarşı Kalpakçılar Başı Cd. No:21, Fatih/İstanbul'],
    ['Ecz. Merve Çetin','Eczacı','Çetin Eczanesi','Sağlığınız Bizim İşimiz','0532 674 39 80','cetineczanesi.com','Kurtuluş Mh. Ziya Gökalp Cd. No:41, Çankaya/Ankara'],
    ['Hasan Kılıç','Berber','Kılıç Erkek Kuaförü','Tarz Sahibi Erkekler','0553 408 17 92','kilickuafor.com','Beşiktaş Çarşı Mh. Sinanpaşa Sk. No:7, Beşiktaş/İstanbul'],
    ['Selin Yıldız','Stilist','Yıldız Butik','Tarzınızı Keşfedin','0545 731 28 56','yildizbutik.com','Bağdat Cd. No:312, Kadıköy/İstanbul'],
    ['Ayşe Korkmaz','Güzellik Uzmanı','Korkmaz Güzellik Merkezi','Doğal Güzellik','0537 219 84 30','korkmazguzellik.com','Çankaya Mh. Tunus Cd. No:25, Çankaya/Ankara']
  ].map(r=>[r[0],r[1],r[2],r[3],r[4]+'\n'+r[0].toLowerCase().replace(/(av\.|dt\.|ecz\.)\s*/,'').split(' ')[0].replace(/[ğ]/g,'g').replace(/[ıİ]/g,'i').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ö/g,'o').replace(/ü/g,'u')+'@'+r[5]+'\nwww.'+r[5]+'\n'+r[6]]);
  const NP=[{d:'#2E1F1B',a:'#F6F5F2',c:'#E0A12B',tx:'#2B2B2E'},{d:'#3A3566',c:'#E5393F'},{d:'#26335E',c:'#E5393F',hf:'Montserrat'},{d:'#1E1E22',c:'#F28C28'},{d:'#26324A',c:'#E8A33D'},{d:'#44563F',c:'#E8B33D'},{d:'#14264A',c:'#5BB8DA',c2:'#2E9ED0'},{d:'#0E2238',c:'#2F80D8'},{d:'#16264B',c:'#E19A2B'},{a:'#F3F3EE',c:'#B3B83A',hf:'Montserrat'},{d:'#202020',c:'#F6C400'},{d:'#1D5A40',g:'#D4AF37'},{d:'#1B1B1D',c:'#2F7FD8'},{d:'#17171A',g:'#D4AF37'},{d:'#5A1525',g:'#C9A24A'},{d:'#2E4D3C',a:'#F3EEE0',g:'#C9A24A'},{c:'#D42B2B'},{d:'#111111',c:'#555555'},{a:'#E8E1CB',tx:'#4E3D30'},{a:'#F9E4E4',c:'#C4627E',tx:'#4A2B35'}];
  function cardBuild(li,Th,F,fl,side){
    li=CARDMAP[li]||0;
    const W=F.w,H=F.h,it=[],arka=side==='arka';
    const SM=li>=30?SAMP[li-30]:null;
    const nm=fl.baslik||(SM?SM[0]:'Ad Soyad'), un=fl.alt||(SM?SM[1]:'Unvan'), fm=fl.firma||(SM?SM[2]:'Firma Adı'), sl=fl.slogan||(SM?SM[3]:'Sloganınız burada');
    const L=kLines(SM&&!(fl.iletisim||'').trim()?Object.assign({},fl,{iletisim:SM[4]}):fl), ilk=nm.split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tx=(role,text,e,y,w,sz,col,al,o)=>it.push(T(role,text,ex(e,al,w),y,Math.min(sz,role==='baslik'?38:role==='ilk'?999:26),col,Object.assign({align:al,w},o||{})));
    const name=(e,y,w,sz,col,al,o)=>tx('baslik',nm,e,y,w,sz,col,al,o);
    const unv=(e,y,w,sz,col,al,o)=>tx('alt',un,e,y,w,sz,col,al,Object.assign({weight:500},o||{}));
    const frm=(e,y,w,sz,col,al,o)=>tx('firma',fm,e,y,w,sz,col,al,Object.assign({weight:800},o||{}));
    const slg=(e,y,w,sz,col,al,o)=>tx('slogan',sl,e,y,w,sz,col,al,Object.assign({weight:500},o||{}));
    const logo=(x,y,w)=>it.push(mk({t:'logo',x,y,w}));
    const bar=(x,y,w,h,pts,col,o)=>it.push(Po(x+w/2,y+h/2,w,h,pts,col,o));
    const ikon=(cx,cy,d,col,fg,ic,k,plain)=>it.push(mk({t:'shape',kind:'ikon',role:'ki',k,x:cx,y:cy,w:d,h:d,color:col,fg,ic,plain:!!plain,alpha:1}));
    const ring=(cx,cy,d,col,lw,al)=>it.push(mk({t:'shape',kind:'ring',x:cx,y:cy,w:d,h:d,color:col,lw,alpha:al==null?1:al}));
    const sat=(left,cy,step,sz,col,bcol,bfg,o)=>{ o=o||{}; const d=o.plain?sz*1.15:sz*1.6, y0=cy-(L.length-1)*step/2; L.forEach((s,k)=>{ const y=y0+k*step; ikon(left+d/2,y,d,bcol,bfg,iconOf(s),k,o.plain); tx('kl',s,left+d+16,y,o.w||W*.46,sz,col,'left',Object.assign({k,weight:500},o.f||{})); }); };
    const qr=(x,y,d,col,bg)=>it.push(mk({t:'qr',text:webOf(fl),auto:true,x,y,w:d,h:d,color:col,bg}));
    const full=col=>it.push(Rc(0,0,W,H,col));
    const bf=Th.bg2;
    if(li>=30){ /* 20 hazır kartvizit: kendi renk + yazı tipiyle */
      const arka=side!=='arka'; /* ön yüz: ad + iletişim, arka yüz: logo */
      const k=li-30, P=NP[k]; const d=P.d,a=P.a,c=P.c,c2=P.c2||P.c,pt=P.tx||'#1E1E24',G=P.g||'#D4AF37';
      const HF=P.hf||'Poppins';
      const useLab=[4,8,9,11,12,13,14,15,17,18,19].includes(k);
      const lab=(x,y,st,col,bcol)=>{ const n=Math.min(L.length,4); L.slice(0,4).forEach((s0,i)=>{ const yy=y+(i-(n-1)/2)*st, pf=['P.','E.','W.','A.'][['tel','mail','web','pin'].indexOf(iconOf(s0))]||'A.'; tx('kl',pf,x+8,yy,40,19,bcol,'left',{k:i,weight:800}); tx('kl',s0,x+44,yy,W*.5,19,col,'left',{k:i,weight:500}); }); };
      const con=(x,y,st,col,bcol,bfg,pl,w)=>useLab?lab(x,y,st,col,bcol):sat(x,y,st,21,col,bcol,bfg,{plain:pl,w:w||W*.45});
      const dots=(x,y,w,h,st,r,col,al)=>{ for(let xx=x;xx<=x+w;xx+=st) for(let yy=y;yy<=y+h;yy+=st) it.push(Ci(xx,yy,r*2,col,{alpha:al})); };
      const vl=(x,y,w,h,st,col,al)=>{ for(let xx=x;xx<x+w;xx+=st) it.push(Rc(xx,y,1.5,h,col,{alpha:al})); };
      const rings=(cx,cy,n,st,col,al)=>{ for(let i=1;i<=n;i++) ring(cx,cy,i*st,col,1.5,al); };
      const lines=(x,y,w,h,n,col,al)=>{ for(let i=0;i<n;i++) it.push(Rc(x,y+i*(h/n),w,1.5,col,{alpha:al||.12})); };
      const nm1=(x,y,w,col,al,sz)=>name(x,y,w,sz||38,col,al,{font:HF,weight:700});
      const un1=(x,y,w,col,al)=>unv(x,y,w,21,col,al,{weight:600});
      if(k===0){ /* Designer: koyu kahve + ince çizgi dokusu, beyaz arka + kahve bant */
        if(arka){ full(a); lines(0,0,W*.42,H*.62,22,'#000',.07); for(let x=0;x<W*.42;x+=26) it.push(Rc(x,0,1,H*.62,'#000',{alpha:.04}));
          it.push(Rc(0,0,W*.15,H,d)); logo(W*.075,H*.2,92);
          const x0=W*.3; nm1(x0,H*.3,W*.62,pt,'left'); un1(x0,H*.4,W*.62,'#8A8580','left'); it.push(Rc(x0,H*.47,150,3,c));
          L.slice(0,4).forEach((s0,i)=>{ const y=H*.6+i*38, pf=['P.','E.','W.','A.'][['tel','mail','web','pin'].indexOf(iconOf(s0))]||'A.'; tx('kl',pf,x0+8,y,40,19,c,'left',{k:i,weight:800}); tx('kl',s0,x0+44,y,W*.5,19,'#4A4642','left',{k:i,weight:500}); }); tx('firma',fm,x0,H*.9,W*.6,18,pt,'left',{weight:800,up:true,ls:2}); }
        else{ full(d); for(let y=0;y<H;y+=30) it.push(Rc(W*.5,y,W*.5,1.5,'#fff',{alpha:.08})); for(let x=W*.5;x<W;x+=30) it.push(Rc(x,0,1.5,H,'#fff',{alpha:.05})); logo(W*.3,H*.46,170); frm(W*.58,H*.45,W*.38,30,'#fff','left',{up:true,ls:4,font:HF}); slg(W*.58,H*.56,W*.38,15,c,'left',{up:true,ls:4,weight:600}); } }
      else if(k===1){ /* Zenkyren: lacivert + beyaz bant + kırmızı nokta */
        if(!arka){ full(d); vl(0,0,W,H,40,'#fff',.04); bar(0,0,W,H,[[0,.78],[.34,.78],[.38,.64],[0,.64]],'#fff'); bar(0,0,W,H,[[.66,.22],[1,.22],[1,.36],[.62,.36]],'#fff'); for(let i=0;i<5;i++)for(let j=0;j<4;j++) it.push(Ci(W*(.08+i*.028),H*(.1+j*.04),7,c,{alpha:.9})); for(let i=0;i<5;i++)for(let j=0;j<4;j++) it.push(Ci(W*(.86+i*.028),H*(.8+j*.04),7,'#fff',{alpha:.8})); logo(W/2,H*.43,170); frm(W/2,H*.64,W*.5,24,'#fff','center',{up:true,ls:6,font:HF}); slg(W/2,H*.73,W*.5,16,'#fff','center',{ls:3}); }
        else{ full('#fff'); it.push(Rc(0,0,W,H*.14,d)); it.push(Rc(0,H*.86,W,H*.14,d)); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H*.44,w:W*.58,h:H*.3,color:d,lw:2})); nm1(W/2,H*.4,W*.55,pt,'center'); un1(W/2,H*.5,W*.55,c,'center'); L.slice(0,3).forEach((s0,i)=>{ const x=W*(.2+i*.3); ikon(x-40,H*.72,34,c,'#fff',iconOf(s0),i,false); tx('kl',s0,x-14,H*.72,W*.24,17,pt,'left',{k:i,weight:500}); }); } }
      else if(k===2){ /* Drake: çerçeveli isim, üst alt lacivert bant */
        if(!arka){ full(d); it.push(Rc(0,H*.88,W,H*.12,c)); logo(W/2,H*.38,200); frm(W/2,H*.64,W*.6,24,'#fff','center',{up:true,ls:8,font:HF}); slg(W/2,H*.74,W*.6,16,'#fff','center',{ls:4}); }
        else{ full('#F7F6F2'); it.push(Rc(0,0,W,H*.16,d)); it.push(Rc(0,H*.84,W,H*.16,d)); bar(W*.8,0,W*.07,H*.16,[[.5,0],[1,0],[.5,1],[0,1]],c); bar(W*.9,0,W*.04,H*.16,[[.5,0],[1,0],[.5,1],[0,1]],c); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H*.43,w:W*.62,h:H*.28,color:d,lw:2})); nm1(W/2,H*.39,W*.58,d,'center',36); un1(W/2,H*.49,W*.58,c,'center'); L.slice(0,3).forEach((s0,i)=>{ const x=W*(.1+i*.3); ikon(x+17,H*.67,36,c,'#fff',iconOf(s0),i,false); tx('kl',s0,x+44,H*.67,W*.22,17,pt,'left',{k:i,weight:500}); }); } }
      else if(k===3){ /* Lojistik: siyah + turuncu blok */
        if(!arka){ full(d); it.push(Rc(W*.62,0,W*.38,H,c)); vl(W*.62,0,W*.38,H,16,'#fff',.12); logo(W*.31,H*.4,190); frm(W*.31,H*.68,W*.5,24,'#fff','center',{up:true,ls:5,font:HF}); unv(W*.81,H*.5,W*.3,22,'#fff','center',{weight:700}); }
        else{ full('#fff'); it.push(Rc(0,0,W,16,c)); it.push(Rc(0,H-16,W,16,d)); nm1(70,H*.24,W*.6,d,'left'); un1(70,H*.35,W*.6,c,'left'); con(70,H*.65,50,pt,d,'#fff',false); logo(W-150,H*.3,150); it.push(Rc(W-150-60,H*.5,120,3,c)); } }
      else if(k===4){ /* Monarch: lacivert + turuncu kutu monogram */
        if(!arka){ full(d); dots(30,30,W-60,H-60,36,3,'#fff',.07); it.push(Rc(W*.35,H*.09,W*.3,10,c)); it.push(Rc(W*.4,H*.72,W*.2,H*.26,c)); tx('ilk',ilk,W/2,H*.85,W*.2,60,d,'center',{font:'Playfair Display',weight:700}); logo(W/2,H*.38,190); frm(W/2,H*.6,W*.6,22,'#fff','center',{up:true,ls:8,font:HF}); }
        else{ full('#fff'); it.push(Rc(0,H*.62,W*.2,H*.38,c)); tx('ilk',ilk,W*.1,H*.81,W*.2,60,d,'center',{font:'Playfair Display',weight:700}); nm1(W*.28,H*.25,W*.65,d,'left'); un1(W*.28,H*.36,W*.65,c,'left'); it.push(Rc(W*.28,H*.43,80,3,d)); con(W*.28,H*.66,46,pt,c,'#fff',true); it.push(Rc(W-60,0,8,H*.3,c)); } }
      else if(k===5){ /* Izgara yeşil */
        const grid=()=>{ for(let x=40;x<W;x+=52) it.push(Rc(x,0,1,H,'#fff',{alpha:.07})); for(let y=40;y<H;y+=52) it.push(Rc(0,y,W,1,'#fff',{alpha:.07})); };
        if(!arka){ full(d); grid(); logo(W*.3,H*.4,170); frm(W*.3,H*.66,W*.4,24,c,'center',{up:true,ls:5,font:HF}); it.push(Rc(W*.62,H*.2,3,H*.6,c)); slg(W*.8,H*.5,W*.3,17,'#fff','center',{ls:3}); }
        else{ full(d); grid(); nm1(70,H*.26,W*.6,'#fff','left'); un1(70,H*.37,W*.6,c,'left'); con(70,H*.66,50,'#fff',c,d,false); } }
      else if(k===6){ /* Matere: lacivert + turkuaz bant */
        if(!arka){ full(d); bar(0,0,W,H,[[0,.84],[1,.84],[1,1],[0,1]],c); bar(0,0,W,H,[[.06,.76],[.56,.76],[.52,.84],[.02,.84]],c2); logo(W/2,H*.34,190); frm(W/2,H*.58,W*.6,26,'#fff','center',{up:true,ls:6,font:HF}); slg(W/2,H*.67,W*.6,16,'#CFE9F4','center',{ls:3}); }
        else{ full('#fff'); bar(0,0,W,H,[[.7,0],[1,0],[1,1],[.66,1]],d); bar(0,0,W,H,[[.66,0],[.7,0],[.66,1],[.62,1]],c); logo(W*.85,H*.5,150); nm1(60,H*.24,W*.55,d,'left'); un1(60,H*.35,W*.55,c,'left'); con(60,H*.64,50,pt,c,'#fff',false,W*.5); } }
      else if(k===7){ /* Midnight */
        const tri=(x,y,w,h,s)=>{ for(let j=0;j<4;j++){ const f=1-j*.2; const pts=s==='bl'?[[0,0],[0,1],[1,1]]:[[0,0],[1,0],[1,1]]; const bw=w*f,bh=h*f; bar(s==='bl'?x:x+w-bw,s==='bl'?y+h-bh:y,bw,bh,pts,j%2?(arka?'#fff':d):c); } };
        if(!arka){ full(d); tri(0,H*.3,W*.32,H*.7,'bl'); tri(W*.68,0,W*.32,H*.7,'tr'); logo(W/2,H*.4,200); frm(W/2,H*.66,W*.6,24,'#fff','center',{up:true,ls:8,font:HF}); slg(W/2,H*.76,W*.6,16,'#9FB6D0','center',{ls:3}); }
        else{ full('#fff'); tri(W*.64,0,W*.36,H,'tr'); nm1(70,H*.22,W*.5,d,'left'); un1(70,H*.33,W*.5,c,'left'); it.push(Rc(70,H*.4,70,3,c)); con(70,H*.64,46,pt,d,'#fff',false); } }
      else if(k===8){ /* Montero */
        if(!arka){ full(d); lines(0,0,W,H-64,26,'#fff',.05); it.push(Rc(0,H-64,W*.34,64,c)); logo(W/2,H*.4,220); frm(W/2,H*.68,W*.7,22,'#fff','center',{up:true,ls:8,font:HF}); slg(W*.4,H-32,W*.55,16,'#fff','left',{ls:3}); }
        else{ full('#fff'); it.push(Rc(0,0,W*.14,H,c)); it.push(Ci(W*.07,H*.5,96,'#fff')); logo(W*.07,H*.5,76); nm1(W*.22,H*.26,W*.66,d,'left'); un1(W*.22,H*.37,W*.66,c,'left'); con(W*.22,H*.66,46,pt,c,'#fff',true); } }
      else if(k===9){ /* Minosel */
        full(a); it.push(Rc(0,0,W*.2,26,c)); it.push(Rc(0,0,26,H*.2,c)); it.push(Rc(W*.8,H-26,W*.2,26,c)); it.push(Rc(W-26,H*.8,26,H*.2,c)); rings(W*.5,H*.5,9,90,'#000',.06);
        if(!arka){ logo(W/2,H*.4,200); frm(W/2,H*.66,W*.7,26,pt,'center',{up:true,ls:10,font:HF}); slg(W/2,H*.76,W*.7,16,pt,'center',{up:true,ls:6,weight:500}); }
        else{ nm1(W/2,H*.22,W*.7,pt,'center'); un1(W/2,H*.32,W*.7,c,'center'); con(W/2-190,H*.62,46,pt,c,'#fff',true,W*.4); } }
      else if(k===10){ /* Malistx */
        full('#fff');
        if(!arka){ bar(0,0,W,H,[[0,0],[.72,0],[.5,1],[0,1]],d); vl(0,0,W*.5,H,22,'#fff',.06); bar(0,0,W,H,[[.72,0],[.77,0],[.55,1],[.5,1]],c); logo(W*.27,H*.4,200); frm(W*.27,H*.7,W*.42,22,'#fff','center',{up:true,ls:6,font:HF}); }
        else{ bar(0,0,W,H,[[0,0],[.28,0],[.06,1],[0,1]],d); bar(0,0,W,H,[[.28,0],[.33,0],[.11,1],[.06,1]],c); nm1(W-70,H*.26,W*.5,d,'right'); un1(W-70,H*.37,W*.5,c,'right'); it.push(Rc(W-130,H*.45,60,3,d)); L.slice(0,4).forEach((s0,i)=>{ const y=H*.6+i*42; tx('kl',s0,W-104,y,W*.45,21,pt,'right',{k:i,weight:500}); ikon(W-82,y,26,c,d,iconOf(s0),i,false); }); } }
      else if(k===11){ /* Montana */
        if(!arka){ full(d); ring(W*-.12,H*1.1,900,G,6,1); ring(W*-.12,H*1.1,840,G,2,.7); it.push(Ci(W/2,H*.4,200,'#fff')); logo(W/2,H*.4,140); frm(W/2,H*.74,W*.7,22,G,'center',{up:true,ls:8,font:HF}); slg(W/2,H*.84,W*.7,16,'#fff','center',{ls:3,weight:500}); }
        else{ full('#fff'); vl(W*.05,0,W*.95,H,40,d,.05); lines(W*.05,0,W*.95,H,40,d,.05); it.push(Rc(0,0,W*.05,H,d)); it.push(Rc(W*.05,0,4,H,G)); name(W/2,H*.24,W*.7,38,d,'center',{font:'Playfair Display',weight:700}); un1(W/2,H*.34,W*.7,d,'center'); it.push(Rc(W/2-40,H*.41,80,3,G)); con(W/2-170,H*.66,46,pt,d,'#fff',true,W*.4); } }
      else if(k===12){ /* Vantena */
        if(!arka){ full('#fff'); logo(W/2,H*.38,210); frm(W/2,H*.66,W*.6,24,d,'center',{up:true,ls:8,font:HF}); it.push(Rc(W*.38,H*.76,W*.24,6,c)); slg(W/2,H*.87,W*.6,16,d,'center',{ls:3,weight:500}); }
        else{ full(d); lines(W*.36+10,0,W*.64,H,30,'#fff',.05); it.push(Rc(W*.36,0,10,H,c)); logo(W*.18,H*.4,160); nm1(W*.44,H*.26,W*.52,'#fff','left'); un1(W*.44,H*.37,W*.52,c,'left'); con(W*.44,H*.64,46,'#fff',c,'#fff',true); } }
      else if(k===13){ /* Sandie siyah-altın */
        full(d); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-60,h:H-60,color:G,lw:2})); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-90,h:H-90,color:G,lw:1,alpha:.5}));
        if(!arka){ it.push(mk({t:'shape',kind:'frame',x:W/2,y:H*.4,w:150,h:150,color:G,lw:2})); tx('ilk',ilk,W/2,H*.4,150,64,G,'center',{font:'Cormorant Garamond',weight:700}); frm(W/2,H*.72,W*.7,22,G,'center',{up:true,ls:10,font:'Cormorant Garamond'}); slg(W/2,H*.8,W*.7,15,'#fff','center',{up:true,ls:6,weight:500}); }
        else{ name(W/2,H*.3,W*.7,38,'#fff','center',{font:'Cormorant Garamond',weight:700,up:true,ls:6}); unv(W/2,H*.4,W*.7,17,G,'center',{up:true,ls:6}); it.push(Rc(W/2-40,H*.47,80,2,G)); con(W/2-160,H*.68,42,'#fff',G,d,true,W*.4); } }
      else if(k===14){ /* Bordo hukuk */
        full(d); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-50,h:H-50,color:G,lw:3})); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-80,h:H-80,color:G,lw:1,alpha:.6})); rings(W/2,H/2,8,110,G,.08);
        if(!arka){ name(90,H*.3,W*.6,38,'#fff','left',{font:'Cormorant Garamond',weight:700}); unv(90,H*.42,W*.6,19,G,'left',{up:true,ls:6,font:'Cormorant Garamond',weight:700}); it.push(Rc(90,H*.5,100,3,G)); con(90,H*.72,42,'#fff',G,d,true); logo(W-140,H*.3,120); }
        else{ logo(W/2,H*.4,220); frm(W/2,H*.7,W*.7,24,G,'center',{up:true,ls:8,font:'Cormorant Garamond'}); slg(W/2,H*.8,W*.7,16,'#fff','center',{ls:4,weight:500}); } }
      else if(k===15){ /* Altındam */
        if(!arka){ full(d); vl(0,0,W,H,34,'#fff',.04); it.push(Rc(W*.3,H*.3,W*.4,1.5,G)); it.push(Rc(W*.3,H*.7,W*.4,1.5,G)); frm(W/2,H*.5,W*.7,32,G,'center',{up:true,ls:12,font:'Cormorant Garamond'}); slg(W/2,H*.82,W*.6,15,'#fff','center',{up:true,ls:6,weight:500}); }
        else{ full(a); name(W/2,H*.28,W*.7,38,d,'center',{font:'Cormorant Garamond',weight:700,up:true,ls:5}); unv(W/2,H*.38,W*.7,17,G,'center',{up:true,ls:5}); it.push(Rc(W/2-40,H*.45,80,2,G)); con(W/2-160,H*.68,42,d,G,'#fff',true,W*.4); } }
      else if(k===16){ /* Eczane kırmızı-beyaz */
        full('#fff'); bar(0,0,W*.3,H*.4,[[0,0],[1,0],[0,1]],c); bar(W*.7,H*.6,W*.3,H*.4,[[1,0],[1,1],[0,1]],c); dots(W*.72,H*.08,W*.24,H*.25,26,3,c,.18);
        if(!arka){ logo(W/2,H*.38,200); frm(W/2,H*.66,W*.6,24,pt,'center',{up:true,ls:8,font:HF}); slg(W/2,H*.76,W*.6,16,c,'center',{ls:3,weight:600}); }
        else{ nm1(150,H*.25,W*.5,pt,'left'); un1(150,H*.36,W*.5,c,'left'); con(150,H*.62,46,pt,c,'#fff',false,W*.4); qr(W-170,H*.45,150,pt,'#fff'); } }
      else if(k===17){ /* Monogram daire siyah */
        if(!arka){ full(d); it.push(Ci(W/2,H*.4,220,'#fff')); ring(W/2,H*.4,252,'#fff',2,.6); tx('ilk',ilk,W/2,H*.4,200,86,d,'center',{font:'Playfair Display',weight:700}); frm(W/2,H*.8,W*.7,22,'#fff','center',{up:true,ls:8,font:HF}); }
        else{ full('#fff'); nm1(80,H*.26,W*.55,pt,'left'); un1(80,H*.37,W*.55,c,'left'); con(80,H*.64,48,pt,d,'#fff',false); logo(W-150,H*.4,160); it.push(Rc(0,H-18,W,18,d)); } }
      else if(k===18){ /* Samira bej */
        full(a); dots(40,40,W-80,H-80,44,2,pt,.08); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-60,h:H-60,color:pt,lw:1.5,alpha:.5}));
        if(!arka){ frm(W/2,H*.46,W*.7,32,pt,'center',{up:true,ls:12,font:'Cormorant Garamond'}); it.push(Rc(W/2-30,H*.56,60,2,pt)); slg(W/2,H*.66,W*.6,15,pt,'center',{up:true,ls:7,weight:500}); }
        else{ name(W/2,H*.28,W*.7,38,pt,'center',{font:'Cormorant Garamond',weight:700,up:true,ls:6}); unv(W/2,H*.38,W*.7,17,pt,'center',{up:true,ls:6}); it.push(Rc(W/2-30,H*.45,60,2,pt)); con(W/2-160,H*.68,42,pt,pt,a,true,W*.4); } }
      else { /* Güzellik pembe */
        full(a);
        if(!arka){ it.push(Ci(60,40,240,c,{alpha:.18})); it.push(Ci(W-30,H-20,280,c,{alpha:.18})); name(W/2,H*.3,W*.8,38,pt,'center',{font:'Dancing Script',weight:700}); unv(W/2,H*.42,W*.8,18,c,'center',{up:true,ls:6,weight:600}); [-24,0,24].forEach(x=>it.push(Ci(W/2+x,H*.5,7,c))); con(W/2-170,H*.72,42,pt,c,'#fff',true,W*.4); }
        else{ full(c); it.push(Ci(W/2,H*.4,220,'#fff')); logo(W/2,H*.4,150); frm(W/2,H*.74,W*.7,24,'#fff','center',{up:true,ls:8,font:HF}); slg(W/2,H*.84,W*.7,17,'#fff','center',{font:'Dancing Script',weight:700}); } }
      return it;
    }
    if(li===0){ /* Şerit: logo+slogan solda, ad sağda, ortada ikonlu satırlar, altta çift eğik şerit */
      if(!arka){ logo(W*.17,H*.17,190); tx('slogan',sl,W*.17,H*.34,W*.3,19,Th.fg,'center',{weight:500});
        it.push(Rc(W*.40,H*.125,W*.13,3,Th.ac)); name(W-60,H*.13,W*.4,38,Th.fg,'right',{weight:700}); unv(W-60,H*.24,W*.4,24,Th.fg,'right');
        tx('firma',fm,W*.5,H*.43,W*.8,20,Th.fg,'center',{weight:700});
        const y0=H*.54, st=46; L.forEach((s0,k)=>{ const y=y0+k*st; ikon(W*.27,y,38,Th.ac,Th.acfg,iconOf(s0),k,false); tx('kl',s0,W*.27+38,y,W*.5,24,Th.fg,'left',{k,weight:500}); });
        bar(0,H-56,W*.5,56,[[0,0],[1,0],[.93,1],[0,1]],Th.fg); bar(W*.465,H-56,W*.535,56,[[.075,0],[1,0],[1,1],[0,1]],Th.ac); }
      else{ it.push(Po(W-55,H/2,110,230,[[.5,0],[1,0],[1,1],[.5,1],[0,.5]],Th.ac)); logo(W*.47,H*.42,330); tx('slogan',sl,W*.47,H*.7,W*.7,26,Th.fg,'center',{weight:500}); } }
    else if(li===1){ /* Çapraz bölme */
      if(!arka){ bar(0,0,W*.42,H,[[0,0],[1,0],[.68,1],[0,1]],Th.ac); logo(W*.15,H*.28,150); frm(W*.05,H*.6,W*.28,24,Th.acfg,'left',{up:true,ls:4}); slg(W*.05,H*.7,W*.26,18,Th.acfg,'left'); name(W*.47,H*.22,W*.5,50,Th.fg,'left'); unv(W*.47,H*.34,W*.5,26,Th.ac,'left'); sat(W*.47,H*.64,50,24,Th.fg,Th.ac,Th.acfg); }
      else{ bar(W*.78,0,W*.22,H,[[.5,0],[1,0],[.5,1],[0,1]],Th.ac); logo(W*.4,H*.42,290); slg(W*.4,H*.74,W*.6,26,Th.fg,'center'); } }
    else if(li===2){ /* Monogram */
      if(!arka){ ring(W/2,H*.4,210,Th.ac,4); tx('ilk',ilk,W/2,H*.4,210,88,Th.ac,'center',{font:'Playfair Display',weight:700}); frm(W/2,H*.76,W*.7,26,Th.fg,'center',{up:true,ls:10,font:'Cormorant Garamond',weight:700}); slg(W/2,H*.86,W*.7,20,Th.ac,'center',{ls:3}); }
      else{ it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-50,h:H-50,color:Th.ac,lw:2})); name(W/2,H*.24,W*.8,52,Th.fg,'center',{font:'Playfair Display',weight:700}); unv(W/2,H*.35,W*.8,24,Th.ac,'center',{up:true,ls:6,font:'Cormorant Garamond',weight:700}); it.push(Rc(W/2-40,H*.43,80,3,Th.ac)); sat(W/2-185,H*.68,48,24,Th.fg,Th.ac,Th.acfg,{plain:true,w:W*.4}); } }
    else if(li===3){ /* Bordo hukuk */
      if(!arka){ it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-50,h:H-50,color:Th.ac,lw:3})); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-80,h:H-80,color:Th.ac,lw:1,alpha:.6})); name(90,H*.28,W*.6,62,Th.fg,'left',{font:'Cormorant Garamond',weight:700}); unv(90,H*.41,W*.6,24,Th.ac,'left',{up:true,ls:6,font:'Cormorant Garamond',weight:700}); it.push(Rc(90,H*.5,120,3,Th.ac)); sat(90,H*.74,44,23,Th.fg,Th.ac,Th.acfg,{plain:true}); logo(W-130,H*.24,120); }
      else{ full(bf); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-50,h:H-50,color:Th.ac,lw:3})); logo(W/2,H*.4,250); frm(W/2,H*.72,W*.7,28,Th.fg,'center',{up:true,ls:8,font:'Cormorant Garamond',weight:700}); slg(W/2,H*.82,W*.7,20,Th.ac,'center',{ls:3}); } }
    else if(li===4){ /* Zümrüt sade */
      if(!arka){ it.push(Rc(W*.52,H*.16,3,H*.68,Th.ac)); logo(W*.27,H*.3,200); frm(W*.27,H*.55,W*.42,24,Th.fg,'center',{up:true,ls:4}); slg(W*.27,H*.65,W*.42,19,Th.ac,'center'); name(W*.58,H*.25,W*.38,40,Th.fg,'left'); unv(W*.58,H*.36,W*.38,23,Th.ac,'left'); sat(W*.58,H*.66,50,22,Th.fg,Th.ac,Th.acfg,{w:W*.33}); }
      else{ full(bf); ring(W/2,H/2,420,Th.ac,3,.5); ring(W/2,H/2,520,Th.ac,2,.3); logo(W/2,H*.42,230); frm(W/2,H*.72,W*.7,26,Th.fg,'center',{up:true,ls:8}); } }
    else if(li===5){ /* Kum minimal */
      if(!arka){ name(80,H*.28,W*.6,54,Th.fg,'left',{font:'Cormorant Garamond',weight:700}); unv(80,H*.4,W*.6,21,Th.ac,'left',{up:true,ls:6,weight:700}); it.push(Rc(80,H*.49,W-160,2,Th.fg,{alpha:.3})); sat(80,H*.73,38,21,Th.fg,Th.ac,Th.acfg,{plain:true}); logo(W-120,H*.22,110); }
      else{ full(bf); it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-60,h:H-60,color:Th.ac,lw:2,alpha:.7})); logo(W/2,H*.42,200); frm(W/2,H*.7,W*.7,24,Th.fg,'center',{up:true,ls:8}); slg(W/2,H*.8,W*.7,19,Th.ac,'center'); } }
    else if(li===6){ /* Çatı emlak */
      if(!arka){ it.push(Rc(0,0,W*.34,H,Th.fg)); logo(W*.17,H*.15,120); bar(W*.17-70,H*.32,140,72,[[.5,0],[1,1],[0,1]],Th.ac); it.push(Rc(W*.17-46,H*.32+72,92,62,Th.ac)); it.push(Rc(W*.17-13,H*.32+98,26,36,Th.fg)); frm(W*.17,H*.66,W*.3,22,Th.bg,'center',{up:true,ls:3}); slg(W*.17,H*.75,W*.3,17,Th.ac,'center'); name(W*.4,H*.24,W*.56,50,Th.fg,'left'); unv(W*.4,H*.36,W*.56,25,Th.ac,'left'); sat(W*.4,H*.65,52,24,Th.fg,Th.ac,Th.acfg); }
      else{ logo(W/2,H*.4,300); slg(W/2,H*.7,W*.7,26,Th.fg,'center'); it.push(Rc(0,H-34,W,34,Th.fg)); it.push(Rc(0,H-34,W*.3,34,Th.ac)); } }
    else if(li===7){ /* QR'lı sade */
      if(!arka){ name(70,H*.22,W*.55,52,Th.fg,'left',{font:'Poppins',weight:700}); unv(70,H*.34,W*.55,25,Th.fg,'left',{font:'Poppins',weight:500}); sat(70,H*.66,50,24,Th.fg,Th.fg,Th.bg); qr(W-170,H*.42,210,Th.fg,Th.bg); tx('qrc','Rehbere ekle',W-170,H*.72,230,19,Th.fg,'center',{weight:600,up:true,ls:3}); }
      else{ logo(W/2,H*.4,290); slg(W/2,H*.7,W*.7,26,Th.fg,'center',{font:'Poppins'}); it.push(Rc(0,H-26,W,26,Th.fg)); } }
    else if(li===8){ /* Kalın yazı */
      if(!arka){ name(70,H*.28,W-140,120,Th.fg,'left',{font:'Bebas Neue',weight:400,up:true}); unv(70,H*.48,W-140,30,Th.ac,'left',{font:'Oswald',weight:500,up:true,ls:6}); it.push(Rc(70,H*.57,140,8,Th.ac)); const y0=H*.73; L.forEach((s,k)=>{ const col=k%2,row=Math.floor(k/2), lx=70+col*W*.46, y=y0+row*54; ikon(lx+22,y,44,Th.ac,Th.acfg,iconOf(s),k,false); tx('kl',s,lx+60,y,W*.38,24,Th.fg,'left',{k,weight:500}); }); }
      else{ full(Th.ac); it.push(Ci(W/2,H*.38,250,Th.fg)); logo(W/2,H*.38,170); frm(W/2,H*.78,W*.8,66,Th.fg,'center',{font:'Bebas Neue',weight:400,up:true,ls:6}); slg(W/2,H*.9,W*.8,20,Th.fg,'center',{ls:3}); } }
    else if(li===9){ /* El yazısı güzellik */
      if(!arka){ it.push(Ci(60,50,230,Th.ac,{alpha:.18})); it.push(Ci(W-40,H-30,270,Th.ac,{alpha:.18})); name(W/2,H*.27,W*.8,88,Th.fg,'center',{font:'Dancing Script',weight:700}); unv(W/2,H*.43,W*.8,23,Th.ac,'center',{up:true,ls:6,font:'Poppins',weight:600}); [-30,0,30].forEach(d=>it.push(Ci(W/2+d,H*.52,8,Th.ac))); sat(W/2-185,H*.74,46,22,Th.fg,Th.ac,Th.acfg,{w:W*.4}); logo(W*.9,H*.15,100); }
      else{ for(let a=0;a<8;a++){ const an=a*Math.PI/4; it.push(Ci(W/2+Math.cos(an)*130,H/2+Math.sin(an)*130,160,Th.ac,{alpha:.14})); } logo(W/2,H*.44,220); slg(W/2,H*.78,W*.8,44,Th.ac,'center',{font:'Dancing Script',weight:700}); } }
    else if(li===10){ /* Dalgalı daire */
      if(!arka){ it.push(Ci(W-60,H+30,460,Th.bg2)); it.push(Ci(W-60,H+30,320,Th.ac,{alpha:.28})); it.push(Ci(W-60,H+30,180,Th.ac,{alpha:.5})); name(70,H*.26,W*.6,52,Th.fg,'left'); unv(70,H*.38,W*.6,25,Th.ac,'left'); sat(70,H*.66,50,24,Th.fg,Th.ac,Th.acfg); logo(W*.86,H*.2,130); }
      else{ it.push(Ci(0,0,420,Th.bg2)); it.push(Ci(W,H,520,Th.bg2)); it.push(Ci(W,H,340,Th.ac,{alpha:.3})); logo(W/2,H*.42,260); slg(W/2,H*.74,W*.7,26,Th.fg,'center'); } }
    else if(li===11){ /* Sağlık artısı */
      const plus=x=>{ it.push(Rc(x-14,H*.5-52,28,104,Th.acfg)); it.push(Rc(x-52,H*.5-14,104,28,Th.acfg)); };
      if(!arka){ it.push(Rc(0,0,150,H,Th.ac)); plus(75); name(200,H*.24,W*.55,52,Th.fg,'left'); unv(200,H*.36,W*.55,25,Th.ac,'left'); it.push(Rc(200,H*.45,100,4,Th.ac)); sat(200,H*.68,50,24,Th.fg,Th.ac,Th.acfg); logo(W*.9,H*.2,110); frm(W-50,H*.92,W*.4,20,Th.ac,'right',{up:true,ls:4}); }
      else{ it.push(Rc(W-150,0,150,H,Th.ac)); plus(W-75); logo(W*.4,H*.42,280); slg(W*.4,H*.74,W*.6,26,Th.fg,'center'); } }
    else if(li===12){ /* Altın halka */
      if(!arka){ [260,340,420,500].forEach((d,k)=>ring(W*.86,H*.5,d,Th.ac,3,.5-k*.08)); name(80,H*.3,W*.55,56,Th.fg,'left',{font:'Playfair Display',weight:700}); unv(80,H*.42,W*.55,23,Th.ac,'left',{font:'Cormorant Garamond',weight:700,up:true,ls:6}); sat(80,H*.7,46,23,Th.fg,Th.ac,Th.acfg,{plain:true}); }
      else{ [300,380,460,540].forEach((d,k)=>ring(W/2,H/2,d,Th.ac,3,.5-k*.1)); logo(W/2,H*.44,230); frm(W/2,H*.8,W*.6,24,Th.fg,'center',{up:true,ls:8,font:'Cormorant Garamond',weight:700}); } }
    else if(li===13){ /* Köşegen modern */
      if(!arka){ bar(W*.7,0,W*.3,H*.55,[[0,0],[1,0],[1,1]],Th.ac); bar(0,H*.7,W*.24,H*.3,[[0,0],[0,1],[1,1]],Th.bg2); name(70,H*.26,W*.55,52,Th.fg,'left',{font:'Poppins',weight:700}); unv(70,H*.38,W*.55,25,Th.ac,'left'); sat(70,H*.62,50,24,Th.fg,Th.ac,Th.acfg); logo(W*.88,H*.16,110); }
      else{ full(bf); bar(W*.55,0,W*.45,H*.6,[[0,0],[1,0],[1,1]],Th.ac); logo(W*.4,H*.46,280); slg(W*.4,H*.78,W*.6,26,Th.fg,'center'); } }
    else if(li===14){ /* Pastel kart */
      if(!arka){ it.push(Rc(36,36,W-72,H-72,'#FFFFFF',{radius:44,alpha:.65})); name(90,H*.28,W*.55,50,Th.fg,'left',{font:'Poppins',weight:600}); unv(90,H*.4,W*.55,24,Th.ac,'left'); it.push(Rc(90,H*.49,90,4,Th.ac)); sat(90,H*.71,48,23,Th.fg,Th.ac,Th.acfg); logo(W*.8,H*.4,200); }
      else{ it.push(Rc(36,36,W-72,H-72,Th.ac,{radius:44})); it.push(Ci(W/2,H*.4,250,'#FFFFFF')); logo(W/2,H*.4,170); frm(W/2,H*.76,W*.7,26,Th.acfg,'center',{up:true,ls:6}); slg(W/2,H*.85,W*.7,19,Th.acfg,'center'); } }
    else if(li===18){ /* Midnight: lacivert ön, iç içe üçgen çizgiler; beyaz arka */
      const tri=(x,y,w,h,fl2,sc)=>{ for(let k=0;k<4;k++){ const f=1-k*.2; const pts=fl2==='bl'?[[0,0],[0,1],[1,1]]:[[0,0],[1,0],[1,1]]; const bw=w*f,bh=h*f; bar(fl2==='bl'?x:x+w-bw,fl2==='bl'?y+h-bh:y,bw,bh,pts,k%2?Th.fg:Th.ac,{alpha:k%2?1:.9}); } };
      if(!arka){ full(Th.fg); tri(0,H*.3,W*.32,H*.7,'bl'); tri(W*.68,0,W*.32,H*.7,'tr'); logo(W/2,H*.4,230); frm(W/2,H*.68,W*.6,24,Th.bg,'center',{up:true,ls:8,weight:700}); slg(W/2,H*.78,W*.6,18,Th.bg,'center',{ls:3,weight:500}); }
      else{ full(Th.bg); tri(W*.64,0,W*.36,H,'tr'); name(70,H*.2,W*.5,38,Th.fg,'left',{weight:700}); unv(70,H*.3,W*.5,22,Th.ac,'left',{weight:600}); it.push(Rc(70,H*.38,70,3,Th.ac)); sat(70,H*.64,46,22,Th.fg,Th.fg,Th.bg,{w:W*.45}); } }
    else if(li===19){ /* Montero: lacivert ön, beyaz arka + kalın yan bant */
      if(!arka){ full(Th.fg); it.push(Rc(0,H-70,W*.36,70,Th.ac)); logo(W/2,H*.4,250); frm(W/2,H*.7,W*.7,22,Th.bg,'center',{up:true,ls:8,weight:700}); slg(W*.04+W*.36,H-35,W*.5,17,Th.bg,'left',{ls:3,weight:500}); }
      else{ full(Th.bg); it.push(Rc(0,0,W*.14,H,Th.ac)); it.push(Ci(W*.07,H*.5,100,Th.bg)); logo(W*.07,H*.5,78); name(W*.22,H*.26,W*.62,36,Th.fg,'left',{weight:700}); unv(W*.22,H*.36,W*.62,21,Th.ac,'left',{weight:600}); sat(W*.22,H*.66,46,21,Th.fg,Th.ac,Th.acfg,{plain:true,w:W*.55}); } }
    else if(li===20){ /* Minosel: açık zemin, iki zıt köşede kalın şerit */
      const cor=()=>{ it.push(Rc(0,0,W*.2,26,Th.ac)); it.push(Rc(0,0,26,H*.2,Th.ac)); it.push(Rc(W*.8,H-26,W*.2,26,Th.ac)); it.push(Rc(W-26,H*.8,26,H*.2,Th.ac)); };
      full(Th.bg); cor();
      if(!arka){ logo(W/2,H*.4,220); frm(W/2,H*.68,W*.7,26,Th.fg,'center',{up:true,ls:10,weight:700}); slg(W/2,H*.78,W*.7,18,Th.fg,'center',{ls:5,up:true,weight:500}); }
      else{ name(W/2,H*.22,W*.7,36,Th.fg,'center',{weight:700}); unv(W/2,H*.32,W*.7,20,Th.ac,'center',{up:true,ls:6,weight:600}); sat(W/2-190,H*.62,46,21,Th.fg,Th.ac,Th.acfg,{plain:true,w:W*.4}); } }
    else if(li===21){ /* Malistx: siyah çapraz bölme + sarı çizgi */
      full(Th.bg);
      if(!arka){ bar(0,0,W,H,[[0,0],[.72,0],[.5,1],[0,1]],Th.fg); bar(0,0,W,H,[[.72,0],[.77,0],[.55,1],[.5,1]],Th.ac); logo(W*.28,H*.4,230); frm(W*.28,H*.72,W*.4,20,Th.bg,'center',{up:true,ls:6,weight:700}); }
      else{ bar(0,0,W,H,[[.28,0],[.33,0],[.11,1],[.06,1]],Th.ac); bar(0,0,W,H,[[0,0],[.28,0],[.06,1],[0,1]],Th.fg); name(W-70,H*.26,W*.5,36,Th.fg,'right',{weight:700}); unv(W-70,H*.36,W*.5,21,Th.ac,'right',{weight:600}); it.push(Rc(W-70-60,H*.44,60,3,Th.fg)); const y0=H*.6; L.forEach((s0,k)=>{ const y=y0+k*42; tx('kl',s0,W-70-34,y,W*.45,21,Th.fg,'right',{k,weight:500}); ikon(W-70-12,y,26,Th.ac,Th.acfg,iconOf(s0),k,false); }); } }
    else if(li===22){ /* Montana: yeşil zemin + altın yay */
      const gold='#D4AF37';
      if(!arka){ full(Th.ac); ring(W*.12,H*1.05,900,gold,6,1); ring(W*.12,H*1.05,840,gold,2,.7); it.push(Ci(W*.5,H*.4,210,Th.bg)); logo(W*.5,H*.4,150); frm(W/2,H*.74,W*.7,22,Th.acfg,'center',{up:true,ls:8,weight:700}); slg(W/2,H*.84,W*.7,17,Th.acfg,'center',{ls:3,weight:500}); }
      else{ full(Th.bg); it.push(Rc(0,0,W*.05,H,Th.ac)); it.push(Rc(W*.05,0,4,H,gold)); name(W*.5,H*.24,W*.7,38,Th.fg,'center',{font:'Playfair Display',weight:700}); unv(W*.5,H*.34,W*.7,20,Th.ac,'center',{up:true,ls:6,weight:600}); it.push(Rc(W*.5-40,H*.41,80,3,gold)); sat(W*.5-170,H*.66,46,21,Th.fg,Th.ac,Th.acfg,{plain:true,w:W*.4}); } }
    else if(li===23){ /* Vantena: beyaz ön logo + mavi çizgi; siyah arka dikey çizgi */
      if(!arka){ full(Th.bg); logo(W/2,H*.38,230); frm(W/2,H*.66,W*.6,24,Th.fg,'center',{up:true,ls:8,weight:700}); it.push(Rc(W*.38,H*.76,W*.24,6,Th.ac)); slg(W/2,H*.87,W*.6,17,Th.fg,'center',{ls:3,weight:500}); }
      else{ full(Th.fg); it.push(Rc(W*.36,0,10,H,Th.ac)); logo(W*.18,H*.4,170); name(W*.44,H*.26,W*.52,36,Th.bg,'left',{weight:700}); unv(W*.44,H*.36,W*.52,21,Th.ac,'left',{weight:600}); sat(W*.44,H*.64,46,21,Th.bg,Th.ac,Th.acfg,{plain:true,w:W*.45}); } }
    else if(li===16){ /* Köşe şeritli: koyu eğik panel + vurgu şeridi */
      const quad=(xt1,xt2,xb1,xb2,col)=>{ const x0=Math.min(xt1,xb1), x1=Math.max(xt2,xb2), w=x1-x0; it.push(Po(x0+w/2,H/2,w,H,[[(xt1-x0)/w,0],[(xt2-x0)/w,0],[(xb2-x0)/w,1],[(xb1-x0)/w,1]],col)); };
      if(!arka){ quad(0,W*.38,0,W*.21,Th.fg); quad(W*.405,W*.455,W*.235,W*.285,Th.ac); it.push(Ci(W*.15,H*.42,190,Th.bg)); logo(W*.15,H*.42,140);
        it.push(Rc(W-60-60,H*.2,60,3,Th.ac)); name(W-60,H*.28,W*.45,38,Th.fg,'right',{weight:700}); unv(W-60,H*.38,W*.45,22,Th.fg,'right'); sat(W*.52,H*.66,46,21,Th.fg,Th.ac,Th.acfg,{plain:true,w:W*.34}); tx('firma',fm,W-60,H*.92,W*.4,18,Th.fg,'right',{up:true,ls:3,weight:700}); }
      else{ full(Th.fg); it.push(Ci(W/2,H/2,300,Th.bg)); logo(W/2,H/2,200); quad(W*.78,W*.84,W*.66,W*.72,Th.ac); tx('slogan',sl,W/2,H*.86,W*.6,20,Th.bg,'center',{ls:3,weight:500}); } }
    else if(li===17){ /* Yan bant */
      if(!arka){ it.push(Rc(0,0,W*.17,H,Th.ac)); it.push(Ci(W*.085,H*.5,120,Th.bg)); logo(W*.085,H*.5,90); name(W*.24,H*.28,W*.6,38,Th.fg,'left',{weight:700}); unv(W*.24,H*.38,W*.6,22,Th.ac,'left',{weight:600}); it.push(Rc(W*.24,H*.46,70,3,Th.ac)); sat(W*.24,H*.68,46,21,Th.fg,Th.ac,Th.acfg,{plain:true,w:W*.5}); tx('firma',fm,W-50,H*.92,W*.4,18,Th.fg,'right',{up:true,ls:3,weight:700}); }
      else{ full(Th.fg); it.push(Rc(0,0,W*.17,H,Th.ac)); it.push(Ci(W*.58,H*.46,290,Th.bg)); logo(W*.58,H*.46,190); tx('slogan',sl,W*.58,H*.84,W*.6,20,Th.bg,'center',{ls:3,weight:500}); } }
    else { /* Neon teknoloji */
      if(!arka){ it.push(Rc(0,0,14,H,Th.ac)); name(60,H*.26,W*.55,60,Th.fg,'left',{font:'Oswald',weight:700,up:true}); unv(60,H*.4,W*.55,25,Th.ac,'left'); sat(60,H*.68,50,24,Th.fg,Th.ac,Th.acfg); qr(W-170,H*.44,200,Th.bg,Th.fg); logo(W-170,H*.14,100); }
      else{ full(bf); for(let i=0;i<9;i++) for(let j=0;j<5;j++) it.push(Ci(W*(.06+.11*i),H*(.1+.2*j),10,Th.ac,{alpha:.25})); logo(W/2,H*.42,250); frm(W/2,H*.74,W*.7,26,Th.ac,'center',{up:true,ls:8}); slg(W/2,H*.84,W*.7,20,Th.fg,'center'); } }
    return it;
  }

  /* ---- broşür: 3 katlı, dış + iç yüz, fotoğraf yerli ---- */
  const BRO=['Kurumsal dalga','Spa ve güzellik','Koyu ajans','Mavi kurumsal','Turuncu dinamik','Seyahat daireli','Pastel spa','Minimal siyah beyaz','Eğitim lacivert-sarı'];
  const BROTH=[4,11,2,1,6,13,5,12,0];
  const BROS=[
    {hf:'Poppins',slot:'round',dec:'wave',on:[['lt','serv'],['dk','back'],['lt','cover']],in:[['dk','about'],['lt','gal'],['lt','contact']]},
    {hf:'Playfair Display',slot:'round',dec:'none',on:[['mid','serv'],['mid','back'],['lt','cover']],in:[['mid','about'],['lt','price'],['mid','contact']]},
    {hf:'Oswald',up:true,slot:'rect',dec:'diag',on:[['dk','serv'],['ac','back'],['dk','cover']],in:[['dk','about'],['lt','gal'],['dk','contact']]},
    {hf:'Poppins',slot:'rect',dec:'wave',on:[['lt','serv'],['ac','back'],['ac','cover']],in:[['lt','about'],['lt','serv'],['dk','contact']]},
    {hf:'Bebas Neue',up:true,slot:'round',dec:'diag',badge:true,big:1,on:[['lt','serv'],['dk','back'],['lt','cover']],in:[['ac','about'],['lt','gal'],['dk','contact']]},
    {hf:'Poppins',slot:'circle',dec:'ring',on:[['lt','serv'],['ac','back'],['lt','cover']],in:[['mid','gal'],['lt','about'],['dk','contact']]},
    {hf:'Playfair Display',slot:'circle',dec:'ring',badge:true,on:[['lt','serv'],['lt','back'],['lt','cover']],in:[['mid','about'],['lt','gal'],['mid','price']]},
    {hf:'Playfair Display',slot:'rect',dec:'none',on:[['lt','serv'],['dk','back'],['lt','cover']],in:[['lt','about'],['mid','gal'],['lt','contact']]},
    {hf:'Poppins',slot:'round',dec:'diag',up:false,on:[['dk','serv'],['ac','back'],['dk','cover']],in:[['lt','about'],['dk','price'],['lt','contact']]}
  ];
  function slotTasi(eski,yeni){ const im=eski.filter(x=>x.t==='slot'&&x.img).map(x=>x.img); let k=0; yeni.forEach(x=>{ if(x.t==='slot'&&k<im.length) x.img=im[k++]; }); }
  function slotYol(c2,i){ const x=i.x-i.w/2,y=i.y-i.h/2,w=i.w,h=i.h; c2.beginPath(); if(i.kind==='circle'){ c2.ellipse(i.x,i.y,w/2,h/2,0,0,7); } else if(i.kind==='arch'){ c2.moveTo(x,y+h); c2.lineTo(x,y+w/2); c2.arc(x+w/2,y+w/2,w/2,Math.PI,0); c2.lineTo(x+w,y+h); c2.closePath(); } else rrect(c2,x,y,w,h,i.radius||0); }
  function brosurBuild(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[],Sx=BROS[li]||BROS[0];
    const nm=fl.baslik||'Broşür Başlığı', un=fl.alt||'Kısa açıklama cümlesi buraya', fm=fl.firma||'Firma Adı', sl=fl.slogan||'Sloganınız burada';
    const L=kLines(fl), U=h=>h.toUpperCase();
    const pool=[Th.bg,Th.bg2,Th.fg,Th.ac];
    const dk=pool.reduce((a,b)=>lum(b)<lum(a)?b:a), lt=pool.reduce((a,b)=>lum(b)>lum(a)?b:a);
    let ac=Th.ac; if(U(ac)===U(dk)) ac=(U(Th.bg)!==U(lt)?Th.bg:dk);
    const mid=(U(Th.bg)!==U(lt)&&U(Th.bg)!==U(dk))?Th.bg:Th.bg2;
    const tok=t=>({lt,dk,ac,mid})[t];
    const tcol=c=>lum(c)<.55?lt:dk, acT=c=>Math.abs(lum(ac)-lum(c))<.28?tcol(c):ac;
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tx=(role,text,e,y,w,sz,col,al,o)=>it.push(T(role,text,ex(e,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
    const st=(text,e,y,w,sz,col,al,o)=>tx('sb',text,e,y,w,sz,col,al,Object.assign({weight:500},o||{}));
    const logo=(x,y,w)=>it.push(mk({t:'logo',x,y,w}));
    const bar=(x,y,w,h,pts,col,o)=>it.push(Po(x+w/2,y+h/2,w,h,pts,col,o));
    const ikon=(cx,cy,d,col,fg,ic,k)=>it.push(mk({t:'shape',kind:'ikon',role:'ki',k,x:cx,y:cy,w:d,h:d,color:col,fg,ic,plain:false,alpha:1}));
    const sat=(left,cy,step,sz,col,bcol,bfg,o)=>{ o=o||{}; const d=sz*1.6, y0=cy-(L.length-1)*step/2; L.forEach((s,k)=>{ const y=y0+k*step; ikon(left+d/2,y,d,bcol,bfg,iconOf(s),k); tx('kl',s,left+d+16,y,o.w||440,sz,col,'left',{k,weight:500}); }); };
    const qr=(x,y,d,col,bg)=>it.push(mk({t:'qr',text:webOf(fl),auto:true,x,y,w:d,h:d,color:col,bg}));
    const slot=(x,y,w,h,kind)=>it.push(mk({t:'slot',kind,x:x+w/2,y:y+h/2,w,h,color:ac,radius:kind==='round'?Math.min(w,h)*.1:0,img:null}));
    const hf={font:Sx.hf}, up=!!Sx.up;
    const hd=(text,x0,c)=>{ tx('sb',text,x0+60,130,540,Sx.big?72:56,tcol(c),'left',Object.assign({weight:800,up},hf)); it.push(Rc(x0+60,195,90,6,acT(c))); };
    const sk=Sx.slot==='circle'?'round':Sx.slot;
    const PAR='Yıllardır müşterilerimize güvenilir ve kaliteli hizmet sunuyoruz. Deneyimli ekibimizle ihtiyacınıza en uygun çözümü birlikte buluyoruz. Bu alana işletmenizi anlatan kısa bir metin yazabilirsiniz.';
    const BL={
      cover:(x0,c)=>{ const tc=tcol(c), cx=x0+330;
        if(Sx.dec==='diag') bar(x0,0,300,300,[[0,0],[1,0],[0,1]],ac);
        if(Sx.slot==='circle'){ if(Sx.dec==='ring') it.push(Ci(cx+70,400,500,ac)); slot(cx-230,170,460,460,'circle'); }
        else if(Sx.slot==='arch') slot(x0+80,60,500,720,'arch'); else slot(x0+50,60,560,720,Sx.slot);
        if(Sx.dec==='wave'&&Sx.slot!=='circle') it.push(Ci(cx,1010,640,c));
        if(Sx.badge){ it.push(Ci(x0+535,690,190,ac)); st('%50',x0+535,672,170,64,tcol(ac),'center',{weight:800}); st('Fırsat',x0+535,732,170,24,tcol(ac),'center',{up:true,ls:3}); }
        tx('baslik',nm,x0+60,900,540,Sx.big?104:76,tc,'left',Object.assign({weight:800,up},hf)); tx('alt',un,x0+60,1050,540,29,tc,'left',{weight:500});
        it.push(Rc(x0+60,1130,110,7,acT(c))); tx('firma',fm,x0+60,1290,340,24,tc,'left',{up:true,ls:4,weight:800}); logo(x0+560,1290,120); },
      back:(x0,c)=>{ const tc=tcol(c), cx=x0+330; logo(cx,360,280); tx('slogan',sl,cx,590,540,46,tc,'center',Object.assign({weight:700},hf)); it.push(Rc(cx-45,670,90,6,acT(c))); st('Bizi ziyaret edin, hizmetlerimizi birlikte keşfedelim.',cx,790,480,28,tc,'center'); qr(cx,1020,240,dk,lt); tx('firma',fm,cx,1250,540,26,tc,'center',{up:true,ls:5,weight:800}); },
      serv:(x0,c)=>{ const tc=tcol(c); hd('Hizmetlerimiz',x0,c); const bc=acT(c), bt=bc===ac?tcol(ac):c;
        for(let k=0;k<4;k++){ const y=360+k*250; it.push(Ci(x0+95,y,76,bc)); st(String(k+1),x0+95,y,76,36,bt,'center',{weight:800}); st('Hizmet başlığı '+(k+1),x0+155,y-22,450,34,tc,'left',{weight:700}); st('Hizmetinizi bir iki cümleyle burada anlatın.',x0+155,y+42,450,25,tc,'left'); } },
      about:(x0,c)=>{ const tc=tcol(c); hd('Hakkımızda',x0,c); st(PAR,x0+60,420,540,28,tc,'left'); slot(x0+60,640,540,420,sk); st('“Kısa bir alıntı ya da slogan yazın.”',x0+60,1200,540,34,acT(c),'left',Object.assign({weight:700},hf)); },
      price:(x0,c)=>{ const tc=tcol(c); hd('Fiyat listesi',x0,c);
        for(let k=0;k<6;k++){ const y=330+k*140; st('Paket '+(k+1),x0+60,y,330,30,tc,'left',{weight:600}); st('₺ 000',x0+600,y,200,30,acT(c),'right',{weight:800}); it.push(Rc(x0+60,y+38,540,2,tc,{alpha:.25})); } },
      contact:(x0,c)=>{ const tc=tcol(c), cx=x0+330, bc=acT(c); hd('İletişim',x0,c); qr(cx,440,260,dk,lt); st('Telefonunla tara',cx,610,400,22,tc,'center',{up:true,ls:3}); sat(x0+70,860,84,27,tc,bc,bc===ac?tcol(ac):c); tx('firma',fm,cx,1200,540,30,tc,'center',{up:true,ls:5,weight:800}); tx('slogan',sl,cx,1275,540,26,tc,'center',{weight:500}); },
      gal:(x0,c)=>{ const tc=tcol(c); slot(x0+50,60,560,520,sk); slot(x0+50,610,270,340,sk); slot(x0+340,610,270,340,sk); st('Galeri başlığı',x0+60,1080,540,44,tc,'left',Object.assign({weight:800,up},hf)); st('Fotoğraflarınızı bu kutulara ekleyebilirsiniz.',x0+60,1190,540,27,tc,'left'); }
    };
    (side==='arka'?Sx.in:Sx.on).forEach((p,k)=>{ const x0=k*660, c=tok(p[0]); it.push(Rc(x0,0,660,H,c)); BL[p[1]](x0,c); });
    it.push(Rc(659,0,2,H,'#000000',{alpha:.12})); it.push(Rc(1319,0,2,H,'#000000',{alpha:.12}));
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
    const S={started:false,fmt:'post',th:0,li:0,flip:false,fld:{baslik:'',alt:'',firma:P.firma_adi||'',iletisim:P.telefon||'',slogan:''},side:'on',other:null,
      items:[],sel:null,bg:{foto:null,dim:.35,renk:null},logo:null,tab:'sablon',fotoMod:'bg',hist:[],ups:[],lib:null,ara:'',ad:'',pid:null,projeler:null,marka:[]};
    try{ S.marka=JSON.parse(localStorage.getItem('aipro_marka')||'[]')||[]; }catch(_){ S.marka=[]; }
    const F=()=>FORMATS[S.fmt], Th=()=>THEMES[S.th], ThE=()=>Object.assign({},THEMES[S.th],S.bg.foto?{fg:'#FFFFFF'}:{});
    const $=s=>root.querySelector(s);
    const mir=li=>!F().cift&&!F().belge&&MIRROR.includes(li);
    let cv=null,c=null,drag=null,yenile=()=>{}; S.demo=false;

    /* ---- Projelerim: cihazda (IndexedDB) saklanır ---- */
    const DBAD='aipro_td_'+(P.id||'x');
    const DB={ open(){ return new Promise((res,rej)=>{ const r=indexedDB.open(DBAD,1); r.onupgradeneeded=()=>r.result.createObjectStore('proje',{keyPath:'id'}); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); },
      async all(){ try{ const d=await this.open(); return await new Promise(res=>{ const q=d.transaction('proje').objectStore('proje').getAll(); q.onsuccess=()=>res((q.result||[]).sort((a,b)=>b.t-a.t)); q.onerror=()=>res([]); }); }catch(_){ return []; } },
      async put(o){ const d=await this.open(); return new Promise((res,rej)=>{ const t=d.transaction('proje','readwrite'); t.objectStore('proje').put(o); t.oncomplete=()=>res(); t.onerror=()=>rej(t.error); }); },
      async del(id){ const d=await this.open(); return new Promise(res=>{ const t=d.transaction('proje','readwrite'); t.objectStore('proje').delete(id); t.oncomplete=()=>res(); t.onerror=()=>res(); }); } };
    function imgData(im,max){ const r=Math.min(1,max/Math.max(im.width,im.height)), o=document.createElement('canvas'); o.width=Math.max(1,Math.round(im.width*r)); o.height=Math.max(1,Math.round(im.height*r)); o.getContext('2d').drawImage(im,0,0,o.width,o.height); return /^data:image\/png|\.png(\?|$)/i.test(im.src||'')?o.toDataURL('image/png'):o.toDataURL('image/jpeg',.86); }
    async function kaydet(){
      const sel=S.sel; S.sel=null; const f=F(), tc=document.createElement('canvas'); tc.width=340; tc.height=Math.round(340*f.h/f.w); draw(tc.getContext('2d'),f.w,f.h,340/f.w,false); S.sel=sel;
      const items=S.items.map(i=>{ const o=Object.assign({},i); if(i.t==='image'){ o.img=null; o.src=imgData(i.img,1200); } else if(i.t==='slot'){ o.img=null; if(i.img) o.src=imgData(i.img,1200); } return o; });
      const bg=Object.assign({},S.bg,{foto:null,fsrc:S.bg.foto?imgData(S.bg.foto,1400):null});
      if(!S.pid) S.pid='p'+Date.now(); if(!S.ad) S.ad=(S.fld.baslik||'Adsız tasarım').slice(0,40);
      const rec={id:S.pid,ad:S.ad,fmt:S.fmt,th:S.th,li:S.li,flip:S.flip,fld:S.fld,side:S.side,other:S.other?S.other.filter(i=>i.t!=='image').map(i=>i.t==='slot'?Object.assign({},i,{img:null}):i):null,items,bg,thumb:tc.toDataURL('image/jpeg',.8),t:Date.now()};
      try{ await DB.put(rec); S.projeler=null; const ad=$('#tdAd'); if(ad&&!ad.value) ad.value=S.ad; return true; }catch(_){ alert('Kaydedilemedi: tarayıcı depolamaya izin vermiyor.'); return false; } }
    async function projeAc(rec){
      S.fmt=rec.fmt; S.th=rec.th; S.li=rec.li; S.flip=rec.flip; S.fld=Object.assign({slogan:''},rec.fld); S.side=rec.side||'on'; KSIDE=S.side; S.other=rec.other||null; S.pid=rec.id; S.ad=rec.ad; S.bg=Object.assign({foto:null,dim:.35,renk:null},rec.bg); S.bg.foto=rec.bg.fsrc?await loadImg(rec.bg.fsrc):null; delete S.bg.fsrc;
      S.items=[]; for(const i of rec.items){ const o=Object.assign({},i); if(o.t==='image'){ o.img=await loadImg(o.src); delete o.src; if(!o.img) continue; } else if(o.t==='slot'){ o.img=o.src?await loadImg(o.src):null; delete o.src; } S.items.push(o); UID=Math.max(UID,(o.id||0)+1); }
      editor(true); }

    /* ---- başlangıç ekranı ---- */
    function baslangic(){
      S.started=false; root.innerHTML='<div class="tdBas"><h1>Tasarım stüdyosu</h1><p class="muted">Ne tasarlayalım? Boyutu seç, şablonlar hazır gelir.</p><input id="tdAra" type="search" placeholder="Ara: gönderi, hikaye, kartvizit, afiş..." autocomplete="off"><div id="tdHizli"></div><div id="tdSon"></div><div id="tdK"></div></div>';
      const SAMPLE={baslik:'Başlığını yaz',alt:'Alt yazı',firma:P.firma_adi||'Firma adı',iletisim:''};
      const KARTT={kartvizit:1,antetli:1,cv:1,fatura:1};
      const onTema=(k,n)=>k==='kartvizit'?CARDTH[0]:k==='brosur'?BROTH[0]:KARTT[k]?1:[0,2,7,16,5,17,3,15,1,14][n%10];
      const boy=k=>{ const f=FORMATS[k], r=f.w/f.h; let h=150, w=Math.round(h*r); if(w>250){ w=250; h=Math.round(w/r); } return [w,h]; };
      const kart=(k,n)=>{ const f=FORMATS[k], [w,h]=boy(k); return '<button class="tdKart" data-f="'+k+'"><span class="tdOnizle"><canvas data-pv="'+k+'" data-n="'+n+'" width="'+w*2+'" height="'+h*2+'" style="width:'+w+'px;height:'+h+'px"></canvas></span><b>'+esc(f.ad)+'</b><small>'+f.w+' × '+f.h+' px · '+esc(f.not)+'</small></button>'; };
      const pvCiz=()=>{ root.querySelectorAll('canvas[data-pv]').forEach(tc=>{ const k=tc.dataset.pv, n=+tc.dataset.n, f=FORMATS[k]; const sv={items:S.items,th:S.th,bg:S.bg,sel:S.sel,snap:S.snap,fmt:S.fmt}; try{ S.fmt=k; S.th=onTema(k,n); S.bg={foto:null,dim:.35,renk:null}; S.sel=null; S.snap=null; const fl=f.brosur?{baslik:'Broşür Başlığı',alt:'Kısa açıklama cümlesi buraya',firma:SAMPLE.firma,iletisim:'0555 000 00 00\nad@firma.com\nwww.firma.com',slogan:'Sloganınız burada'}:f.kart?{baslik:'Ad Soyad',alt:'Unvan',firma:SAMPLE.firma,iletisim:'0555 000 00 00\nad@firma.com\nwww.firma.com',slogan:'Sloganınız burada'}:f.belge==='cv'?{baslik:'Ad Soyad',alt:'Unvan',firma:'',iletisim:'0555 000 00 00 · ad@firma.com'}:SAMPLE; KSIDE='on'; S.demo=true; S.items=build(0,THEMES[S.th],f,fl); tc.getContext('2d').clearRect(0,0,tc.width,tc.height); draw(tc.getContext('2d'),f.w,f.h,tc.width/f.w,false); }catch(_){} finally{ S.demo=false; S.items=sv.items; S.th=sv.th; S.bg=sv.bg; S.sel=sv.sel; S.snap=sv.snap; S.fmt=sv.fmt; } }); };
      const ciz2=q=>{ q=(q||'').toLowerCase(); let h='',n=0; KATS.forEach((kn,ki)=>{ const ks=Object.keys(FORMATS).filter(k=>FORMATS[k].kat===ki&&(!q||(FORMATS[k].ad+' '+FORMATS[k].not+' '+kn).toLowerCase().includes(q))); if(ks.length) h+='<h2 class="tdKat">'+kn+'</h2><div class="tdSiraW"><button class="tdOk l" data-sk="-1" aria-label="Sola kaydır">‹</button><div class="tdSira">'+ks.map(k=>kart(k,n++)).join('')+'</div><button class="tdOk r" data-sk="1" aria-label="Sağa kaydır">›</button></div>'; }); $('#tdK').innerHTML=h||'<p class="muted">Bulunamadı.</p>'; pvCiz(); };
      $('#tdHizli').innerHTML='<div class="tdHiz">'+[['kartvizit','Kartvizit'],['brosur','Broşür'],['post','Gönderi'],['hikaye','Hikaye'],['logo','Logo'],['sunum','Sunum'],['afis','Afiş'],['davet','Davetiye'],['flyer','El ilanı'],['cv','Özgeçmiş'],['kapak','YouTube kapağı']].map(a=>'<button data-f="'+a[0]+'"><i>'+esc(a[1].charAt(0))+'</i><span>'+esc(a[1])+'</span></button>').join('')+'</div>';
      ciz2(''); $('#tdAra').oninput=e=>ciz2(e.target.value);
      yenile=pvCiz; FONTYUK.then(()=>{ if(root.isConnected&&!S.started) pvCiz(); });
      root.querySelector('.tdBas').onclick=e=>{ const sk=e.target.closest('[data-sk]'); if(sk){ const r=sk.parentNode.querySelector('.tdSira'); r.scrollBy({left:+sk.dataset.sk*r.clientWidth*.8,behavior:'smooth'}); return; } const b=e.target.closest('[data-f]'); if(b){ S.fmt=b.dataset.f; S.pid=null; S.ad=''; S.bg={foto:null,dim:.35,renk:null}; S.items=[]; S.li=0; S.flip=false; S.th=KARTT[S.fmt]?1:0; if(FORMATS[S.fmt].kart) S.th=CARDTH[0]; if(FORMATS[S.fmt].brosur) S.th=BROTH[0]; S.side='on'; KSIDE='on'; S.other=null; S.fld.slogan=''; S.fld.baslik=''; S.fld.alt=''; if(FORMATS[S.fmt].kart){ S.fld.baslik=S.fld.baslik||''; } editor(); } };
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
          else if(i.kind==='ring'){ c2.lineWidth=i.lw||6; c2.beginPath(); c2.arc(i.x,i.y,i.w/2,0,7); c2.stroke(); }
          else if(i.kind==='ikon'){ const d=i.w; if(!i.plain){ c2.beginPath(); c2.arc(i.x,i.y,d/2,0,7); c2.fill(); } const g=(i.plain?1:.5)*d/24; c2.shadowColor='transparent'; c2.translate(i.x-12*g,i.y-12*g); c2.scale(g,g); c2.lineWidth=2.3; c2.lineCap='round'; c2.lineJoin='round'; c2.strokeStyle=i.plain?i.color:(i.fg||'#FFFFFF'); (GLIF[i.ic]||GLIF.pin).forEach(pp=>c2.stroke(new Path2D(pp))); }
          else{ rrect(c2,i.x-i.w/2,i.y-i.h/2,i.w,i.h,i.radius||0); c2.fill(); } }
        else if(i.t==='slot'){ slotYol(c2,i); if(i.img){ c2.save(); c2.clip(); const im=i.img, r=Math.max(i.w/im.width,i.h/im.height), iw=im.width*r, ih=im.height*r; c2.drawImage(im,i.x-iw/2,i.y-ih/2,iw,ih); c2.restore(); } else{ c2.globalAlpha=.3; c2.fillStyle=i.color; c2.fill(); c2.globalAlpha=1; if(ui){ c2.setLineDash([14,10]); c2.lineWidth=4; c2.strokeStyle=i.color; c2.stroke(); c2.setLineDash([]); const q=Math.min(i.w,i.h)*.12; c2.beginPath(); c2.arc(i.x,i.y-q*.6,q*.6,0,7); c2.lineWidth=5; c2.stroke(); c2.fillStyle=i.color; c2.font=FONT(700,Math.max(24,Math.min(36,i.w*.08))); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('Fotoğraf ekle',i.x,i.y+q*.9); } } }
        else if(i.t==='qr'){ gol(c2,i); const b=bbox(i), q=qrOf(i.text); c2.fillStyle=i.bg||'#FFFFFF'; rrect(c2,b.x,b.y,b.w,b.h,b.w*.06); c2.fill(); c2.shadowColor='transparent'; if(q){ const n=q.getModuleCount(), pad=b.w*.07, sz=(b.w-2*pad)/n; c2.fillStyle=i.color; for(let r=0;r<n;r++) for(let cc=0;cc<n;cc++) if(q.isDark(r,cc)) c2.fillRect(b.x+pad+cc*sz,b.y+pad+r*sz,sz+.6,sz+.6); } }
        else if(i.t==='text'){ const b=bbox(i); gol(c2,i); c2.fillStyle=i.color; c2.textBaseline='top'; setF(c2,i.weight,i.size,i.ls,i.font); c2.textAlign=i.align==='left'?'left':i.align==='right'?'right':'center';
          const tx=i.align==='left'?b.x:i.align==='right'?b.x+b.w:i.x; b.L.forEach((l,k)=>c2.fillText(l,tx,b.y+k*i.size*1.15+i.size*0.075)); }
        else if(i.t==='logo'||i.t==='image'){ const im=i.t==='logo'?S.logo:i.img; const b=bbox(i);
          if(!im){ if(ui){ c2.setLineDash([14,10]); c2.lineWidth=4; c2.strokeStyle=koyu()?'#fff':'#0F1F4A'; c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]); c2.fillStyle=c2.strokeStyle; c2.font=FONT(700,28); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('LOGO',i.x,i.y); } else if(S.demo){ const r=Math.min(b.h,b.w/2)*.42; c2.fillStyle=Th().ac; c2.beginPath(); c2.arc(i.x-b.w*.2,i.y,r,0,7); c2.fill(); c2.fillStyle=lum(Th().ac)<.55?'#FFFFFF':'#222222'; c2.font=FONT(800,r*1.1); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('L',i.x-b.w*.2,i.y+r*.05); c2.fillStyle=Th().fg; c2.font=FONT(800,r*1.05); c2.textAlign='left'; c2.fillText('LOGO',i.x-b.w*.2+r*1.3,i.y+r*.05); } }
          else{ if(i.t==='logo'&&koyu()){ const p=b.h*0.18; c2.fillStyle='#fff'; rrect(c2,b.x-p,b.y-p,b.w+2*p,b.h+2*p,p*1.2); c2.fill(); }
            gol(c2,i); if(i.rad){ rrect(c2,b.x,b.y,b.w,b.h,i.rad*Math.min(b.w,b.h)/2); c2.save(); c2.clip(); c2.drawImage(im,b.x,b.y,b.w,b.h); c2.restore(); } else c2.drawImage(im,b.x,b.y,b.w,b.h); } }
        c2.restore(); });
      if(ui){
        if(S.snap){ c2.strokeStyle='rgba(47,91,211,.9)'; c2.lineWidth=3; if(S.snap.x){ c2.beginPath(); c2.moveTo(W/2,0); c2.lineTo(W/2,H); c2.stroke(); } if(S.snap.y){ c2.beginPath(); c2.moveTo(0,H/2); c2.lineTo(W,H/2); c2.stroke(); } }
        const i=S.items.find(x=>x.id===S.sel); if(i){ const b=bbox(i); c2.strokeStyle='#2F5BD3'; c2.lineWidth=4; c2.setLineDash([16,10]); c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]); c2.fillStyle='#2F5BD3'; c2.beginPath(); c2.arc(b.x+b.w,b.y+b.h,22,0,7); c2.fill(); c2.strokeStyle='#fff'; c2.lineWidth=4; c2.stroke(); } }
      c2.restore();
    }
    function boyutla(){ if(!cv) return; const f=F(); if(cv.width!==f.w||cv.height!==f.h){ cv.width=f.w; cv.height=f.h; } const sah=$('#tdSahne'); const mob=innerWidth<=860; const ozH=(($('#tdOz')||{}).offsetHeight||0)+(($('#tdSide')||{}).offsetHeight||0); const maxH=mob?Math.max(240,innerHeight*.46-ozH):Math.max(300,innerHeight-150-ozH); const kw=Math.max(200,(sah?sah.clientWidth:600)-28); const wMax=Math.min(kw,maxH*f.w/f.h); cv.style.width=wMax+'px'; cv.style.height=(wMax*f.h/f.w)+'px'; ciz(); }
    function ciz(){ if(!c) return; draw(c,F().w,F().h,1,true); if(S.tab==='sablon') thumbCiz(); }
    function demoFld(){ const f=S.fld; if(F().kart) return Object.assign({},f); const n=(f.iletisim||'').split(/\n+/).filter(x=>x.trim()).length; return Object.assign({},f,{baslik:f.baslik||'Elif Demir',alt:f.alt||'Genel Müdür',firma:f.firma||'Demir Tasarım Ltd.',slogan:f.slogan||'Yaratıcı Çözümler',iletisim:n>=3?f.iletisim:'0532 555 12 34\nelif@demirtasarim.com\nwww.demirtasarim.com\nMithatpaşa Cd. No:12, Ankara'}); }
    function thumbCiz(){ root.querySelectorAll('canvas[data-th]').forEach(tc=>{ const li=+tc.dataset.th, f=F(); const sv={items:S.items,sel:S.sel,snap:S.snap,th:S.th,bg:S.bg,side:KSIDE,demo:S.demo}; let fl=S.fld; if(f.cift){ S.th=(f.kart?CARDTH:BROTH)[li]||0; S.bg={foto:null,dim:.35,renk:null}; KSIDE=tc.dataset.side||'on'; S.demo=true; fl=demoFld(); } S.items=build(li,ThE(),f,fl); if(S.flip&&mir(li)) mirror(S.items,f.w); S.sel=null; S.snap=null; const sc=tc.width/f.w; tc.height=Math.round(f.h*sc); const tx=tc.getContext('2d'); draw(tx,f.w,f.h,sc,false); S.items=sv.items; S.sel=sv.sel; S.snap=sv.snap; S.th=sv.th; S.bg=sv.bg; KSIDE=sv.side; S.demo=sv.demo; }); }
    function snapshot(){ S.hist.push({items:S.items.map(i=>Object.assign({},i)),th:S.th,li:S.li,fmt:S.fmt,flip:S.flip,fld:Object.assign({},S.fld),bg:Object.assign({},S.bg),side:S.side,other:S.other?S.other.map(i=>Object.assign({},i)):null}); if(S.hist.length>50) S.hist.shift(); }
    function geri(){ const h=S.hist.pop(); if(!h) return; const fk=S.fmt!==h.fmt; S.items=h.items; S.th=h.th; S.li=h.li; S.fmt=h.fmt; S.flip=h.flip; S.fld=h.fld; S.bg=h.bg; S.side=h.side||'on'; S.other=h.other||null; KSIDE=S.side; sideUi(); S.sel=null; if(fk) $('#tdBoyut').textContent=F().ad; boyutla(); panel(); oz(); ciz(); }
    function uygula(li,flip){ snapshot(); const keep=S.items.filter(i=>(i.t==='image')||(i.t==='text'&&!i.role)); S.li=li; if(flip!=null) S.flip=flip; S.other=null; S.side='on'; KSIDE='on'; if(F().cift){ S.th=(F().kart?CARDTH:BROTH)[li]||0; S.bg.renk=null; } sideUi(); const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(y,F().w); slotTasi(S.items,y); S.items=y.concat(keep); S.sel=null; if(S.tab==='sablon') panel(); oz(); ciz(); }
    function sideUi(){ const e=$('#tdSide'); if(!e) return; if(!F().cift){ e.hidden=true; e.innerHTML=''; return; } e.hidden=false; e.innerHTML='<button data-sd="on" class="'+(S.side==='on'?'on':'')+'">'+(F().brosur?'Dış yüz':'Ön yüz')+'</button><button data-sd="arka" class="'+(S.side==='arka'?'on':'')+'">'+(F().brosur?'İç yüz':'Arka yüz')+'</button>'; }
    function yuz(sd){ if(S.side===sd) return; const cur0=S.items; let o=S.other; if(!o){ KSIDE=sd; o=build(S.li,ThE(),F(),S.fld); } S.items=o; S.other=cur0; S.side=sd; KSIDE=sd; S.sel=null; sideUi(); oz(); ciz(); }
    function yenidenKur(){ S.other=null; const keep=S.items.filter(x=>x.t==='image'||(x.t==='text'&&!x.role)); const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(y,F().w); slotTasi(S.items,y); S.items=y.concat(keep); }
    function kartGuncelle(){ const DN=F().brosur?['Broşür Başlığı','Kısa açıklama cümlesi buraya']:['Ad Soyad','Unvan']; const L=kLines(S.fld); const bad=l=>{ const n=l.filter(x=>x.role==='kl').length; return n&&n!==L.length; }; if(bad(S.items)||(S.other&&bad(S.other))){ const o=S.other; yenidenKur(); return; }
      const ilk=(S.fld.baslik||'Ad Soyad').split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
      [S.items].concat(S.other?[S.other]:[]).forEach(l=>l.forEach(i=>{ if(i.t==='qr'){ if(i.auto) i.text=webOf(S.fld); } else if(i.role==='baslik') i.text=S.fld.baslik||DN[0]; else if(i.role==='alt') i.text=S.fld.alt||DN[1]; else if(i.role==='firma') i.text=S.fld.firma||'Firma Adı'; else if(i.role==='slogan') i.text=S.fld.slogan||'Sloganınız burada'; else if(i.role==='ilk') i.text=ilk; else if(i.role==='kl'&&L[i.k]!=null) i.text=L[i.k]; else if(i.role==='ki'&&L[i.k]!=null) i.ic=iconOf(L[i.k]); })); }
    function alanGuncelle(){ if(F().cift){ kartGuncelle(); return; } const gerek=r=>!S.items.some(x=>x.role===r); if((S.fld.alt&&gerek('alt'))||(S.fld.firma&&gerek('firma'))||(S.fld.iletisim&&gerek('tel'))){ yenidenKur(); return; } S.items.forEach(i=>{ if(i.role==='baslik') i.text=S.fld.baslik||'Başlığını yaz'; if(i.role==='alt') i.text=S.fld.alt; if(i.role==='firma') i.text=S.fld.firma; if(i.role==='tel') i.text=S.fld.iletisim; }); }
    function renkGecis(eski,yeni){ const m={}; ['bg','bg2','fg','ac','acfg'].forEach(k=>{ if(S.bg.foto&&k==='fg') return; m[eski[k].toUpperCase()]=yeni[k]; }); S.items.forEach(i=>{ if(i.color){ const k=i.color.toUpperCase(); if(m[k]) i.color=m[k]; } ['sc','fg','bg'].forEach(q=>{ if(typeof i[q]==='string'&&i[q][0]==='#'){ const k=i[q].toUpperCase(); if(m[k]) i[q]=m[k]; } }); }); }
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
      if(S.tab==='sablon'){ p.innerHTML='<h3>Şablonlar</h3><div class="tdIzgara'+(F().cift?' tdB':'')+'">'+lays(F()).map((n,k)=>'<button class="tdTh'+(k===S.li?' on':'')+'" data-li="'+k+'">'+(F().cift?'<canvas data-th="'+k+'" data-side="on" width="560"></canvas><canvas data-th="'+k+'" data-side="arka" width="560"></canvas>':'<canvas data-th="'+k+'" width="140"></canvas>')+'<span>'+n+'</span></button>').join('')+'</div><p class="muted small">Şablona tıklayınca yazın ve logon otomatik yerleşir. Sonra istediğini sürükle.</p>'; thumbCiz(); }
      else if(S.tab==='ogeler'){ p.innerHTML='<h3>Öğeler</h3><div class="tdOge">'+[['rect','Dikdörtgen'],['yuvar','Yuvarlatılmış'],['circle','Daire'],['cizgi','Çizgi'],['ucgen','Üçgen'],['yildiz','Yıldız'],['eskenar','Eşkenar dörtgen'],['frame','Çerçeve'],['qr','QR kod']].map(a=>'<button data-sh="'+a[0]+'"><i class="s-'+a[0]+'"></i><span>'+a[1]+'</span></button>').join('')+'</div>'; }
      else if(S.tab==='yazi'){ p.innerHTML='<h3>Yazı</h3><label for="tsKonu">Konu</label><select id="tsKonu"><option value="">Serbest metin yazacağım</option>'+days.map((d,k)=>'<option value="'+k+'">'+esc(d.ad)+'</option>').join('')+'</select>'+
        '<label for="tsB">'+(F().kart||F().belge==='cv'?'Ad soyad':'Başlık')+'</label><textarea id="tsB" rows="2" maxlength="140" placeholder="'+(F().kart||F().belge==='cv'?'Örn. Ayşe Yılmaz':'Örn. Yeni sezon başladı')+'">'+esc(f.baslik)+'</textarea><label for="tsA">'+(F().kart||F().belge==='cv'?'Unvan':'Alt yazı')+'</label><input id="tsA" maxlength="160" placeholder="'+(F().kart||F().belge==='cv'?'Örn. Satış müdürü':'Örn. Randevu için bize yazın')+'" value="'+esc(f.alt)+'">'+
        (F().cift?'<label for="tsS">Slogan</label><input id="tsS" maxlength="60" placeholder="Örn. Güvenle yolda" value="'+esc(f.slogan||'')+'">':'')+'<div class="tdIki"><div><label for="tsF">Firma adı</label><input id="tsF" value="'+esc(f.firma)+'"></div><div><label for="tsT">İletişim</label>'+(F().cift||F().belge?'<textarea id="tsT" rows="5" placeholder="Her satıra bir bilgi:\n0555 000 00 00\nad@firma.com\nwww.firma.com\nİstanbul, Türkiye">'+esc(f.iletisim)+'</textarea>':'<input id="tsT" value="'+esc(f.iletisim)+'">')+'</div></div>'+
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
      else if(i.t==='slot'){ h+='<label class="btn sm" style="cursor:pointer">Fotoğraf yükle<input type="file" id="oSlot" accept="image/*" hidden></label>'+(i.img?'<button class="btn sm" data-a="slotsil">Fotoğrafı kaldır</button>':'')+(i.kind==='round'||i.kind==='rect'?'<label class="ozL">Köşe <input type="range" id="oRd" min="0" max="100" value="'+Math.round((i.radius||0)/Math.min(i.w,i.h)*200)+'"></label>':'')+'<input type="color" id="oC" value="'+i.color+'" aria-label="Boş kutu rengi">'; }
      else if(i.t==='qr'){ h+='<input id="oT" class="ozGen" value="'+esc(i.text)+'" aria-label="QR bağlantısı" placeholder="https://..."><input type="color" id="oC" value="'+i.color+'" aria-label="QR rengi"><label class="ozL">Boyut <input type="range" id="oB" min="80" max="600" value="'+Math.round(i.w)+'"></label>'; }
      else{ h+='<label class="ozL">Boyut <input type="range" id="oB" min="60" max="1400" value="'+Math.round(i.w)+'"></label>'+(i.t==='image'?'<label class="ozL">Köşe <input type="range" id="oR" min="0" max="100" value="'+Math.round((i.rad||0)*100)+'"></label>':''); }
      h+='<span class="ozG"><span class="ozE">Gölge</span>'+sg('yok','Yok')+sg('alt','Alt')+sg('ust','Üst')+sg('cevre','Çevre')+'</span>'+(i.shadow&&i.shadow!=='yok'?'<label class="ozL">Güç <input type="range" id="oG" min="0" max="100" value="'+i.gp+'"></label><input type="color" id="oGc" value="'+(i.sc||'#000000')+'" aria-label="Gölge rengi">':'');
      h+='<span class="ozG"><button data-a="on">Öne al</button><button data-a="arka">Arkaya</button><button data-a="ort">Ortala</button><button data-a="kop">Kopyala</button><button data-a="sil" class="bad">Sil</button></span>';
      const aktif=document.activeElement&&p.contains(document.activeElement)?document.activeElement.id:null; p.innerHTML=h; if(aktif){ const e=p.querySelector('#'+aktif); if(e) e.focus(); } boyutla(); ciz();
    }

    /* ---- editör ---- */
    function editor(keep){
      S.started=true; S.th=S.th||0;
      root.innerHTML='<div class="td"><div class="tdTop"><button class="btn sm" id="tdYeni">← Boyutlar</button><select id="tdFmt" aria-label="Boyut">'+Object.keys(FORMATS).map(k=>'<option value="'+k+'"'+(k===S.fmt?' selected':'')+'>'+FORMATS[k].ad+'</option>').join('')+'</select><input id="tdAd" placeholder="Tasarım adı" maxlength="60" value="'+esc(S.ad)+'" aria-label="Tasarım adı"><b id="tdBoyut" hidden>'+F().ad+'</b><span class="sp"></span><button class="btn sm" id="tsGeri">Geri al</button><button class="btn sm" id="tsFark">Farklı tasarım ver</button><button class="btn sm" id="tdKaydet">Kaydet</button><button class="btn sm pri" id="tsInd">PNG indir</button><button class="btn sm dark" id="tsGon">AI Pro\'ya gönder</button></div>'+
      '<div class="tdBody"><nav class="tdRail" id="tdRail">'+RAIL.map(r=>'<button data-k="'+r[0]+'" aria-label="'+r[1]+'">'+ic(r[0])+'<span>'+r[1]+'</span></button>').join('')+'</nav><section class="tdPanel" id="tdPanel"></section><section class="tdSahne" id="tdSahne"><div class="tdOz" id="tdOz"></div><div class="tdSeg" id="tdSide" hidden></div><div class="tdTuval"><canvas id="tdC"></canvas></div></section></div></div>';
      cv=$('#tdC'); c=cv.getContext('2d'); baglaTuval();
      if(!keep){ S.items=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(S.items,F().w); } S.sel=null; S.hist=[]; S.tab='sablon';
      boyutla(); panel(); sideUi(); oz(); ciz();
      yenile=()=>{ oz(); ciz(); }; FONTYUK.then(()=>{ if(root.isConnected&&S.started) yenile(); });
    }

    /* ---- olaylar ---- */
    async function fotoUygula(im,mod){ if(!im) return; snapshot(); const sl=(cur()&&cur().t==='slot')?cur():(mod==='ekle'?S.items.find(x=>x.t==='slot'&&!x.img):null); if(sl){ sl.img=im; S.sel=sl.id; panel(); oz(); ciz(); return; } if(mod==='bg'){ S.bg.foto=im; yaziRengi(); } else{ const n=mk({t:'image',img:im,x:F().w/2,y:F().h/2,w:F().w*.6,rad:0}); S.items.push(n); S.sel=n.id; } panel(); oz(); ciz(); }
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
      if(b.dataset.sd){ yuz(b.dataset.sd); return; }
      if(b.dataset.li!=null){ uygula(+b.dataset.li); return; }
      if(b.dataset.th2!=null){ snapshot(); const eski=Th(); S.th=+b.dataset.th2; S.bg.renk=null; renkGecis(eski,Th()); panel(); ciz(); return; }
      if(b.dataset.fm){ S.fotoMod=b.dataset.fm; panel(); return; }
      if(b.dataset.et){ S.ara=b.dataset.et; panel(); return; }
      if(b.dataset.fk!=null){ const x=fotoKaynak()[+b.dataset.fk]; if(x){ const im=await loadImg(x.url); if(!im) return alert('Fotoğraf açılamadı'); fotoUygula(im,S.fotoMod); } return; }
      if(b.dataset.uk!=null){ fotoUygula(S.ups[+b.dataset.uk].im,S.fotoMod); return; }
      if(b.dataset.sh){ const k=b.dataset.sh, W=F().w,H=F().h, a=Th().ac; let n;
        if(k==='qr') n=mk({t:'qr',text:webOf(S.fld),auto:true,x:W/2,y:H/2,w:Math.round(Math.min(W,H)*.34),h:Math.round(Math.min(W,H)*.34),color:'#111111',bg:'#FFFFFF'}); else if(k==='rect') n=Rc(W*.3,H*.4,W*.4,H*.2,a); else if(k==='yuvar') n=Rc(W*.3,H*.4,W*.4,H*.16,a,{radius:60}); else if(k==='circle') n=Ci(W/2,H/2,W*.4,a); else if(k==='cizgi') n=Rc(W*.2,H*.5,W*.6,10,a); else if(k==='frame') n=mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W*.7,h:H*.6,color:a,lw:10});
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
      if(b.id==='tsInd'){ const f=F(), sel=S.sel; S.sel=null;
        const foto=items=>new Promise(res=>{ const o=document.createElement('canvas'); o.width=f.w; o.height=f.h; const keep=S.items; S.items=items; draw(o.getContext('2d'),f.w,f.h,1,false); S.items=keep; o.toBlob(res,'image/png'); });
        const indir=(bl,ad)=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download=ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); };
        if(f.cift){ if(!S.other){ KSIDE=S.side==='on'?'arka':'on'; S.other=build(S.li,ThE(),f,S.fld); KSIDE=S.side; } const on=S.side==='on'?S.items:S.other, ar=S.side==='on'?S.other:S.items; indir(await foto(on),(f.kart?'kartvizit-on-yuz.png':'brosur-dis-yuz.png')); await new Promise(r=>setTimeout(r,600)); indir(await foto(ar),(f.kart?'kartvizit-arka-yuz.png':'brosur-ic-yuz.png')); }
        else indir(await foto(S.items),'ai-pro-tasarim.png');
        S.sel=sel; ciz(); return; }
      if(b.id==='tsGon'){ ctx.talepAc&&ctx.talepAc({baslik:'Tasarım talebi',ipucu:'Ne tasarlansın? Ekibe not bırak.',ozet:'Konu/başlık: '+(S.fld.baslik||'-')+'\nAlt yazı: '+(S.fld.alt||'-')+'\nBoyut: '+F().ad+'\nRenk: '+Th().ad}); return; }
      const i=cur(), a=b.dataset.a;
      if(a&&i){ snapshot(); if(a==='sil'){ S.items=S.items.filter(x=>x.id!==i.id); S.sel=null; } else if(a==='on'){ S.items=S.items.filter(x=>x.id!==i.id).concat(i); } else if(a==='arka'){ S.items=[i].concat(S.items.filter(x=>x.id!==i.id)); } else if(a==='ort'){ i.x=F().w/2; } else if(a==='slotsil'){ i.img=null; } else if(a==='kop'){ const n=Object.assign({},i,{id:UID++,x:i.x+40,y:i.y+40}); if(n.role) n.role=null; S.items.push(n); S.sel=n.id; } oz(); ciz(); return; }
      if(!i) return;
      if(b.dataset.s){ snapshot(); i.size=Math.max(16,Math.min(400,i.size+ +b.dataset.s)); oz(); ciz(); return; }
      if(b.dataset.k==='b'){ snapshot(); i.weight=i.weight>=800?500:800; oz(); ciz(); return; }
      if(b.dataset.al){ i.align=b.dataset.al; oz(); ciz(); return; }
      if(b.dataset.g){ snapshot(); i.shadow=b.dataset.g; oz(); ciz(); return; } });
    root.addEventListener('change',e=>{ const t=e.target; if(t.id==='oSlot'){ const fl0=t.files&&t.files[0], sl=cur(); if(fl0&&sl){ snapshot(); loadImg(URL.createObjectURL(fl0)).then(im=>{ if(im){ sl.img=im; oz(); ciz(); } }); } return; } if(t.id==='tdFmt'){ snapshot(); const was=lays(F()); S.fmt=t.value; if(lays(F())!==was) S.li=0; else S.li=Math.min(S.li,lays(F()).length-1); boyutla(); S.hist.pop(); uygula(S.li); }
      if(t.id==='tsFoto'||t.id==='tsLogo'){ const fs=[...t.files]; fs.forEach(f=>{ if(f.size>12*1024*1024){ alert(f.name+' 12 MB üstünde'); return; } const rd=new FileReader(); rd.onload=async()=>{ const im=await loadImg(rd.result); if(!im) return;
          if(t.id==='tsLogo'){ snapshot(); S.logo=im; try{ localStorage.setItem('aipro_logo',rd.result); }catch(_){} if(!S.items.some(x=>x.t==='logo')) S.items.push(mk({t:'logo',x:F().w/2,y:F().h*.12,w:230})); panel(); ciz(); }
          else{ S.ups.push({im,url:rd.result}); if(fs.length===1) fotoUygula(im,S.fotoMod); panel(); } }; rd.readAsDataURL(f); }); t.value=''; } });
    root.addEventListener('input',e=>{ const t=e.target, i=cur();
      if(t.id==='tdAra'||t.id==='tdAra2') return;
      if(t.id==='tdAd'){ S.ad=t.value; return; }
      if(t.id==='fAra'){ S.ara=t.value; clearTimeout(S._ft); S._ft=setTimeout(()=>{ const g=$('#fG'); if(g){ const L=fotoKaynak(); g.innerHTML=L.length?L.map((x,k)=>'<button data-fk="'+k+'" title="'+esc(x.etiket||x.ad)+'"><img src="'+esc(x.thumb)+'" alt="" loading="lazy"></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Sonuç yok.</p>'; } },150); return; }
      if(t.id==='tsKonu'){ const d=days[+t.value]; if(d){ S.fld.baslik=headline(d); S.ara=d.ad.replace(/ Günü| Bayramı| Haftası/g,'').trim(); $('#tsB').value=S.fld.baslik; alanGuncelle(); ciz(); } return; }
      if(['tsB','tsA','tsF','tsT','tsS'].includes(t.id)){ S.fld[{tsB:'baslik',tsA:'alt',tsF:'firma',tsT:'iletisim',tsS:'slogan'}[t.id]]=t.value; alanGuncelle(); ciz(); return; }
      if(t.id==='tsDim'){ S.bg.dim=t.value/100; ciz(); return; }
      if(t.id==='bR'){ S.bg.renk=t.value; ciz(); return; }
      if(!i) return;
      if(t.id==='oT'){ i.text=t.value; i.auto=false; if(i.role==='baslik') S.fld.baslik=t.value; else if(i.role==='alt') S.fld.alt=t.value; else if(i.role==='firma') S.fld.firma=t.value; else if(i.role==='slogan') S.fld.slogan=t.value; ciz(); }
      else if(t.id==='oS'){ const v=+t.value; if(v>=16&&v<=400){ i.size=v; ciz(); } }
      else if(t.id==='oC'){ i.color=t.value; ciz(); } else if(t.id==='oF'){ i.font=t.value||null; ciz(); }
      else if(t.id==='oA'){ i.alpha=t.value/100; ciz(); }
      else if(t.id==='oRd'){ i.radius=+t.value/200*Math.min(i.w,i.h); ciz(); } else if(t.id==='oB'){ const r=i.h?i.h/i.w:0; i.w=+t.value; if(r) i.h=i.w*r; ciz(); }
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
