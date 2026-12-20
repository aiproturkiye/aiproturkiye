/* AI Pro Tasarım stüdyosu: sürükle-bırak editör. Her şey tarayıcıda çizilir (canvas); dosyalar cihazdan çıkmaz. */
(function(){
  const KATS=['Sosyal medya','Baskı','İşletme','Video ve sunum'];
  const FORMATS={
    post:{ad:'Instagram gönderisi (4:5)',w:1080,h:1350,not:'Instagram',kat:0},
    kare:{ad:'Instagram kare (1:1)',w:1080,h:1080,not:'Instagram, Facebook',kat:0},
    hikaye:{ad:'Instagram hikayesi / Story (9:16)',w:1080,h:1920,not:'Instagram, WhatsApp durumu',kat:0},
    fbpost:{ad:'Facebook gönderisi (4:5)',w:1080,h:1350,not:'Dikey gönderi',kat:0},
    fbkare:{ad:'Facebook kare (1:1)',w:1200,h:1200,not:'Kare gönderi',kat:0},
    fbhikaye:{ad:'Facebook hikayesi / Reels (9:16)',w:1080,h:1920,not:'Hikaye, Reels',kat:0},
    fb:{ad:'Facebook bağlantı görseli (1200 × 630)',w:1200,h:630,not:'Yatay, link önizlemesi',kat:0},
    fbkapak:{ad:'Facebook sayfa kapağı',w:1702,h:630,not:'Sayfa kapağı (851 × 315 × 2)',kat:0},
    fbetkinlik:{ad:'Facebook etkinlik kapağı',w:1920,h:1005,not:'Etkinlik kapağı',kat:0},
    x:{ad:'X (Twitter) gönderisi',w:1600,h:900,not:'16:9 yatay',kat:0},
    linkedin:{ad:'LinkedIn gönderisi',w:1200,h:627,not:'Yatay',kat:0},
    pinterest:{ad:'Pinterest pini',w:1000,h:1500,not:'2:3 dikey',kat:0},
    afis:{ad:'Afiş A4 dikey',w:1240,h:1754,not:'Baskı için',kat:1},
    a3:{ad:'Afiş A3 dikey',w:1748,h:2480,not:'Baskı için',kat:1},
    brosur:{ad:'Broşür A4 yatay',w:1754,h:1240,not:'Baskı için',kat:1},
    flyer:{ad:'A4 el ilanı',w:1240,h:1754,not:'Baskı için',kat:1,fly:true},
    davet:{ad:'Davetiye',w:1050,h:1470,not:'5:7 dikey',kat:1,gizli:true},
    sertifika:{ad:'Sertifika A4 yatay',w:1754,h:1240,not:'Baskı için',kat:1},
    kartpostal:{ad:'Kartpostal',w:1480,h:1050,not:'A6 yatay',kat:1},
    poster:{ad:'Poster 50 × 70 cm',w:1500,h:2100,not:'Baskı için',kat:1},
    kartvizit:{ad:'Kartvizit',w:1004,h:591,not:'8,5 × 5 cm · ön ve arka yüz',kat:2,kart:true,cift:true},
    brosura4:{ad:'Broşür A4 (2 katlı)',w:2480,h:1754,not:'Sayfa 210 × 297 mm · açık 420 × 297 mm',kat:1,brosur:true,dl:true,a4:true,cift:true},
    brosur3:{ad:'Broşür A4 (3 katlı)',w:1754,h:1240,not:'Açık 297 × 210 mm · panel 99 × 210 mm',kat:1,brosur:true,dl:true,k3:true,cift:true},
    davetiye:{ad:'Davetiye (kare)',w:1500,h:1500,not:'15 × 15 cm · ön ve arka yüz',kat:1,dav:true,cift:true},
    davetiyed:{ad:'Davetiye (dikey)',w:1050,h:1470,not:'10,5 × 14,7 cm · ön ve arka yüz',kat:1,dav:true,dd:true,cift:true},
    brosur:{ad:'Broşür DL (2 katlı)',w:1170,h:1240,not:'99 × 210 mm · dış ve iç yüz',kat:1,brosur:true,dl:true,cift:true},
    logo:{ad:'Logo alanı',w:1000,h:1000,not:'Kare',kat:2},
    menu:{ad:'Menü / fiyat listesi',w:1240,h:1754,not:'A4 dikey',kat:2},
    etiket:{ad:'Etiket / rozet',w:800,h:800,not:'Kare',kat:2},
    ozel:{ad:'Özel ölçü',w:1080,h:1080,not:'Kendi ölçünü yaz (px)',kat:-1},
    a4:{ad:'A4 broşür',w:1240,h:1754,not:'A4 dikey',kat:2},
    antetli:{ad:'Antetli kağıt',w:1240,h:1754,not:'A4 dikey',kat:2,belge:'antetli'},
    cv:{ad:'Özgeçmiş',w:1240,h:1754,not:'A4 dikey',kat:2,belge:'cv'},
    fatura:{ad:'Fatura / teklif',w:1240,h:1754,not:'A4 dikey',kat:2,belge:'fatura'},
    hediye:{ad:'Hediye çeki',w:1650,h:750,not:'Yatay kupon',kat:2},
    kapak:{ad:'YouTube kapağı',w:1280,h:720,not:'16:9 yatay',kat:3},
    ytbanner:{ad:'YouTube kanal bannerı',w:2560,h:1440,not:'16:9 yatay',kat:3},
    sunum:{ad:'Yatay tasarım (1920 × 1080)',w:1920,h:1080,not:'16:9 yatay',kat:3},
    reel:{ad:'Instagram Reel (9:16)',w:1080,h:1920,not:'Kapak ve başlık kartı',kat:3},
    tiktok:{ad:'TikTok videosu',w:1080,h:1920,not:'Kapak ve başlık kartı',kat:3},
    yvideo:{ad:'Yatay video',w:1920,h:1080,not:'Kapak ve başlık kartı',kat:3},
    mvideo:{ad:'Mobil video',w:1080,h:1920,not:'Kapak ve başlık kartı',kat:3}
  };
  const PXMM={kartvizit:300/25.4,brosura4:150/25.4,brosur3:150/25.4,brosur:150/25.4,flyer:150/25.4,sertifika:150/25.4,menu:150/25.4,a4:150/25.4,antetli:150/25.4,cv:150/25.4,fatura:150/25.4,hediye:150/25.4,davetiye:10,davetiyed:10,davet:10,kartpostal:10,poster:3};
  Object.keys(PXMM).forEach(k=>{ if(FORMATS[k]){ FORMATS[k].bas=true; FORMATS[k].pm=PXMM[k]; } });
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
  const lays=f=>f.dd?DAVD:f.dav?DAV:f.k3?BRK3:f.a4?BRA4:f.brosur?BRO:f.kart?CARD:f.fly?FLY:f.belge==='antetli'?ANT:f.belge==='cv'?CV:f.belge==='fatura'?FAT:LAYS;
  const FONTLAR=[['','Montserrat'],['Poppins','Poppins'],['Playfair Display','Playfair Display'],['Bebas Neue','Bebas Neue'],['Oswald','Oswald'],['Abril Fatface','Abril Fatface'],['Archivo Black','Archivo Black'],['Lora','Lora'],['Cormorant Garamond','Cormorant Garamond'],['Pacifico','Pacifico'],['Dancing Script','Dancing Script'],['Kaushan Script','Kaushan Script']];
  const FONTYUK=Promise.all(['500 40px Montserrat','700 40px Montserrat','800 40px Montserrat','500 40px Poppins','700 40px Poppins','800 40px Poppins','700 40px "Playfair Display"','900 40px "Playfair Display"','400 40px "Bebas Neue"','400 40px Pacifico','500 40px Oswald','700 40px Oswald','400 40px "Abril Fatface"','400 40px "Archivo Black"','500 40px Lora','700 40px Lora','600 40px "Cormorant Garamond"','700 40px "Cormorant Garamond"','700 40px "Dancing Script"','400 40px "Mrs Saint Delafield"','400 40px "Great Vibes"','400 40px "Courier Prime"','700 40px "Courier Prime"','400 40px "Playfair Display"','400 40px "Kaushan Script"'].map(f=>document.fonts?document.fonts.load(f).catch(()=>0):0));
  const MIRROR=[1,4,7,9,10];
  const STOKX=[['araba-anahtar','araba otomobil sürücü anahtar teslim ehliyet sürücü kursu'],['araba-salon','araba direksiyon sürücü otomobil ehliyet sürücü kursu'],['dugun-cift','düğün gelin damat çift nişan evlilik'],['dugun-gunbatimi','düğün gelin damat çift doğa evlilik'],['dugun-sahil','düğün gelin damat çift sahil evlilik'],['kahve-ai','kahve fincan çekirdek kafe'],['kahve-dokum','kahve dökme fincan kafe demleme'],['kahve-espresso','kahve latte espresso fincan kafe'],['kahve-kapucino','kahve kapuçino fincan kafe tatlı'],['motor-adam','motor motosiklet sürücü yol motorcu'],['motor-neon','motor motosiklet yol hız motorcu'],['motor-neon-aksam','motor motosiklet akşam yol motorcu'],['surucu-egitmen','sürücü kursu direksiyon eğitmen ehliyet araba'],['surucu-kadin','sürücü kursu araba anahtar ehliyet kadın'],['surucu-sinav','sürücü kursu direksiyon sınav ehliyet araba'],['yemek-burger','yemek burger restoran fast food menü'],['yemek-dolma','yemek dolma restoran tabak menü'],['yemek-kahvalti','yemek kahvaltı serpme çay restoran'],['yemek-kizartma','yemek tavuk kızartma restoran menü'],['yemek-meze','yemek meze restoran garson menü'],['yemek-salata','yemek salata domates restoran menü'],['yemek-tavuk','yemek tavuk et restoran akşam menü']].map(a=>({ad:a[0],etiket:a[1],thumb:'sablon/stok/k/'+a[0]+'.jpg',url:'sablon/stok/'+a[0]+'.jpg'}));
  const BUILTIN=STOKX.concat([['spor-hero','spor fitness salon'],['spor-a','spor fitness'],['spor-b','spor salon'],['spor-c','spor ekipman'],['saglik-b','sağlık klinik'],['saglik-blob1','sağlık doktor'],['saglik-blob3','sağlık bakım'],['tekstil-hero','tekstil kumaş'],['tekstil-a','tekstil giyim'],['tekstil-b','tekstil mağaza'],['tekstil-c','tekstil giyim'],['tekstil-blob1','kumaş renk'],['tekstil-blob3','giyim mağaza'],['guzel-1','güzellik bakım cilt'],['guzel-2','güzellik makyaj'],['guzel-3','güzellik orkide spa'],['guzel-4','güzellik cilt bakım maske'],['guzel-5','güzellik spa orkide'],['is-1','iş ofis ekip toplantı'],['is-2','iş ofis görüşme kadın'],['is-3','iş ofis öğrenci kadın'],['is-4','iş ofis toplantı sunum yönetici ekip'],['spor-blob1','spor'],['surucu-1','araba otomobil sürücü yol sonbahar mavi ehliyet sürücü kursu'],['surucu-2','araba sürücü direksiyon ehliyet sürücü kursu torpido'],['surucu-3','araba sürücü vites direksiyon ehliyet sürücü kursu'],['surucu-4','araba gösterge hız torpido sürücü kursu'],['surucu-5','araba otoyol yol hız sürüş'],['surucu-6','araba anahtar teslim ehliyet kiralık'],['surucu-7','araba far lüks otomobil galeri'],['surucu-8','araba anahtar teslim galeri satış'],['surucu-9','araba kırmızı otomobil stüdyo galeri'],['surucu-10','araba sürücü direksiyon kadın yol ehliyet sürücü kursu']].map(a=>({ad:a[0],etiket:a[1],thumb:'sablon/img/'+a[0]+'.jpg',url:'sablon/img/'+a[0]+'.jpg'})));
  BUILTIN.push(...([["at-1", "atatürk 19 mayıs 29 ekim 30 ağustos 10 kasım bayram anma tarla siyah beyaz"], ["an-2", "anneler günü anne kız pembe aile sevgi portre"], ["dg-11", "düğün gelin damat el öpme baba pastane kutlama"], ["ks-1", "8 mart kadınlar günü çiçek gerbera pembe mor bulanık zemin"], ["sk-kart", "sürücü kursu ehliyet kadın kart gülümseyen"], ["is-2", "iş danışman kayıt görüşme iki kadın beyaz zemin"], ["ar-1", "araba b sınıfı ehliyet sedan suv mavi zemin"], ["rs-1", "restoran burger hamburger patates kızartma üstten ahşap masa kola sos"], ["rs-2", "restoran burger hamburger çifte cheddar soğan halkası patates ahşap tahta"], ["rs-3", "restoran burger hamburger elde tutan patates tepsi sos"], ["rs-4", "restoran burger hamburger bacon cheddar patates tepsi kola"], ["rs-5", "restoran burger hamburger bacon patates üstten ahşap masa sos"], ["rs-6", "restoran burger hamburger cheddar soğan halkası patates koyu tahta"], ["rs-7", "restoran burger hamburger elde tutan yakın çekim patates turşu"], ["rs-8", "restoran burger hamburger çifte cheddar patates tepsi kola şişe"], ["mo-perde-montaj", "mobilya ev iç mimari perde montaj usta karniyer matkap"], ["mo-perde-magaza", "mobilya ev iç mimari perde mağaza kumaş numune müşteri danışman"], ["mo-perde-1", "mobilya ev iç mimari perde tül fon keten bej pencere"], ["mo-perde-2", "mobilya ev iç mimari perde tül fon keten bej pencere karniyer"], ["rs-10", "restoran kafe türk kahvesi cezve fincan ahşap masa kitap üstten"], ["rs-11", "restoran kafe türk kahvesi fincan su tepsi lokanta ortam"], ["rs-9", "restoran burger dükkanı lokanta ortam hamburger patates kola tepsi"], ["at-3", "atatürk 18 mart çanakkale zaferi bayrak kırmızı portre kalpak"], ["at-4", "atatürk 23 nisan çocuk bayramı bayrak kırmızı çocuk"], ["an-1", "anneler günü anne kız kızı havaya kaldırma gelincik tarla çiçek aile"], ["ba-1", "babalar günü baba kız anahtar direksiyon sürücü kursu gün batımı"], ["av-1", "avcılık avcı köpek tarla doğa av kursu"], ["is-1", "iş el sıkışma toplantı görüşme danışman uzman ofis"], ["sk-direk", "sürücü kursu direksiyon ehliyet kadın gülümseyen araba içi sınav"], ["em-11", "emlak danışmanı erkek takım elbise gözlük portre maket ev"], ["dg-1", "düğün gelin damat çift evlilik"], ["dg-2", "düğün gelin damat çift evlilik"], ["dg-3", "düğün gelin damat çift evlilik"], ["dg-4", "düğün gelin damat çift evlilik"], ["dg-5", "düğün gelin damat çift evlilik"], ["dg-6", "düğün gelin damat çift evlilik"], ["dg-7", "düğün gelin damat çift evlilik"], ["dg-8", "düğün gelin damat çift evlilik"], ["dg-9", "düğün gelin damat çift evlilik"], ["ed-1", "eğitim okul öğrenci ders"], ["ed-10", "eğitim okul öğrenci ders"], ["ed-11", "eğitim okul öğrenci ders"], ["ed-12", "eğitim okul öğrenci ders"], ["ed-13", "eğitim okul öğrenci ders"], ["ed-14", "eğitim okul öğrenci ders"], ["ed-2", "eğitim okul öğrenci ders"], ["ed-3", "eğitim okul öğrenci ders"], ["ed-4", "eğitim okul öğrenci ders"], ["ed-6", "eğitim okul öğrenci ders"], ["ed-7", "eğitim okul öğrenci ders"], ["ed-9", "eğitim okul öğrenci ders"], ["em-1", "emlak ev daire konut"], ["em-10", "emlak ev daire konut"], ["em-3", "emlak ev daire konut"], ["em-4", "emlak ev daire konut"], ["em-5", "emlak ev daire konut"], ["em-6", "emlak ev daire konut"], ["em-7", "emlak ev daire konut"], ["em-8", "emlak ev daire konut"], ["em-9", "emlak ev daire konut"], ["in-1", "inşaat mimari yapı şantiye"], ["in-10", "inşaat mimari yapı şantiye"], ["in-2", "inşaat mimari yapı şantiye"], ["in-4", "inşaat mimari yapı şantiye"], ["in-5", "inşaat mimari yapı şantiye"], ["in-6", "inşaat mimari yapı şantiye"], ["in-7", "inşaat mimari yapı şantiye"], ["in-8", "inşaat mimari yapı şantiye"], ["in-9", "inşaat mimari yapı şantiye"], ["mo-calisma", "mobilya ev iç mimari çalışma odası"], ["mo-kitap", "mobilya ev iç mimari kitaplık"], ["mo-salon", "mobilya ev iç mimari salon"], ["mo-yatak", "mobilya ev iç mimari yatak odası"], ["mo-yemek", "mobilya ev iç mimari yemek odası"], ["og-galeri", "otomotiv araba galeri"], ["og-sozlesme", "otomotiv araba galeri sözleşme"], ["og-test", "otomotiv araba galeri test sürüşü"], ["sa-cocuk", "sağlık klinik doktor çocuk"], ["sa-fizyo", "sağlık klinik doktor fizyoterapi"], ["sa-hemsire", "sağlık klinik doktor hemşire"], ["sa-muayene", "sağlık klinik doktor muayene"], ["sa-tansiyon", "sağlık klinik doktor tansiyon muayene"], ["sa-yasli", "sağlık klinik doktor yaşlı bakım"], ["sk-arac", "sürücü kursu direksiyon ehliyet araba araç"], ["sk-koni", "sürücü kursu direksiyon ehliyet araba koni park"], ["sk-resepsiyon", "sürücü kursu direksiyon ehliyet araba resepsiyon"], ["sk-rota", "sürücü kursu direksiyon ehliyet araba sınav rotası"], ["sk-teorik", "sürücü kursu direksiyon ehliyet araba teorik sınav"], ["sp-1", "spor fitness salon"], ["sp-10", "spor fitness salon"], ["sp-11", "spor fitness salon"], ["sp-2", "spor fitness salon"], ["sp-3", "spor fitness salon"], ["sp-4", "spor fitness salon"], ["sp-6", "spor fitness salon"], ["sp-7", "spor fitness salon"], ["sp-8", "spor fitness salon"], ["sp-9", "spor fitness salon"], ["tk-1", "tekstil giyim moda mağaza"], ["tk-2", "tekstil giyim moda mağaza"], ["tk-3", "tekstil giyim moda mağaza"], ["tk-4", "tekstil giyim moda mağaza"], ["tk-5", "tekstil giyim moda mağaza"], ["tk-6", "tekstil giyim moda mağaza"], ["tk-7", "tekstil giyim moda mağaza"], ["tk-8", "tekstil giyim moda mağaza"], ["tk-9", "tekstil giyim moda kadın portre model"], ["tk-10", "tekstil giyim moda kadın portre model"], ["tk-11", "tekstil giyim moda kadın portre model"], ["tk-12", "tekstil giyim moda kadın portre model"], ["tk-13", "tekstil giyim moda kadın portre model"], ["tk-14", "tekstil giyim butik mağaza vitrin alışveriş"], ["tk-15", "tekstil giyim defile kulis hazırlık model"], ["tk-16", "tekstil giyim defile podyum model"], ["tk-17", "tekstil giyim atölye terzi kalıp kumaş"], ["tk-18", "tekstil kumaş çarşı halı kilim pazar"], ["tk-19", "tekstil giyim çekim fotoğraf katalog model"], ["tk-20", "tekstil giyim üretim atölye fabrika paketleme"], ["tk-21", "tekstil giyim terzi ölçü takım elbise"], ["tk-22", "tekstil giyim defile podyum koleksiyon"], ["tk-23", "tekstil giyim dikiş atölye üretim kumaş"], ["tk-24", "tekstil giyim moda kadın portre model"], ["tk-25", "tekstil giyim moda kadın portre model"], ["tk-26", "tekstil giyim moda kadın portre model"], ["tk-27", "tekstil giyim moda kadın elbise model"], ["tk-28", "tekstil giyim moda kadın takım ceket ofis model"], ["tk-29", "tekstil giyim moda kadın elbise model"], ["tk-30", "tekstil giyim moda kadın takım ceket ofis model"], ["tk-31", "tekstil giyim moda kadın elbise model"], ["tk-32", "tekstil giyim moda kadın takım ceket ofis model"], ["tk-33", "tekstil giyim moda kadın elbise model"], ["tk-34", "tekstil giyim moda kadın takım ceket ofis model"], ["tk-35", "tekstil giyim moda kadın elbise model"], ["tk-36", "tekstil giyim moda kadın takım ceket ofis model"], ["tk-37", "tekstil giyim moda kadın elbise model"], ["tk-38", "tekstil giyim moda kadın elbise model"], ["tk-39", "tekstil giyim moda kadın elbise model"], ["tk-40", "tekstil giyim moda kadın elbise model"]]).map(a=>({ad:a[0],etiket:a[1],thumb:'sablon/stok/'+a[0]+'.jpg',url:'sablon/stok/'+a[0]+'.jpg'})));
  /* V93: eksik stok fotoğrafları bağla + her fotoğrafa özel arama etiketi */
  (function(){
    const EK={
      'sp-0':'spor pilates reformer stüdyo kadın egzersiz','sp-1':'spor crossfit halter ağırlık antrenman grup salon','sp-10':'spor yüzme havuz yüzücü kulvar su','sp-11':'spor bisiklet bisikletçi yol sürüş doğa','sp-2':'spor crossfit sıçrama kutu top antrenman salon','sp-3':'spor dambıl squat ağırlık erkek fitness salon','sp-4':'spor antrenör kişisel eğitmen halter squat salon','sp-5':'spor yelken deniz tekne su sporu','sp-6':'spor spinning bisiklet grup ders salon','sp-7':'spor koşu koşucu yürüyüş kadın doğa','sp-8':'spor yoga denge kadın egzersiz','sp-9':'spor tenis kort raket erkek',
      'og-anahtar':'otomotiv araba galeri anahtar teslim satıcı müşteri sıfır','og-galeri':'otomotiv araba galeri otopark ikinci el açık alan araçlar','og-showroom':'otomotiv araba galeri showroom sergi salonu müşteri','og-sozlesme':'otomotiv araba galeri sözleşme satış masa müşteri','og-test':'otomotiv araba galeri test sürüşü direksiyon kadın',
      'mo-calisma':'mobilya ev çalışma masası ofis odası sandalye','mo-kitap':'mobilya ev kitaplık koltuk okuma köşesi','mo-salon':'mobilya ev salon kanepe oturma odası halı','mo-yatak':'mobilya ev yatak odası yatak komodin','mo-yemek':'mobilya ev yemek odası masa sandalye',
      'dg-1':'düğün gelin damat sokak çift','dg-10':'düğün gelin damat teras gün batımı çift','dg-2':'düğün gelin damat boğaz deniz çiçek','dg-3':'düğün gelin damat siyah beyaz dans','dg-4':'düğün gelin damat bahçe bank','dg-5':'düğün gelin damat bahçe taş kemer','dg-6':'düğün gelin damat zeytinlik doğa el ele','dg-7':'düğün gelin damat zeytinlik doğa','dg-8':'düğün gelin damat merdiven','dg-9':'düğün gelin damat liman deniz',
      'ed-5':'eğitim okul sınıf öğretmen tahta öğrenci','ed-8':'eğitim okul rehberlik öğretmen görüşme öğrenci','ed-9':'eğitim okul bahçe öğrenciler yürüyüş','ed-11':'eğitim konferans salon sunum amfi seminer','ed-12':'eğitim bilgisayar laboratuvar kurs öğretmen','ed-13':'eğitim mezuniyet kep öğrenci','ed-14':'eğitim anaokulu ilkokul çocuk sınıf',
      'em-2':'emlak maket proje satış ofisi müşteri','em-3':'emlak balkon müşteri görüşme daire','em-4':'emlak villa bahçe müstakil ev aile','em-5':'emlak satılık tabela ev müstakil','em-6':'emlak arsa saha ölçüm danışman müşteri','em-7':'emlak anahtar teslim aile daire balkon','em-8':'emlak ofis maket müşteri danışman','em-9':'emlak daire gezme salon müşteri','em-10':'emlak proje plan masa danışman',
      'in-1':'inşaat şantiye vinç ölçüm mühendis','in-3':'inşaat mimari toplantı maket ekip','in-6':'inşaat mimari maket tasarım ofis','in-7':'inşaat şantiye baret işçi proje plan','in-8':'inşaat şantiye çelik konstrüksiyon yapı','in-9':'inşaat şantiye baret plan mühendis','in-2':'inşaat villa proje bahçe şantiye','in-4':'inşaat iç mekan kontrol baret','in-5':'inşaat villa havuz modern ev','in-10':'inşaat tadilat saha kontrol baret',
      'sa-yatak':'sağlık hastane yatak hemşire doktor servis','sa-cocuk':'sağlık klinik doktor çocuk muayene','sa-fizyo':'sağlık fizyoterapi tedavi egzersiz hasta','sa-hemsire':'sağlık hastane hemşire doktor koridor','sa-muayene':'sağlık klinik doktor muayene hasta','sa-tansiyon':'sağlık doktor tansiyon ölçüm muayene','sa-yasli':'sağlık yaşlı bakım doktor'
    };
    const var_=BUILTIN, ids={};
    var_.forEach(x=>{ids[x.ad]=x;});
    Object.keys(EK).forEach(k=>{
      const dir=/^(og|sp|mo|dg|ed|em|in|sa)-/.test(k)?'sablon/stok/':'sablon/stok/';
      if(ids[k]){ ids[k].etiket=EK[k]; }
      else{ const o={ad:k,etiket:EK[k],thumb:dir+k+'.jpg',url:dir+k+'.jpg'}; var_.push(o); ids[k]=o; }
    });
  })();
  const IC={
    bokeh:'<circle cx="8" cy="9" r="3.2"/><circle cx="16.5" cy="7.5" r="2"/><circle cx="14" cy="15.5" r="4"/><circle cx="6.5" cy="17" r="1.5"/>',
    sablon:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    ogeler:'<circle cx="8" cy="8" r="4.5"/><rect x="13" y="12" width="8" height="8" rx="1.5"/><path d="M3 21l4.5-7 4.5 7z"/>',
    yazi:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    marka:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    foto:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    efekt:'<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    yukle:'<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/>',
    arka:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 12h18M12 3v18" opacity=".5"/>',
    proje:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>'
  };
  const RAIL=[['sablon','Şablonlar'],['ogeler','Öğeler'],['yazi','Yazı'],['marka','Marka'],['foto','Fotoğraflar'],['efekt','Efektler'],['bokeh','Bokeh'],['yukle','Yüklemelerim'],['arka','Arka plan'],['proje','Projelerim']];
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
  /* ---- sosyal medya şablonları (fotoğraflı + yazı/illüstrasyon) ---- */
  const SOSN=["Akşam menüsü", "Çerçeveli menü", "Kahve üst başlık", "Tabak ve zemin", "Gelin damat ışık", "Siyah beyaz düğün", "Motor neon", "Sürücü kursu", "Araç galerisi", "Kahve kemer", "İki fotoğraflı menü", "Motor yol", "Burger kartı", "Pazar kahvaltısı", "Kapuçino çerçeve", "Bayram perde", "Büyük indirim", "Yeni şube duyurusu", "Hafta sonu fırsatı", "Söz kartı", "Yeni ürün", "Randevu al", "Günaydın", "Kandil mesajı", "Kutlama", "Bizi takip edin", "SK Offset çerçeve", "SK Krem kart", "SK İki fotoğraf", "SK Sarı kemer", "SK Beyaz kart", "SK Adım adım", "SK Sarı kampanya", "SK Hikâye ara", "SK Kırmızı daire", "SK Hap listesi", "SK Turuncu kart", "SK İndirim dairesi", "SK Koyu liste", "OG Satılık", "OG Kiralık sarı", "OG Kırmızı diyagonal", "OG Kiralama listesi", "OG Mavi yolculuk", "OG Bordo showroom", "OG Gri kiralık", "OG Hızlı sözleşme", "MB Taş koleksiyon", "MB Sade zarafet", "MB Koyu bant", "MB Çerçeveli indirim", "MB Kıvrımlı krem", "MB Yeşil ve bej", "MB Sarı kampanya", "MB Koleksiyon kolaj", "MB Altın etiket", "SG Önemli sağlık", "SG Kalp", "SG Mavi köşe", "SG Teal indirim", "SG Kontrol listesi", "SG Mavi daire", "SG Fizik tedavi", "SG Çocuk sağlığı", "DG Klasik isim", "DG Sepya davet", "DG Beyaz çerçeve", "DG Beyaza geçiş", "DG Koyu kolaj", "DG Save the date", "DG Siyah beyaz", "DG Koyu panel", "DG Üç fotoğraf", "DG Bej kolaj", "ED Kayıt navy", "ED Ders zili", "ED Tanıtım günleri", "ED Büyük başlık", "ED Kara tahta", "ED Yeşil kayıt", "ED Mezuniyet", "ED Eğitmen tanışma", "ED Seminer", "ED Üçlü kolaj", "EM Satılık villa", "EM Kiralık krem", "EM Kırmızı kiralık", "EM Ev sahibi", "EM Ücretsiz değerleme", "EM Yeni yaşam", "EM Lüx daire", "EM Dikey şerit", "EM Danışman", "EM Teal hayal", "IN Mimarlık stüdyosu", "IN Yeni başlangıç", "IN Şimdi sizin", "IN Personel aranıyor", "IN İnşaat hizmetleri", "IN Kuruluş", "IN Hayal inşacıları", "IN Profesyonel", "IN Vizyon", "IN Hizmetlerimiz", "SP Gym fitness", "SP Güçlü ol", "SP Teal şekillen", "SP Yüzme kursu", "SP Yüzde elli", "SP Fitness club", "SP Tenis kursu", "SP Odaklan", "SP Mavi başla", "SP Bisiklet", "TK Büyük moda", "TK Çok satanlar", "TK Yakında", "TK Casual kutu", "TK İndirim günü", "TK Yeni sezon", "TK Koleksiyon", "TK Erkek indirim", "TK Lookbook", "TK Premium", "TK Atölye", "TK Üretim", "TK Butik", "TK Defile", "TK Kumaş", "TK Terzi", "TK Kadın moda", "TK Kadın çok satanlar", "TK Kadın yakında", "TK Kadın casual", "TK Kadın indirim günü", "TK Kadın yeni sezon", "TK Kadın takım", "TK Kadın indirim", "TK Kadın lookbook", "TK Kadın premium", "ÖG Öğretmenler Günü", "ÖG Öğretmenler Günü sınıf", "ÖG Öğretmenler Günü tahta", "ÖG Tıp Bayramı", "ÖG Hemşireler Haftası", "ÖG Hemşireler Günü", "ÖG Eczacılar Günü", "ÖG Lösemili Çocuklar Haftası", "ÖG Ebeler Haftası", "ÖG 1 Mayıs", "ÖG 1 Mayıs işçi", "ÖG Mühendisler Günü", "ÖG Kadınlar Günü", "ÖG Anneler Günü", "ÖG Babalar Günü", "ÖG Cumhuriyet Bayramı", "ÖG 23 Nisan", "ÖG 19 Mayıs", "ÖG 30 Ağustos", "ÖG 10 Kasım", "ÖG Yeni Yıl", "ÖG Ramazan Bayramı", "ÖG Kurban Bayramı", "ÖG Miraç Kandili", "ÖG Regaip Kandili", "ÖG Mevlid Kandili", "ÖG Kadir Gecesi", "ÖG 18 Mart", "ÖG Yeni Yıl kırmızı","ÖG Anneler Günü sevgi","ÖG Anneler Günü pembe","ÖG Çanakkale Zaferi fotoğraflı","ÖG Babalar Günü fotoğraflı","ÖG 23 Nisan fotoğraflı","Ehliyet mi kart","Ehliyet zamanı","Emlak danışmanı eğitimi","Uzmanlık görüşme","Avcılık kursu açık","Avcılık kursu mavi","B sınıfı ehliyet","Başarı kayıt","Yazılım paketleri","ÖG 8 Mart çiçek"];
  const SORN=[["Günün Lezzeti", "Akşam menüsü", "Lezzet Durağı"], ["Şefin Önerisi", "Haftanın özel menüsü", "Lezzet Durağı"], ["Taze Çekilmiş Kahve", "Sabahın en güzel hali", "Kahve Atölyesi"], ["Taze ve Günlük", "Ev yapımı lezzetler", "Mutfak Evi"], ["Elif & Can", "12 Temmuz 2027 · Antalya", "Düğün Stüdyo"], ["Sonsuza Dek", "12 Temmuz 2027", "Düğün Stüdyo"], ["Yola Çık", "Hafta sonu motor turu", "Moto Garaj"], ["Direksiyon Başı", "Yeni dönem kayıtları", "Yıldız Sürücü Kursu"], ["Hafta Sonu Fırsatı", "Anahtar teslim araçlar", "Oto Galeri"], ["Kahve Molası", "Her fincanda bir hikaye", "Kahve Atölyesi"], ["Haftanın Menüsü", "Meze çeşitleri · Ana yemek", "Lezzet Durağı"], ["Özgürlük", "Yeni sezon motor kampanyası", "Moto Garaj"], ["Burger Menü", "Her menüye içecek hediye", "Burger Evi"], ["Pazar Kahvaltısı", "Serpme kahvaltı · 09.00 - 13.00", "Köşe Kahvaltı"], ["Güne Güzel Başla", "Taze kahve ve tatlılar", "Kahve Atölyesi"], ["Bayramınız Kutlu Olsun", "Sevdiklerinizle huzurlu bir bayram dileriz", "Firma Adı"], ["%50", "Büyük indirim · Bu hafta sonu", "Firma Adı"], ["Yeni Şubemiz Açıldı", "Sizi bekliyoruz", "Firma Adı"], ["Hafta Sonuna Özel", "Tüm ürünlerde fırsatlar", "Firma Adı"], ["Küçük kararlar, büyük değişimlerin başlangıcıdır.", "Firma Adı", "Firma Adı"], ["Yeni Ürünümüz Çıktı", "Şimdi sipariş ver", "Firma Adı"], ["Randevunu Hemen Al", "Sana özel saatler ayırdık", "Firma Adı"], ["Günaydın", "Güzel bir gün dilerim", "Firma Adı"], ["Kandiliniz Mübarek Olsun", "Hayırlı ve huzurlu geceler", "Firma Adı"], ["Doğum Günün Kutlu Olsun", "Nice mutlu yıllara", "Firma Adı"], ["Bizi Takip Edin", "@kullaniciadi", "Firma Adı"], ["Direksiyon Başı", "Yeni dönem kayıtları", "Yıldız Sürücü Kursu"], ["Ehliyet Yolunda", "Kayıtlar başladı", "Yıldız Sürücü Kursu"], ["Güvenle Sür", "Deneyimli eğitmen kadrosu", "Yıldız Sürücü Kursu"], ["Ehliyet Senin", "Hemen kayıt ol", "Yıldız Sürücü Kursu"], ["Ehliyete İlk Adım", "Yeni dönem kayıtları devam ediyor", "Yıldız Sürücü Kursu"], ["Ehliyete 4 Adım", "Kayıttan sınava yanındayız", "Yıldız Sürücü Kursu"], ["Taksit İmkânı", "Ehliyet sahibi olmak artık kolay", "Yıldız Sürücü Kursu"], ["Hemen Ara", "Direksiyon eğitimi için yerini ayırtın", "Yıldız Sürücü Kursu"], ["Direksiyon Dersi Başladı", "Profesyonel sürüş eğitimi", "Yıldız Sürücü Kursu"], ["Yeni Dönem Kayıtları Başladı", "Trafikte özgüvenle, eğitimle kazan", "Yıldız Sürücü Kursu"], ["Sürücü Kursu", "Uzman eğitmenlerle güvenli sürüş", "Yıldız Sürücü Kursu"], ["Ehliyet Kursu", "Türkiye’nin güvenilir sürücü kursu", "Yıldız Sürücü Kursu"], ["Ehliyet Dersi", "Trafikte güvenli sürmenin kuralları", "Yıldız Sürücü Kursu"], ["Satılık", "Düşük kilometre, bakımlı araç", "Yıldız Oto Galeri"], ["Kiralık", "Günlük ve haftalık araç kiralama", "Yıldız Oto Kiralama"], ["Güvenilir Oto Galeri", "Hayalindeki araç burada", "Yıldız Oto Galeri"], ["Hızlı ve Kolay Araç Kiralama", "Açılışa özel fırsatlar", "Yıldız Oto Kiralama"], ["Yolculuğuna Başla", "Mükemmel araçla her yere git", "Yıldız Oto Kiralama"], ["Güvenilir Oto Galeri", "Kaliteli araçlar, uygun fiyat", "Yıldız Oto Galeri"], ["Kiralık Araç", "Hayalindeki araç bugün seninle", "Yıldız Oto Kiralama"], ["Hızlı Satış", "Aracını kolayca sat, hemen al", "Yıldız Oto Galeri"], ["MOBİLYA", "Koltuk, kanepe ve daha fazlası", "Yıldız Mobilya"], ["Sadelik, Zarafetle Buluşuyor", "Işık dolu, huzurlu yaşam alanları", "Yıldız Mobilya"], ["Modern Mobilya", "İç mimari ve ev tasarımı", "Yıldız Mobilya"], ["Minimalist Mobilya", "Evine konfor kat", "Yıldız Mobilya"], ["Modern", "Yeni tasarım mobilyalar evinde", "Yıldız Mobilya"], ["Minimalist Koltuk", "Yeni sezon koleksiyonu", "Yıldız Mobilya"], ["Modern Mobilya", "Yaz sezonu indirimi", "Yıldız Mobilya"], ["Mobilya", "Yeni koleksiyon", "Yıldız Mobilya"], ["Minimalist Mobilya", "Modern tasarımlı koleksiyon", "Yıldız Mobilya"], ["Sağlığınız Bizim İçin Önemli", "Alanında uzman doktorlarımız yanınızda", "Yıldız Sağlık Merkezi"], ["Kalbinizi Güvende Tutun", "Kalp sağlığı için bizi arayın", "Yıldız Sağlık Merkezi"], ["Sağlığınız Önceliğimiz", "Size özel sağlık hizmeti", "Yıldız Sağlık Merkezi"], ["Sağlığınız Önemli", "En iyi doktor, en iyi hizmet", "Yıldız Sağlık Merkezi"], ["Sağlık Kontrol Listesi", "Küçük alışkanlıklar, büyük fark", "Yıldız Sağlık Merkezi"], ["Sağlığınız Önceliğimiz", "Randevu için bizi arayın", "Yıldız Sağlık Merkezi"], ["Fizik Tedavi ve Rehabilitasyon", "Hareket özgürlüğüne kavuş", "Yıldız Sağlık Merkezi"], ["Çocuk Sağlığı", "Sağlıklı büyümeleri için yanındayız", "Yıldız Sağlık Merkezi"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Elif & Can", "Mutlu günümüzde yanımızda olun", "Yıldız Düğün Organizasyon"], ["Kayıtlar Başladı", "Yeni dönem heyecanı", "Yıldız Koleji"], ["Ders Zili Çaldı", "Tüm öğrencilere başarılar", "Yıldız Koleji"], ["Tanıtım Günleri", "20-25 Haziran 2026", "Yıldız Özel Okulları"], ["Eğitim hayatı değiştirir", "Geleceğin kapısı bilgidir", "Yıldız Eğitim"], ["Yeni Dönem Başlıyor", "Hedefine bir adım daha yakın", "Yıldız Kursu"], ["Okul Kayıtları Başladı", "Son kayıt: 10 Eylül", "Yıldız Koleji"], ["Mezuniyet Coşkusu", "Başarıların daim olsun", "Yıldız Hazırlık Kursu"], ["Eğitmenimizle Tanışın", "Modern eğitim, birebir ilgi", "Yıldız Dil Okulu"], ["Ücretsiz Eğitim Semineri", "Cumartesi 14:00 · Kayıt zorunlu", "Yıldız Akademi"], ["Bilgi Güçtür", "Hayallerine bir adım daha", "Yıldız Kurs Merkezi"], ["Satılık Villa", "Müstakil · Bahçeli · Güvenlikli", "Yıldız Gayrimenkul"], ["Kiralık Daire", "Merkezi konumda", "Yıldız Gayrimenkul"], ["Kiralık 2+1", "85 m² daire · Güvenlikli site", "Yıldız Emlak"], ["Ev Sahibi Olmanın Tam Zamanı", "Size en uygun evi birlikte bulalım", "Yıldız Emlak"], ["Ücretsiz Değerleme Hizmeti", "Evinizin değerini ücretsiz öğrenin", "Yıldız Gayrimenkul"], ["Yeni Bir Yaşam", "2+1, 3+1, 4+1 seçenekleriyle", "Yıldız İnşaat & Emlak"], ["2+1 Lüx Daire", "Site içerisinde kiralık", "Yıldız Emlak"], ["Hayalinizdeki Ev", "Sizi bekliyor", "Yıldız Gayrimenkul"], ["Emlakta Güvence", "Güvenilir danışmanlık", "Yıldız Gayrimenkul"], ["Hayallerinize Bir Adım Atın", "Detaylı bilgi ve randevu için arayın", "Yıldız Emlak"], ["Mimarlık Stüdyosu", "Proje · Uygulama · Danışmanlık", "Yıldız Mimarlık"], ["Yeni Bir Ev, Yeni Bir Başlangıç", "Konutlarımız teslime hazır", "Yıldız İnşaat"], ["Şimdi Sizin", "%10 peşinat, 60 ay taksit", "Yıldız İnşaat"], ["Personel Aranıyor", "Devam eden projemiz için", "Yıldız İnşaat"], ["İnşaat Hizmetleri", "Konut · Ticari · Endüstriyel", "Yıldız İnşaat"], ["Kuruluş 1975", "Güvenle yükselen yapılar", "Yıldız İnşaat"], ["Sağlam Temel, Güçlü Gelecek", "Temelden teslime yanınızdayız", "Yıldız İnşaat"], ["Profesyonel İnşaat", "Hizmetinizdeyiz", "Yıldız İnşaat"], ["Vizyonunuzu Birlikte İnşa Edelim", "Konut · Ofis · Ticari yapılar", "Yıldız İnşaat"], ["Hizmetlerimiz", "Anahtar teslim yapı çözümleri", "Yıldız Yapı"], ["Gym Fitness", "Sınırlı süre %30 indirim", "Yıldız Spor Salonu"], ["Güçlü Ol", "Fitness · Ağırlık · Kondisyon", "Yıldız Fitness"], ["Bedenini Şekillendir", "Fitness Gym", "Yıldız Fitness"], ["Yüzme Kursu", "Yaz kayıtları başladı", "Yıldız Spor Okulu"], ["%50 İndirim", "Yeni üyelere özel", "Yıldız Fitness"], ["Fitness Club", "Hep formda kal", "Yıldız Club"], ["Tenis Kursu", "Her seviyeye uygun", "Yıldız Tenis Kulübü"], ["Odaklan. Özgürleş.", "Vücudun, zihnin inandığını başarır", "Yıldız Spor"], ["Bugün Başla", "Yoga · Pilates · Esneme", "Yıldız Stüdyo"], ["Hayatına Uyan Spor", "İlk ay %30 indirim", "Yıldız Spor Merkezi"], ["MODA", "Yeni sezon koleksiyonu", "Yıldız Butik"], ["Çok Satanlar", "%50'ye varan indirim", "Yıldız Butik"], ["Yakında", "Yeni koleksiyon geliyor", "Yıldız Butik"], ["Yeni Koleksiyon", "Haftanın stili", "Yıldız Butik"], ["%75 İndirim", "Moda indirim günü", "Yıldız Butik"], ["Yeni Sezon", "Stil seni anlatır", "Yıldız Giyim"], ["Takım Elbise", "Yeni koleksiyon", "Yıldız Giyim"], ["%50 İndirim", "Erkek koleksiyonunda", "Yıldız Giyim"], ["Lookbook", "Sezonun en şık kombinleri", "Yıldız Butik"], ["Premium Koleksiyon", "Özel dikim, kusursuz duruş", "Yıldız Terzi"], ["El Emeği, Göz Nuru", "Atölyemizden size özel dikim", "Yıldız Terzi"], ["Kaliteli Üretim", "Toptan ve fason imalat", "Yıldız Tekstil"], ["Yeni Butik Açıldı", "Sizi mağazamızda bekliyoruz", "Yıldız Butik"], ["Defile Gecesi", "Yeni sezon koleksiyonu", "Yıldız Moda"], ["Kumaşın En İyisi", "Geniş çeşit, uygun fiyat", "Yıldız Kumaş"], ["Ölçüye Özel Dikim", "Takım elbisede usta işi", "Yıldız Terzi"], ["MODA", "Yeni sezon koleksiyonu", "Yıldız Butik"], ["Çok Satanlar", "%50'ye varan indirim", "Yıldız Butik"], ["Yakında", "Yeni koleksiyon geliyor", "Yıldız Butik"], ["Yeni Koleksiyon", "Haftanın stili", "Yıldız Butik"], ["%75 İndirim", "Moda indirim günü", "Yıldız Butik"], ["Yeni Sezon", "Stil seni anlatır", "Yıldız Giyim"], ["Takım Elbise", "Yeni koleksiyon", "Yıldız Giyim"], ["%50 İndirim", "Kadın koleksiyonunda", "Yıldız Giyim"], ["Lookbook", "Sezonun en şık kombinleri", "Yıldız Butik"], ["Premium Koleksiyon", "Özel dikim, kusursuz duruş", "Yıldız Terzi"], ["Öğretmenler Gününüz Kutlu Olsun", "Her Daim Sevgi ve Saygıyla", "Yıldız Koleji"], ["Öğretmenler Gününüz Kutlu Olsun", "Emeğiniz için teşekkür ederiz", "Yıldız Koleji"], ["Öğretmenler Gününüz Kutlu Olsun", "Her Daim Sevgi ve Saygıyla", "Yıldız Koleji"], ["Tıp Bayramı Kutlu Olsun", "Şifa için çalışan tüm hekimlerimize teşekkürler", "Yıldız Klinik"], ["Hemşireler Haftası Kutlu Olsun", "Yaralı iyileştiren eller, kalpleri de sarar", "Yıldız Hastanesi"], ["Hemşireler Günü Kutlu Olsun", "12 Mayıs · Şefkatiniz için teşekkürler", "Yıldız Hastanesi"], ["Eczacılar Günü Kutlu Olsun", "Sağlık sisteminin temel yapı taşlarına", "Yıldız Eczanesi"], ["Lösemili Çocuklar Haftası", "Umut olalım, birlikte güçlüyüz", "Yıldız Vakfı"], ["Ebeler Haftası Kutlu Olsun", "Hayatın ilk anında yanımızdaki eller", "Yıldız Hastanesi"], ["1 Mayıs Emek ve Dayanışma Günü Kutlu Olsun", "Emeğin ve alın terinin bayramı kutlu olsun", "Yıldız İnşaat"], ["Emeğe saygı, alın terine selam", "1 Mayıs Emek ve Dayanışma Günü kutlu olsun", "Yıldız İnşaat"], ["Mühendisler Günü Kutlu Olsun", "Geleceği tasarlayan ellere teşekkürler", "Yıldız Mühendislik"], ["8 Mart Dünya Kadınlar Günü Kutlu Olsun", "Güçlü kadınlar, güçlü yarınlar", "Yıldız Butik"], ["Anneler Günü Kutlu Olsun", "Sevgiyle, şefkatle, hep yanımızdasın", "Yıldız Çiçek"], ["Babalar Günü Kutlu Olsun", "Bizim kahramanımız, ilk öğretmenimiz", "Yıldız Hediye"], ["Cumhuriyet Bayramımız", "29 Ekim 1923 · Ne mutlu Türk’üm diyene", "Yıldız Firma"], ["Ulusal Egemenlik ve Çocuk Bayramımız Kutlu Olsun", "Geleceğimiz çocuklarımıza armağan olsun", "Yıldız Koleji"], ["Atatürk’ü Anma, Gençlik ve Spor Bayramı", "Genç kalpler, büyük hayaller", "Yıldız Spor"], ["Zafer Bayramı", "Şanlı zaferin gururu ve onuru hepimizin", "Yıldız Firma"], ["Atatürk’ü Saygıyla Anıyoruz", "10 Kasım · Saygı, minnet ve özlemle", "Yıldız Firma"], ["Yeni Yılınız Kutlu Olsun", "Sağlık, huzur ve mutlulukla dolu bir yıl dileriz", "Yıldız Firma"], ["Ramazan Bayramımız Kutlu Olsun", "Sevdiklerinizle huzurlu bir bayram dileriz", "Yıldız Firma"], ["Kurban Bayramımız Kutlu Olsun", "Sevdiklerinizle sağlıklı ve huzurlu bir bayram dileriz", "Yıldız Firma"], ["Miraç Kandilimiz Mübarek Olsun", "Dualarınız kabul olsun", "Yıldız Firma"], ["Regaip Kandilimiz Mübarek Olsun", "Dualarınız kabul olsun", "Yıldız Firma"], ["Mevlid Kandilimiz Mübarek Olsun", "Rahmet ve bereket dolu bir gece dileriz", "Yıldız Firma"], ["Kadir Gecemiz Mübarek Olsun", "Dualarınız kabul olsun", "Yıldız Firma"], ["Çanakkale Zaferimiz", "Büyük bir saygı ve minnetle", "Yıldız Firma"], ["Yeni Yılınız Kutlu Olsun", "Sevdiklerinizle sağlık, mutluluk ve huzur dolu bir yıl dileriz", "Yıldız Firma"],["Anneler Gününüz", "Kutlu Olsun", "Firma Adı"],["Anneler Gününüz", "Kutlu Olsun", "Firma Adı"],["Çanakkale Zaferimiz", "‘Büyük Bir Saygı ve Minnetle’", "Firma Adı"],["Babalar Günü", "Bizi hayata hazırlayan, hep yanımızda olan babalarımızın", "Firma Adı"],["Ulusal Egemenlik ve Çocuk Bayramı", "Kutlu Olsun!", "Firma Adı"],["Ehliyet mi?", "Tüm ehliyet sınıfları ile birlikte belgelendirme hizmeti de verilmektedir. Ödeme kolaylıklarından yararlanın!", "Firma Adı"],["Ehliyet Zamanı", "Yaz başlıyor! Şimdi ehliyet zamanı! Geç kalma, sen de ehliyet sahibi ol! Kayıtlarımız devam ediyor!", "Firma Adı"],["Sorumlu Emlak Danışmanı", "Profesyonel bir eğitim için yola çıkın!", "Firma Adı"],["Uzmanlığımızla Tanışın!", "Profesyonel bir tercih, gelecek için atılan bir adımdır! Kariyerinize yön verin..", "Firma Adı"],["Avcılık Kursu", "Başvuru için bizimle iletişime geçebilirsiniz.", "Firma Adı"],["Avcılık Kursu", "Başvuru için bizimle iletişime geçebilirsiniz.", "Firma Adı"],["B Sınıfı Ehliyetler", "Yaza ehliyetle gir, özgürce seyahat et!", "Firma Adı"],["Başarıyı Eğitimle Yakala", "Erken kayıt fırsatını kaçırmayın!", "Firma Adı"],["Sektörüne özel yazılım paketleri.", "Web sitesi · Rezervasyon sistemi · Yönetim paneli · Otomasyon", "Firma Adı"],["Dünya Kadınlar Günü", "Kutlu Olsun", "Firma Adı"]];
  const STAR=n=>{ const p=[]; for(let k=0;k<n*2;k++){ const a=-Math.PI/2+k*Math.PI/n, r=k%2?.42:.5; p.push([.5+r*Math.cos(a),.5+r*Math.sin(a)]); } return p; };
  const EFK=[['','Orijinal'],['bw','Siyah-beyaz'],['sepya','Sepya'],['soluk','Soluk'],['canli','Canlı'],['karanlik','Karanlık'],['sicak','Sıcak'],['soguk','Soğuk'],['glow','Soft ışık'],['bulanik','Bulanık']];
  const FXC=new WeakMap();
  function fxSrc(im,ef){
    if(!ef||!im) return im; let m=FXC.get(im); if(!m){ m={}; FXC.set(im,m); } if(m[ef]) return m[ef];
    try{
      const sc=Math.min(1,1400/Math.max(im.width,im.height)), w=Math.max(2,Math.round(im.width*sc)), h=Math.max(2,Math.round(im.height*sc));
      const cv=document.createElement('canvas'); cv.width=w; cv.height=h; const x=cv.getContext('2d'); x.drawImage(im,0,0,w,h);
      const blur=(src,div)=>{ const a=document.createElement('canvas'); a.width=Math.max(2,Math.round(w/div)); a.height=Math.max(2,Math.round(h/div)); const ax=a.getContext('2d'); ax.imageSmoothingQuality='high'; ax.drawImage(src,0,0,a.width,a.height); const b=document.createElement('canvas'); b.width=w; b.height=h; const bx=b.getContext('2d'); bx.imageSmoothingQuality='high'; bx.drawImage(a,0,0,w,h); return b; };
      if(ef==='bulanik'){ x.drawImage(blur(blur(cv,5),9),0,0); }
      else if(ef==='glow'){ const b=blur(blur(cv,4),8); x.globalCompositeOperation='screen'; x.globalAlpha=.6; x.drawImage(b,0,0); x.globalAlpha=1; x.globalCompositeOperation='source-over'; x.fillStyle='rgba(255,246,235,.10)'; x.fillRect(0,0,w,h); }
      else{
        const d=x.getImageData(0,0,w,h), p=d.data, cl=v=>v<0?0:v>255?255:v;
        for(let k=0;k<p.length;k+=4){ let r=p[k],g=p[k+1],b=p[k+2]; const l=.299*r+.587*g+.114*b;
          if(ef==='bw'){ const v=cl((l-128)*1.12+128); r=g=b=v; }
          else if(ef==='sepya'){ const v=cl((l-128)*1.05+128); r=cl(v*1.07+14); g=cl(v*.92+6); b=cl(v*.72); }
          else if(ef==='soluk'){ r=l+(r-l)*.6; g=l+(g-l)*.6; b=l+(b-l)*.6; r=cl((r-128)*.8+128+26); g=cl((g-128)*.8+128+26); b=cl((b-128)*.8+128+30); }
          else if(ef==='canli'){ r=cl((l+(r-l)*1.45-128)*1.08+128); g=cl((l+(g-l)*1.45-128)*1.08+128); b=cl((l+(b-l)*1.45-128)*1.08+128); }
          else if(ef==='karanlik'){ r=cl((r-110)*1.15+110-30); g=cl((g-110)*1.15+110-30); b=cl((b-110)*1.15+110-30); }
          else if(ef==='sicak'){ r=cl(r*1.08+10); g=cl(g*1.01+2); b=cl(b*.88); }
          else if(ef==='soguk'){ r=cl(r*.9); g=cl(g*1.0+2); b=cl(b*1.1+10); }
          p[k]=r; p[k+1]=g; p[k+2]=b; }
        x.putImageData(d,0,0);
      }
      m[ef]=cv; return cv;
    }catch(_){ return im; }
  }
  function sosBuild(k,Th,F,fl){
    const W=F.w,H=F.h,it=[],u=Math.sqrt(W*H/1458000),R=H/W,tall=R>1.5,wide=R<.85,ST='sablon/stok/',O=SORN[k]||SORN[0];
    const m=Math.round(Math.max(Math.min(W,H)*.065,36)), tS=tall?Math.round(H*.07):0, bS=tall?Math.round(H*.07):0, bH=Math.round(130*u), n=v=>Math.round(v*u);
    const hd=fl.baslik||O[0], sb=fl.alt||O[1], fm=fl.firma||O[2], tl=fl.iletisim||'0 (555) 000 00 00', t1=tl.split('\n')[0];
    const mw=(t,s,wt,ls,fo)=>{ setF(scratch,wt,s,ls,fo); return scratch.measureText(t).width; };
    const sl=(x,y,w,h,img,o)=>{ const s=mk(Object.assign({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#9AA3A3',radius:0,img:null,demo:ST+img+'.jpg',fx:.5,fy:.5},o||{})); it.push(s); return s; };
    const full=(img,o)=>sl(0,0,W,H,img,o);
    const gr=(x,y,w,h,dir,c,a0,a1)=>it.push(mk({t:'shape',kind:'grad',x:x+w/2,y:y+h/2,w,h,color:c,dir,a0,a1,alpha:1}));
    const Fr=(x,y,w,h,c,lw,a)=>it.push(mk({t:'shape',kind:'frame',x:x+w/2,y:y+h/2,w,h,color:c,lw,alpha:a==null?1:a}));
    const rc=(x,y,w,h,c,o)=>it.push(Rc(x,y,w,h,c,o)), ci=(cx,cy,d,c,o)=>it.push(Ci(cx,cy,d,c,o));
    const tx=(role,text,x,y,size,col,o)=>{ const t=T(role,text,x,y,Math.round(size),col,o); it.push(t); return t; };
    const hx=(x0,ya,an,w,mh,col,al,max,o)=>{ o=o||{}; const wt=o.weight||800, tt=o.up?hd.toLocaleUpperCase('tr-TR'):hd; let s=Math.round(max); for(;s>n(30);s-=4){ const L=wrap(scratch,tt,w,s,wt,o.ls||0,o.font); if(L.length*s*1.15<=mh&&L.every(l=>scratch.measureText(l).width<=w+1)) break; } const L=wrap(scratch,tt,w,s,wt,o.ls||0,o.font), h=L.length*s*1.15, y=an==='b'?ya-h/2:an==='t'?ya+h/2:ya; tx('baslik',hd,x0+w/2,y,s,col,Object.assign({align:al,w},o)); return {h,s,y,top:y-h/2,bot:y+h/2}; };
    const lab=(x0,y,w,al,col,o)=>tx('alt',sb,x0+w/2,y,n(32),col,Object.assign({align:al,w,weight:600,ls:6,up:true},o||{}));
    const ctRow=(cy,cc,fg,ac,lab)=>{ const cw=(W-2*m)/3, d=n(104); [['Ara',t1],['Web','www.firma.com'],['Adres','Ankara']].forEach((c0,i)=>{ const x=m+i*cw+cw/2; ci(x,cy,d,cc); tx('dekor',c0[0],x,cy,n(24),ac,{w:d-n(16),weight:800}); tx('dekor',c0[1],x,cy+d/2+n(34),n(26),fg,{w:cw-n(8),weight:600}); }); };
    const info=(y,h,fg,fill,o)=>{ o=o||{}; const x0=o.x0||0, ww=o.w||W; if(fill) rc(x0,y,ww,h,fill,{alpha:o.a==null?.6:o.a}); const lw=Math.min(ww*.22,n(190)), pad=Math.max(m*.8,n(40)); it.push(mk({t:'logo',x:x0+pad+lw/2,y:y+h/2,w:lw})); const rw=ww-2*pad-lw-n(20); const fs=o.fs||1; tx('firma',fm,x0+ww-pad-rw/2,y+h/2-n(20*fs),n(32*fs),fg,{align:'right',w:rw,weight:800}); tx('tel',t1,x0+ww-pad-rw/2,y+h/2+n(24*fs),n(28*fs),fg,{align:'right',w:rw,weight:600}); };
    const mid=(y,fg)=>{ tx('firma',fm,W/2,y,n(32),fg,{w:W-2*m,weight:800}); tx('tel',t1,W/2,y+n(44),n(28),fg,{w:W-2*m,weight:600}); };
    const bt=H-bS-bH;
    const ck=(cx,cy,d,col,fg)=>it.push(mk({t:'shape',kind:'ikon',role:'ki',k:30,x:cx,y:cy,w:d,h:d,color:col,fg:fg,ic:'check',plain:false,alpha:1}));
    const lst=(items,x,y,w,fs,col,gap,ac)=>{ items.forEach((c,i)=>{ const yy=y+i*gap; ck(x+fs*.65,yy,fs*1.3,ac,'#FFFFFF'); tx('dekor',c,x+fs*1.6+(w-fs*1.6)/2,yy,fs,col,{align:'left',w:w-fs*1.6,weight:600}); }); };
    /* V94: önemli gün ve hafta şablonları (k>=140) */
    const starP=(()=>{ const P=[]; for(let i=0;i<10;i++){ const a=(-90+i*36)*Math.PI/180, r=i%2?.19:.5; P.push([.5+r*Math.cos(a),.5+r*Math.sin(a)]); } return P; })();
    const ozBuild=c=>{
      const f=c.font||'Playfair Display', fg=c.fg||'#FFFFFF', c1=c.c1, c2=c.c2, bar=n(130), ow=c.w||700, ib=c.ib||c1;
      const chip=(x,y,w,al)=>{ if(!c.d) return 0; const fs=n(30), cw=Math.min(w,mw(c.d,fs,800,4,'Montserrat')+n(76)), x0=al==='center'?x+(w-cw)/2:x; rc(x0,y,cw,n(66),c2,{radius:999}); tx('dekor',c.d,x0+cw/2,y+n(33),fs,c.dt||c1,{w:cw,weight:800,ls:4}); return cw; };
      const sub=(x0,y,w,al,col,s)=>tx('alt',sb,x0+w/2,y,s||n(34),col,{align:al,w,weight:500});
      const flag=(cx,cy,d,col)=>{ ci(cx,cy,d,'#FFFFFF'); ci(cx+d*.13,cy,d*.8,col); const sd=d*.36; it.push(mk({t:'shape',kind:'poly',x:cx+d*.62,y:cy,w:sd,h:sd,color:'#FFFFFF',pts:starP,alpha:1,fx:false})); };
      const a=c.a;
      if(a==='ust'){
        if(!wide){ const ph=Math.round(bt*.58); sl(0,0,W,ph,c.img,{fy:c.fy||.35}); rc(0,ph,W,bt-ph,c1); rc(0,ph,W,n(10),c2); chip(m,ph-n(33),W-2*m,'left'); const w0=W-2*m, r=hx(m,ph+n(70),'t',w0,bt-ph-n(230),fg,'left',n(150),{font:f,weight:ow}); sub(m,r.bot+n(34),w0,'left',c.sc||fg); info(bt,H-bt,'#FFFFFF',ib,{a:1}); }
        else{ const pw=Math.round(W*.48); sl(0,0,pw,H-bar,c.img,{fy:c.fy||.35}); rc(pw,0,W-pw,H-bar,c1); rc(pw,0,n(10),H-bar,c2); const x0=pw+n(50), w0=W-x0-m; chip(x0,H*.12,w0,'left'); const r=hx(x0,H*.28,'t',w0,H*.38,fg,'left',n(120),{font:f,weight:ow}); sub(x0,r.bot+n(32),w0,'left',c.sc||fg,n(30)); info(H-bar,bar,'#FFFFFF',ib,{a:1}); }
      } else if(a==='tam'){
        if(!wide){ full(c.img,{fy:c.fy||.4}); gr(0,H*.3,W,H*.7,'down','#000000',0,.9); gr(0,0,W,H*.22,'down','#000000',.45,0); chip(m,m+tS+n(14),W-2*m,'left'); const w0=W-2*m, r=hx(m,bt-n(110),'b',w0,H*.3,fg,'left',n(140),{font:f,weight:ow}); rc(m,r.top-n(26),n(110),n(7),c2); sub(m,bt-n(60),w0,'left',c.sc||fg,n(32)); info(bt,H-bt,'#FFFFFF','#000000',{a:.6}); }
        else{ rc(0,0,W,H,c1); const pw=Math.round(W*.5); sl(W-pw,0,pw,H-bar,c.img,{fy:c.fy||.4}); rc(W-pw-n(10),0,n(10),H-bar,c2); const w0=W-pw-m-n(40); chip(m,H*.12,w0,'left'); const r=hx(m,H*.28,'t',w0,H*.4,fg,'left',n(110),{font:f,weight:ow}); sub(m,r.bot+n(32),w0,'left',c.sc||fg,n(28)); info(H-bar,bar,'#FFFFFF',ib,{a:1}); }
      } else if(a==='yan'){
        rc(0,0,W,H,c1);
        if(!wide){ const w0=W-2*m; chip(m,m+tS+n(14),w0,'left'); const r=hx(m,m+tS+n(120),'t',w0,H*.2,fg,'left',n(120),{font:f,weight:ow}); sub(m,r.bot+n(32),w0,'left',c.sc||fg,n(32)); const py=r.bot+n(100), ph=bt-py-n(30), pw=Math.min(W-2*m,ph*.78); sl((W-pw)/2,py,pw,ph,c.img,{fy:c.fy||.35,radius:n(34)}); info(bt,H-bt,'#FFFFFF',ib,{a:1}); }
        else{ const pw=W*.3, px=W*.62, ph=H-bar-2*m; sl(px,m,pw,ph,c.img,{fy:c.fy||.35,radius:n(34)}); const x0=m+n(10), w0=W*.5; chip(x0,H*.14,w0,'left'); const r=hx(x0,H*.28,'t',w0,H*.36,fg,'left',n(110),{font:f,weight:ow}); sub(x0,r.bot+n(32),w0,'left',c.sc||fg,n(28)); info(H-bar,bar,'#FFFFFF',ib,{a:1}); }
      } else if(a==='tipo'){
        rc(0,0,W,H,c1); const g=c.gh||c1;
        if(c.big) tx('dekor',c.big,W/2,wide?H*.45:H*.3,wide?n(520):Math.min(W*.95/Math.max(1,c.big.length*.62),H*.5),g,{weight:800,font:'Oswald',w:W});
        ci(W*.92,H*.08,Math.max(W,H)*.45,c2,{alpha:.12}); ci(W*.05,wide?H*.7:H*.62,Math.max(W,H)*.3,c2,{alpha:.1});
        Fr(n(34),n(34),W-n(68),H-n(68),c2,n(3),.7);
        if(c.img&&!wide){ const w0=W-2*m; const r=hx(m,H*.075,'t',w0,H*.26,fg,'center',n(150),{font:f,weight:ow}); sub(m,r.bot+n(30),w0,'center',c.sc||fg,n(36)); const p0=Math.max(r.bot+n(130),H*.43); sl(n(46),p0,W-n(92),bt-n(14)-p0,c.img,{fy:c.fy||.2,radius:n(18)}); info(bt,H-bt,'#FFFFFF',ib,{a:1,x0:n(34),w:W-n(68)}); }
        else if(c.img&&wide){ const pw=Math.round(W*.42); sl(n(46),n(46),pw,H-bar-n(92),c.img,{fy:c.fy||.2,radius:n(18)}); const x0=n(46)+pw+n(50), w0=W-x0-n(70); const r=hx(x0,H*.2,'t',w0,H*.4,fg,'center',n(110),{font:f,weight:ow}); sub(x0,r.bot+n(34),w0,'center',c.sc||fg,n(30)); info(H-bar-n(34),bar,'#FFFFFF',ib,{a:1,x0:n(34),w:W-n(68)}); }
        else if(!wide){ const w0=W-2*m; chip(m,H*.22,w0,'center'); const r=hx(m,H*.335,'t',w0,H*.34,fg,'center',n(150),{font:f,weight:ow}); sub(m,r.bot+n(44),w0,'center',c.sc||fg,n(36)); rc(W/2-n(60),r.bot+n(100)+n(60),n(120),n(5),c2); info(bt,H-bt,'#FFFFFF',ib,{a:1,x0:n(34),w:W-n(68)}); }
        else{ const w0=W*.7, x0=(W-w0)/2; chip(x0,H*.2,w0,'center'); const r=hx(x0,H*.34,'t',w0,H*.34,fg,'center',n(100),{font:f,weight:ow}); sub(x0,r.bot+n(34),w0,'center',c.sc||fg,n(30)); info(H-bar-n(34),bar,'#FFFFFF',ib,{a:1,x0:n(34),w:W-n(68)}); }
      } else if(a==='bayrak'){
        const RD='#E30A17';
        if(c.img && !wide){ const ph=Math.round(bt*.5); sl(0,0,W,ph,c.img,{fy:c.fy||.4}); rc(0,ph,W,bt-ph,RD); const w0=W-2*m; chip(m,ph-n(33),w0,'left'); const r=hx(m,ph+n(70),'t',w0,bt-ph-n(230),'#FFFFFF','left',n(120),{font:f,weight:ow}); sub(m,r.bot+n(30),w0*.75,'left','#FFE3E3',n(32)); info(bt,H-bt,'#FFFFFF','#8E0710',{a:1}); }
        else if(c.img && wide){ const pw=Math.round(W*.48); sl(0,0,pw,H-bar,c.img,{fy:c.fy||.4}); rc(pw,0,W-pw,H-bar,RD); const x0=pw+n(50), w0=W-x0-m; chip(x0,H*.12,w0,'left'); const r=hx(x0,H*.28,'t',w0,H*.38,'#FFFFFF','left',n(100),{font:f,weight:ow}); sub(x0,r.bot+n(30),w0,'left','#FFE3E3',n(28)); info(H-bar,bar,'#FFFFFF','#8E0710',{a:1}); }
        else if(!wide){ rc(0,0,W,H,RD); const fd=Math.min(W*.58,H*.3), fcy=H*.06+fd*.62; flag(W*.5,fcy,fd,RD); const w0=W-2*m, cy2=fcy+fd/2+n(70); chip(m,cy2,w0,'center'); const r=hx(m,cy2+n(110),'t',w0,bt-cy2-n(260),'#FFFFFF','center',n(120),{font:f,weight:ow}); sub(m,r.bot+n(36),w0,'center','#FFE3E3',n(34)); info(bt,H-bt,'#FFFFFF','#8E0710',{a:1}); }
        else{ rc(0,0,W,H,RD); flag(W*.24,(H-bar)*.5,n(420),RD); const x0=W*.46, w0=W-x0-m; chip(x0,H*.14,w0,'left'); const r=hx(x0,H*.28,'t',w0,H*.4,'#FFFFFF','left',n(100),{font:f,weight:ow}); sub(x0,r.bot+n(32),w0,'left','#FFE3E3',n(28)); info(H-bar,bar,'#FFFFFF','#8E0710',{a:1}); }
      } else if(a==='bayrak3'){
        const RB=c.c1||'#B30D18', GD='#E8C879', NC=c.numc||'#E63329', AC=c.ayc||'#FFFFFF', big=c.big||'19', ay=c.ay||'MAYIS', ayS=Math.min(1,4.4/ay.length);
        if(!wide){
          const RBu=RB.toUpperCase().replace('#',''), bk=!c.dark&&c.img==='at-1'&&['B30D18','8E0710','3A3A3E'].indexOf(RBu)>=0;
          full(bk?'at-1k-'+RBu:c.img,{fy:c.fy||.35}); if(!c.dark&&!bk) gr(0,0,W,H*.55,'down',RB,.78,0); gr(0,H*.42,W,H*.58,'down','#000000',0,.96); gr(0,H*.5,W,H*.26,'down','#000000',0,.6); if(c.dark) gr(0,0,W,H*.16,'down','#000000',.7,0);
          const S=Math.min(H*.15,W*.82/(big.length*.62+ay.length*.30+.14)), M=S*.42, nw=big.length*.62*S, mw=ay.length*.30*S, gp=S*.14, x0=(W-(nw+gp+mw))/2, yc=H*.665;
          tx('dekor',big,x0+nw/2,yc,S,NC,{weight:700,font:'Playfair Display',w:nw*1.5});
          tx('dekor',ay,x0+nw+gp+mw/2,yc+.35*(S-M),M,AC,{weight:700,font:'Playfair Display',w:mw*1.5,ls:4});
          const w0=W-2*m; const r=hx(m,H*.765,'t',w0,H*.1,'#FFFFFF','center',n(56),{font:'Montserrat',weight:700,up:1,ls:2});
          tx('alt',c.scr||'Kutlu Olsun',W/2,r.bot+n(32),n(60),GD,{font:'Great Vibes',weight:400,w:w0});
          info(bt,H-bt,'#FFFFFF','#000000',{a:.55});
        } else {
          rc(0,0,W,H,'#0B0B0C'); const pw=Math.round(W*.46); sl(0,0,pw,H-bar,c.img,{fy:c.fy||.35}); gr(0,0,pw,H-bar,'right','#0B0B0C',0,1);
          const x0=pw+n(30), w0=W-x0-m; tx('dekor',big+' '+ay,x0+w0/2,H*.22,n(150)*Math.min(1,9/(big.length+ay.length+1)),NC,{weight:700,font:'Playfair Display',w:w0});
          const r=hx(x0,H*.36,'t',w0,H*.3,'#FFFFFF','center',n(60),{font:'Montserrat',weight:700,up:1,ls:2});
          tx('alt',c.scr||'Kutlu Olsun',x0+w0/2,r.bot+n(70),n(80),GD,{font:'Great Vibes',weight:400,w:w0});
          info(H-bar,bar,'#FFFFFF','#000000',{a:.55});
        }
      } else if(a==='dini'){
        const FG=c.fg||'#FFF4D6', SC=c.sc||FG, gd=c2, bg=c1, mo=c.m, sil=c.sil||'#000000';
        rc(0,0,W,H,bg);
        const cx=wide?W*.26:W/2, cy=wide?(H-bar)*.5:(mo==='asma'?H*.33:H*.29), d=wide?Math.min(W*.4,(H-bar)*.62):Math.min(W*.56,H*.3);
        const cres=(x,y,dd,col,b2)=>{ ci(x,y,dd,col); ci(x+dd*.17,y-dd*.05,dd*.88,b2); it.push(Po(x+dd*.27,y-dd*.1,dd*.2,dd*.2,STAR(5),col)); };
        const ring=(x,y,dd,lw)=>{ ci(x,y,dd,gd,{alpha:.28}); ci(x,y,dd-lw*2,bg); };
        const zoneH=wide?H-bar:bt;
        const sta=L=>L.forEach(q=>it.push(Po(W*q[0],zoneH*q[1],n(q[2]),n(q[2]),STAR(5),gd,{alpha:q[3]||.85})));
        const SL=wide?[[.05,.1,22],[.4,.08,18,.6],[.1,.55,16,.6],[.42,.7,24],[.3,.9,16,.5]]:[[.09,.07,26],[.88,.1,20,.7],[.2,.2,16,.6],[.82,.27,28],[.5,.05,18,.6],[.1,.37,20,.7],[.92,.4,16,.6]];
        if(mo==='asma'){
          const span=wide?W*.5:W; for(let j=0;j<9;j++){ const x=span*(j+.5)/9, len=n(60+((j*37)%5)*34+(j%2?60:0)); rc(x-n(1.5),0,n(3),len,gd); it.push(Po(x,len+n(34),n(40),n(64),POLY.eskenar,gd)); ci(x,len+n(34),n(14),bg); }
          cres(cx,cy,d*1.15,'#F2D58A',bg); sta(SL.slice(2,5));
        } else if(mo==='cami'){
          ci(cx,cy,d*1.1,gd); const gy=cy+d*.5, bw=d*.46, bh=d*.2, dd=bw*.95; it.push(Po(cx+d*.62,cy-d*.5,n(34),n(34),STAR(5),gd));
          rc(cx-d*.62,gy-bh*.35,d*1.24,bh*.35,sil); rc(cx-bw/2,gy-bh,bw,bh,sil); ci(cx,gy-bh,dd,sil); it.push(Po(cx,gy-bh-dd/2-n(18),n(16),n(52),[[.5,0],[1,1],[0,1]],sil));
          [-1,1].forEach(sg=>{ const mx=cx+sg*(bw/2+d*.16), mw=d*.05, mh=d*.5; rc(mx-mw/2,gy-mh,mw,mh,sil); rc(mx-mw,gy-mh*.62,mw*2,n(8),sil); it.push(Po(mx,gy-mh-n(26),mw*1.5,n(56),[[.5,0],[1,1],[0,1]],sil)); ci(cx+sg*(bw/2+d*.02),gy-bh*.35,bw*.38,sil); });
          rc(wide?cx-d*.7:m,gy+n(14),wide?d*1.4:W-2*m,n(3),gd,{alpha:.7}); sta(SL);
        } else if(mo==='gece'){
          ring(cx,cy,d*2.1,n(3)); ring(cx,cy,d*1.55,n(3)); cres(cx,cy,d*.9,gd,bg); sta(SL);
        } else if(mo==='rozet'){
          it.push(Po(cx,cy,d*1.25,d*1.25,STAR(16),gd,{alpha:.9})); ci(cx,cy,d*1.02,bg); it.push(Po(cx,cy,d*.9,d*.9,STAR(8),gd)); ci(cx,cy,d*.44,bg); ci(cx,cy,d*.2,gd); ci(cx,cy,d*.08,bg); sta(SL.slice(0,4));
        } else if(mo==='fener'){
          ci(cx,cy+d*.1,d*1.9,gd,{alpha:.08}); ci(cx,cy+d*.1,d*1.3,gd,{alpha:.12});
          rc(cx-n(2),0,n(4),cy-d*.5,gd); it.push(Po(cx,cy-d*.44,d*.52,d*.2,[[.5,0],[1,1],[0,1]],gd)); rc(cx-d*.22,cy-d*.34,d*.44,d*.66,gd,{radius:n(26)});
          rc(cx-d*.14,cy-d*.26,d*.28,d*.5,'#FFF1C7',{radius:n(46)}); it.push(Po(cx,cy+d*.4,d*.3,d*.14,[[0,0],[1,0],[.5,1]],gd)); rc(cx-n(2),cy+d*.46,n(4),d*.1,gd); ci(cx,cy+d*.58,n(18),gd); sta(SL);
        } else {
          it.push(Po(cx,cy,d*2.6,d*2.6,STAR(40),gd,{alpha:.13})); ci(cx,cy,d*1.3,gd); ci(cx,cy,d*1.3-n(6),bg); cres(cx,cy,d*.9,gd,bg); sta(SL);
        }
        const zb=cy+d*.66, x0=wide?W*.5:m, w0=wide?W*.44:W-2*m, al=wide?'left':'center', yy=wide?H*.26:zb+n(60);
        const r=hx(x0,yy,'t',w0,wide?H*.36:Math.max(bt-yy-n(190),H*.14),FG,al,n(wide?100:128),{font:c.font||'Playfair Display',weight:c.w||700});
        sub(x0,r.bot+n(34),w0,al,SC,n(wide?28:34));
        if(wide) info(H-bar,bar,FG,ib,{a:1}); else info(bt,H-bt,FG,ib,{a:.55});
      } else if(a==='yilbasi'){
        const GD=c2, BG=c1, FG=c.fg||'#FFFFFF', SC=c.sc||FG, AC=c.ac||GD;
        rc(0,0,W,H,BG); ci(W*.5,H*.45,Math.max(W,H)*.9,GD,{alpha:.05}); ci(W*.5,H*.45,Math.max(W,H)*.6,GD,{alpha:.06});
        const zone=wide?H-bar:bt, span=W;
        const bub=(x,len,d,col)=>{ rc(x-n(1.5),0,n(3),len,GD,{alpha:.8}); rc(x-d*.14,len-d*.08,d*.28,d*.12,GD,{radius:n(4)}); ci(x,len+d*.5,d,col); ci(x-d*.2,len+d*.3,d*.26,'#FFFFFF',{alpha:.55}); rc(x-d*.5,len+d*.5-n(3),d,n(6),GD,{alpha:.55}); };
        [[.07,120,76,GD],[.2,250,92,'#FFFFFF'],[.33,160,70,AC],[.5,90,84,GD],[.67,170,70,AC],[.8,255,92,'#FFFFFF'],[.93,125,76,GD]].forEach(q=>bub(span*q[0],n(q[1]),n(q[2]),q[3]));
        const cf=[[.1,.46,10],[.9,.5,12],[.2,.62,8],[.82,.66,10],[.06,.72,12],[.94,.8,9],[.3,.5,8],[.72,.44,9],[.15,.86,10],[.88,.9,8]];
        cf.forEach((q,j)=>{ const sz=n(q[2]*(1+j%3*.5)); if(j%2) it.push(Po(W*q[0],zone*q[1],sz*1.6,sz*1.6,STAR(6),'#FFFFFF',{alpha:.8})); else ci(W*q[0],zone*q[1],sz,j%4?GD:AC,{alpha:.85}); });
        [[.5,.07,34],[.14,.3,26],[.86,.33,30]].forEach(q=>it.push(Po(W*q[0],zone*q[1],n(q[2]),n(q[2]),STAR(4),GD)));
        const yx=wide?W*.27:W/2, yy=wide?(H-bar)*.5:H*.42, ys=wide?Math.min(W*.3,H*.4):Math.min(W*.42,H*.24);
        tx('dekor',c.big||'2027',yx+n(4),yy+n(6),ys,'#000000',{weight:800,font:'Oswald',w:W,alpha:.3}); tx('dekor',c.big||'2027',yx,yy,ys,GD,{weight:800,font:'Oswald',w:W});
        const x0=wide?W*.5:m, w0=wide?W*.44:W-2*m, al=wide?'left':'center', ty=wide?H*.3:yy+ys*.55+n(30);
        const r=hx(x0,ty,'t',w0,wide?H*.34:Math.max(bt-ty-n(190),H*.14),FG,al,n(wide?96:108),{font:'Playfair Display',weight:700});
        sub(x0,r.bot+n(30),w0,al,SC,n(wide?28:32));
        if(wide) info(H-bar,bar,FG,ib,{a:1}); else info(bt,H-bt,FG,ib,{a:.6});
      } else if(a==='fx'){
        const v=c.v, X=q=>q/1080*W, Y=q=>q/1350*H, w0=W-2*m, fxp=c.fx==null?.5:c.fx, hexP=[[.25,0],[.75,0],[1,.5],[.75,1],[.25,1],[0,.5]];
        if(wide){
          rc(0,0,W,H,c1); if(c.img){ const pw=Math.round(W*.44); sl(0,0,pw,H-bar,c.img,{fy:c.fy||.4,fx:fxp}); }
          const x0=c.img?W*.5:m, ww=W-x0-m; chip(x0,H*.12,ww,'left');
          const r=hx(x0,H*.26,'t',ww,H*.36,fg,'left',n(100),{font:f,weight:ow,up:c.up}); sub(x0,r.bot+n(40),ww,'left',c.sc||fg,n(28)); info(H-bar,bar,'#FFFFFF',ib,{a:1});
        } else if(v==='anne'){
          const ph=Math.round(H*(c.ph||.7)); sl(0,0,W,ph+n(2),c.img,{fy:c.fy||.4,fx:fxp}); rc(0,ph,W,H-ph,c1); gr(0,ph-Math.round(H*.18),W,Math.round(H*.18),'down',c1,0,1);
          if(c.pre) tx('alt',c.pre,W/2,ph-n(20),n(58),c2,{font:'Great Vibes',weight:400,w:w0});
          const r=hx(m,ph+n(36),'t',w0,bt-ph-n(150),fg,'center',n(86),{font:f,weight:600,up:1,ls:3});
          tx('alt',sb,W/2,r.bot+n(80),n(92),'#FFFFFF',{font:'Great Vibes',weight:400,w:w0});
          info(bt,H-bt,'#FFFFFF','#000000',{a:.35});
        } else if(v==='top'){
          full(c.img,{fy:.5}); if(c.sh) gr(0,0,W,H*.4,'down',c.sh,c.sa||.55,0); gr(0,H*.62,W,H*.38,'down','#000000',0,.8);
          let y=H*.05; if(c.d){ chip(m,y,w0,'center'); y+=n(66)+n(30); }
          if(c.sf){ tx('alt',sb,W/2,y+n(46),n(44),c.sc||fg,{w:w0,weight:600,font:'Montserrat'}); y+=n(100); }
          const r=hx(m,y,'t',w0,H*(c.mh||.17),c.tc||fg,'center',n(c.ts||90),{font:f,weight:ow,up:c.up});
          if(c.scr) tx('alt',c.scr,W/2,r.bot+n(50),n(c.scs||80),c.sc2||'#FFFFFF',{font:'Great Vibes',weight:400,w:w0});
          else if(c.ssc) tx('alt',sb,W/2,r.bot+n(48),n(c.scs||80),c.sc2||'#FFFFFF',{font:'Great Vibes',weight:400,w:w0});
          else if(!c.sf) sub(m,r.bot+n(40),w0,'center',c.sc||fg,n(34));
          if(c.fz){ it.push(mk({t:'logo',x:W/2,y:H*.815,w:n(230)})); tx('firma',fm,W/2,H*.9,n(40),'#F6DDBE',{w:w0,weight:800}); tx('tel',t1,W/2,H*.945,n(30),'#F6DDBE',{w:w0,weight:500}); }
          else info(bt,H-bt,'#FFFFFF','#000000',{a:.5});
        } else if(v==='quote'){
          rc(0,0,W,H,c1); ci(0,H*.5,W*.9,'#0E5A93',{alpha:.45}); ci(W,H,W*.9,'#0E5A93',{alpha:.4});
          rc(X(175),Y(298),X(785),Y(702),c2,{radius:n(70)}); rc(X(175)+n(5),Y(298)+n(5),X(785)-n(10),Y(702)-n(10),c1,{radius:n(66)});
          tx('dekor','”',X(830),Y(350),n(420),c2,{font:'Playfair Display',weight:900,w:n(300)});
          hx(X(270),Y(400),'t',X(640),Y(130),'#FFFFFF','left',n(130),{font:'Montserrat',weight:800});
          rc(X(433),Y(602),X(409),Y(146),c2,{radius:n(40)}); tx('firma',fm,X(433)+X(409)/2,Y(675),n(54),'#06121F',{w:X(380),weight:800});
          sl(X(42),Y(727),X(366),Y(359),c.img,{fy:.4});
          tx('alt',sb,X(632),Y(865),n(27),'#FFFFFF',{align:'right',w:X(465),weight:400});
          rc(X(108),Y(1187),X(864),Y(74),c2,{radius:999}); rc(X(108)+n(4),Y(1187)+n(4),X(864)-n(8),Y(74)-n(8),c1,{radius:999}); tx('tel',t1,W/2,Y(1224),n(30),'#FFFFFF',{w:X(700),weight:500});
        } else if(v==='ehz'){
          rc(0,0,W,H,c1); rc(0,Y(1020),W,H-Y(1020),'#26313A'); rc(X(42),Y(108),X(666),Y(850),c2,{radius:n(60)});
          const r=hx(X(100),Y(170),'t',X(350),Y(300),'#FFFFFF','left',n(190),{font:'Oswald',weight:700,up:1});
          tx('alt',sb,X(100)+X(175),r.bot+n(150),n(27),'#FFFFFF',{align:'left',w:X(350),weight:700});
          sl(X(466),Y(340),X(570),Y(878),c.img,{radius:n(70),fy:.3});
          tx('firma',fm,X(240),Y(1125),n(34),'#FFFFFF',{w:X(400),weight:800}); tx('tel',t1,X(240),Y(1180),n(28),'#D5DCE8',{w:X(400),weight:500});
        } else if(v==='emlak'){
          rc(0,0,W,H,c1); gr(0,0,W,H*.6,'down',c2,.95,0); gr(0,H*.5,W,H*.5,'up',c2,.95,0);
          tx('dekor',c.pre,X(100)+X(350),Y(205),n(100),'#FFE600',{align:'left',w:X(700),weight:800,font:'Montserrat'});
          const r=hx(X(100),Y(280),'t',X(860),Y(270),'#FFFFFF','left',n(110),{font:'Montserrat',weight:800,up:1});
          sub(X(100),r.bot+n(60),X(520),'left','#FFFFFF',n(36));
          sl(X(430),Y(580),X(600),Y(700),c.img,{radius:n(36),fy:.25});
          tx('firma',fm,X(100)+X(150),Y(1230),n(32),'#FFFFFF',{align:'left',w:X(300),weight:800});
        } else if(v==='uzm'){
          rc(0,0,W,H,c1); gr(0,0,W,H*.5,'down',c2,.95,0); gr(0,H*.8,W,H*.2,'down','#4DE0D4',0,.9);
          tx('firma',fm,X(970)-X(250),Y(135),n(30),'#FFFFFF',{align:'right',w:X(500),weight:500});
          const r=hx(X(108),Y(245),'t',X(780),Y(180),'#FFFFFF','left',n(100),{font:'Oswald',weight:700,up:1});
          sub(X(108),r.bot+n(75),X(820),'left','#E6E6FF',n(34));
          sl(X(106),Y(586),X(862),Y(574),c.img,{fy:.4});
          tx('tel',t1,X(970)-X(250),Y(1222),n(34),'#FFFFFF',{align:'right',w:X(500),weight:500});
        } else if(v==='avw'){
          rc(0,0,W,H,'#F3F5F7'); gr(0,0,W,H*.35,'down','#FFFFFF',1,0);
          tx('dekor',c.pre,W/2,Y(262),n(84),c2,{w:X(800),weight:800,font:'Montserrat'});
          hx(m,Y(320),'t',w0,Y(120),c1,'center',n(130),{font:'Montserrat',weight:800,up:1}); sub(m,Y(446),w0,'center',c2,n(34));
          sl(X(208),Y(498),X(664),Y(640),c.img,{fy:.5});
          tx('firma',fm,W/2,Y(1190),n(36),c1,{w:w0,weight:800}); tx('tel',t1,W/2,Y(1236),n(30),'#555B66',{w:w0,weight:500});
        } else if(v==='avb'){
          rc(0,0,W,H,'#EDEDED'); rc(0,0,W,Y(835),c2);
          it.push(Po(X(900),Y(170),X(300),X(300),hexP,'#FFFFFF',{alpha:.14})); it.push(Po(X(80),Y(780),X(180),X(180),hexP,'#FFFFFF',{alpha:.1}));
          rc(X(24),Y(184),X(582),Y(592),'#FFFFFF',{radius:n(70)}); sl(X(34),Y(194),X(562),Y(572),c.img,{radius:n(62),fy:.5});
          tx('dekor',c.pre,X(1040)-X(300),Y(930),n(100),'#1A1A1A',{align:'right',w:X(600),weight:800,font:'Oswald'});
          hx(X(380),Y(985),'t',X(660),Y(120),c2,'right',n(115),{font:'Oswald',weight:700,up:1});
          tx('alt',sb,X(1045)-X(345),Y(1135),n(27),'#222222',{align:'right',w:X(690),weight:400});
          info(H-bar,bar,'#111111','#FFFFFF',{a:1});
        } else if(v==='arac'){
          rc(0,0,W,H,c1); tx('alt',sb,W/2,Y(330),n(48),'#FFFFFF',{w:X(800),weight:700,font:'Montserrat'});
          sl(0,Y(450),W,Y(540),c.img,{fy:.5}); gr(0,Y(900),W,Y(120),'down',c1,0,1); gr(0,H*.7,W,H*.3,'down','#000000',0,.4);
          hx(m,Y(830),'t',w0,Y(220),'#FFFFFF','center',n(140),{font:'Montserrat',weight:800,up:1});
          info(bt,H-bt,'#FFFFFF','#000000',{a:.25});
        } else if(v==='basari'){
          rc(0,0,W,H,'#FFFFFF'); hx(X(100),Y(120),'t',X(900),Y(190),c.c1,'left',n(130),{font:'Montserrat',weight:800,up:1});
          rc(X(108),Y(320),X(190),Y(46),c2,{radius:999}); tx('dekor','→',X(203),Y(343),n(40),'#FFFFFF',{w:X(150)});
          tx('alt',sb,X(310)+X(350),Y(343),n(30),c.c1,{align:'left',w:X(700),weight:800});
          sl(0,Y(375),W,H-Y(375),c.img,{fy:.2});
          tx('firma',fm,X(300)+X(260),Y(610),n(54),c2,{align:'left',w:X(520),weight:800}); tx('tel',t1,X(300)+X(260),Y(680),n(34),'#555555',{align:'left',w:X(520),weight:500});
        } else if(v==='yaz'){
          rc(0,0,W,H,c1); it.push(mk({t:'logo',x:X(72)+n(110),y:Y(105),w:n(220)}));
          const r=hx(X(72),Y(270),'t',X(900),Y(340),'#F3EEE3','left',n(120),{font:'Playfair Display',weight:500});
          sub(X(72),r.bot+n(90),X(700),'left','#D9E6E4',n(36));
          rc(X(72),Y(1010),X(470),Y(85),'#F3EEE3',{radius:999}); tx('dekor',c.btn,X(72)+X(235),Y(1052),n(34),c1,{w:X(430),weight:800});
          tx('tel',t1,X(72)+X(250),Y(1272),n(28),'#D9E6E4',{align:'left',w:X(500),weight:400});
        } else if(v==='mart8'){
          full(c.img,{fy:.5});
          tx('dekor',c.big,W/2,Y(475),n(230),'#FFFFFF',{font:'Playfair Display',weight:800,w:w0});
          tx('dekor',c.ay,W/2,Y(650),n(250),'#FFFFFF',{font:'Playfair Display',weight:800,w:w0,ls:4});
          const r=hx(m,Y(745),'t',w0,Y(60),'#FFFFFF','center',n(52),{font:'Montserrat',weight:800,up:1,ls:6});
          tx('alt',sb,W/2,r.bot+n(95),n(130),'#FFFFFF',{font:'Great Vibes',weight:400,w:w0});
          info(bt,H-bt,'#FFFFFF',c1,{a:.4});
        }
      } else if(a==='bayrak2'){
        const RB='#B30D18', GD='#E8C879';
        rc(0,0,W,H,RB); gr(0,0,W,H*.5,'down','#7A0710',.55,0); gr(0,H*.5,W,H*.5,'up','#7A0710',.5,0);
        tx('dekor',c.big||'19',W/2,wide?H*.46:H*.56,wide?n(560):Math.min(W*.95,H*.5),'#BC1621',{weight:800,font:'Oswald',w:W});
        Fr(n(30),n(30),W-n(60),H-n(60),GD,n(3),.95); Fr(n(48),n(48),W-n(96),H-n(96),GD,n(1.5),.55);
        if(!wide){
          const fd=Math.min(W*.3,H*.16), fcy=H*.11+n(50)+fd*.62; flag(W/2-fd*.12,fcy,fd,RB);
          const w0=W-2*m, cy2=fcy+fd/2+n(80); chip(m,cy2,w0,'center');
          const r=hx(m+n(20),cy2+n(140),'t',w0-n(40),bt-cy2-n(330),'#FFFFFF','center',n(140),{font:f,weight:ow});
          rc(W/2-n(70),r.bot+n(34),n(140),n(4),GD); sub(m,r.bot+n(76),w0,'center','#FFE9C2',n(34));
          info(bt,H-bt-n(48),'#FFFFFF','#7A0710',{a:1,x0:n(48),w:W-n(96)});
        } else {
          const fd=Math.min(W*.3,H*.6); flag(W*.22-fd*.12,(H-bar)*.5,fd,RB);
          const x0=W*.44, w0=W-x0-m-n(20); chip(x0,H*.15,w0,'left');
          const r=hx(x0,H*.3,'t',w0,H*.36,'#FFFFFF','left',n(100),{font:f,weight:ow});
          rc(x0,r.bot+n(26),n(120),n(4),GD); sub(x0,r.bot+n(60),w0,'left','#FFE9C2',n(28));
          info(H-bar-n(48),bar,'#FFFFFF','#7A0710',{a:1,x0:n(48),w:W-n(96)});
        }
      }
    };
    const OZG=[{"a": "ust", "img": "ed-8", "fy": 0.3, "c1": "#17264A", "c2": "#F2B544", "fg": "#FFFFFF", "sc": "#C9D3EC", "d": "24 KASIM"}, {"a": "tam", "img": "ed-3", "fy": 0.4, "c1": "#0F1B2D", "c2": "#F2B544", "fg": "#FFFFFF", "sc": "#E5EAF5", "d": "24 KASIM", "font": "Great Vibes", "w": 400}, {"a": "tipo", "c1": "#1E3B2F", "c2": "#F4E9C8", "fg": "#F4F1E6", "sc": "#D9E4D6", "gh": "#25483A", "big": "24", "d": "24 KASIM", "dt": "#1E3B2F", "font": "Playfair Display"}, {"a": "tam", "img": "sa-hemsire", "fy": 0.3, "c1": "#0B3A55", "c2": "#7ED6E0", "fg": "#FFFFFF", "sc": "#DDF3F6", "d": "14 MART"}, {"a": "ust", "img": "sa-yatak", "fy": 0.4, "c1": "#EAF4FA", "c2": "#E86A8A", "fg": "#16466B", "sc": "#4A6A82", "dt": "#FFFFFF", "ib": "#16466B", "d": "12–18 MAYIS"}, {"a": "yan", "img": "sa-cocuk", "fy": 0.35, "c1": "#2F6E78", "c2": "#F7E6B8", "fg": "#FFFFFF", "sc": "#D6ECEF", "d": "12 MAYIS"}, {"a": "tipo", "c1": "#0F5C3F", "c2": "#FFFFFF", "fg": "#FFFFFF", "sc": "#D3EBDF", "gh": "#146B49", "big": "26", "d": "26 EYLÜL", "dt": "#0F5C3F"}, {"a": "tipo", "c1": "#FBEFE3", "c2": "#F28C28", "fg": "#4A2A12", "sc": "#8A5A2B", "gh": "#F6DFC8", "big": "2–8", "d": "2–8 KASIM", "dt": "#FFFFFF", "ib": "#F28C28"}, {"a": "tipo", "c1": "#F7E3E8", "c2": "#C8647E", "fg": "#5A2A38", "sc": "#8A4A5C", "gh": "#F1D3DB", "big": "21", "d": "21–28 KASIM", "dt": "#FFFFFF", "ib": "#C8647E"}, {"a": "tam", "img": "in-7", "fy": 0.45, "c1": "#7A0F12", "c2": "#E63946", "fg": "#FFFFFF", "sc": "#F5D6D8", "dt": "#FFFFFF", "d": "1 MAYIS"}, {"a": "yan", "img": "in-9", "fy": 0.4, "c1": "#1D1D1F", "c2": "#F2B544", "fg": "#FFFFFF", "sc": "#D8D8DC", "d": "1 MAYIS"}, {"a": "ust", "img": "in-3", "fy": 0.4, "c1": "#0E2A47", "c2": "#FF8A3D", "fg": "#FFFFFF", "sc": "#C5D4E6", "d": "19 EYLÜL"}, {"a": "ust", "img": "tk-35", "fy": 0.3, "c1": "#4B1D52", "c2": "#F6C4D8", "fg": "#FFFFFF", "sc": "#EBD3EE", "d": "8 MART"}, {"a": "tipo", "c1": "#F9E4E8", "c2": "#D6627E", "fg": "#6A2438", "sc": "#8A4A5C", "gh": "#F9E4E8", "img": "an-2", "fy": 0.2, "ib": "#D6627E", "font": "Great Vibes", "w": 400}, {"a": "tipo", "c1": "#14233B", "c2": "#C8A96A", "fg": "#FFFFFF", "sc": "#D5DBE6", "gh": "#14233B", "dt": "#14233B"}, {"a": "bayrak3", "img": "at-1", "fy": 0.3, "big": "29", "ay": "EKİM", "c1": "#8E0710", "numc": "#E8553A"}, {"a": "bayrak", "img": "ed-14", "fy": 0.4, "d": "23 NİSAN", "c2": "#FFFFFF", "dt": "#E30A17", "font": "Playfair Display"}, {"a": "bayrak3", "img": "at-1", "fy": 0.3, "big": "19", "ay": "MAYIS"}, {"a": "bayrak3", "img": "at-1", "fy": 0.3, "big": "30", "ay": "AĞUSTOS", "c1": "#3A3A3E", "numc": "#E8C98F", "ayc": "#FFFFFF"}, {"a": "bayrak3", "img": "at-1", "fy": 0.3, "big": "10", "ay": "KASIM", "dark": 1, "numc": "#FFFFFF", "ayc": "#E8C879", "scr": "Saygı, Sevgi ve Özlemle"}, {"a": "yilbasi", "c1": "#101E3A", "c2": "#E8C46A", "ac": "#C8283A", "fg": "#FFFFFF", "sc": "#D5DBE6", "big": "2027", "ib": "#0A1428"}, {"a": "dini", "m": "asma", "c1": "#0B4D3A", "c2": "#E9C46A", "fg": "#FFF4D6", "sc": "#CFE8DB", "ib": "#06382A", "font": "Dancing Script"}, {"a": "dini", "m": "cami", "c1": "#5A1626", "c2": "#F0C27A", "fg": "#FFF1DC", "sc": "#F3D3C4", "ib": "#3E0E1A", "font": "Playfair Display", "sil": "#2B0912"}, {"a": "dini", "m": "gece", "c1": "#0F1D45", "c2": "#F2D58A", "fg": "#FFFFFF", "sc": "#C6D2F0", "ib": "#0A1330", "font": "Playfair Display"}, {"a": "dini", "m": "rozet", "c1": "#34194F", "c2": "#E8C16B", "fg": "#FFF4DF", "sc": "#E0CFF0", "ib": "#240F38", "font": "Playfair Display"}, {"a": "dini", "m": "fener", "c1": "#0E4C5A", "c2": "#F0C96A", "fg": "#FFF6DE", "sc": "#CDE7EA", "ib": "#093843", "font": "Dancing Script"}, {"a": "dini", "m": "isik", "c1": "#070B1C", "c2": "#E9C873", "fg": "#FFFFFF", "sc": "#BFC8E4", "ib": "#03050F", "font": "Playfair Display"}, {"a": "bayrak3", "img": "at-1", "fy": 0.3, "big": "18", "ay": "MART", "c1": "#8E0710", "numc": "#FFFFFF", "ayc": "#E8C879"}, {"a": "yilbasi", "c1": "#B0231C", "c2": "#F0CE78", "ac": "#FFFFFF", "fg": "#FFFFFF", "sc": "#FFE3D6", "big": "2027", "ib": "#7D120D"},{"a": "fx", "v": "anne", "img": "an-1", "fy": 0.4, "c1": "#3B0A0C", "c2": "#F0C27A", "fg": "#FFFFFF", "pre": "Her Daim Sevgiyle"},{"a": "fx", "v": "anne", "img": "an-2", "fx": 0.42, "c1": "#5A0F2E", "c2": "#F6C99A", "fg": "#FFF1E6", "pre": "Her Daim Sevgiyle"},{"a": "fx", "v": "top", "img": "at-3", "d": "18 MART", "c1": "#8E0710", "c2": "#E8202A", "dt": "#FFFFFF", "fg": "#FFFFFF", "sc": "#FFE3E3", "sh": "#000000", "sa": 0.35, "font": "Montserrat", "w": 700},{"a": "fx", "v": "top", "img": "ba-1", "c1": "#8A5632", "tc": "#8A5632", "fg": "#8A5632", "sc": "#8A5632", "sf": 1, "scr": "Kutlu Olsun", "sc2": "#8A5632", "fz": 1, "font": "Montserrat", "w": 800, "ts": 120, "scs": 110, "mh": 0.13},{"a": "fx", "v": "top", "img": "at-4", "d": "23 NİSAN", "c1": "#8A0A12", "c2": "#FFFFFF", "dt": "#8A0A12", "fg": "#FFFFFF", "up": 1, "font": "Montserrat", "w": 600, "ts": 62, "ssc": 1, "scs": 70, "mh": 0.14},{"a": "fx", "v": "quote", "img": "sk-kart", "c1": "#22304F", "c2": "#00E5F0", "fg": "#FFFFFF"},{"a": "fx", "v": "ehz", "img": "sk-direk", "c1": "#23305A", "c2": "#B5100F", "fg": "#FFFFFF"},{"a": "fx", "v": "emlak", "img": "em-11", "c1": "#173B5C", "c2": "#00C9D6", "fg": "#FFFFFF", "pre": "SEVİYE 5"},{"a": "fx", "v": "uzm", "img": "is-1", "c1": "#1D1D7C", "c2": "#7A1FD6", "fg": "#FFFFFF"},{"a": "fx", "v": "avw", "img": "av-1", "c1": "#1E2B4D", "c2": "#0A8DB8", "pre": "MEB ONAYLI"},{"a": "fx", "v": "avb", "img": "av-1", "c1": "#1A1A1A", "c2": "#0B47B0", "pre": "MEB ONAYLI"},{"a": "fx", "v": "arac", "img": "ar-1", "c1": "#0292B7", "fg": "#FFFFFF"},{"a": "fx", "v": "basari", "img": "is-2", "c1": "#262626", "c2": "#1F5A2B"},{"a": "fx", "v": "yaz", "c1": "#075B5F", "btn": "Demo için bize yazın", "fg": "#FFFFFF"},{"a": "fx", "v": "mart8", "img": "ks-1", "c1": "#B05A8A", "big": "8", "ay": "MART", "fg": "#FFFFFF"}];
    if(k>=140&&OZG[k-140]) ozBuild(OZG[k-140]); else switch(k){
    case 0:{ full('yemek-tavuk',{fy:.35}); gr(0,H*.3,W,H*.7,'down','#000000',0,.9); gr(0,0,W,H*.2,'down','#000000',.5,0);
      lab(m,m+tS+n(18),W-2*m,'left','#FFFFFF'); rc(m,m+tS+n(52),n(90),n(4),'#F2B544');
      const x0=m+n(34), w0=wide?W*.6:W-2*m-n(34), r=hx(x0,bt-n(44),'b',w0,H*.34,'#FFFFFF','left',n(130),{font:'Playfair Display',weight:800}); rc(m,r.top+n(8),n(8),r.h-n(16),'#F2B544');
      info(bt,H-bt,'#FFFFFF','#000000',{a:.55}); break; }
    case 1:{ rc(0,0,W,H,'#17130F'); const f=n(30), g=f+n(26); Fr(f,f,W-2*f,H-2*f,'#C9A24B',n(3));
      if(!wide){ const pw=W-2*g, ph=Math.round(H*.56); sl(g,g,pw,ph,'yemek-dolma',{fy:.5}); const y0=g+ph+n(36), r=hx(g,y0,'t',pw,H*.17,'#F4E7C8','center',n(100),{font:'Playfair Display',weight:800}); tx('alt',sb,W/2,y0+r.h+n(34),n(34),'#C9A24B',{w:pw,weight:600,ls:5,up:true}); info(H-g-n(124)-bS*.5,n(110),'#F4E7C8',null); }
      else{ const pw=Math.round(W*.46); sl(g,g,pw,H-2*g,'yemek-dolma'); const x0=g+pw+n(40), w0=W-x0-g-n(10), r=hx(x0,H*.36,'c',w0,H*.34,'#F4E7C8','center',n(100),{font:'Playfair Display',weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(30),'#C9A24B',{w:w0,weight:600,ls:5,up:true}); info(H-g-n(120),n(100),'#F4E7C8',null,{x0:x0-n(20),w:w0+n(40)}); } break; }
    case 2:{ full('kahve-espresso',{fy:.65}); gr(0,0,W,H*.58,'down','#0A0604',.9,0); gr(0,H*.7,W,H*.3,'down','#0A0604',0,.85);
      const y0=m+tS; lab(m,y0+n(16),W-2*m,'left','#E8C79A'); rc(m,y0+n(52),n(80),n(4),'#E8C79A'); hx(m,y0+n(86),'t',wide?W*.62:W-2*m,H*.32,'#FFFFFF','left',n(140),{font:'Abril Fatface',weight:400}); info(bt,bH,'#FFFFFF',null); break; }
    case 3:{ rc(0,0,W,H,'#EEE3D1'); const bb=H-bS-bH; rc(0,bb,W,H-bb,'#3B2A1E');
      if(!wide){ const ty=m+tS, r=hx(m,ty,'t',W-2*m,H*.16,'#5A3A22','center',n(112),{font:'Playfair Display',weight:800}), top=ty+r.h+n(24), d=Math.min(W*.78,(bb-top)*.8), cy=top+(bb-top)*.46; ci(W/2,cy,d+n(60),'#E5D6BE'); sl(W/2-d/2,cy-d/2,d,d,'yemek-dolma',{kind:'circle',fy:.5}); it.push(mk({t:'shape',kind:'ring',x:W/2,y:cy,w:d+n(34),h:d+n(34),color:'#8A5A2B',lw:n(3),alpha:1})); tx('alt',sb,W/2,Math.min(bb-n(40),cy+d/2+n(52)),n(34),'#5A3A22',{w:W-2*m,weight:600,ls:5,up:true}); }
      else{ const d=Math.min(bb-m*1.4,W*.4), cx=W*.27, cy=bb/2; ci(cx,cy,d+n(60),'#E5D6BE'); sl(cx-d/2,cy-d/2,d,d,'yemek-dolma',{kind:'circle',fy:.5}); it.push(mk({t:'shape',kind:'ring',x:cx,y:cy,w:d+n(34),h:d+n(34),color:'#8A5A2B',lw:n(3),alpha:1})); const x0=W*.5, w0=W*.44, r=hx(x0,cy-n(20),'c',w0,bb*.5,'#5A3A22','left',n(100),{font:'Playfair Display',weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(30),'#5A3A22',{align:'left',w:w0,weight:600,ls:5,up:true}); }
      info(bb,bH,'#F3E7D3',null); break; }
    case 4:{ full('dugun-sahil',{efekt:'glow',fy:.35}); gr(0,0,W,H*.4,'down','#FFFFFF',.38,0); gr(0,H*.5,W,H*.5,'down','#3A2414',0,.55);
      const ph=Math.round(wide?H*.52:H*.31), pw=wide?Math.round(W*.6):W-2*m, px=(W-pw)/2, py=H-bS-m-ph; rc(px,py,pw,ph,'#FFFFFF',{alpha:.2,radius:n(28)}); Fr(px+n(14),py+n(14),pw-n(28),ph-n(28),'#FFFFFF',n(2),.85);
      hx(px+n(40),py+ph*.4,'c',pw-n(80),ph*.44,'#FFFFFF','center',n(170),{font:'Great Vibes',weight:400,shadow:'cevre',sc:'#000000',gp:30});
      tx('alt',sb,W/2,py+ph*.7,n(30),'#FFFFFF',{w:pw-n(80),weight:600,ls:6,up:true});
      tx('firma',fm,px+n(40)+(pw-n(80))/4,py+ph*.87,n(24),'#FFFFFF',{align:'left',w:(pw-n(80))/2,weight:700}); tx('tel',t1,px+pw-n(40)-(pw-n(80))/4,py+ph*.87,n(24),'#FFFFFF',{align:'right',w:(pw-n(80))/2,weight:600});
      it.push(mk({t:'logo',x:W/2,y:m+tS+n(50),w:n(170)})); break; }
    case 5:{ full('dugun-cift',{efekt:'bw',fy:.4}); gr(0,H*.5,W,H*.5,'down','#000000',0,.78); gr(0,0,W,H*.22,'down','#000000',.4,0); const f=Math.round(m*.6); Fr(f,f,W-2*f,H-2*f,'#FFFFFF',n(3),.9);
      it.push(mk({t:'logo',x:wide?f+n(90):W/2,y:f+tS+n(70),w:n(130)})); tx('alt',sb,W/2,f+tS+(wide?n(50):n(185)),n(28),'#FFFFFF',{w:W-2*m,weight:500,ls:8,up:true});
      const yb=H-bS-f-n(150); hx(m,yb,'b',W-2*m,H*.2,'#FFFFFF','center',n(150),{font:'Cormorant Garamond',weight:700}); rc(W/2-n(60),yb+n(26),n(120),n(3),'#FFFFFF'); mid(H-bS-f-n(80),'#FFFFFF'); break; }
    case 6:{ const NE='#C6FF2E'; full('motor-neon-aksam',{}); gr(0,H*.4,W,H*.6,'down','#000000',0,.94); gr(0,0,W,H*.22,'down','#000000',.6,0);
      it.push(mk({t:'logo',x:m+n(95),y:m+tS+n(45),w:n(190)})); const w0=wide?W*.7:W-2*m, r=hx(m,bt-n(100),'b',w0,H*.3,NE,'left',n(180),{font:'Bebas Neue',weight:400,up:true,shadow:'cevre',sc:NE,gp:55});
      rc(m,r.bot+n(14),n(110),n(6),NE); tx('alt',sb,m+w0/2,bt-n(46),n(36),'#FFFFFF',{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF','#000000',{a:.5}); break; }
    case 7:{ const BL='#0E3A8A',YL='#FFC629';
      if(!wide){ const ph=Math.round(H*.54); sl(0,0,W,ph,'surucu-kadin',{fy:.45}); rc(0,ph,W,H-ph,BL); rc(0,ph,W,n(12),YL); ci(m+n(100),m+tS+n(100),n(200),YL,{shadow:'alt',gp:50}); tx('dekor','Kayıtlar\nbaşladı',m+n(100),m+tS+n(100),n(34),BL,{w:n(170),weight:800}); const y0=ph+n(48), r=hx(m,y0,'t',W-2*m,H*.19,'#FFFFFF','left',n(112),{weight:800}); tx('alt',sb,m+(W-2*m)/2,r.bot+n(34),n(36),'#9CC3FF',{align:'left',w:W-2*m,weight:600}); info(H-bS-bH+n(10),bH-n(10),'#FFFFFF',null); }
      else{ const pw=Math.round(W*.45); sl(pw,0,W-pw,H,'surucu-kadin'); rc(0,0,pw,H,BL); rc(pw-n(10),0,n(10),H,YL); ci(W-m-n(80),m+n(80),n(160),YL,{shadow:'alt',gp:50}); tx('dekor','Kayıtlar\nbaşladı',W-m-n(80),m+n(80),n(28),BL,{w:n(140),weight:800}); const r=hx(m,H*.34,'c',pw-2*m,H*.36,'#FFFFFF','left',n(100),{weight:800}); tx('alt',sb,m+(pw-2*m)/2,r.bot+n(30),n(30),'#9CC3FF',{align:'left',w:pw-2*m,weight:600}); info(H-n(130),n(110),'#FFFFFF',null,{x0:0,w:pw}); } break; }
    case 8:{ full('araba-salon',{}); gr(0,H*.35,W,H*.65,'down','#05070D',0,.92); gr(0,0,W,H*.2,'down','#05070D',.45,0); it.push(Po(m+n(60),m+tS+n(34),n(150),n(38),POLY.bant,'#E11D2E')); it.push(mk({t:'logo',x:W-m-n(90),y:m+tS+n(40),w:n(180)}));
      const w0=wide?W*.66:W-2*m, r=hx(m,bt-n(120),'b',w0,H*.3,'#FFFFFF','left',n(130),{font:'Archivo Black',weight:400,up:true}); const pw=Math.min(w0,mw(sb,n(34),700,0)+n(80)); rc(m,bt-n(100),pw,n(64),'#FFC629',{radius:999}); tx('alt',sb,m+pw/2,bt-n(68),n(34),'#111111',{w:pw,weight:700}); info(bt,H-bt,'#FFFFFF','#05070D',{a:.6}); break; }
    case 9:{ rc(0,0,W,H,'#1B130D'); it.push(mk({t:'logo',x:W/2,y:m+tS+n(45),w:n(170)}));
      if(!wide){ const ay=m+tS+n(110), ah=Math.round(H*.46), aw=Math.min(W*.66,ah*.78); sl((W-aw)/2,ay,aw,ah,'kahve-dokum',{radius:n(30)}); const r=hx(m,ay+ah+n(34),'t',W-2*m,H*.17,'#F1D9A8','center',n(100),{font:'Playfair Display',weight:800}); tx('alt',sb,W/2,r.bot+n(34),n(30),'#C9A24B',{w:W-2*m,weight:600,ls:6,up:true}); tx('firma',fm,W/2,H-bS-m-n(36),n(28),'#F1D9A8',{w:W-2*m,weight:800,ls:3}); tx('tel',t1,W/2,H-bS-m+n(6),n(26),'#C9A24B',{w:W-2*m,weight:600}); }
      else{ const ah=H-2*m, aw=Math.min(W*.34,ah*.78); sl(W*.08,m,aw,ah,'kahve-dokum',{radius:n(30)}); const x0=W*.08+aw+n(60), w0=W-x0-m, r=hx(x0,H*.4,'c',w0,H*.34,'#F1D9A8','left',n(100),{font:'Playfair Display',weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(28),'#C9A24B',{align:'left',w:w0,weight:600,ls:6,up:true}); tx('firma',fm,x0+w0/2,H-m-n(46),n(26),'#F1D9A8',{align:'left',w:w0,weight:800}); tx('tel',t1,x0+w0/2,H-m-n(8),n(24),'#C9A24B',{align:'left',w:w0,weight:600}); } break; }
    case 10:{ rc(0,0,W,H,'#F6EFE3'); const RD='#7A1E1E', rd=n(26);
      if(!wide){ const hA=Math.round(H*.33), hB=Math.round(H*.25), y1=m+tS*.7; sl(m,y1,W-2*m,hA,'yemek-meze',{radius:rd,fy:.6}); const yb=H-bS-m-n(70)-hB; sl(m,yb,W-2*m,hB,'yemek-salata',{radius:rd}); const ym=y1+hA, mh=yb-ym, r=hx(m,ym+mh*.42,'c',W-2*m,mh*.5,RD,'center',n(100),{font:'Playfair Display',weight:800}); tx('alt',sb,W/2,r.bot+n(30),n(30),'#9A6B3F',{w:W-2*m,weight:600,ls:5,up:true}); mid(H-bS-m-n(36),RD); }
      else{ const sw=Math.round(W*.3); sl(m,m,sw,H-2*m,'yemek-meze',{radius:rd}); sl(W-m-sw,m,sw,H-2*m,'yemek-salata',{radius:rd}); const x0=m+sw+n(30), w0=W-2*x0, r=hx(x0,H*.4,'c',w0,H*.34,RD,'center',n(90),{font:'Playfair Display',weight:800}); tx('alt',sb,W/2,r.bot+n(30),n(26),'#9A6B3F',{w:w0,weight:600,ls:5,up:true}); tx('firma',fm,W/2,H-m-n(50),n(26),RD,{w:w0,weight:800}); tx('tel',t1,W/2,H-m-n(14),n(24),RD,{w:w0,weight:600}); it.push(mk({t:'logo',x:W/2,y:m+n(40),w:n(150)})); } break; }
    case 11:{ full('motor-adam',{fy:.45}); gr(0,0,W,H*.45,'down','#000000',.8,0); gr(0,H*.62,W,H*.38,'down','#000000',0,.88); it.push(mk({t:'logo',x:m+n(90),y:m+tS+n(40),w:n(180)}));
      const y0=m+tS+(wide?n(150):n(110)), r=hx(m,y0,'t',wide?W*.7:W-2*m,H*.26,'#FFFFFF','left',n(190),{font:'Oswald',weight:700,up:true}); rc(m,r.bot+n(18),n(10),n(60),'#FF7A1A'); tx('alt',sb,m+n(30)+(W-2*m-n(30))/2,r.bot+n(48),n(36),'#FFFFFF',{align:'left',w:W-2*m-n(30),weight:600}); info(bt,bH,'#FFFFFF',null); break; }
    case 12:{ full('yemek-burger',{fx:.45}); gr(0,0,W,H*.3,'down','#000000',.55,0); it.push(mk({t:'logo',x:m+n(90),y:m+tS+n(40),w:n(180)}));
      const ch=Math.round(wide?H*.46:H*.3), cw=wide?Math.round(W*.5):W-2*m, cx=wide?m:m, cy=H-bS-m-ch; rc(cx,cy,cw,ch,'#FFFFFF',{radius:n(34),shadow:'alt',gp:50}); const ix=cx+n(44), iw=cw-n(88), r=hx(ix,cy+n(34),'t',iw,ch*.4,'#1B1B1B','left',n(96),{weight:800}); tx('alt',sb,ix+iw/2,r.bot+n(26),n(30),'#B4231A',{align:'left',w:iw,weight:700});
      const pw=Math.min(iw,n(420)); rc(ix,cy+ch-n(44)-n(64),pw,n(64),'#D62B1F',{radius:999}); tx('tel',t1,ix+pw/2,cy+ch-n(44)-n(32),n(30),'#FFFFFF',{w:pw,weight:700}); tx('firma',fm,cx+cw-n(44)-n(120),cy+ch-n(44)-n(32),n(26),'#555555',{align:'right',w:n(240),weight:700}); break; }
    case 13:{ full('yemek-kahvalti',{}); gr(0,0,W,H*.3,'down','#000000',.55,0); gr(0,H*.45,W,H*.55,'down','#000000',0,.88);
      const ty=m+tS+n(20); lab(m,ty,W-2*m,'center','#FFFFFF'); const lw=mw(sb,n(32),600,6)/2+n(30); rc(W/2-lw-n(100),ty-n(2),n(80),n(3),'#FFFFFF'); rc(W/2+lw+n(20),ty-n(2),n(80),n(3),'#FFFFFF');
      hx(m,H-bS-m-n(230),'b',W-2*m,H*.22,'#FFFFFF','center',n(170),{font:'Pacifico',weight:400,shadow:'alt',gp:40}); it.push(mk({t:'logo',x:W/2,y:H-bS-m-n(130),w:n(120)})); mid(H-bS-m-n(40),'#FFFFFF'); break; }
    case 14:{ full('kahve-kapucino',{efekt:'sicak'}); gr(0,H*.45,W,H*.55,'down','#000000',0,.78); Fr(m*.7,m*.7,W-m*1.4,H-m*1.4,'#FFFFFF',n(3),.9); const x0=m+n(40), w0=(wide?W*.6:W-2*m)-n(40);
      const dy=Math.round(m*.7+n(18)); const r=hx(x0,bt-n(60)-dy,'b',w0,H*.28,'#FFFFFF','left',n(120),{font:'Lora',weight:700}); lab(x0,r.top-n(36),w0,'left','#FFFFFF'); rc(m,r.top+n(6),n(6),r.h-n(12),'#FFFFFF'); info(bt-n(10)-dy,bH,'#FFFFFF',null,{x0:m*.7,w:W-m*1.4}); break; }
    case 15:{ rc(0,0,W,H,'#0B4D3A'); const GO='#E9C46A'; for(let j=0;j<9;j++){ const x=W*(j+.5)/9, len=n(60+((j*37)%5)*34+(j%2?60:0)); rc(x-n(1.5),0,n(3),len,GO); it.push(Po(x,len+n(34),n(40),n(64),POLY.eskenar,GO)); ci(x,len+n(34),n(14),'#0B4D3A'); }
      const cx=wide?W*.27:W/2, cy=wide?H*.5:H*.36, d=Math.min(W*.44,H*.3)*(wide?1.6:1.15); ci(cx,cy,d,'#F2D58A'); ci(cx+d*.17,cy-d*.05,d*.88,'#0B4D3A'); it.push(Po(cx+d*.27,cy-d*.1,d*.2,d*.2,STAR(5),'#F2D58A')); [[.12,.3],[.88,.26],[.8,.12]].forEach(p=>it.push(Po(W*p[0],H*p[1],n(26),n(26),STAR(5),GO)));
      const x0=wide?W*.5:m, w0=wide?W*.44:W-2*m, al=wide?'left':'center', yy=wide?H*.55:cy+d/2+n(40); const r=hx(x0,yy,wide?'c':'t',w0,H*.22,'#FFF4D6',al,n(130),{font:'Dancing Script',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(32),'#CFE8DB',{align:al,w:w0,weight:500}); info(H-bS-n(110)-m*.4,n(100),'#FFF4D6',null); break; }
    case 16:{ rc(0,0,W,H,Th.ac); const cx=wide?W*.3:W/2, cy=wide?H*.5:H*.43, d=Math.min(W*.78,H*.6)*(wide?1:1); it.push(Po(cx,cy,d*1.18,d*1.18,STAR(24),Th.fg,{alpha:.9})); ci(cx,cy,d,Th.bg); const r=hx(cx-d*.4,cy-n(14),'c',d*.8,d*.5,Th.ac,'center',n(300),{font:'Archivo Black',weight:400}); tx('alt',sb,cx,cy+d*.3,n(34),Th.fg,{w:d*.7,weight:700,ls:3,up:true});
      if(wide){ tx('firma',fm,W*.72,H*.4,n(44),Th.acfg,{w:W*.4,weight:800}); tx('tel',t1,W*.72,H*.54,n(34),Th.acfg,{w:W*.4,weight:600}); it.push(mk({t:'logo',x:W*.72,y:H*.22,w:n(190)})); } else { it.push(mk({t:'logo',x:W/2,y:m+tS+n(40),w:n(190)})); mid(H-bS-m-n(30),Th.acfg); } break; }
    case 17:{ rc(0,0,W,H,Th.bg); ci(W*.86,H*.18,Math.max(W,H)*.62,Th.ac); ci(W*.86,H*.18,Math.max(W,H)*.42,Th.bg2); it.push(mk({t:'logo',x:m+n(90),y:m+tS+n(45),w:n(190)})); const w0=wide?W*.62:W-2*m, r=hx(m,H*(wide?.42:.58),'c',w0,H*.34,Th.fg,'left',n(150),{font:'Montserrat',weight:800}); rc(m,r.bot+n(24),n(110),n(8),Th.ac);
      const iy=r.bot+n(96); it.push(mk({t:'shape',kind:'ikon',ic:'pin',x:m+n(28),y:iy,w:n(56),h:n(56),color:Th.ac,plain:true,alpha:1})); tx('alt',sb,m+n(70)+(w0-n(70))/2,iy,n(38),Th.fg,{align:'left',w:w0-n(70),weight:600}); it.push(mk({t:'shape',kind:'ikon',ic:'tel',x:m+n(28),y:iy+n(76),w:n(56),h:n(56),color:Th.ac,plain:true,alpha:1})); tx('tel',t1,m+n(70)+(w0-n(70))/2,iy+n(76),n(36),Th.fg,{align:'left',w:w0-n(70),weight:700}); tx('firma',fm,m+w0/2,H-bS-m,n(30),Th.fg,{align:'left',w:w0,weight:800}); break; }
    case 18:{ const NV='#10173A',PK='#FF4D6D'; rc(0,0,W,H,NV); it.push(Po(W/2,H*.2,W*1.2,H*.22,POLY.bant,PK)); ci(W*.88,H*.7,n(420),'#1B2560'); ci(W*.12,H*.86,n(260),'#1B2560'); 
      it.push(mk({t:'logo',x:m+n(90),y:m+tS+n(40),w:n(180)})); const w0=wide?W*.7:W-2*m, r=hx(m,H*.52,'c',w0,H*.34,'#FFFFFF','left',n(170),{font:'Archivo Black',weight:400,up:true}); const pw=Math.min(w0,mw(sb,n(34),700,0)+n(80)); rc(m,r.bot+n(26),pw,n(66),PK,{radius:999}); tx('alt',sb,m+pw/2,r.bot+n(59),n(34),'#FFFFFF',{w:pw,weight:700}); mid(H-bS-m-n(30),'#FFFFFF'); break; }
    case 19:{ rc(0,0,W,H,Th.bg2); tx('dekor','“',m+n(90),m+tS+n(250),n(520),Th.ac,{align:'left',w:n(300),font:'Playfair Display',weight:800}); const w0=wide?W*.7:W-2*m-n(40), r=hx(W/2-w0/2,H*.5,'c',w0,H*.42,Th.fg,'center',n(110),{font:'Playfair Display',weight:700}); rc(W/2-n(50),r.bot+n(34),n(100),n(5),Th.ac); tx('alt',sb,W/2,r.bot+n(86),n(32),Th.fg,{w:w0,weight:600,ls:4,up:true}); it.push(mk({t:'logo',x:W-m-n(80),y:m+tS+n(60),w:n(130)})); tx('tel',t1,W/2,H-bS-m,n(26),Th.fg,{w:W-2*m,weight:600}); break; }
    case 20:{ rc(0,0,W,H,Th.bg); const cx=wide?W*.28:W/2, cy=wide?H*.5:H*.35, d=Math.min(W*.66,H*.5)*(wide?1.2:1); ci(cx,cy,d*1.18,Th.bg2); ci(cx,cy,d,Th.ac); it.push(mk({t:'shape',kind:'ring',x:cx,y:cy,w:d*1.1,h:d*1.1,color:Th.fg,lw:n(3),alpha:.6})); it.push(mk({t:'shape',kind:'ikon',ic:'bolt',x:cx,y:cy,w:d*.46,h:d*.46,color:Th.acfg,plain:true,alpha:1})); it.push(Po(cx+d*.46,cy-d*.42,n(150),n(150),STAR(12),'#FFC629')); tx('dekor','YENİ',cx+d*.46,cy-d*.42,n(36),'#111111',{w:n(120),weight:800});
      const x0=wide?W*.52:m, w0=wide?W*.42:W-2*m, al=wide?'left':'center', yy=wide?H*.3:cy+d*.62; const r=hx(x0,yy,wide?'c':'t',w0,H*.2,Th.fg,al,n(120),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(36),Th.fg,{align:al,w:w0,weight:500}); info(H-bS-m*.5-bH,bH,Th.fg,null); break; }
    case 21:{ rc(0,0,W,H,Th.ac); const cw=wide?W*.6:W-2*m, ch=wide?H-2*m-n(60):H*.5, cx=(W-cw)/2, cy=(H-ch)/2; rc(cx,cy,cw,ch,'#FFFFFF',{radius:n(40),shadow:'alt',gp:45}); const d=n(130); ci(W/2,cy,d,Th.ac,{shadow:'alt',gp:40}); it.push(mk({t:'shape',kind:'ikon',ic:'tel',x:W/2,y:cy,w:d*.55,h:d*.55,color:'#FFFFFF',plain:true,alpha:1}));
      const r=hx(cx+n(40),cy+d*.8,'t',cw-n(80),ch*.3,'#1B1B1B','center',n(110),{weight:800}); tx('alt',sb,W/2,r.bot+n(34),n(34),'#555555',{w:cw-n(80),weight:500}); const pw=Math.min(cw-n(80),n(520)); rc(W/2-pw/2,cy+ch-n(130),pw,n(76),Th.ac,{radius:999}); tx('tel',t1,W/2,cy+ch-n(92),n(36),Th.acfg,{w:pw,weight:800}); tx('firma',fm,W/2,H-bS-m*(wide?.7:1),n(30),Th.acfg,{w:W-2*m,weight:800}); it.push(mk({t:'logo',x:W/2,y:m+tS+n(40),w:n(180)})); break; }
    case 22:{ full('kahve-dokum',{efekt:'sicak',fy:.5}); gr(0,0,W,H*.3,'down','#000000',.55,0); gr(0,H*.42,W,H*.58,'down','#1A0D05',0,.88);
      const ty=m+tS+n(20); lab(m,ty,W-2*m,'center','#FFFFFF'); const lw=mw(sb,n(32),600,6)/2+n(30); rc(W/2-lw-n(100),ty-n(2),n(80),n(3),'#FFFFFF'); rc(W/2+lw+n(20),ty-n(2),n(80),n(3),'#FFFFFF');
      hx(m,H-bS-m-n(230),'b',W-2*m,H*.22,'#FFFFFF','center',n(190),{font:'Pacifico',weight:400,shadow:'alt',gp:40}); it.push(mk({t:'logo',x:W/2,y:H-bS-m-n(130),w:n(120)})); mid(H-bS-m-n(40),'#FFFFFF'); break; }
    case 23:{ const BG='#2A1B5E', GO='#F2C94C'; rc(0,0,W,H,BG); Fr(m*.6,m*.6,W-m*1.2,H-m*1.2,GO,n(3),.8);
      const cx=wide?W*.27:W/2, cy=wide?H*.52:H*.43, d=wide?Math.min(W*.3,H*.5):Math.min(W*.34,H*.23);
      [[2.2,.025],[1.7,.035],[1.3,.05]].forEach(g=>ci(cx,cy,d*g[0],GO,{alpha:g[1]}));
      const cp=(()=>{ const dx=.2,dy=-.06,rr=.88,N=140,O=[],C=[]; for(let i=0;i<N;i++){ const t=i/N*2*Math.PI, x=Math.cos(t), y=Math.sin(t); O.push([x,y,Math.hypot(x-dx,y-dy)>=rr]); }
        let st=O.findIndex((q,i)=>!q[2]&&O[(i+1)%N][2]); const run=[]; for(let i=1;i<=N;i++){ const q=O[(st+i)%N]; if(q[2]) run.push([q[0],q[1]]); else if(run.length) break; }
        for(let i=0;i<N;i++){ const t=i/N*2*Math.PI, x=dx+rr*Math.cos(t), y=dy+rr*Math.sin(t); if(Math.hypot(x,y)<=1) C.push([x,y]); }
        const E=run[run.length-1], d0=Math.hypot(C[0][0]-E[0],C[0][1]-E[1]), d1=Math.hypot(C[C.length-1][0]-E[0],C[C.length-1][1]-E[1]); const CC=d1<d0?C.slice().reverse():C;
        return run.concat(CC).map(q=>[(q[0]+1)/2,(q[1]+1)/2]); })();
      it.push(Po(cx,cy,d,d,cp,GO)); it.push(Po(cx+d*.3,cy-d*.12,d*.2,d*.2,STAR(5),GO));
      [[.15,.5],[.88,.45],[.78,.62],[.12,.66],[.9,.78],[.25,.82],[.62,.38]].forEach((q,j)=>{ const sz=n(14+j%3*8); it.push(Po(W*q[0],H*q[1],sz,sz,STAR(4),'#FFF1B8')); });
      const span=wide?W*.5:W, LD=n(150); [[.08,120],[.22,230],[.36,150],[.64,170],[.78,250],[.92,110]].forEach(q=>{ const x=span*(q[0]), top=n(q[1]), ccy=top+LD*.45;
        ci(x,ccy,LD*2,GO,{alpha:.035}); ci(x,ccy,LD*1.3,GO,{alpha:.06}); rc(x-n(1.5),0,n(3),top+LD*.06,GO,{alpha:.85});
        it.push(Po(x,top+LD*.06,LD*.5,LD*.2,[[.5,0],[1,1],[0,1]],GO)); rc(x-LD*.2,top+LD*.14,LD*.4,LD*.62,GO,{radius:n(20)}); rc(x-LD*.12,top+LD*.22,LD*.24,LD*.46,'#FFF1C7',{radius:n(40)}); it.push(Po(x,top+LD*.84,LD*.28,LD*.14,[[0,0],[1,0],[.5,1]],GO)); });
      const x0=wide?W*.5:m, w0=wide?W*.42:W-2*m, al=wide?'left':'center', yy=wide?H*.38:cy+d/2+n(70); const r=hx(x0,yy,wide?'c':'t',w0,H*.16,'#FFF1B8',al,n(88),{font:'Dancing Script',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(30),'#D8CFF5',{align:al,w:w0,weight:500}); mid(H-bS-m-n(78),'#FFF1B8'); it.push(mk({t:'logo',x:wide?W*.75:W/2,y:wide?m+tS+n(50):m+tS+n(50),w:n(120)})); break; }
    case 24:{ rc(0,0,W,H,Th.bg2); const cols=['#FF6B6B','#FFC857','#4ECDC4','#6C8EF5']; [[.14,.2,0],[.3,.12,1],[.7,.14,2],[.87,.24,3]].forEach(p=>{ const d=n(150); rc(W*p[0]-n(1.5),H*p[1]+d*.55,n(3),n(120),Th.fg,{alpha:.4}); ci(W*p[0],H*p[1],d,cols[p[2]],{shadow:'alt',gp:30}); }); for(let j=0;j<26;j++){ const x=(j*173%97)/97*W, y=H*.32+((j*61)%53)/53*H*.2; ci(x,y,n(10+j%4*5),cols[j%4],{alpha:.75}); }
      const w0=wide?W*.7:W-2*m, r=hx(W/2-w0/2,H*(wide?.5:.54),'c',w0,H*.3,Th.fg,'center',n(140),{font:'Pacifico',weight:400}); tx('alt',sb,W/2,r.bot+n(40),n(40),Th.fg,{w:w0,weight:600}); mid(H-bS-m-n(30),Th.fg); it.push(mk({t:'logo',x:wide?W-m-n(70):W/2,y:wide?H-m-n(40):H-bS-m-n(140),w:n(wide?110:140)})); break; }
    case 26:{ const BL='#0B2C6B',YL='#FFC629'; rc(0,0,W,H,BL);
      if(!wide){ const py=m+tS+n(20), ph=Math.round(H*.55), pw=W-2*m-n(22); rc(m+n(22),py+n(22),pw,ph,YL,{radius:n(30)}); sl(m,py,pw,ph,'sk-koni',{radius:n(30),fy:.55}); const y0=py+ph+n(80), r=hx(m,y0,'t',W-2*m,bt-y0-n(80),'#FFFFFF','left',n(112),{weight:800}); tx('alt',sb,m+(W-2*m)/2,r.bot+n(32),n(34),'#9CC3FF',{align:'left',w:W-2*m,weight:600}); info(bt,bH,'#FFFFFF',null); }
      else{ const pw=Math.round(W*.44), ph=H-2*m-n(22); rc(W-m-pw+n(22),m+n(22),pw,ph,YL,{radius:n(26)}); sl(W-m-pw-n(22),m,pw,ph,'sk-koni',{radius:n(26)}); const w0=W-pw-3*m-n(22), r=hx(m,H*.36,'c',w0,H*.34,'#FFFFFF','left',n(100),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(30),n(30),'#9CC3FF',{align:'left',w:w0,weight:600}); info(H-n(130),n(110),'#FFFFFF',null,{x0:0,w:w0+m*2}); } break; }
    case 27:{ const BL='#0B2C6B',YL='#FFC629'; rc(0,0,W,H,'#FBF6EA');
      if(!wide){ const py=m+tS, ph=Math.round(H*.5); sl(m,py,W-2*m,ph,'sk-teorik',{radius:n(30),fy:.5}); ci(W-m-n(110),py+ph,n(210),YL,{shadow:'alt',gp:40}); tx('dekor','Yeni\ndönem',W-m-n(110),py+ph,n(40),BL,{w:n(170),weight:800}); const y0=py+ph+n(120), r=hx(m,y0,'t',W-2*m,bt-y0-n(100),BL,'center',n(112),{weight:800}); tx('alt',sb,W/2,r.bot+n(34),n(34),'#6B7A99',{w:W-2*m,weight:600}); info(bt,H-bt,'#FFFFFF',BL,{a:1}); }
      else{ const pw=Math.round(W*.46); sl(m,m,pw,H-2*m,'sk-teorik',{radius:n(26),fx:.45}); ci(m+pw-n(10),m+n(80),n(170),YL,{shadow:'alt',gp:40}); tx('dekor','Yeni\ndönem',m+pw-n(10),m+n(80),n(32),BL,{w:n(140),weight:800}); const x0=m+pw+n(40), w0=W-x0-m, r=hx(x0,H*.36,'c',w0,H*.34,BL,'left',n(100),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(30),'#6B7A99',{align:'left',w:w0,weight:600}); rc(x0-n(40),H-n(150),W-x0+n(40),n(150),BL); info(H-n(130),n(130),'#FFFFFF',BL,{x0:x0-n(20),w:w0+n(40),a:1}); } break; }
    case 28:{ const NV='#0E2A5E',YL='#FFC629'; rc(0,0,W,H,NV);
      if(!wide){ const y1=m+tS, w1=Math.round(W*.64), h1=Math.round(H*.31), w2=Math.round(W*.54), h2=Math.round(H*.29), x2=W-m-w2, y2=y1+h1-n(30); sl(m,y1,w1,h1,'sk-arac',{radius:n(26),fx:.5,fy:.4}); rc(x2-n(10),y2-n(10),w2+n(20),h2+n(20),YL,{radius:n(32)}); sl(x2,y2,w2,h2,'sk-koni',{radius:n(24)}); const y0=y2+h2+n(70), r=hx(m,y0,'t',W-2*m,bt-y0-n(70),'#FFFFFF','left',n(112),{weight:800}); tx('alt',sb,m+(W-2*m)/2,r.bot+n(30),n(34),YL,{align:'left',w:W-2*m,weight:600}); info(bt,bH,'#FFFFFF',null); }
      else{ const w1=Math.round(W*.34), h1=Math.round(H*.5), x1=W-m-w1*1.5-n(10); sl(W-m-w1,m,w1,h1,'sk-arac',{radius:n(22)}); rc(W-m-w1*1.55-n(10),H-m-h1*.8-n(10),w1*1.1+n(20),h1*.8+n(20),YL,{radius:n(26)}); sl(W-m-w1*1.55,H-m-h1*.8,w1*1.1,h1*.8,'sk-koni',{radius:n(20)}); const w0=W-w1*1.8-2*m, r=hx(m,H*.34,'c',w0,H*.34,'#FFFFFF','left',n(96),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(30),n(30),YL,{align:'left',w:w0,weight:600}); info(H-n(130),n(110),'#FFFFFF',null,{x0:0,w:w0+m*2}); } break; }
    case 29:{ const BL='#0B2C6B',YL='#FFC629'; rc(0,0,W,H,YL);
      if(!wide){ const ay=m+tS+n(20), ah=Math.round(H*.5), aw=W-2*m-n(28), ax=m; rc(ax+n(28),ay+n(28),aw,ah,BL,{radius:n(30)}); sl(ax,ay,aw,ah,'sk-resepsiyon',{radius:n(30),fx:.5,fy:.45}); const y0=ay+ah+n(28)+n(60), r=hx(m,y0,'t',W-2*m,bt-y0-n(60),BL,'center',n(112),{weight:800}); tx('alt',sb,W/2,r.bot+n(32),n(34),BL,{w:W-2*m,weight:600}); info(bt,H-bt,'#FFFFFF',BL,{a:1}); }
      else{ const ah=H-2*m-n(28), aw=Math.min(W*.4,ah*.9); rc(W*.06+n(28),m+n(28),aw,ah,BL,{radius:n(30)}); sl(W*.06,m,aw,ah,'sk-resepsiyon',{radius:n(30)}); const x0=W*.06+aw+n(28)+n(60), w0=W-x0-m, r=hx(x0,H*.38,'c',w0,H*.34,BL,'left',n(96),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(30),BL,{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF',BL,{x0:x0-n(20),w:w0+n(40),a:1}); } break; }
    case 30:{ const BL='#0B2C6B',YL='#FFC629'; full('sk-rota',{fy:.5}); gr(0,0,W,H*.22,'down','#06183F',.5,0);
      it.push(mk({t:'logo',x:m+n(95),y:m+tS+n(45),w:n(190)}));
      if(!wide){ const ch=Math.round(H*.27), cy=H-bS-m-ch; rc(m,cy,W-2*m,ch,'#FFFFFF',{radius:n(30)}); rc(m+n(36),cy+n(40),n(10),ch*.42,YL); const x0=m+n(76), w0=W-2*m-n(112), r=hx(x0,cy+n(34),'t',w0,ch*.46,BL,'left',n(96),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(26),n(30),'#5B6785',{align:'left',w:w0,weight:600}); rc(m+n(36),cy+ch-n(96),W-2*m-n(72),n(3),'#E5E8F0'); tx('firma',fm,m+n(36)+(W-2*m-n(72))/4,cy+ch-n(50),n(28),BL,{align:'left',w:(W-2*m-n(72))/2,weight:800}); tx('tel',t1,W-m-n(36)-(W-2*m-n(72))/4,cy+ch-n(50),n(28),BL,{align:'right',w:(W-2*m-n(72))/2,weight:700}); }
      else{ const cw=Math.round(W*.46), ch=Math.round(H*.7); rc(m,m,cw,ch,'#FFFFFF',{radius:n(26)}); rc(m+n(30),m+n(40),n(8),n(120),YL); const x0=m+n(60), w0=cw-n(90), r=hx(x0,m+n(40),'t',w0,ch*.4,BL,'left',n(90),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(26),n(26),'#5B6785',{align:'left',w:w0,weight:600}); tx('firma',fm,x0+w0/2,m+ch-n(86),n(26),BL,{align:'left',w:w0,weight:800}); tx('tel',t1,x0+w0/2,m+ch-n(46),n(24),BL,{align:'left',w:w0,weight:700}); } break; }
    case 31:{ const BL='#0B2C6B',YL='#FFC629'; rc(0,0,W,H,'#FFFFFF');
      if(!wide){ const ph=Math.round(H*.42); sl(0,0,W,ph,'sk-teorik',{fy:.4}); rc(0,ph,W,n(12),YL); const y0=ph+n(60), r=hx(m,y0,'t',W-2*m,H*.16,BL,'left',n(104),{weight:800}); tx('alt',sb,m+(W-2*m)/2,r.bot+n(28),n(32),'#5B6785',{align:'left',w:W-2*m,weight:600});
        const st=['Kayıt','Teorik','Direksiyon','Sınav'], gy=bt-n(215), cw=(W-2*m)/4; st.forEach((s,i)=>{ const cx=m+cw*i+cw/2; ci(cx,gy+n(50),n(100),i===3?YL:BL); tx('dekor',String(i+1),cx,gy+n(50),n(46),i===3?BL:'#FFFFFF',{w:n(90),weight:800}); tx('dekor',s,cx,gy+n(128),n(26),BL,{w:cw,weight:700}); }); rc(m+cw/2,gy+n(50)-n(2),cw*3,n(4),'#D5DBEA',{alpha:.0}); info(bt,H-bt,'#FFFFFF',BL,{a:1}); }
      else{ const pw=Math.round(W*.38); sl(0,0,pw,H,'sk-teorik',{fx:.4}); rc(pw,0,n(10),H,YL); const x0=pw+m, w0=W-x0-m, r=hx(x0,m+n(10),'t',w0,H*.3,BL,'left',n(90),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(26),n(26),'#5B6785',{align:'left',w:w0,weight:600}); const st=['Kayıt','Teorik','Direksiyon','Sınav'], cw=w0/4, gy=r.bot+n(110); st.forEach((s,i)=>{ const cx=x0+cw*i+cw/2; ci(cx,gy+n(40),n(80),i===3?YL:BL); tx('dekor',String(i+1),cx,gy+n(40),n(36),i===3?BL:'#FFFFFF',{w:n(70),weight:800}); tx('dekor',s,cx,gy+n(100),n(22),BL,{w:cw,weight:700}); }); info(H-n(130),n(130),'#FFFFFF',BL,{x0:pw,w:W-pw,a:1}); } break; }
    case 32:{ const BL='#0B2C6B',YL='#FFC629'; rc(0,0,W,H,YL);
      if(!wide){ const r=hx(m,m+tS+n(10),'t',W-2*m,H*.26,BL,'left',n(150),{font:'Archivo Black',weight:400,up:true}); const d=Math.min(W*.62,(bt-r.bot)*.8), cy=r.bot+n(40)+d/2; ci(W-m-d/2,cy,d+n(36),BL); sl(W-m-d,cy-d/2,d,d,'sk-arac',{kind:'circle',fx:.5,fy:.45}); tx('alt',sb,m+(W-2*m-d)/2-n(10),cy,n(36),BL,{align:'left',w:W-2*m-d-n(30),weight:700}); info(bt,H-bt,'#FFFFFF',BL,{a:1}); }
      else{ const d=Math.min(H-2*m,W*.38); ci(W-m-d/2,H/2,d+n(30),BL); sl(W-m-d,H/2-d/2,d,d,'sk-arac',{kind:'circle'}); const w0=W-d-3*m, r=hx(m,H*.34,'c',w0,H*.36,BL,'left',n(100),{font:'Archivo Black',weight:400,up:true}); tx('alt',sb,m+w0/2,r.bot+n(30),n(30),BL,{align:'left',w:w0,weight:700}); info(H-n(130),n(130),'#FFFFFF',BL,{x0:0,w:w0+m*2,a:1}); } break; }
    case 33:{ const BL='#0B2C6B',YL='#FFC629'; full('sk-arac',{fx:.5,fy:.45}); gr(0,0,W,H*.55,'down','#06183F',.96,0); gr(0,H*.72,W,H*.28,'down','#06183F',0,.9);
      it.push(mk({t:'logo',x:W/2,y:m+tS+n(40),w:n(180)})); const w0=wide?W*.7:W-2*m; const r=hx((W-w0)/2,m+tS+n(110),'t',w0,H*.3,'#FFFFFF','center',n(120),{weight:800}); tx('alt',sb,W/2,r.bot+n(32),n(34),YL,{w:w0,weight:700,shadow:'cevre',sc:'#000000',gp:40});
      const pw=Math.min(W-2*m,mw(t1,n(44),800,0)+n(150)), py=H-bS-m-n(120); rc((W-pw)/2,py,pw,n(92),YL,{radius:999}); tx('tel',t1,W/2,py+n(46),n(44),BL,{w:pw,weight:800}); tx('firma',fm,W/2,py-n(34),n(28),'#FFFFFF',{w:W-2*m,weight:700}); break; }
    case 34:{ const RD='#B3221B',NV='#0B2C6B'; rc(0,0,W,H,'#FFFFFF');
      if(!wide){ const rh=Math.round(H*.4); rc(0,0,W,rh,RD); hx(m,m+tS+n(30),'t',W-2*m,rh*.4,'#FFFFFF','center',n(104),{weight:800});
        const d=Math.min(W*.34,H*.215), cy=rh-n(10)+d*.2; [[W*.2,'sk-resepsiyon',.86],[W*.8,'sk-teorik',.86],[W*.5,'sk-arac',1.18]].forEach(c0=>{ const dd=d*c0[2]; ci(c0[0],cy,dd+n(18),'#FFFFFF',{shadow:'alt',gp:30}); sl(c0[0]-dd/2,cy-dd/2,dd,dd,c0[1],{kind:'circle'}); });
        const y1=cy+d*.7+(bt-(cy+d*.7))*(tall?.36:.2); tx('alt',sb,W/2,y1,n(44),RD,{w:W-2*m,weight:800}); const pw=(W-2*m-n(40))/3; ['Sürüş eğitimi','Erken kayıt','Esnek saatler'].forEach((t0,i)=>{ const x=m+i*(pw+n(20)); rc(x,y1+n(60),pw,n(84),RD,{radius:n(42)}); tx('dekor',t0,x+pw/2,y1+n(102),n(30),'#FFFFFF',{w:pw-n(10),weight:700}); });
        info(bt,H-bt,'#FFFFFF',RD,{a:1}); }
      else{ rc(0,0,W*.46,H,RD); const w0=W*.46-2*m, r=hx(m,H*.36,'c',w0,H*.4,'#FFFFFF','left',n(92),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(30),n(28),'#FFE1DE',{align:'left',w:w0,weight:600}); info(H-n(130),n(110),'#FFFFFF',null,{x0:0,w:W*.46});
        const d=H*.4; [[W*.62,H*.28,'sk-resepsiyon'],[W*.86,H*.28,'sk-teorik'],[W*.74,H*.7,'sk-arac']].forEach(c0=>{ ci(c0[0],c0[1],d+n(14),'#FFFFFF',{shadow:'alt',gp:30}); sl(c0[0]-d/2,c0[1]-d/2,d,d,c0[2],{kind:'circle'}); }); } break; }
    case 35:{ const BR='#5A3A22',CR='#FBF3EA'; rc(0,0,W,H,CR);
      const chips=['Sınav öncesi pratik testler','Stres yönetimi dersleri','Detaylı trafik bilgisi','Kişiye özel eğitim planı'];
      const ch=(x0,y0,w0)=>{ const pw=(w0-n(18))/2, ph=n(74); chips.forEach((t0,i)=>{ const x=x0+(i%2)*(pw+n(18)), y=y0+Math.floor(i/2)*(ph+n(18)); rc(x,y,pw,ph,BR,{radius:ph/2}); rc(x+n(3),y+n(3),pw-n(6),ph-n(6),'#FFFFFF',{radius:ph/2}); tx('dekor',t0,x+pw/2,y+ph/2,n(24),BR,{w:pw-n(24),weight:600}); }); };
      if(!wide){ const ph=Math.round(H*.44); sl(0,0,W,ph,'sk-arac',{fy:.5}); const y0=ph+n(56), r=hx(m,y0,'t',W-2*m,H*.17,BR,'left',n(104),{weight:700}); tx('alt',sb,m+(W-2*m)/2,r.bot+n(30),n(34),'#7A6A58',{align:'left',w:W-2*m,weight:500}); ch(m,r.bot+n(80),W-2*m); info(bt,H-bt,'#FFFFFF',BR,{a:1}); }
      else{ const pw=Math.round(W*.46); sl(W-pw,0,pw,H,'sk-arac'); const w0=W-pw-2*m, r=hx(m,m+n(20),'t',w0,H*.3,BR,'left',n(84),{weight:700}); tx('alt',sb,m+w0/2,r.bot+n(26),n(26),'#7A6A58',{align:'left',w:w0,weight:500}); ch(m,r.bot+n(66),w0); info(H-n(130),n(130),'#FFFFFF',BR,{x0:0,w:W-pw,a:1}); } break; }
    case 36:{ const NV='#12233F',OR='#F4A261'; rc(0,0,W,H,NV);
      if(!wide){ const r=hx(m,m+tS+n(10),'t',W-2*m,H*.22,'#FFFFFF','left',n(118),{font:'Archivo Black',weight:400,up:true}); const py=r.bot+n(36), ph=Math.round(H*(tall?.36:.34)); sl(m,py,W-2*m,ph,'sk-arac',{radius:n(30),fy:.4}); const cy=py+ph+n(40), ch=H-bS-m-cy; rc(m,cy,W*.6,ch,OR,{radius:n(30)}); tx('alt','Neden bizi seçmelisin?',m+n(34)+(W*.6-n(68))/2,cy+n(48),n(32),NV,{align:'left',w:W*.6-n(68),weight:800}); ['Uzman eğitmenler','Kişiye özel dersler','Modern araç filosu'].forEach((t0,i)=>{ const y=cy+n(110)+i*n(58); ci(m+n(44),y,n(18),NV); tx('dekor',t0,m+n(70)+(W*.6-n(110))/2,y,n(28),NV,{align:'left',w:W*.6-n(110),weight:600}); });
        const rx=m+W*.6+n(30), rw=W-m-rx; it.push(mk({t:'logo',x:rx+rw/2,y:cy+n(50),w:Math.min(rw,n(190))})); tx('firma',fm,rx+rw/2,cy+ch*.64,n(22),'#FFFFFF',{align:'center',w:rw,weight:800}); tx('tel',t1,rx+rw/2,cy+ch*.64+n(40),n(22),'#FFFFFF',{align:'center',w:rw,weight:600}); }
      else{ const pw=Math.round(W*.46); sl(W-m-pw,m,pw,H-2*m,'sk-arac',{radius:n(28)}); const w0=W-pw-3*m, r=hx(m,m+n(10),'t',w0,H*.3,'#FFFFFF','left',n(84),{font:'Archivo Black',weight:400,up:true}); rc(m,r.bot+n(30),w0,H*.34,OR,{radius:n(26)}); tx('alt','Neden bizi seçmelisin?',m+w0/2,r.bot+n(70),n(26),NV,{align:'left',w:w0-n(40),weight:800}); ['Uzman eğitmenler','Kişiye özel dersler','Modern araç filosu'].forEach((t0,i)=>{ const y=r.bot+n(116)+i*n(46); ci(m+n(34),y,n(14),NV); tx('dekor',t0,m+n(54)+(w0-n(70))/2,y,n(24),NV,{align:'left',w:w0-n(70),weight:600}); }); info(H-n(120),n(100),'#FFFFFF',null,{x0:0,w:W-pw-m}); } break; }
    case 37:{ const NV='#0B2C6B',BLU='#2F6FE0'; rc(0,0,W,H,'#FFFFFF'); const items=['Ehliyet programı','Esnek ders saatleri','Deneyimli eğitmenler','Otomatik araç dersleri'];
      if(!wide){ const r=hx(m,m+tS+n(10),'t',W-2*m,H*.2,NV,'left',n(112),{font:'Archivo Black',weight:400,up:true}); const py=r.bot+n(26), pw=Math.min(W-2*m,mw(sb,n(30),600,0)+n(70)); rc(m,py,pw,n(66),NV,{radius:n(33)}); tx('alt',sb,m+pw/2,py+n(33),n(30),'#FFFFFF',{w:pw,weight:600});
        const my=py+n(120), d=Math.min(W*.44,bt-my-n(30)); items.forEach((t0,i)=>{ const y=my+n(40)+i*n(76); ck(m+n(20),y,n(40),NV,'#FFFFFF'); tx('dekor',t0,m+n(54)+(W-2*m-d-n(80))/2,y,n(26),NV,{align:'left',w:W-2*m-d-n(80),weight:600}); });
        const cx=W-m-d/2, cy=my+d/2+n(10); ci(cx,cy,d+n(24),NV); sl(cx-d/2,cy-d/2,d,d,'sk-koni',{kind:'circle'}); ci(cx-d*.42,cy+d*.42,d*.42,'#FFFFFF',{shadow:'alt',gp:30}); tx('dekor','%25\nİNDİRİM',cx-d*.42,cy+d*.42,n(30),NV,{w:d*.38,weight:800}); info(bt,H-bt,'#FFFFFF',NV,{a:1}); }
      else{ const d=Math.min(H-2*m,W*.38); ci(W-m-d/2,H/2,d+n(24),NV); sl(W-m-d,H/2-d/2,d,d,'sk-koni',{kind:'circle'}); ci(W-m-d-n(10),H*.78,n(130),'#FFFFFF',{shadow:'alt',gp:30}); tx('dekor','%25\nİNDİRİM',W-m-d-n(10),H*.78,n(26),NV,{w:n(110),weight:800}); const w0=W-d-3*m, r=hx(m,m,'t',w0,H*.28,NV,'left',n(80),{font:'Archivo Black',weight:400,up:true}); items.forEach((t0,i)=>{ const y=r.bot+n(50)+i*n(52); ck(m+n(16),y,n(32),NV,'#FFFFFF'); tx('dekor',t0,m+n(44)+(w0-n(44))/2,y,n(24),NV,{align:'left',w:w0-n(44),weight:600}); }); info(H-n(130),n(130),'#FFFFFF',NV,{x0:0,w:W-d-2*m,a:1}); } break; }
    case 38:{ full('sk-arac',{fx:.5,fy:.45}); rc(0,0,W,H,'#0A1424',{alpha:.7}); const items=['Trafik ışıklarına uy','Dur levhasında dur','Hız sınırını aşma','Güvenle ve sakin sür'];
      const x0=m, w0=wide?W*.6:W-2*m; const r=hx(x0,m+tS+n(20),'t',w0,H*.26,'#FFFFFF','left',n(118),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(32),n(36),'#FFC629',{align:'left',w:w0,weight:600});
      const y0=r.bot+n(120), gap=wide?n(52):n(118); items.forEach((t0,i)=>{ const y=y0+i*gap; ci(x0+n(10),y,n(14),'#FFC629'); tx('dekor',t0,x0+n(36)+(w0-n(36))/2,y,wide?n(26):n(40),'#FFFFFF',{align:'left',w:w0-n(36),weight:600}); rc(x0,y+gap*.46,w0,n(2),'#FFFFFF',{alpha:.28}); });
      it.push(mk({t:'logo',x:m+n(95),y:H-bS-m-n(30)+0,w:n(190)})); tx('tel',t1,W-m-n(180),H-bS-m-n(30),n(34),'#FFFFFF',{align:'right',w:n(360),weight:800}); break; }
    case 39:{ const YL='#F5B921'; full('og-galeri',{fy:.5}); rc(0,0,W,H,'#0B0D12',{alpha:.4}); gr(0,H*.45,W,H*.55,'down','#000000',0,.92); gr(0,0,W,H*.32,'down','#000000',.65,0);
      it.push(mk({t:'logo',x:W/2,y:m+tS+n(40),w:n(180)})); const r=hx(m,m+tS+n(100),'t',W-2*m,H*.3,'#FFFFFF','center',n(330),{font:'Bebas Neue',weight:400,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(40),n(36),'#E6E9EF',{w:W-2*m,weight:600});
      const pw=n(440); rc(m,bt-n(170),pw,n(110),YL,{radius:n(55)}); tx('dekor','₺1.250.000',m+pw/2,bt-n(115),n(52),'#111111',{w:pw-n(40),weight:800}); info(bt,H-bt,'#FFFFFF','#000000',{a:.55}); break; }
    case 40:{ const YL='#F5B921'; rc(0,0,W,H,'#0E0E10'); gr(0,0,W,H,'down','#2A2A2E',.5,0);
      const r=hx(m,m+tS+n(30),'t',wide?W*.44:W-2*m,H*.26,YL,wide?'left':'center',n(260),{font:'Bebas Neue',weight:400,up:true,ls:6}); const ph=Math.round(H*(wide?.62:tall?.4:.34)), pw=Math.round(W*(wide?.46:.82)), py=wide?H*.2:r.bot-n(40), px=(W-pw)/2;
      if(!wide){ const ph2=Math.max(n(300),bt-py-n(330)); sl(px,py,pw,ph2,'og-test',{radius:n(30),fy:.5}); ci(m+n(120),py+ph2-n(45),n(230),YL,{shadow:'alt',gp:40}); tx('dekor','GÜNLÜK',m+n(120),py+ph2-n(87),n(24),'#111111',{w:n(170),weight:800}); tx('dekor','₺1.500',m+n(120),py+ph2-n(43),n(48),'#111111',{w:n(190),weight:800}); tx('dekor','başlayan fiyat',m+n(120),py+ph2-n(2),n(20),'#111111',{w:n(170),weight:700}); ctRow(bt-n(185),YL,'#FFFFFF','#111111'); info(bt,H-bt,'#FFFFFF','#050506',{a:1}); }
      else{ sl(W*.5,m,W*.5-m,H-2*m,'og-test',{radius:n(26)}); tx('alt',sb,m+(W*.4)/2,r.bot+n(40),n(30),'#FFFFFF',{align:'left',w:W*.4,weight:600}); rc(m,r.bot+n(90),n(300),n(80),YL,{radius:n(40)}); tx('dekor','₺1.500 / gün',m+n(150),r.bot+n(130),n(34),'#111111',{w:n(270),weight:800}); info(H-n(130),n(130),'#FFFFFF','#050506',{x0:0,w:W*.5,a:1}); } break; }
    case 41:{ const RD='#C1262E'; rc(0,0,W,H,'#F2F2F2'); it.push(Po(W*.72,H*.5,W*.9,H*1.1,[[.78,0],[1,0],[1,1],[0,1]],RD));
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W*.7,H*.22,'#111111','left',n(104),{font:'Archivo Black',weight:400}); tx('alt',sb,m+(W*.6)/2,r.bot+n(30),n(28),'#333333',{align:'left',w:W*.6,weight:500}); const ph=Math.round(H*.4); sl(m,r.bot+n(90),W-2*m,ph,'og-galeri',{radius:n(30),fy:.5}); rc(m,r.bot+n(90)+ph+n(30),n(260),n(70),'#1A1A1A',{radius:n(8)}); tx('dekor','Detaylı bilgi',m+n(130),r.bot+n(90)+ph+n(65),n(28),'#FFFFFF',{w:n(240),weight:700}); info(bt,H-bt,'#FFFFFF','#1A1A1A',{a:1}); }
      else{ const w0=W*.42, r=hx(m,m+n(20),'t',w0,H*.34,'#111111','left',n(80),{font:'Archivo Black',weight:400}); tx('alt',sb,m+w0/2,r.bot+n(26),n(24),'#333333',{align:'left',w:w0,weight:500}); rc(m,r.bot+n(80),n(250),n(66),'#1A1A1A',{radius:n(8)}); tx('dekor','Detaylı bilgi',m+n(125),r.bot+n(113),n(26),'#FFFFFF',{w:n(230),weight:700}); sl(W*.46,m,W*.54-m,H-2*m,'og-galeri',{radius:n(26)}); info(H-n(130),n(130),'#FFFFFF','#1A1A1A',{x0:0,w:W*.46,a:1}); } break; }
    case 42:{ const DR='#6B0F14'; rc(0,0,W,H,DR); gr(0,0,W,H,'down','#000000',0,.45);
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W-2*m,H*.2,'#FFFFFF','left',n(112),{font:'Archivo Black',weight:400}); ['Teslimatta ödeme','Modern araç filosu','7/24 destek','En iyi fiyat'].forEach((t0,i)=>{ const y=r.bot+n(70)+i*n(70); ck(m+n(20),y,n(40),'#FFFFFF',DR); tx('dekor',t0,m+n(60)+(W*.5)/2,y,n(32),'#FFFFFF',{align:'left',w:W*.5,weight:700}); });
        rc(W-m-n(250),r.bot+n(48),n(250),n(120),'#3F0709',{radius:n(14)}); tx('dekor','Açılışa özel\n%25 indirim',W-m-n(125),r.bot+n(108),n(30),'#FFFFFF',{w:n(220),weight:800}); const py=r.bot+n(370), ph=bt-py-n(30); sl(m,py,W-2*m,Math.max(ph,n(200)),'og-test',{radius:n(28),fy:.5}); info(bt,bH,'#FFFFFF',null); }
      else{ const w0=W*.46, r=hx(m,m+n(10),'t',w0,H*.3,'#FFFFFF','left',n(80),{font:'Archivo Black',weight:400}); ['Teslimatta ödeme','Modern araç filosu','7/24 destek','En iyi fiyat'].forEach((t0,i)=>{ const y=r.bot+n(44)+i*n(46); ck(m+n(14),y,n(30),'#FFFFFF',DR); tx('dekor',t0,m+n(44)+(w0-n(44))/2,y,n(24),'#FFFFFF',{align:'left',w:w0-n(44),weight:700}); }); sl(W*.52,m,W*.48-m,H-2*m,'og-test',{radius:n(26)}); info(H-n(120),n(100),'#FFFFFF',null,{x0:0,w:W*.5}); } break; }
    case 43:{ rc(0,0,W,H,'#1637C9'); gr(0,0,W,H,'down','#0A1760',0,.8);
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W-2*m,H*.26,'#FFFFFF','center',n(150),{font:'Bebas Neue',weight:400,up:true}); tx('alt',sb,W/2,r.bot+n(30),n(32),'#DCE3FF',{w:W-2*m,weight:500}); const ph=Math.round(Math.min(H*(tall?.46:.36),bt-r.bot-n(250))); sl(m,r.bot+n(80),W-2*m,ph,'og-test',{radius:n(36),fy:.5}); const by=r.bot+n(80)+ph+n(50); rc(m,by,n(300),n(84),'#FFFFFF',{radius:n(42)}); tx('dekor','HEMEN ARA',m+n(150),by+n(42),n(30),'#0A1760',{w:n(280),weight:800}); tx('tel',t1,m+n(330)+(W-m-n(330)-m)/2,by+n(42),n(30),'#FFFFFF',{align:'left',w:W-n(330)-2*m,weight:700}); info(bt,H-bt,'#FFFFFF','#050B30',{a:1}); }
      else{ const w0=W*.44, r=hx(m,m,'t',w0,H*.4,'#FFFFFF','left',n(100),{font:'Bebas Neue',weight:400,up:true}); tx('alt',sb,m+w0/2,r.bot+n(26),n(26),'#DCE3FF',{align:'left',w:w0,weight:500}); rc(m,r.bot+n(80),n(250),n(70),'#FFFFFF',{radius:n(35)}); tx('dekor','HEMEN ARA',m+n(125),r.bot+n(115),n(26),'#0A1760',{w:n(230),weight:800}); tx('tel',t1,m+n(280)+(w0-n(280))/2,r.bot+n(115),n(28),'#FFFFFF',{align:'left',w:w0-n(280),weight:700}); sl(W*.5,m,W*.5-m,H-2*m,'og-test',{radius:n(30)}); info(H-n(120),n(100),'#FFFFFF',null,{x0:0,w:W*.5}); } break; }
    case 44:{ rc(0,0,W,H,'#1A0507'); const MR='#7A1218';
      if(!wide){ it.push(Po(W*.35,H*.4,W*.8,H*1.1,[[0,0],[1,0],[.7,1],[0,1]],MR)); const r=hx(m,m+tS+n(20),'t',W*.7,H*.34,'#FFFFFF','left',n(100),{font:'Bebas Neue',weight:400,up:true}); const x0=m, w0=W*.6; tx('dekor','Kaliteli araçlar, uygun fiyatlar ve profesyonel hizmet tek çatı altında.',x0+w0/2,r.bot+n(90),n(28),'#F3D9DA',{align:'left',w:w0,weight:500}); rc(m,r.bot+n(200),n(330),n(76),'#FFFFFF'); tx('dekor','Galerimizi ziyaret et',m+n(165),r.bot+n(238),n(26),'#1A0507',{w:n(310),weight:700}); const ph=Math.round(H*.4), py=H-bS-ph-n(150); sl(W*.3,py,W*.7,ph,'og-galeri',{fx:.7,fy:.5}); info(bt,H-bt,'#FFFFFF','#0E0204',{a:1}); }
      else{ it.push(Po(W*.3,H/2,W*.6,H,[[0,0],[1,0],[.75,1],[0,1]],MR)); const w0=W*.38, r=hx(m,m,'t',w0,H*.4,'#FFFFFF','left',n(84),{font:'Bebas Neue',weight:400,up:true}); tx('dekor','Kaliteli araçlar, uygun fiyatlar ve profesyonel hizmet tek çatı altında.',m+w0/2,r.bot+n(70),n(24),'#F3D9DA',{align:'left',w:w0,weight:500}); rc(m,r.bot+n(150),n(300),n(66),'#FFFFFF'); tx('dekor','Galerimizi ziyaret et',m+n(150),r.bot+n(183),n(24),'#1A0507',{w:n(280),weight:700}); sl(W*.45,0,W*.55,H,'og-galeri',{fx:.7}); info(H-n(120),n(100),'#FFFFFF',null,{x0:0,w:W*.45}); } break; }
    case 45:{ rc(0,0,W,H,'#F4F4F4'); const GR='#BDBDBD',YL='#F5B921'; it.push(Po(W*.3,H*.4,W*.7,H*.9,[[0,0],[1,0],[.55,1],[0,1]],GR));
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W*.62,H*.3,'#1A1A1A','left',n(120),{font:'Archivo Black',weight:400,up:true}); rc(m,r.bot+n(24),n(150),n(10),YL); tx('alt',sb,m+(W*.6)/2,r.bot+n(70),n(28),'#333333',{align:'left',w:W*.6,weight:600}); const py=r.bot+n(110), ph=Math.max(n(300),bt-py-n(330)); sl(m,py,W-2*m,ph,'og-test',{radius:n(30)}); it.push(Po(W-m-n(110),py+ph*.2,n(200),n(220),POLY.eskenar,'#1A1A1A')); tx('dekor','GÜNLÜK',W-m-n(110),py+ph*.2-n(40),n(22),YL,{w:n(150),weight:800}); tx('dekor','₺1.500',W-m-n(110),py+ph*.2+n(4),n(40),'#FFFFFF',{w:n(160),weight:800});
        ctRow(bt-n(185),YL,'#222222','#111111'); info(bt,H-bt,'#FFFFFF','#1A1A1A',{a:1}); }
      else{ const w0=W*.42, r=hx(m,m,'t',w0,H*.36,'#1A1A1A','left',n(90),{font:'Archivo Black',weight:400,up:true}); tx('alt',sb,m+w0/2,r.bot+n(24),n(24),'#333333',{align:'left',w:w0,weight:600}); sl(W*.48,m,W*.52-m,H-2*m,'og-test',{radius:n(26)}); info(H-n(130),n(130),'#FFFFFF','#1A1A1A',{x0:0,w:W*.48,a:1}); } break; }
    case 46:{ full('og-sozlesme',{fx:.5,fy:.5}); rc(0,0,W,H,'#0B0D12',{alpha:.55}); gr(0,0,W,H*.45,'down','#000000',.8,0);
      it.push(mk({t:'logo',x:W/2,y:m+tS+n(40),w:n(180)})); const r=hx(m,m+tS+n(100),'t',W-2*m,H*.26,'#FFFFFF','center',n(130),{font:'Archivo Black',weight:400,up:true}); tx('alt',sb,W/2,r.bot+n(34),n(32),'#F5B921',{w:W-2*m,weight:700});
      const pw=Math.min(W-2*m,n(640)), py=H-bS-m-n(260); rc((W-pw)/2,py,pw,n(110),'#F5B921',{radius:n(55)}); tx('tel',t1,W/2,py+n(55),n(52),'#111111',{w:pw,weight:800}); tx('firma',fm,W/2,py+n(160),n(30),'#FFFFFF',{w:W-2*m,weight:700}); tx('dekor','Anında sözleşme · Hızlı teslimat',W/2,py+n(206),n(24),'#D0D4DC',{w:W-2*m,weight:500}); break; }
    case 47:{ const BR='#6B4F3A'; rc(0,0,W,H,'#CDB59A'); gr(0,0,W,H,'down','#8A6A4D',0,.55); rc(0,H*.62,W,H*.38,'#EADBC8',{alpha:.0});
      if(!wide){ const pw=n(520); it.push(mk({t:'shape',kind:'frame',x:W/2,y:m+tS+n(27),w:pw,h:n(54),color:'#F5EBDD',lw:n(2),alpha:1})); tx('alt','Mobilya koleksiyonu',W/2,m+tS+n(27),n(24),'#F5EBDD',{w:pw-n(20),weight:600,ls:5,up:true});
        const r=hx(m,m+tS+n(90),'t',W-2*m,H*.3,'#F7EEE1','center',n(240),{font:'Bebas Neue',weight:400,up:true}); const py=r.bot-n(60), ph=Math.round(H*.34); sl(m,py+n(80),W-2*m,ph,'mo-salon',{radius:n(30),fy:.6}); const ty=py+n(80)+ph+n(40), tw=(W-2*m-n(40))/3; ['mo-yatak','mo-yemek','mo-kitap'].forEach((im,i)=>{ const x=m+i*(tw+n(20)); rc(x-n(6),ty-n(6),tw+n(12),n(150)+n(12),'#FFFFFF',{radius:n(16)}); sl(x,ty,tw,n(150),im,{radius:n(12)}); });
        rc(0,bt+n(20),W,H-bt-n(20),BR); info(bt,H-bt,'#FFFFFF','#3A332B',{a:1}); }
      else{ const r=hx(m,m+n(10),'t',W*.46,H*.5,'#F7EEE1','left',n(190),{font:'Bebas Neue',weight:400,up:true}); tx('alt',sb,m+W*.23,r.bot+n(30),n(24),'#F5EBDD',{align:'left',w:W*.44,weight:600,ls:5,up:true}); sl(W*.5,m,W*.5-m,H-2*m,'mo-salon',{radius:n(28)}); info(H-n(130),n(130),'#FFFFFF','#3A332B',{x0:0,w:W*.5,a:1}); } break; }
    case 48:{ rc(0,0,W,H,'#FFFFFF');
      if(!wide){ const ph=Math.round(H*.62); sl(0,0,W,ph,'mo-calisma',{fy:.55}); gr(0,ph*.5,W,ph*.5,'down','#000000',0,.55); const r=hx(m,ph-n(40),'b',W-2*m,H*.2,'#FFFFFF','left',n(112),{weight:800}); tx('alt',sb,m+(W-2*m)/2,H*.72,n(32),'#333333',{align:'left',w:W-2*m,weight:600}); tx('dekor','Aydınlık, sade ve şık yaşam alanları için koleksiyonumuzu keşfet.',m+(W-2*m-n(300))/2,H*.79,n(26),'#666666',{align:'left',w:W-2*m-n(300),weight:400}); rc(W-m-n(270),H*.74,n(270),n(76),'#222222',{radius:n(8)}); tx('dekor','Hemen incele',W-m-n(135),H*.74+n(38),n(28),'#FFFFFF',{w:n(250),weight:700}); info(bt,H-bt,'#FFFFFF','#222222',{a:1}); }
      else{ sl(0,0,W*.56,H,'mo-calisma'); const x0=W*.56+m*.8, w0=W-x0-m, r=hx(x0,m,'t',w0,H*.4,'#222222','left',n(78),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(24),n(24),'#555555',{align:'left',w:w0,weight:600}); rc(x0,r.bot+n(80),n(240),n(66),'#222222',{radius:n(8)}); tx('dekor','Hemen incele',x0+n(120),r.bot+n(113),n(24),'#FFFFFF',{w:n(220),weight:700}); info(H-n(120),n(100),'#222222',null,{x0:x0-n(20),w:w0+n(40)}); } break; }
    case 49:{ rc(0,0,W,H,'#1D1B19');
      if(!wide){ const ph=Math.round(H*.62); sl(0,0,W,ph,'mo-yemek',{fy:.5}); rc(m,ph+n(50),n(5),H-ph-n(50)-bS-m-n(80),'#E8D9C3'); const x0=m+n(34), w0=W-2*m-n(34), r=hx(x0,ph+n(50),'t',w0,H*.18,'#FFFFFF','left',n(96),{font:'Cormorant Garamond',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(28),n(28),'#D8C8B0',{align:'left',w:w0,weight:500,ls:4,up:true}); tx('tel',t1,x0+w0/2,r.bot+n(88),n(30),'#FFFFFF',{align:'left',w:w0,weight:700}); it.push(mk({t:'logo',x:W-m-n(95),y:H-bS-m-n(30),w:n(190)})); }
      else{ sl(W*.46,0,W*.54,H,'mo-yemek'); const w0=W*.46-2*m, r=hx(m+n(30),H*.28,'c',w0-n(30),H*.4,'#FFFFFF','left',n(80),{font:'Cormorant Garamond',weight:700,up:true}); rc(m,r.top,n(5),r.h,'#E8D9C3'); tx('alt',sb,m+n(30)+(w0-n(30))/2,r.bot+n(26),n(22),'#D8C8B0',{align:'left',w:w0-n(30),weight:500,ls:3,up:true}); info(H-n(120),n(100),'#FFFFFF',null,{x0:0,w:W*.46}); } break; }
    case 50:{ full('mo-kitap',{fy:.5}); rc(0,0,W,H,'#6B6B66',{alpha:.45}); const YL='#E8C547'; Fr(m,m+tS*.6,W-2*m,H-2*m-tS*.6-bS*.6,YL,n(3));
      const x0=m+n(50), w0=W-2*m-n(100); tx('alt',sb,x0+w0/2,m+tS+n(70),n(30),'#FFFFFF',{align:'left',w:w0,weight:800,ls:3,up:true}); const r=hx(x0,m+tS+n(140),'t',w0,H*.2,'#FFFFFF','left',n(80),{weight:800,up:true});
      tx('dekor','Hemen al, %50’ye varan\nindirimi yakala!',x0+(w0*.6)/2,H*.55,n(30),'#FFFFFF',{align:'left',w:w0*.6,weight:600}); tx('dekor','%50\nİNDİRİM',x0+(w0*.7)/2,H*.73,n(96),'#FFFFFF',{align:'left',w:w0*.7,weight:800}); it.push(mk({t:'logo',x:W-m-n(140),y:H-bS-m-n(80),w:n(190)})); tx('tel',t1,x0+w0/2,H-bS-m-n(60),n(30),'#FFFFFF',{align:'left',w:w0,weight:700}); break; }
    case 51:{ full('mo-salon',{fy:.6}); gr(0,0,W,H*.6,'down','#F4F0E8',.95,0); rc(0,0,W,H,'#F4F0E8',{alpha:.0});
      const r=hx(m,m+tS+n(40),'t',W-2*m,H*.16,'#7A5A44','center',n(120),{font:'Great Vibes',weight:400}); tx('alt','MOBİLYA',W/2,r.bot+n(20),n(104),'#3D3128',{w:W-2*m,weight:800,ls:3,font:'Playfair Display'}); tx('dekor',sb,W/2,r.bot+n(110),n(30),'#5A4A3C',{w:W-2*m,weight:500}); gr(0,H*.7,W,H*.3,'down','#000000',0,.78); it.push(mk({t:'logo',x:W/2,y:H-bS-m-n(110),w:n(190)})); tx('firma',fm,W/2,H-bS-m-n(40),n(28),'#FFFFFF',{w:W-2*m,weight:800}); tx('tel',t1,W/2,H-bS-m,n(26),'#FFFFFF',{w:W-2*m,weight:600}); break; }
    case 52:{ rc(0,0,W,H,'#6F8F7A'); if(!wide){ rc(W*.5,0,W*.5,H,'#CFAE7E'); const r=hx(m,m+tS+n(30),'t',W*.5-m-n(50),H*.3,'#FFFFFF','left',n(84),{font:'Playfair Display',weight:700}); tx('alt',sb,m+(W*.42)/2,r.bot+n(30),n(24),'#EAF2EC',{align:'left',w:W*.42,weight:500}); const ph=Math.round(H*.34); sl(m,H*.38,W-2*m,ph,'mo-yatak',{radius:n(30),fy:.55}); tx('dekor','Yatak odası ve oturma\ngrupları yeni sezon\nkoleksiyonunda.',m+(W*.5)/2,H*.38+ph+n(100),n(30),'#FFFFFF',{align:'left',w:W*.5,weight:500}); info(bt,H-bt,'#FFFFFF','#3D5A48',{a:1}); }
      else{ rc(W*.5,0,W*.5,H,'#CFAE7E'); const r=hx(m,m,'t',W*.42,H*.4,'#FFFFFF','left',n(70),{font:'Playfair Display',weight:700}); sl(W*.32,H*.3,W*.62,H*.62,'mo-yatak',{radius:n(26)}); info(H-n(130),n(130),'#FFFFFF','#3D5A48',{x0:0,w:W*.3,a:1}); } break; }
    case 53:{ const YE='#F2CD4B'; rc(0,0,W,H,YE); gr(0,0,W,H,'down','#FFF3B0',.6,0);
      if(!wide){ const r=hx(m,m+tS+n(30),'t',W-2*m,H*.24,'#1C1C1C','center',n(124),{weight:800,up:true}); const d=Math.min(W*.66,(bt-r.bot)*.78), cy=r.bot+n(30)+d/2; ci(W/2,cy,d+n(30),'#FFFFFF',{shadow:'alt',gp:40}); sl(W/2-d/2,cy-d/2,d,d,'mo-salon',{kind:'circle',fy:.5}); { const bx=W/2+d*.4, by=cy-d*.38; ci(bx,by,n(230),'#D7263D',{shadow:'alt',gp:30}); tx('dekor','%50\nİNDİRİM',bx,by,n(46),'#FFFFFF',{w:n(210),weight:800}); } tx('alt',sb,W/2,cy+d/2+n(50),n(32),'#1C1C1C',{w:W-2*m,weight:700}); info(bt,H-bt,'#FFFFFF','#1C1C1C',{a:1}); }
      else{ const d=Math.min(H-2*m,W*.4); ci(W-m-d/2,H/2,d+n(24),'#FFFFFF'); sl(W-m-d,H/2-d/2,d,d,'mo-salon',{kind:'circle'}); const w0=W-d-3*m, r=hx(m,m,'t',w0,H*.36,'#1C1C1C','left',n(84),{weight:800,up:true}); tx('dekor','%50 İNDİRİM',m+w0/2,r.bot+n(50),n(54),'#1C1C1C',{align:'left',w:w0,weight:800}); info(H-n(130),n(130),'#FFFFFF','#1C1C1C',{x0:0,w:w0+m,a:1}); } break; }
    case 54:{ rc(0,0,W,H,'#F6F2EC');
      if(!wide){ const gw=(W-2*m-n(24))/2, gy=m+tS, h1=Math.round(H*.3), h2=Math.round(H*.14); sl(m,gy,gw,h1,'mo-yatak',{radius:n(22)}); sl(m+gw+n(24),gy,gw,h2,'mo-yemek',{radius:n(22)}); sl(m+gw+n(24),gy+h2+n(24),gw,h1-h2-n(24),'mo-kitap',{radius:n(22)}); rc(m,gy+h1+n(24),gw,n(76),'#3D2E24'); tx('dekor','Hemen incele',m+gw/2,gy+h1+n(24)+n(38),n(26),'#FFFFFF',{w:gw-n(10),weight:700}); const ty=gy+h1+n(24)+n(76)+n(24); sl(m,ty,W-2*m,Math.round(H*.2),'mo-salon',{radius:n(22),fy:.6}); const y0=ty+Math.round(H*.2)+n(50); hx(m,y0,'t',W-2*m,H*.14,'#2B2118','center',n(96),{font:'Playfair Display',weight:700,up:true}); tx('tel',t1,W/2,bt-n(20),n(28),'#5A4A3C',{w:W-2*m,weight:600}); info(bt,H-bt,'#FFFFFF','#2B2118',{a:1}); }
      else{ const gw=(W*.5-2*m-n(24))/2; sl(m,m,gw,H*.46,'mo-yatak',{radius:n(20)}); sl(m+gw+n(24),m,gw,H*.34,'mo-yemek',{radius:n(20)}); sl(m,m+H*.46+n(24),W*.5-2*m,H-2*m-H*.46-n(24),'mo-salon',{radius:n(20)}); const x0=W*.5+m, w0=W-x0-m, r=hx(x0,H*.3,'c',w0,H*.4,'#2B2118','left',n(76),{font:'Playfair Display',weight:700,up:true}); info(H-n(130),n(130),'#FFFFFF','#2B2118',{x0:x0-n(20),w:w0+n(40),a:1}); } break; }
    case 55:{ rc(0,0,W,H,'#FFFFFF'); const GD='#B79154',MR='#7A2E3B';
      if(!wide){ rc(0,H*.55,W,H*.45,'#D8B58A'); const r=hx(m,m+tS+n(20),'t',W*.62,H*.28,'#1C1C1C','left',n(100),{font:'Playfair Display',weight:700}); tx('dekor',sb,m+(W*.58)/2,r.bot+n(30),n(28),'#333333',{align:'left',w:W*.58,weight:500}); it.push(Po(W-m-n(90),m+tS+n(150),n(180),n(300),[[0,0],[1,0],[1,1],[.5,.82],[0,1]],GD)); tx('dekor','%50’ye varan\nindirim',W-m-n(90),m+tS+n(140),n(26),'#FFFFFF',{w:n(150),weight:800}); const ph=Math.round(H*.34), py=H*.42; sl(m,py,W-2*m,ph,'mo-salon',{radius:n(26),fy:.6}); rc(m,py+ph+n(40),n(280),n(76),'#1C1C1C'); tx('dekor','Hemen sipariş ver',m+n(140),py+ph+n(78),n(26),'#FFFFFF',{w:n(260),weight:700}); tx('tel',t1,W-m-n(180),py+ph+n(78),n(28),'#1C1C1C',{align:'right',w:n(340),weight:800}); rc(0,bt,W,H-bt,'#1C1C1C'); it.push(mk({t:'logo',x:m+n(95),y:bt+(H-bt)/2,w:n(190)})); tx('firma',fm,W-m-n(160),bt+(H-bt)/2,n(28),'#FFFFFF',{align:'right',w:n(320),weight:800}); }
      else{ const w0=W*.44, r=hx(m,m,'t',w0,H*.4,'#1C1C1C','left',n(80),{font:'Playfair Display',weight:700}); tx('dekor',sb,m+w0/2,r.bot+n(26),n(24),'#333333',{align:'left',w:w0,weight:500}); sl(W*.48,m,W*.52-m,H-2*m,'mo-salon',{radius:n(24)}); info(H-n(130),n(130),'#FFFFFF','#1C1C1C',{x0:0,w:W*.48,a:1}); } break; }
    case 56:{ const NV='#0F1E40',BL='#4A6FD6'; rc(0,0,W,H,NV);
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W-2*m,H*.2,'#FFFFFF','center',n(100),{weight:800}); tx('alt',sb,W/2,r.bot+n(30),n(28),'#C9D3EE',{w:W-2*m,weight:500}); const pw=(W-2*m-n(30))/2, py=r.bot+n(80), ph=Math.round(H*(tall?.3:.34)); sl(m,py,pw,ph,'sa-muayene',{radius:n(14),fx:.35}); sl(m+pw+n(30),py,pw,ph,'sa-yasli',{radius:n(14),fy:.35}); tx('dekor','Uzm. Dr. Ayşe Yılmaz\nİç Hastalıkları',m+pw/2,py+ph+n(60),n(26),'#FFFFFF',{w:pw,weight:600,align:'left'}); tx('dekor','Uzm. Dr. Can Demir\nKadın Doğum',m+pw+n(30)+pw/2,py+ph+n(60),n(26),'#FFFFFF',{w:pw,weight:600,align:'left'}); const by=py+ph+n(130); rc(W/2-n(210),by,n(420),n(80),BL,{radius:n(10)}); tx('tel',t1,W/2,by+n(40),n(38),'#FFFFFF',{w:n(400),weight:800}); tx('dekor','Randevunuzu bizi arayarak kolayca alabilirsiniz.',W/2,by+n(130),n(26),'#C9D3EE',{w:W-2*m,weight:500}); info(bt,H-bt,'#FFFFFF','#081430',{a:1}); }
      else{ const w0=W*.4, r=hx(m,m+n(10),'t',w0,H*.4,'#FFFFFF','left',n(80),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(24),n(22),'#C9D3EE',{align:'left',w:w0,weight:500}); rc(m,r.bot+n(80),n(330),n(66),BL,{radius:n(10)}); tx('tel',t1,m+n(165),r.bot+n(113),n(30),'#FFFFFF',{w:n(310),weight:800}); const pw=(W*.5-2*m)/2; sl(W*.45,m,pw+n(30),H-2*m,'sa-muayene',{radius:n(14),fx:.35}); sl(W*.45+pw+n(60),m,pw-n(20),H-2*m,'sa-yasli',{radius:n(14)}); info(H-n(110),n(90),'#FFFFFF',null,{x0:0,w:W*.42}); } break; }
    case 57:{ const RD='#E0323B',BL='#3C73C9'; rc(0,0,W,H,'#F2F7FC');
      const pills=['Kalp hastalıkları tanı ve tedavisi','Kardiyovasküler cerrahi','Anjiyografi ve kateterizasyon','Ritim bozuklukları tedavisi','Kalp yetersizliği tedavisi'];
      if(!wide){ sl(0,H*.12,W*.5,H*.62,'sa-muayene',{radius:0,fx:.3}); const r=hx(W*.5+m*.8,m+tS+n(10),'t',W*.5-m*1.6,H*.3,RD,'center',n(96),{weight:800}); const px=W*.5+m*.8, pw=W*.5-m*1.6, pyy=Math.min(H*.78,bt-n(160)); pills.forEach((t0,i)=>{ const y=r.bot+n(30)+i*n(106); rc(px,y,pw,n(92),BL,{radius:n(46)}); tx('dekor',t0,px+pw/2,y+n(46),n(22),'#FFFFFF',{w:pw-n(36),weight:600}); }); rc(m,pyy,n(250),n(60),BL,{radius:n(30)}); tx('dekor','@sağlıkmerkezi',m+n(125),pyy+n(30),n(24),'#FFFFFF',{w:n(230),weight:600}); rc(m,pyy+n(76),n(250),n(60),BL,{radius:n(30)}); tx('tel',t1,m+n(125),pyy+n(106),n(24),'#FFFFFF',{w:n(230),weight:600}); info(bt,H-bt,'#FFFFFF','#1F3D73',{a:1}); }
      else{ const w0=W*.3, r=hx(m,m,'t',w0,H*.5,RD,'left',n(80),{weight:800}); sl(W*.34,0,W*.28,H,'sa-muayene',{fx:.3}); const px=W*.62+m*.8, pw=W*.38-m*1.6, ty=(H-(5*n(98)-n(18)))/2; pills.forEach((t0,i)=>{ const y=ty+i*n(98); rc(px,y,pw,n(80),BL,{radius:n(40)}); tx('dekor',t0,px+pw/2,y+n(40),n(20),'#FFFFFF',{w:pw-n(30),weight:600}); }); info(H-n(120),n(120),'#FFFFFF','#1F3D73',{x0:0,w:W*.34,a:1,fs:.7}); } break; }
    case 58:{ const BL='#2F6FB5'; rc(0,0,W,H,'#FFFFFF'); it.push(Po(W*.12,H*.07,W*.24,H*.14,[[0,0],[1,0],[0,1]],BL)); it.push(Po(W-W*.15,H-H*.1,W*.3,H*.2,[[1,0],[1,1],[0,1]],BL));
      if(!wide){ const r=hx(W*.3,m+tS+n(110),'t',W*.64-m,H*.3,BL,'right',n(96),{weight:800,up:true}); tx('alt',sb,W-m-(W*.5)/2,r.bot+n(34),n(26),'#3A4A60',{align:'right',w:W*.5,weight:500}); sl(m,tall?H*.35:H*.3,W*.54,tall?H*.5:H*.56,'sa-yasli',{radius:n(24)}); tx('dekor','Detaylı bilgi  »',W-m-(W*.34)/2,H*.62,n(28),BL,{w:W*.34,align:'right',weight:800}); tx('firma',fm,W-m-(W*.34)/2,H*.72,n(24),'#1F3D73',{align:'right',w:W*.34,weight:800}); tx('tel',t1,W-m-(W*.34)/2,H*.72+n(40),n(24),'#1F3D73',{align:'right',w:W*.34,weight:600}); rc(m-n(14),m+tS+n(30)-n(50),n(300),n(100),'#1F3D73',{radius:n(50)}); it.push(mk({t:'logo',x:m+n(95),y:m+tS+n(30),w:n(190)})); }
      else{ sl(m,m,W*.34,H-2*m,'sa-yasli',{radius:n(24)}); const x0=W*.42, w0=W-x0-m, r=hx(x0,m+n(20),'t',w0,H*.4,BL,'right',n(78),{weight:800,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(26),n(22),'#3A4A60',{align:'right',w:w0,weight:500}); tx('firma',fm,x0+w0/2,r.bot+n(110),n(28),'#1F3D73',{align:'right',w:w0,weight:800}); tx('tel',t1,x0+w0/2,r.bot+n(160),n(30),'#1F3D73',{align:'right',w:w0,weight:800}); rc(x0+w0-n(280),r.bot+n(230),n(280),n(70),BL,{radius:n(35)}); tx('dekor','Detaylı bilgi  »',x0+w0-n(140),r.bot+n(265),n(26),'#FFFFFF',{w:n(260),weight:800}); } break; }
    case 59:{ rc(0,0,W,H,'#1B8FA0'); gr(0,0,W,H,'down','#0E5F78',0,.6);
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W-2*m,H*.24,'#FFFFFF','left',n(100),{weight:800,up:true}); tx('alt',sb,m+(W-2*m)/2,r.bot+n(28),n(28),'#D9F2F5',{align:'left',w:W-2*m,weight:500}); const ph=Math.round(H*.4), py=r.bot+n(80); sl(m,py,W-2*m,ph,'sa-tansiyon',{radius:n(34),fx:.4}); ci(W-m-n(110),py,n(210),'#FFFFFF',{shadow:'alt',gp:40}); tx('dekor','%30\nİNDİRİM',W-m-n(110),py,n(34),'#0E5F78',{w:n(170),weight:800}); info(bt,H-bt,'#FFFFFF','#0B3F52',{a:1}); }
      else{ const w0=W*.42, r=hx(m,m+n(10),'t',w0,H*.4,'#FFFFFF','left',n(80),{weight:800,up:true}); tx('alt',sb,m+w0/2,r.bot+n(24),n(22),'#D9F2F5',{align:'left',w:w0,weight:500}); rc(m,r.bot+n(80),n(340),n(72),'#FFFFFF',{radius:n(36)}); tx('tel',t1,m+n(170),r.bot+n(116),n(30),'#0E5F78',{w:n(320),weight:800}); sl(W*.48,m,W*.52-m,H-2*m,'sa-tansiyon',{radius:n(30)}); ci(W*.48,H*.3,n(160),'#FFFFFF'); tx('dekor','%30\nİNDİRİM',W*.48,H*.3,n(28),'#0E5F78',{w:n(130),weight:800}); info(H-n(110),n(90),'#FFFFFF',null,{x0:0,w:W*.46}); } break; }
    case 60:{ const NV='#1B3A6B',BL='#2F80D0'; rc(0,0,W,H,'#DCEFFA'); gr(0,H*.5,W,H*.5,'down','#7FB8EA',0,.7);
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W-2*m,H*.2,NV,'center',n(104),{weight:800,up:true}); tx('alt',sb,W/2,r.bot+n(28),n(28),'#34567F',{w:W-2*m,weight:500}); const ph=Math.round(H*.3), py=r.bot+n(70); sl(m,py,W-2*m,ph,'sa-hemsire',{radius:n(28),fy:.4}); const cw=(W-2*m-n(30))/2, cy=py+ph+n(36); ['Günde 7-8 saat uyudun mu?','Günde 2 litre su içtin mi?'].forEach((t0,i)=>{ const x=m+i*(cw+n(30)); rc(x,cy,cw,n(110),'#FFFFFF',{radius:n(16)}); ck(x+n(40),cy+n(55),n(44),BL,'#FFFFFF'); tx('dekor',t0,x+n(70)+(cw-n(90))/2,cy+n(55),n(24),NV,{align:'left',w:cw-n(90),weight:700}); }); rc(W/2-n(190),cy+n(140),n(380),n(76),NV,{radius:n(38)}); tx('dekor','Kaydet ve paylaş',W/2,cy+n(178),n(28),'#FFFFFF',{w:n(360),weight:700}); info(bt,H-bt,'#FFFFFF',NV,{a:1}); }
      else{ const w0=W*.42, r=hx(m,m+n(10),'t',w0,H*.4,NV,'left',n(80),{weight:800,up:true}); tx('alt',sb,m+w0/2,r.bot+n(24),n(22),'#34567F',{align:'left',w:w0,weight:500}); ['Günde 7-8 saat uyudun mu?','Günde 2 litre su içtin mi?'].forEach((t0,i)=>{ const y=r.bot+n(80)+i*n(84); rc(m,y,w0,n(68),'#FFFFFF',{radius:n(14)}); ck(m+n(36),y+n(34),n(36),BL,'#FFFFFF'); tx('dekor',t0,m+n(64)+(w0-n(80))/2,y+n(34),n(22),NV,{align:'left',w:w0-n(80),weight:700}); }); sl(W*.5,m,W*.5-m,H-2*m,'sa-hemsire',{radius:n(28)}); info(H-n(130),n(130),'#FFFFFF',NV,{x0:0,w:W*.46,a:1}); } break; }
    case 61:{ full('sa-muayene',{fx:.5,fy:.5}); const IN='#3B4FA0'; ci(W*.92,H*(wide?.4:.12),Math.max(W,H)*(wide?.9:.95),IN,{alpha:.95});
      if(!wide){ const r=hx(W*.42,m+tS+n(40),'t',W*.52-m,H*.3,'#FFFFFF','right',n(90),{weight:800}); tx('alt',sb,W-m-(W*.44)/2,r.bot+n(30),n(26),'#E1E6FA',{align:'right',w:W*.44,weight:500}); rc(0,H*.76,W*.7,H*.15,IN); tx('dekor','Bizi ziyaret edin',m+(W*.5)/2,H*.8,n(24),'#E1E6FA',{align:'left',w:W*.5,weight:500}); tx('tel',t1,m+(W*.6)/2,H*.86,n(44),'#FFFFFF',{align:'left',w:W*.6,weight:800}); it.push(mk({t:'logo',x:W-m-n(95),y:H-bS-m,w:n(180)})); }
      else{ const x0=W*.5, w0=W*.46, r=hx(x0,m+n(30),'t',w0,H*.4,'#FFFFFF','right',n(80),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(26),n(24),'#E1E6FA',{align:'right',w:w0,weight:500}); rc(0,H*.78,W*.45,H*.22,IN); tx('tel',t1,m+(W*.4)/2,H*.9,n(40),'#FFFFFF',{align:'left',w:W*.4,weight:800}); } break; }
    case 62:{ const TE='#0F766E'; rc(0,0,W,H,'#0E2B3A'); 
      if(!wide){ const r=hx(m,m+tS+n(20),'t',W-2*m,H*.22,'#FFFFFF','left',n(100),{weight:800}); tx('alt',sb,m+(W-2*m)/2,r.bot+n(28),n(28),'#7FE0D3',{align:'left',w:W-2*m,weight:600}); const ph=Math.round(H*.36), py=r.bot+n(80); sl(m,py,W-2*m,ph,'sa-fizyo',{radius:n(30),fy:.4}); ['Fizik tedavi','Rehabilitasyon','Ağrı tedavisi'].forEach((t0,i)=>{ const pw=(W-2*m-n(40))/3, x=m+i*(pw+n(20)); rc(x,py+ph+n(36),pw,n(70),TE,{radius:n(35)}); tx('dekor',t0,x+pw/2,py+ph+n(71),n(24),'#FFFFFF',{w:pw-n(10),weight:700}); }); info(bt,H-bt,'#FFFFFF','#081C27',{a:1}); }
      else{ const w0=W*.42, r=hx(m,m+n(10),'t',w0,H*.4,'#FFFFFF','left',n(80),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(24),n(22),'#7FE0D3',{align:'left',w:w0,weight:600}); ['Fizik tedavi','Rehabilitasyon','Ağrı tedavisi'].forEach((t0,i)=>{ const y=r.bot+n(80)+i*n(84), pw=Math.min(w0*.62,n(420)); rc(m,y,pw,n(66),'#0F766E',{radius:n(33)}); tx('dekor',t0,m+pw/2,y+n(33),n(26),'#FFFFFF',{w:pw-n(20),weight:700}); }); sl(W*.48,m,W*.52-m,H-2*m,'sa-fizyo',{radius:n(30)}); info(H-n(110),n(90),'#FFFFFF',null,{x0:0,w:W*.46}); } break; }
    case 63:{ const GR='#2E7D6B'; rc(0,0,W,H,'#E6F4EF');
      if(!wide){ const d=Math.min(W*.72,H*.38), cy=m+tS+d/2+n(10); ci(W/2,cy,d+n(30),'#FFFFFF',{shadow:'alt',gp:30}); sl(W/2-d/2,cy-d/2,d,d,'sa-cocuk',{kind:'circle',fx:.3,fy:.5}); const r=hx(m,cy+d/2+n(40),'t',W-2*m,H*.16,GR,'center',n(100),{weight:800}); tx('alt',sb,W/2,r.bot+n(26),n(28),'#4F7F72',{w:W-2*m,weight:500}); ['Aşı takvimi','Büyüme takibi','Genel muayene'].forEach((t0,i)=>{ const pw=(W-2*m-n(40))/3, x=m+i*(pw+n(20)), y=r.bot+n(76); rc(x,y,pw,n(70),GR,{radius:n(35)}); tx('dekor',t0,x+pw/2,y+n(35),n(24),'#FFFFFF',{w:pw-n(10),weight:700}); }); info(bt,H-bt,'#FFFFFF',GR,{a:1}); }
      else{ const d=Math.min(H-2*m,W*.4); ci(W-m-d/2,H/2,d+n(24),'#FFFFFF'); sl(W-m-d,H/2-d/2,d,d,'sa-cocuk',{kind:'circle',fx:.3}); const w0=W-d-3*m, r=hx(m,m+n(10),'t',w0,H*.4,GR,'left',n(80),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(24),n(22),'#4F7F72',{align:'left',w:w0,weight:500}); ['Aşı takvimi','Büyüme takibi','Genel muayene'].forEach((t0,i)=>{ const y=r.bot+n(80)+i*n(84), pw=Math.min(w0*.62,n(420)); rc(m,y,pw,n(66),GR,{radius:n(33)}); tx('dekor',t0,m+pw/2,y+n(33),n(26),'#FFFFFF',{w:pw-n(20),weight:700}); }); info(H-n(130),n(130),'#FFFFFF',GR,{x0:0,w:w0+m,a:1}); } break; }
    case 64:{ full('dg-6',{fy:.5}); rc(0,0,W,H,'#0B0B0B',{alpha:.38}); gr(0,H*.55,W,H*.45,'down','#000000',0,.6);
      const r=hx(m,H*.46,'c',W-2*m,H*.3,'#FFFFFF','center',n(130),{font:'Cormorant Garamond',weight:700,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(44),n(30),'#F2EDE6',{w:W-2*m,weight:500,ls:8,up:true}); rc(W/2-n(60),r.top-n(40),n(120),n(3),'#E8D9B5'); info(bt,H-bt,'#FFFFFF','#14110E',{a:1}); break; }
    case 65:{ full('dg-3',{fy:.4}); rc(0,0,W,H,'#3A2E22',{alpha:.55}); gr(0,0,W,H,'down','#1C150E',.1,.6);
      const r=hx(m,H*.44,'c',W-2*m,H*.3,'#F4E9D8','center',n(190),{font:'Great Vibes',weight:400}); tx('alt',sb,W/2,r.bot+n(30),n(30),'#EADCC4',{w:W-2*m,weight:500,ls:9,up:true}); const bw=n(330); rc(W/2-bw/2,r.bot+n(100),bw,n(76),'#F4E9D8',{radius:n(38),alpha:.18}); tx('dekor','Davetlisiniz',W/2,r.bot+n(138),n(28),'#F4E9D8',{w:bw-n(20),weight:600}); info(bt,H-bt,'#FFFFFF','#1C150E',{a:1}); break; }
    case 66:{ rc(0,0,W,H,'#FAF8F5'); const IN='#2B2622';
      if(!wide){ const px=m*1.4, pw=W-2*px, py=m+tS+n(10), ph=Math.round((bt-py)*.66); rc(px-n(14),py-n(14),pw+n(28),ph+n(28),'#FFFFFF',{radius:n(6)}); sl(px,py,pw,ph,'dg-3',{fy:.35}); const r=hx(m,py+ph+n(50),'t',W-2*m,H*.15,IN,'center',n(150),{font:'Great Vibes',weight:400}); tx('alt',sb,W/2,r.bot+n(26),n(26),'#6B625A',{w:W-2*m,weight:500,ls:8,up:true}); info(bt,H-bt,'#FFFFFF',IN,{a:1}); }
      else{ const pw=W*.38, ph=H-2*m; rc(m-n(12),m-n(12),pw+n(24),ph+n(24),'#FFFFFF'); sl(m,m,pw,ph,'dg-3',{fy:.35}); const x0=W*.5, w0=W-x0-m, r=hx(x0,H*.3,'c',w0,H*.3,IN,'center',n(110),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(24),'#6B625A',{w:w0,weight:500,ls:8,up:true}); info(H-n(130),n(130),'#FFFFFF',IN,{x0:x0-n(20),w:W-x0+n(20),a:1,fs:.62}); } break; }
    case 67:{ rc(0,0,W,H,'#FFFFFF'); const IN='#2B2622';
      if(!wide){ sl(0,0,W,Math.round(H*.62),'dg-1',{fy:.3}); gr(0,H*.36,W,H*.27,'down','#FFFFFF',0,1); tx('dekor','Mutlu Evlilik',W/2,H*.645,n(28),'#6B625A',{w:W-2*m,weight:600,ls:12,up:true}); const r=hx(m,H*.675,'t',W-2*m,H*.14,IN,'center',n(140),{font:'Great Vibes',weight:400}); tx('alt',sb,W/2,r.bot+n(30),n(28),'#6B625A',{w:W*.74,weight:500}); info(bt,H-bt,'#FFFFFF',IN,{a:1}); }
      else{ sl(0,0,W*.42,H,'dg-1',{fy:.3}); gr(W*.3,0,W*.14,H,'right','#FFFFFF',0,1); const x0=W*.46, w0=W-x0-m; tx('dekor','Mutlu Evlilik',x0+w0/2,H*.22,n(24),'#6B625A',{w:w0,weight:600,ls:10,up:true}); const r=hx(x0,H*.28,'t',w0,H*.3,IN,'center',n(110),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(26),'#6B625A',{w:w0*.9,weight:500}); info(H-n(130),n(130),'#FFFFFF',IN,{x0:W*.5,w:W*.5,a:1,fs:.8}); } break; }
    case 68:{ rc(0,0,W,H,'#262A22'); const CR='#F2ECDD';
      if(!wide){ const gx=m, cw=W*.34, gy=m+tS+n(10), ch=Math.round((bt-gy-n(60))/3)-n(20); [['dg-4',.2],['dg-5',.3],['dg-8',.3]].forEach((q,i)=>{ const y=gy+i*(ch+n(30)); rc(gx-n(10),y-n(10),cw+n(20),ch+n(20),CR); sl(gx,y,cw,ch,q[0],{fy:q[1]}); }); const bx=gx+cw+n(36), bw=W-bx-m, bh=bt-gy-n(60); sl(bx,gy,bw,bh,'dg-1',{fy:.3,radius:n(6)}); rc(bx,gy+bh-n(210),bw,n(210),'#1B1E18',{alpha:.78}); tx('alt',sb,bx+bw/2,gy+bh-n(150),n(22),'#E3D9C0',{w:bw-n(30),weight:500,ls:6,up:true}); tx('baslik',hd,bx+bw/2,gy+bh-n(70),n(78),CR,{w:bw-n(24),font:'Great Vibes',weight:400}); info(bt,H-bt,'#FFFFFF','#14160F',{a:1}); }
      else{ const gy=m, ch=H-2*m, cw=W*.16; [['dg-4',.2],['dg-5',.3],['dg-8',.3]].forEach((q,i)=>{ const x=m+i*(cw+n(24)); rc(x-n(8),gy-n(8),cw+n(16),ch+n(16),CR); sl(x,gy,cw,ch,q[0],{fy:q[1]}); }); const x0=m+3*(cw+n(24))+n(20), w0=W-x0-m, r=hx(x0,H*.38,'c',w0,H*.4,CR,'center',n(124),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(24),'#E3D9C0',{w:w0,weight:500,ls:6,up:true}); rc(x0+w0/2-n(50),r.bot+n(84),n(100),n(2),'#C9B88A'); info(H-n(130),n(130),'#FFFFFF','#14160F',{x0:W*.56,w:W*.44,a:1,fs:.7}); } break; }
    case 69:{ rc(0,0,W,H,'#F8F3E8'); const GD='#B79154',IN='#3D3328';
      if(!wide){ const py=m+tS+n(60), pw=W*.52, ph=Math.round(H*.42); sl(W-m-pw,py,pw,ph,'dg-2',{fx:.62}); tx('dekor','SAVE THE DATE',m+(W*.4)/2,py-n(40),n(24),GD,{w:W*.4,align:'left',weight:700,ls:8}); hx(m,py+n(10),'t',W*.36,ph*.7,IN,'left',n(100),{font:'Cormorant Garamond',weight:700,up:true}); tx('alt',sb,m+(W*.4)/2,py+ph+n(40),n(24),'#6B5B45',{w:W*.4,align:'left',weight:600}); const sy=py+ph+n(110), sw=(W-2*m-n(40))/3, sh=Math.min(Math.round(bt-sy-n(50)),sw*1.25); [['dg-4',.2],['dg-5',.3],['dg-8',.3]].forEach((q,i)=>{ const x=m+i*(sw+n(20)); rc(x-n(6),sy-n(6),sw+n(12),sh+n(12),'#FFFFFF'); sl(x,sy,sw,sh,q[0],{fy:q[1]}); }); info(bt,H-bt,'#FFFFFF','#2B241B',{a:1}); }
      else{ sl(W*.46,m,W*.54-m,H-2*m,'dg-2',{fx:.62}); const w0=W*.4, r=hx(m,m+n(50),'t',w0,H*.5,IN,'left',n(96),{font:'Cormorant Garamond',weight:700,up:true}); tx('dekor','SAVE THE DATE',m+w0/2,m,n(22),GD,{w:w0,align:'left',weight:700,ls:8}); tx('alt',sb,m+w0/2,r.bot+n(30),n(24),'#6B5B45',{w:w0,align:'left',weight:600}); info(H-n(130),n(130),'#FFFFFF','#2B241B',{x0:0,w:W*.46,a:1,fs:.8}); } break; }
    case 70:{ rc(0,0,W,H,'#FFFFFF'); const IN='#2B2622';
      if(!wide){ const px=m, pw=W-2*m, py=m+tS, ph=Math.round(H*.56); sl(px,py,pw,ph,'dg-3',{fy:.35}); rc(px-n(0),py+ph,pw,n(3),'#E8E2D8'); const r=hx(m,py+ph+n(60),'t',W-2*m,H*.16,IN,'center',n(120),{font:'Cormorant Garamond',weight:700,up:true,ls:4}); tx('alt',sb,W/2,r.bot+n(30),n(26),'#6B625A',{w:W-2*m,weight:500,ls:10,up:true}); info(bt,H-bt,'#FFFFFF',IN,{a:1}); }
      else{ sl(m,m,W*.5,H-2*m,'dg-7',{fy:.5}); const x0=W*.58, w0=W-x0-m, r=hx(x0,H*.3,'c',w0,H*.35,IN,'center',n(96),{font:'Cormorant Garamond',weight:700,up:true,ls:4}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(24),'#6B625A',{w:w0,weight:500,ls:8,up:true}); info(H-n(130),n(130),'#FFFFFF',IN,{x0:x0-n(20),w:W-x0+n(20),a:1,fs:.8}); } break; }
    case 71:{ const DK='#1E1B17';
      if(!wide){ rc(0,0,W,H,DK); sl(0,0,W,H*.5,'dg-7',{fy:.3}); tx('dekor','SAVE THE DATE',W/2,H*.545,n(24),'#D9C69A',{w:W-2*m,weight:700,ls:10}); rc(W/2-n(60),H*.575,n(120),n(2),'#D9C69A'); const r=hx(m,H*.6,'t',W-2*m,H*.16,'#FFFFFF','center',n(150),{font:'Great Vibes',weight:400}); tx('alt',sb,W/2,r.bot+n(30),n(28),'#CFC7B4',{w:W*.8,weight:500}); tx('tel',t1,W/2,r.bot+n(110),n(34),'#D9C69A',{w:W-2*m,weight:700,ls:3}); info(bt,H-bt,'#FFFFFF','#14110E',{a:1}); }
      else{ const px=W*.6; rc(0,0,W,H,DK); sl(0,0,px,H,'dg-7',{fy:.5,fx:.8}); rc(px,0,W-px,H,DK,{alpha:.96}); const w0=W-px-2*m, x0=px+m; tx('dekor','SAVE THE DATE',x0+w0/2,H*.18,n(22),'#D9C69A',{w:w0,weight:700,ls:8}); const r=hx(x0,H*.24,'t',w0,H*.3,'#FFFFFF','center',n(100),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(22),'#CFC7B4',{w:w0,weight:500}); tx('tel',t1,x0+w0/2,r.bot+n(90),n(28),'#D9C69A',{w:w0,weight:700}); info(H-n(130),n(130),'#FFFFFF','#14110E',{x0:px,w:W-px,a:1,fs:.8}); } break; }
    case 72:{ rc(0,0,W,H,'#EFEDEA'); const IN='#2B2622';
      if(!wide){ const r=hx(m,m+tS+n(10),'t',W-2*m,H*.14,IN,'center',n(150),{font:'Great Vibes',weight:400}); const gy=r.bot+n(50), gh=Math.round(bt-gy-n(170)), gw=(W-2*m-n(40))/3; [['dg-3',.35,0],['dg-9',.4,n(60)],['dg-8',.3,0]].forEach((q,i)=>{ const x=m+i*(gw+n(20)), y=gy+q[2], h2=gh-q[2]*(i===1?1:0); sl(x,y,gw,i===1?gh-n(60):gh,q[0],{fy:q[1],radius:n(20)}); }); tx('alt',sb,W/2,gy+gh+n(50),n(26),'#6B625A',{w:W-2*m,weight:600,ls:10,up:true}); tx('firma',fm,W/2,gy+gh+n(110),n(28),IN,{w:W-2*m,weight:700,ls:5,up:true}); info(bt,H-bt,'#FFFFFF',IN,{a:1}); }
      else{ const gw=(W*.62-2*m-n(40))/3, gh=H-2*m; [['dg-3',.35],['dg-9',.4],['dg-8',.3]].forEach((q,i)=>{ const x=m+i*(gw+n(20)); sl(x,m,gw,gh,q[0],{fy:q[1],radius:n(18)}); }); const x0=W*.66, w0=W-x0-m, r=hx(x0,H*.4,'c',w0,H*.34,IN,'center',n(120),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(22),'#6B625A',{w:w0,weight:600,ls:8,up:true}); rc(x0+w0/2-n(50),r.bot+n(80),n(100),n(2),'#B79B63'); info(H-n(130),n(130),'#FFFFFF',IN,{x0:W*.56,w:W*.44,a:1,fs:.7}); } break; }
    case 73:{ rc(0,0,W,H,'#EEE8DC'); const BR='#CBBBA0',IN='#4A3C2C';
      if(!wide){ const gw=(W-2*m-n(30))/2, gy=m+tS+n(10), av=Math.min(bt-gy-n(330),H*.55), h1=Math.round(av*.42), h2=Math.round(av*.58); rc(m,gy,W-2*m,h1+h2+n(100),BR,{alpha:.55}); sl(m+n(18),gy+n(18),gw-n(18),h1,'dg-6',{fy:.5}); sl(m+gw+n(30),gy+n(18),gw-n(18),h1,'dg-7',{fy:.5}); sl(m+n(18),gy+n(36)+h1,gw-n(18),h2,'dg-4',{fy:.2}); sl(m+gw+n(30),gy+n(36)+h1,gw-n(18),h2,'dg-5',{fy:.3}); const r=hx(m,gy+h1+h2+n(160),'t',W-2*m,H*.16,IN,'center',n(150),{font:'Great Vibes',weight:400}); tx('alt',sb,W/2,r.bot+n(30),n(26),'#7A6A54',{w:W-2*m,weight:500,ls:8,up:true}); info(bt,H-bt,'#FFFFFF','#2E2519',{a:1}); }
      else{ const gw=W*.26; sl(m,m,gw,H-2*m,'dg-4',{fy:.2}); sl(m+gw+n(24),m,gw,(H-2*m-n(24))*.5,'dg-6',{fy:.5}); sl(m+gw+n(24),m+(H-2*m-n(24))*.5+n(24),gw,(H-2*m-n(24))*.5,'dg-7',{fy:.5}); const x0=m+2*gw+n(60), w0=W-x0-m, r=hx(x0,H*.3,'c',w0,H*.3,IN,'center',n(96),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(22),'#7A6A54',{w:w0,weight:500,ls:6,up:true}); info(H-n(130),n(130),'#FFFFFF','#2E2519',{x0:x0-n(20),w:W-x0+n(20),a:1,fs:.8}); } break; }
    case 74:{ const NV='#13294B',TL='#4ED1B8',DK='#0B1A33'; rc(0,0,W,H,NV); const chips=['Modern sınıflar','Zengin eğitim programı','Birebir rehberlik'];
      if(!wide){ const ph=Math.round(H*(tall?.42:.54)); sl(0,0,W,ph,'ed-14',{fy:.4}); gr(0,ph-n(130),W,n(130),'down',NV,0,1); const w0=W-2*m, r=hx(m,ph+n(6),'t',w0,H*.17,'#FFFFFF','left',n(104),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(36),n(30),TL,{align:'left',w:w0,weight:700,ls:4,up:true}); let cy=r.bot+n(110); chips.forEach(c=>{ const cw=Math.min(mw(c,n(28),700,0)+n(60),w0); rc(m,cy-n(27),cw,n(54),'#FFFFFF',{radius:n(10)}); tx('dekor',c,m+cw/2,cy,n(28),NV,{w:cw-n(20),weight:700}); cy+=n(70); }); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ sl(0,0,W*.46,H,'ed-14',{fy:.4}); gr(W*.38,0,W*.08,H,'right',NV,0,1); const x0=W*.5, w0=W-x0-m, r=hx(x0,H*.12,'t',w0,H*.3,'#FFFFFF','left',n(100),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(26),TL,{align:'left',w:w0,weight:700,ls:4,up:true}); let cy=r.bot+n(100); chips.forEach(c=>{ const cw=Math.min(mw(c,n(26),700,0)+n(56),w0); rc(x0,cy-n(24),cw,n(48),'#FFFFFF',{radius:n(10)}); tx('dekor',c,x0+cw/2,cy,n(26),NV,{w:cw-n(20),weight:700}); cy+=n(62); }); info(H-n(130),n(130),'#FFFFFF',DK,{x0:W*.46,w:W*.54,a:1,fs:.7}); } break; }
    case 75:{ const NV='#13294B',OR='#E8742C'; rc(0,0,W,H,'#FFFFFF');
      if(!wide){ const ph=Math.round(H*.7); sl(0,0,W,ph,'ed-2',{fy:.3}); rc(0,ph-n(110),W,H-ph+n(110),'#FFFFFF',{radius:n(80)}); const y0=ph-n(30), w0=W-2*m, r=hx(m,y0,'t',w0,H*.15,NV,'left',n(110),{weight:800}); rc(m,r.bot+n(24),n(120),n(8),OR,{radius:n(4)}); tx('alt',sb,m+w0/2,r.bot+n(80),n(34),'#5B6577',{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF',OR,{a:1}); }
      else{ sl(W*.5,0,W*.5,H,'ed-2',{fy:.28}); rc(0,0,W*.5+n(60),H,'#FFFFFF',{radius:n(70)}); const x0=m, w0=W*.46-m, r=hx(x0,H*.14,'t',w0,H*.4,NV,'left',n(130),{weight:800}); rc(x0,r.bot+n(26),n(120),n(8),OR,{radius:n(4)}); tx('alt',sb,x0+w0/2,r.bot+n(90),n(32),'#5B6577',{align:'left',w:w0,weight:600}); const bw=n(330); rc(x0,r.bot+n(150),bw,n(70),OR,{radius:n(35)}); tx('dekor','Hemen kayıt ol',x0+bw/2,r.bot+n(185),n(28),'#FFFFFF',{w:bw-n(20),weight:800}); info(H-n(130),n(130),'#FFFFFF',OR,{x0:0,w:W*.5,a:1,fs:.7}); } break; }
    case 76:{ const NV='#0E2250',TL='#5BE3C7'; rc(0,0,W,H,NV);
      if(!wide){ const d=Math.round(W*.74), cy=m+tS+d/2+n(30); ci(W/2+n(40),cy+n(20),d+n(70),TL); sl(W/2-d/2,cy-d/2,d,d,'ed-3',{kind:'circle',fy:.5,fx:.45}); const y0=cy+d/2+n(60), r=hx(m,y0,'t',W-2*m,H*.16,'#FFFFFF','center',n(120),{font:'Archivo Black',weight:400,up:true}); const pw=Math.min(mw(sb,n(32),800,0)+n(90),W-2*m); rc(W/2-pw/2,r.bot+n(36),pw,n(66),TL,{radius:n(33)}); tx('alt',sb,W/2,r.bot+n(69),n(32),NV,{w:pw-n(20),weight:800}); info(bt,H-bt,'#FFFFFF','#081634',{a:1}); }
      else{ const d=Math.round(H*.8), cx=W*.74, cy=H*.46; ci(cx+n(20),cy+n(14),d+n(50),TL); sl(cx-d/2,cy-d/2,d,d,'ed-3',{kind:'circle',fy:.5,fx:.45}); const x0=m, w0=W*.46-m, r=hx(x0,H*.2,'t',w0,H*.4,'#FFFFFF','left',n(110),{font:'Archivo Black',weight:400,up:true}); const pw=Math.min(mw(sb,n(28),800,0)+n(80),w0); rc(x0,r.bot+n(36),pw,n(60),TL,{radius:n(30)}); tx('alt',sb,x0+pw/2,r.bot+n(66),n(28),NV,{w:pw-n(20),weight:800}); info(H-n(130),n(130),'#FFFFFF','#081634',{x0:0,w:W*.5,a:1,fs:.7}); } break; }
    case 77:{ const DK='#0A1428'; full('ed-1',{fy:.35});
      if(!wide){ gr(0,H*.3,W,H*.7,'down',DK,0,.92); gr(0,0,W,H*.15,'down',DK,.4,0); const w0=W-2*m, r=hx(m,bt-n(170),'b',w0,H*.3,'#FFFFFF','right',n(150),{font:'Oswald',weight:700,up:true}); const pw=Math.min(mw(sb,n(30),600,0)+n(90),w0), py=bt-n(138); rc(W-m-pw,py,pw,n(76),'#FFFFFF',{radius:n(38),alpha:.16}); tx('alt',sb,W-m-pw/2,py+n(38),n(30),'#FFFFFF',{w:pw-n(24),weight:600}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ gr(W*.28,0,W*.72,H,'right',DK,0,.93); const x0=W*.5, w0=W-x0-m, r=hx(x0,H*.14,'t',w0,H*.4,'#FFFFFF','right',n(128),{font:'Oswald',weight:700,up:true}); const pw=Math.min(mw(sb,n(26),600,0)+n(80),w0), py=r.bot+n(36); rc(x0+w0-pw,py,pw,n(66),'#FFFFFF',{radius:n(33),alpha:.16}); tx('alt',sb,x0+w0-pw/2,py+n(33),n(26),'#FFFFFF',{w:pw-n(20),weight:600}); info(H-n(130),n(130),'#FFFFFF',DK,{x0:W*.5,w:W*.5,a:1,fs:.7}); } break; }
    case 78:{ const BD='#2D3A3F',CH='#F6E27A'; rc(0,0,W,H,BD); const f=Math.round(m*.45); Fr(f,f,W-2*f,H-2*f,'#FFFFFF',n(3),.35);
      if(!wide){ const w0=W-2*m, ty=m+tS+n(10), r=hx(m,ty,'t',w0,H*.2,'#FFFFFF','center',n(170),{font:'Bebas Neue',weight:400,up:true,ls:3}); tx('alt',sb,W/2,r.bot+n(44),n(44),CH,{w:w0,font:'Kaushan Script',weight:400}); const py=r.bot+n(100), ph=bt-py-n(36); sl(m,py,w0,ph,'ed-4',{radius:n(24),fy:.3}); info(bt,H-bt,'#FFFFFF','#1B2427',{a:1}); }
      else{ const pw=W*.4; sl(W-pw-m,m,pw,H-2*m-n(130)+n(20),'ed-4',{radius:n(24),fy:.3}); const x0=m*1.3, w0=W-pw-2*m-x0-n(20), r=hx(x0,H*.2,'t',w0,H*.4,'#FFFFFF','left',n(150),{font:'Bebas Neue',weight:400,up:true,ls:3}); tx('alt',sb,x0+w0/2,r.bot+n(44),n(40),CH,{align:'left',w:w0,font:'Kaushan Script',weight:400}); info(H-n(130),n(130),'#FFFFFF','#1B2427',{x0:0,w:W,a:1,fs:.8}); } break; }
    case 79:{ const GN='#2F7D55',DG='#1E5A3B'; rc(0,0,W,H,GN); const L3=['Modern sınıflar','Zengin eğitim programı','Sanat, spor ve dil kulüpleri'];
      if(!wide){ const ph=Math.round(H*(tall?.34:.5)), py=m+tS; sl(m,py,W-2*m,ph,'ed-9',{radius:n(30),fy:.6}); const w0=W-2*m, r=hx(m,py+ph+n(36),'t',w0,H*.14,'#FFFFFF','left',n(96),{weight:800}); tx('alt',sb,m+w0/2,r.bot+n(32),n(32),'#CDEBD8',{align:'left',w:w0,weight:600}); let cy=r.bot+n(100); L3.forEach(c=>{ const cw=Math.min(mw(c,n(28),700,0)+n(56),w0); rc(m,cy-n(26),cw,n(52),'#FFFFFF',{radius:n(8)}); tx('dekor',c,m+cw/2,cy,n(28),DG,{w:cw-n(20),weight:700}); cy+=n(68); }); info(bt,H-bt,'#FFFFFF',DG,{a:1}); }
      else{ const pw=W*.42; sl(m,m,pw,H-2*m-n(30),'ed-9',{radius:n(26),fy:.55}); const x0=m+pw+n(50), w0=W-x0-m, r=hx(x0,H*.1,'t',w0,H*.3,'#FFFFFF','left',n(92),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(28),'#CDEBD8',{align:'left',w:w0,weight:600}); let cy=r.bot+n(90); L3.forEach(c=>{ const cw=Math.min(mw(c,n(26),700,0)+n(52),w0); rc(x0,cy-n(24),cw,n(48),'#FFFFFF',{radius:n(8)}); tx('dekor',c,x0+cw/2,cy,n(26),DG,{w:cw-n(20),weight:700}); cy+=n(60); }); info(H-n(130),n(130),'#FFFFFF',DG,{x0:W*.46,w:W*.54,a:1,fs:.7}); } break; }
    case 80:{ const NV='#13294B',YL='#F6C945'; full('ed-13',{fy:.6});
      if(!wide){ gr(0,H*.45,W,H*.55,'down','#0A1428',0,.9); tx('alt',sb,W/2,bt-n(300),n(34),'#FFFFFF',{w:W-2*m,weight:700,ls:6,up:true}); const bh=n(230), by=bt-n(250)+n(20); rc(m,by,W-2*m,bh,YL,{radius:n(16)}); hx(m+n(30),by+bh/2,'c',W-2*m-n(60),bh-n(40),NV,'center',n(104),{font:'Oswald',weight:700,up:true}); info(bt,H-bt,'#FFFFFF','#0A1428',{a:1}); }
      else{ gr(0,0,W*.6,H,'right','#0A1428',.92,0); const x0=m, w0=W*.44, bh=n(220), by=H*.3; tx('alt',sb,x0+w0/2,by-n(40),n(28),'#FFFFFF',{align:'left',w:w0,weight:700,ls:5,up:true}); rc(x0,by,w0,bh,YL,{radius:n(14)}); hx(x0+n(24),by+bh/2,'c',w0-n(48),bh-n(36),NV,'center',n(90),{font:'Oswald',weight:700,up:true}); info(H-n(130),n(130),'#FFFFFF','#0A1428',{x0:0,w:W*.56,a:1,fs:.7}); } break; }
    case 81:{ const NV='#13294B',TL='#4ED1B8'; rc(0,0,W,H,NV); const L3=['10+ yıl deneyim','Modern öğretim teknikleri','Öğrenci odaklı yaklaşım'];
      if(!wide){ const pw=W-2*m*1.6, px=(W-pw)/2, py=m+tS, ph=Math.round(H*(tall?.42:.52)); sl(px,py,pw,ph,'ed-6',{radius:Math.round(pw/2),fy:.4}); const cy0=py+ph+n(36), ch=bt-cy0-n(36); rc(m,cy0,W-2*m,ch,'#FFFFFF',{radius:n(30)}); const w0=W-2*m-n(70), r=hx(m+n(35),cy0+n(24),'t',w0,ch*.3,NV,'left',n(64),{weight:800}); tx('alt',sb,m+n(35)+w0/2,r.bot+n(28),n(24),'#5B6577',{align:'left',w:w0,weight:600}); let yy=r.bot+n(tall?120:92); L3.forEach(c=>{ ck(m+n(35)+n(20),yy,n(38),TL,'#FFFFFF'); tx('dekor',c,m+n(35)+n(66)+(w0-n(66))/2,yy,n(30),NV,{align:'left',w:w0-n(66),weight:700}); yy+=n(tall?96:68); }); info(bt,H-bt,'#FFFFFF','#0B1A33',{a:1}); }
      else{ const pw=W*.3, ph=H-2*m-n(20); sl(m,m,pw,ph,'ed-6',{radius:Math.round(pw/2),fy:.4}); const x0=m+pw+n(50), w0=W-x0-m, r=hx(x0,H*.1,'t',w0,H*.3,'#FFFFFF','left',n(92),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(26),TL,{align:'left',w:w0,weight:700,ls:3,up:true}); let yy=r.bot+n(92); L3.forEach(c=>{ ck(x0+n(16),yy,n(32),TL,NV); tx('dekor',c,x0+n(48)+(w0-n(48))/2,yy,n(26),'#FFFFFF',{align:'left',w:w0-n(48),weight:600}); yy+=n(54); }); info(H-n(130),n(130),'#FFFFFF','#0B1A33',{x0:m+pw+n(20),w:W-m-pw-n(20),a:1,fs:.7}); } break; }
    case 82:{ const NV='#13294B',OR='#E8742C'; rc(0,0,W,H,'#FFFFFF');
      if(!wide){ const ph=Math.round(H*.5); sl(0,0,W,ph,'ed-11',{fy:.5}); rc(0,ph-n(14),W,n(14),OR); const w0=W-2*m, r=hx(m,ph+n(40),'t',w0,H*.17,NV,'center',n(100),{weight:800}); tx('alt',sb,W/2,r.bot+n(34),n(30),'#5B6577',{w:w0,weight:600}); ctRow(bt-n(150),NV,'#2B3445','#FFFFFF'); info(bt,H-bt,'#FFFFFF',OR,{a:1}); }
      else{ sl(0,0,W*.5,H,'ed-11',{fy:.5}); rc(W*.5-n(12),0,n(12),H,OR); const x0=W*.54, w0=W-x0-m, r=hx(x0,H*.14,'t',w0,H*.34,NV,'left',n(92),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(26),'#5B6577',{align:'left',w:w0,weight:600}); const bw=n(330); rc(x0,r.bot+n(80),bw,n(70),OR,{radius:n(35)}); tx('dekor','Hemen kayıt ol',x0+bw/2,r.bot+n(115),n(28),'#FFFFFF',{w:bw-n(20),weight:800}); info(H-n(130),n(130),'#FFFFFF',NV,{x0:W*.5,w:W*.5,a:1,fs:.7}); } break; }
    case 83:{ const BR='#4A3C2C'; rc(0,0,W,H,'#F3EBDD');
      if(!wide){ const gy=m+tS+n(10), av=bt-gy, h1=Math.round(av*.4), h2=Math.round(av*.3), gw=(W-2*m-n(24))/2; sl(m,gy,W-2*m,h1,'ed-10',{radius:n(14),fy:.5}); sl(m,gy+h1+n(24),gw,h2,'ed-12',{radius:n(14),fy:.5}); sl(m+gw+n(24),gy+h1+n(24),gw,h2,'ed-7',{radius:n(14),fy:.5}); const y0=gy+h1+h2+n(70), r=hx(m,y0,'t',W-2*m,bt-y0-n(110),BR,'center',n(120),{font:'Playfair Display',weight:800}); tx('alt',sb,W/2,r.bot+n(36),n(28),'#7A6A55',{w:W-2*m,weight:600,ls:5,up:true}); info(bt,H-bt,'#FFFFFF',BR,{a:1}); }
      else{ const gw=W*.22, hh=H-2*m-n(20); sl(m,m,gw,hh,'ed-10',{radius:n(14),fx:.35}); sl(m+gw+n(20),m,gw,(hh-n(20))/2,'ed-12',{radius:n(14)}); sl(m+gw+n(20),m+(hh-n(20))/2+n(20),gw,(hh-n(20))/2,'ed-7',{radius:n(14)}); const x0=m+2*gw+n(60), w0=W-x0-m, r=hx(x0,H*.2,'t',w0,H*.4,BR,'center',n(150),{font:'Playfair Display',weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(40),n(26),'#7A6A55',{w:w0,weight:600,ls:5,up:true}); const bw=n(330); rc(x0+w0/2-bw/2,r.bot+n(100),bw,n(70),BR,{radius:n(35)}); tx('dekor','Kayıtlar açık',x0+w0/2,r.bot+n(135),n(28),'#FFFFFF',{w:bw-n(20),weight:800}); info(H-n(130),n(130),'#FFFFFF',BR,{x0:x0-n(20),w:W-x0+n(20),a:1,fs:.62}); } break; }
    case 84:{ const GD='#C9A24B',DK='#2B2B2E'; rc(0,0,W,H,DK); const items=['4 Yatak odası','3 Banyo','Açık mutfak','Kapalı havuz','Arka bahçe','Açık teras'];
      if(!wide){ const ph=Math.round(H*(tall?.36:.44)); sl(0,0,W,ph,'em-4',{fy:.5}); const bh=n(120), by=ph-bh/2; rc(m,by,W-2*m,bh,GD); hx(m+n(20),by+bh/2,'c',W-2*m-n(40),bh-n(24),DK,'center',n(80),{weight:800,up:true}); tx('alt',sb,W/2,by+bh+n(44),n(28),'#D9D2C2',{w:W-2*m,weight:600}); const ly=by+bh+n(130), g=n(tall?84:64), cw=(W-2*m)/2; lst(items.slice(0,3),m,ly,cw,n(30),'#FFFFFF',g,GD); lst(items.slice(3),m+cw,ly,cw,n(30),'#FFFFFF',g,GD); const th=n(tall?300:180), ty=bt-th-n(30), tw=(W-2*m-2*n(18))/3; ['em-9','em-3','em-8'].forEach((q,i)=>sl(m+i*(tw+n(18)),ty,tw,th,q,{radius:n(10)})); info(bt,H-bt,'#FFFFFF','#141416',{a:1}); }
      else{ sl(0,0,W*.5,H,'em-4',{fy:.5}); const x0=W*.54, w0=W-x0-m, bh=n(104); rc(x0,m,w0,bh,GD); hx(x0+n(16),m+bh/2,'c',w0-n(32),bh-n(20),DK,'center',n(70),{weight:800,up:true}); tx('alt',sb,x0+w0/2,m+bh+n(40),n(24),'#D9D2C2',{w:w0,weight:600}); lst(items.slice(0,4),x0,m+bh+n(110),w0,n(28),'#FFFFFF',n(56),GD); info(H-n(130),n(130),'#FFFFFF','#141416',{x0:W*.5,w:W*.5,a:1,fs:.7}); } break; }
    case 85:{ const GD='#B98B3E',NV='#262C44'; rc(0,0,W,H,'#F4EEE6'); const items=['4+1','240 m²','Site içerisinde','Kapalı otopark','Krediye uygun'];
      if(!wide){ const ph=Math.round(H*(tall?.4:.46)); sl(0,0,W,ph,'em-9',{fy:.5}); rc(0,m*.8,n(330),n(80),GD); tx('dekor','KİRALIK',n(165),m*.8+n(40),n(44),'#FFFFFF',{w:n(300),weight:800,ls:4}); const w0=W-2*m, r=hx(m,ph+n(30),'t',w0,H*.12,NV,'left',n(96),{weight:800,font:'Playfair Display'}); tx('alt',sb,m+w0/2,r.bot+n(30),n(28),'#6B6256',{align:'left',w:w0,weight:600}); lst(items,m,r.bot+n(100),w0,n(tall?38:34),NV,n(tall?100:58),GD); info(bt,H-bt,'#FFFFFF',NV,{a:1}); }
      else{ sl(0,0,W*.52,H,'em-9',{fy:.5}); rc(0,m*.6,n(260),n(64),GD); tx('dekor','KİRALIK',n(130),m*.6+n(32),n(34),'#FFFFFF',{w:n(240),weight:800,ls:4}); const x0=W*.56, w0=W-x0-m, r=hx(x0,H*.12,'t',w0,H*.26,NV,'left',n(84),{weight:800,font:'Playfair Display'}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(24),'#6B6256',{align:'left',w:w0,weight:600}); lst(items,x0,r.bot+n(90),w0,n(26),NV,n(52),GD); info(H-n(130),n(130),'#FFFFFF',NV,{x0:W*.52,w:W*.48,a:1,fs:.7}); } break; }
    case 86:{ const RD='#B71C1C'; const rt=H*(wide?.46:.5); sl(0,0,W,rt,'em-9',{fy:wide?.3:.4}); gr(0,0,W,H*.25,'down','#000000',.35,0);
      if(!wide){ const py=m+tS, pw=n(330), ph=n(150); rc(m,py,pw,ph,'#FFFFFF',{radius:n(8)}); tx('baslik','45.000 TL',m+pw/2,py+ph/2,n(52),RD,{w:pw-n(24),weight:800}); rc(0,rt,W,bt-rt,RD); const bx=m, bw=W-2*m, bh=n(190), by=rt+n(30); rc(bx,by,bw,bh,'#FFFFFF',{radius:n(8)}); hx(bx+n(24),by+bh/2,'c',bw-n(48),bh-n(40),RD,'center',n(130),{weight:800,up:true,font:'Oswald'}); tx('alt',sb,W/2,by+bh+n(70),n(34),'#FFFFFF',{w:W-2*m,weight:700,ls:3,up:true}); ctRow(bt-n(150),'#FFFFFF','#FFFFFF','#B71C1C'); info(bt,H-bt,'#FFFFFF','#2A0A0A',{a:1}); }
      else{ const pw=n(280), ph=n(110), py=m; rc(m,py,pw,ph,'#FFFFFF',{radius:n(8)}); tx('baslik','45.000 TL',m+pw/2,py+ph/2,n(40),RD,{w:pw-n(20),weight:800}); rc(0,rt,W,H-rt-n(130),RD); const bw=W*.6, bh=n(150), by=rt+n(24), bx=(W-bw)/2; rc(bx,by,bw,bh,'#FFFFFF',{radius:n(8)}); hx(bx+n(20),by+bh/2,'c',bw-n(40),bh-n(30),RD,'center',n(100),{weight:800,up:true,font:'Oswald'}); tx('alt',sb,W/2,by+bh+n(52),n(28),'#FFFFFF',{w:W-2*m,weight:700,ls:3,up:true}); info(H-n(130),n(130),'#FFFFFF','#2A0A0A',{a:1,fs:.8}); } break; }
    case 87:{ const GD='#D3B05B',DK='#2A2A2C'; rc(0,0,W,H,DK);
      if(!wide){ const w0=W-2*m, ty=m+tS, r=hx(m,ty,'t',w0,H*.2,GD,'center',n(100),{font:'Playfair Display',weight:800}); const py=r.bot+n(40), ph=Math.round((bt-py)*.56); Fr(m-n(10),py-n(10),w0+n(20),ph+n(20),GD,n(3)); sl(m,py,w0,ph,'em-4',{fy:.5}); const d=n(250), cx=m+d/2+n(20), cy=py+ph+n(40)+d/2; ci(cx,cy,d+n(14),GD); sl(cx-d/2,cy-d/2,d,d,'em-5',{kind:'circle',fy:.3}); tx('alt',sb,cx+d/2+n(30)+(W-cx-d/2-n(30)-m)/2,cy-n(20),n(28),'#FFFFFF',{align:'left',w:W-cx-d/2-n(30)-m,weight:600}); const bw=n(300); rc(W-m-bw,cy+n(20),bw,n(66),GD,{radius:n(8)}); tx('dekor','BİZE ULAŞIN',W-m-bw/2,cy+n(53),n(28),DK,{w:bw-n(20),weight:800,ls:2}); info(bt,H-bt,'#FFFFFF','#141414',{a:1}); }
      else{ const pw=W*.46; Fr(m-n(10),m-n(10),pw+n(20),H-2*m-n(130)+n(20),GD,n(3)); sl(m,m,pw,H-2*m-n(130),'em-4',{fy:.5}); const x0=m+pw+n(50), w0=W-x0-m, r=hx(x0,H*.12,'t',w0,H*.32,GD,'center',n(90),{font:'Playfair Display',weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(24),'#FFFFFF',{w:w0,weight:600}); const bw=n(300); rc(x0+w0/2-bw/2,r.bot+n(90),bw,n(66),GD,{radius:n(8)}); tx('dekor','BİZE ULAŞIN',x0+w0/2,r.bot+n(123),n(26),DK,{w:bw-n(20),weight:800,ls:2}); info(H-n(130),n(130),'#FFFFFF','#141414',{x0:m,w:W-2*m,a:1,fs:.8}); } break; }
    case 88:{ const CY='#35C4E8'; rc(0,0,W,H,'#F1F3F5');
      if(!wide){ const w0=W-2*m, ty=m+tS, r=hx(m,ty,'t',w0,H*.2,'#111111','center',n(118),{font:'Archivo Black',weight:400}); tx('alt',sb,W/2,r.bot+n(40),n(32),'#4A5360',{w:w0,weight:600}); const pw=Math.min(mw(t1,n(40),800,0)+n(100),w0), py=r.bot+n(100); rc(W/2-pw/2,py,pw,n(90),CY,{radius:n(14)}); tx('tel',t1,W/2,py+n(45),n(40),'#FFFFFF',{w:pw-n(20),weight:800}); const iy=py+n(130); sl(m,iy,w0,bt-iy-n(30),'em-6',{radius:n(24),fy:.5}); info(bt,H-bt,'#FFFFFF','#111111',{a:1}); }
      else{ const x0=m, w0=W*.5-m, r=hx(x0,H*.12,'t',w0,H*.4,'#111111','left',n(100),{font:'Archivo Black',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(26),'#4A5360',{align:'left',w:w0,weight:600}); const pw=Math.min(mw(t1,n(32),800,0)+n(80),w0), py=r.bot+n(90); rc(x0,py,pw,n(74),CY,{radius:n(12)}); tx('tel',t1,x0+pw/2,py+n(37),n(32),'#FFFFFF',{w:pw-n(20),weight:800}); sl(W*.54,m,W*.46-m,H-2*m-n(130)+n(20),'em-6',{radius:n(24),fy:.5}); info(H-n(130),n(130),'#FFFFFF','#111111',{x0:0,w:W*.5,a:1,fs:.7}); } break; }
    case 89:{ const OR='#B8651B'; rc(0,0,W,H,'#F8F3E8');
      if(!wide){ const ph=Math.round(H*(tall?.4:.44)); sl(m,m+tS,W-2*m,ph,'em-1',{radius:n(26),fy:.35}); const w0=W-2*m, y0=m+tS+ph+n(36), r=hx(m,y0,'t',w0,H*.12,OR,'left',n(100),{font:'Playfair Display',weight:800}); ['2+1','3+1','4+1'].forEach((q,i)=>{ tx('dekor',q,m+n(80)+i*n(190),r.bot+n(80),n(64),'#2B2B2B',{w:n(170),weight:700}); }); tx('alt',sb,m+w0/2,r.bot+n(170),n(32),'#6B6256',{align:'left',w:w0,weight:600}); const tw=n(440), ty=r.bot+n(230); rc(m,ty,tw,n(110),'#D3B05B',{radius:n(14)}); tx('baslik','3.990.000 ₺',m+tw/2,ty+n(55),n(52),'#FFFFFF',{w:tw-n(24),weight:800}); info(bt,H-bt,'#FFFFFF','#2B2B2B',{a:1}); }
      else{ sl(W*.5,0,W*.5,H,'em-1',{fy:.35}); const x0=m, w0=W*.46-m, r=hx(x0,H*.12,'t',w0,H*.28,OR,'left',n(92),{font:'Playfair Display',weight:800}); ['2+1','3+1','4+1'].forEach((q,i)=>{ tx('dekor',q,x0+n(60)+i*n(130),r.bot+n(60),n(44),'#2B2B2B',{w:n(120),weight:700}); }); tx('alt',sb,x0+w0/2,r.bot+n(126),n(24),'#6B6256',{align:'left',w:w0,weight:600}); const tw=n(340), ty=r.bot+n(170); rc(x0,ty,tw,n(80),'#D3B05B',{radius:n(12)}); tx('baslik','3.990.000 ₺',x0+tw/2,ty+n(40),n(38),'#FFFFFF',{w:tw-n(24),weight:800}); info(H-n(130),n(130),'#FFFFFF','#2B2B2B',{x0:0,w:W*.5,a:1,fs:.7}); } break; }
    case 90:{ const NV='#1F2A44',GD='#D3B05B'; rc(0,0,W,H,NV); const items=['Site içerisinde','1. kat · bahçeli','Balkonlu','Fitness salonu','Havuz','Açık otopark'];
      if(!wide){ const ph=Math.round(H*(tall?.4:.48)); sl(0,0,W,ph,'em-3',{fy:.5}); rc(W-n(520),m*.8,n(520),n(90),NV); tx('dekor','SİTE İÇERİSİNDE KİRALIK',W-n(260),m*.8+n(45),n(30),'#FFFFFF',{w:n(480),weight:800,ls:2}); const w0=W-2*m, r=hx(m,ph+n(30),'t',w0,H*.12,GD,'left',n(100),{weight:800,up:true,font:'Oswald'}); tx('alt',sb,m+w0/2,r.bot+n(30),n(28),'#C9D1E6',{align:'left',w:w0,weight:600}); const ly=r.bot+n(110), cw=w0/2, g=n(tall?100:74); lst(items.slice(0,3),m,ly,cw,n(34),'#FFFFFF',g,GD); lst(items.slice(3),m+cw,ly,cw,n(34),'#FFFFFF',g,GD); info(bt,H-bt,'#FFFFFF','#101830',{a:1}); }
      else{ sl(W*.46,0,W*.54,H,'em-3',{fy:.5}); gr(W*.38,0,W*.1,H,'right',NV,1,0); rc(W-n(440),0,n(440),n(76),NV); tx('dekor','SİTE İÇERİSİNDE KİRALIK',W-n(220),n(38),n(24),'#FFFFFF',{w:n(410),weight:800,ls:2}); const x0=m, w0=W*.44-m, r=hx(x0,H*.1,'t',w0,H*.24,GD,'left',n(88),{weight:800,up:true,font:'Oswald'}); tx('alt',sb,x0+w0/2,r.bot+n(28),n(22),'#C9D1E6',{align:'left',w:w0,weight:600}); lst(items,x0,r.bot+n(84),w0,n(24),'#FFFFFF',n(46),GD); info(H-n(130),n(130),'#FFFFFF','#101830',{x0:0,w:W*.5,a:1,fs:.7}); } break; }
    case 91:{ const DK='#12161C'; full('em-1',{fy:.4});
      if(!wide){ const cx0=W*.12, cw=W*.76, ph=bt*.36, py=tall?H*.05:0; rc(cx0,py,cw,ph,DK,{alpha:.7}); const w0=cw-n(60), r=hx(cx0+n(30),py+ph*.4,'c',w0,ph*.5,'#FFFFFF','center',n(96),{font:'Playfair Display',weight:800}); tx('alt',sb,W/2,r.bot+n(34),n(28),'#F0E6D0',{w:w0,weight:600,ls:5,up:true}); rc(W/2-n(50),r.bot+n(76),n(100),n(3),'#D3B05B'); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ rc(0,0,W,H,DK); sl(W*.36,0,W*.64,H-n(130),'em-1',{fy:.4}); const cw=W*.36, w0=cw-n(60), r=hx(n(30),(H-n(130))*.4,'c',w0,H*.3,'#FFFFFF','center',n(76),{font:'Playfair Display',weight:800}); tx('alt',sb,cw/2,r.bot+n(34),n(22),'#F0E6D0',{w:w0,weight:600,ls:5,up:true}); rc(cw/2-n(40),r.bot+n(70),n(80),n(3),'#D3B05B'); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 92:{ const GD='#D3B05B',DK='#2D2D30'; rc(0,0,W,H,DK);
      if(!wide){ const ph=Math.round(H*(tall?.34:.4)); sl(0,0,W,ph,'em-4',{fy:.5}); const d=n(300), cy=ph; ci(W/2,cy,d+n(20),GD); sl(W/2-d/2,cy-d/2,d,d,'em-10',{kind:'circle',fy:.3}); const y0=cy+d/2+n(30), r=hx(m,y0,'t',W-2*m,H*.12,GD,'center',n(92),{font:'Playfair Display',weight:800,up:true}); tx('alt',sb,W/2,r.bot+n(36),n(30),'#FFFFFF',{w:W-2*m,weight:600}); rc(W/2-n(60),r.bot+n(80),n(120),n(3),GD); tx('dekor','Satılık · Kiralık · Konut',W/2,r.bot+n(124),n(26),'#C9C9CC',{w:W-2*m,weight:600}); ctRow(bt-n(150),GD,'#FFFFFF','#2D2D30'); info(bt,H-bt,'#FFFFFF','#18181A',{a:1}); }
      else{ sl(0,0,W*.44,H,'em-4',{fy:.5}); const d=n(250), cx=W*.44, cy=H*.42; ci(cx,cy,d+n(18),GD); sl(cx-d/2,cy-d/2,d,d,'em-10',{kind:'circle',fy:.3}); const x0=cx+d/2+n(30), w0=W-x0-m, r=hx(x0,H*.2,'t',w0,H*.34,GD,'left',n(82),{font:'Playfair Display',weight:800,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(24),'#FFFFFF',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#18181A',{x0:W*.44,w:W*.56,a:1,fs:.7}); } break; }
    case 93:{ const TL='#2F5D5A'; rc(0,0,W,H,TL);
      if(!wide){ const ph=Math.round(H*(tall?.42:.5)), px=m, pw=W-2*m, py=m+tS; sl(px,py,pw,ph,'em-7',{fy:.4}); Fr(px+n(14),py+n(14),pw-n(28),ph-n(28),'#FFFFFF',n(2),.85); const r=hx(m,py+ph+n(40),'t',pw,H*.14,'#FFFFFF','center',n(84),{weight:800}); tx('alt',sb,W/2,r.bot+n(34),n(28),'#D5E6E3',{w:pw,weight:600}); const bw=n(420); rc(W/2-bw/2,r.bot+n(90),bw,n(74),'#FFFFFF',{radius:n(37)}); tx('dekor','Detaylı bilgi için arayın',W/2,r.bot+n(127),n(26),TL,{w:bw-n(30),weight:800}); info(bt,H-bt,'#FFFFFF','#183735',{a:1}); }
      else{ const pw=W*.5; sl(W-pw,0,pw,H,'em-7',{fy:.4}); Fr(W-pw+n(16),n(16),pw-n(32),H-n(32),'#FFFFFF',n(2),.85); const x0=m, w0=W*.5-m-n(20), r=hx(x0,H*.14,'t',w0,H*.36,'#FFFFFF','left',n(84),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(32),n(24),'#D5E6E3',{align:'left',w:w0,weight:600}); const bw=n(380); rc(x0,r.bot+n(86),bw,n(66),'#FFFFFF',{radius:n(33)}); tx('dekor','Detaylı bilgi için arayın',x0+bw/2,r.bot+n(119),n(24),TL,{w:bw-n(30),weight:800}); info(H-n(130),n(130),'#FFFFFF','#183735',{x0:0,w:W*.5,a:1,fs:.7}); } break; }
    case 94:{ const TL='#4F7C7B',DK='#26413F'; rc(0,0,W,H,'#F2F5F4'); const items=['Mimari proje','Uygulama projesi','İç mimari','Danışmanlık'];
      if(!wide){ const ph=Math.round(H*(tall?.4:.5)); sl(0,0,W,ph,'in-2',{fy:.5}); rc(m,ph-n(120),W-m,n(240),TL,{alpha:.94}); const w0=W-2*m-n(40), r=hx(m+n(30),ph,'c',w0,n(190),'#FFFFFF','left',n(96),{weight:800}); tx('alt',sb,m+n(30)+w0/2,ph+n(150),n(28),'#4A5A58',{align:'left',w:w0,weight:600}); lst(items,m,ph+n(250),W-2*m,n(34),DK,n(tall?96:64),TL); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ sl(0,0,W*.46,H,'in-2',{fy:.5}); rc(W*.34,H*.1,W*.66,H*.3,TL,{alpha:.96}); const w0=W*.6-n(60), r=hx(W*.34+n(40),H*.25,'c',w0,H*.24,'#FFFFFF','left',n(88),{weight:800}); tx('alt',sb,W*.52+(W*.46-m)/2-n(10),H*.5,n(26),'#4A5A58',{align:'left',w:W*.46-m,weight:600}); lst(items,W*.52,H*.6,W*.46-m,n(28),DK,n(50),TL); info(H-n(130),n(130),'#FFFFFF',DK,{x0:0,w:W,a:1,fs:.8}); } break; }
    case 95:{ const YL='#F2B632',DK='#23282D'; rc(0,0,W,H,DK);
      if(!wide){ const ph=Math.round((bt)*.52), py=bt-ph; sl(0,py,W,ph,'in-2',{fy:.5}); it.push(Po(W/2,py+n(55),n(220),n(110),[[0,0],[1,0],[.5,1]],YL)); const w0=W-2*m, r=hx(m,m+tS+n(10),'t',w0,py-m-tS-n(200),'#FFFFFF','left',n(104),{weight:800}); tx('alt',sb,m+w0/2,py-n(120),n(30),YL,{align:'left',w:w0,weight:700}); info(bt,H-bt,'#FFFFFF','#14171A',{a:1}); }
      else{ sl(W*.46,0,W*.54,H,'in-2',{fy:.5}); it.push(Po(W*.46+n(55),(H-n(130))/2,n(110),n(220),[[0,0],[1,.5],[0,1]],YL)); const x0=m, w0=W*.44-m, r=hx(x0,H*.14,'t',w0,H*.4,'#FFFFFF','left',n(92),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(26),YL,{align:'left',w:w0,weight:700}); info(H-n(130),n(130),'#FFFFFF','#14171A',{x0:0,w:W*.5,a:1,fs:.7}); } break; }
    case 96:{ const PU='#5B3E96'; rc(0,0,W,H,'#E9E1F2');
      if(!wide){ const w0=W-2*m, ty=m+tS, r=hx(m,ty,'t',w0,H*.14,PU,'center',n(130),{font:'Playfair Display',weight:700,up:true,ls:3}); const pw=(w0-n(24))/2, py=r.bot+n(40); [['%10','PEŞİNAT'],['60','AY TAKSİT']].forEach((q,i)=>{ const x=m+i*(pw+n(24)); rc(x,py,pw,n(130),'#FFFFFF',{radius:n(10)}); tx('baslik',q[0],x+pw*.32,py+n(65),n(80),PU,{w:pw*.5,weight:800}); tx('dekor',q[1],x+pw*.74,py+n(65),n(26),PU,{w:pw*.4,weight:800}); }); const iy=py+n(170); sl(m,iy,w0,bt-iy-n(30),'in-5',{radius:n(20),fy:.5}); info(bt,H-bt,'#FFFFFF',PU,{a:1}); }
      else{ sl(W*.46,m,W*.54-m,H-2*m-n(130)+n(20),'in-5',{radius:n(20),fy:.5}); const x0=m, w0=W*.46-m-n(20), r=hx(x0,H*.12,'t',w0,H*.3,PU,'left',n(104),{font:'Playfair Display',weight:700,up:true,ls:3}); const pw=(w0-n(16))/2, py=r.bot+n(40); [['%10','PEŞİNAT'],['60','AY TAKSİT']].forEach((q,i)=>{ const x=x0+i*(pw+n(16)); rc(x,py,pw,n(100),'#FFFFFF',{radius:n(10)}); tx('baslik',q[0],x+pw*.3,py+n(50),n(56),PU,{w:pw*.5,weight:800}); tx('dekor',q[1],x+pw*.74,py+n(50),n(20),PU,{w:pw*.4,weight:800}); }); info(H-n(130),n(130),'#FFFFFF',PU,{x0:0,w:W,a:1,fs:.8}); } break; }
    case 97:{ const BL='#2F6FD6',YL='#F2B632'; rc(0,0,W,H,BL); const items=['Dökümcü ustası','Kalıp ustası','Boyacı','Sıvacı','Kaynakçı'];
      if(!wide){ const w0=W-2*m, ty=m+tS, r=hx(m,ty,'t',w0,H*.12,'#FFFFFF','center',n(104),{weight:800,up:true}); tx('alt',sb,W/2,r.bot+n(34),n(30),'#D6E4FF',{w:w0,weight:600}); const ph=Math.round(bt*.34), py=r.bot+n(70); sl(m,py,w0,ph,'in-9',{radius:n(20),fy:.4}); lst(items,m+n(30),py+ph+n(60),w0,n(tall?36:32),'#FFFFFF',n(tall?84:56),YL); info(bt,H-bt,'#FFFFFF','#173F85',{a:1}); }
      else{ sl(W*.5,m,W*.5-m,H-2*m-n(130)+n(20),'in-9',{radius:n(20),fy:.4}); const x0=m, w0=W*.46-m, r=hx(x0,H*.1,'t',w0,H*.28,'#FFFFFF','left',n(88),{weight:800,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(24),'#D6E4FF',{align:'left',w:w0,weight:600}); lst(items,x0,r.bot+n(86),w0,n(26),'#FFFFFF',n(48),YL); info(H-n(130),n(130),'#FFFFFF','#173F85',{x0:0,w:W,a:1,fs:.8}); } break; }
    case 98:{ const YL='#F2B632',DK='#23282D'; rc(0,0,W,H,'#FFFFFF'); const items=['Konut inşaatı','Ticari yapılar','Tadilat ve yenileme','Proje ve danışmanlık'];
      if(!wide){ const ph=Math.round(H*(tall?.4:.42)); sl(0,0,W,ph,'in-7',{fy:.5}); ci(W-m-n(60),ph,n(260),YL); sl(W-m-n(60)-n(110),ph-n(110),n(220),n(220),'in-1',{kind:'circle',fy:.4}); const w0=W-2*m-n(230), r=hx(m,ph+n(40),'t',w0,H*.2,DK,'left',n(96),{weight:800,up:true}); rc(m,r.bot+n(20),n(120),n(8),YL); tx('alt',sb,m+w0/2,r.bot+n(70),n(26),'#555B61',{align:'left',w:w0,weight:600}); lst(items,m,r.bot+n(130),W-2*m,n(34),DK,n(tall?90:58),YL); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ sl(W*.48,0,W*.52,H,'in-7',{fy:.5}); const x0=m, w0=W*.44-m, r=hx(x0,H*.12,'t',w0,H*.3,DK,'left',n(90),{weight:800,up:true}); rc(x0,r.bot+n(20),n(120),n(8),YL); tx('alt',sb,x0+w0/2,r.bot+n(66),n(24),'#555B61',{align:'left',w:w0,weight:600}); lst(items,x0,r.bot+n(130),w0,n(26),DK,n(52),YL); info(H-n(130),n(130),'#FFFFFF',DK,{x0:0,w:W*.48,a:1,fs:.7}); } break; }
    case 99:{ const TL='#3E6A73',YL='#F2B632'; rc(0,0,W,H,TL);
      if(!wide){ const w0=W-2*m, ty=m+tS+n(10), r=hx(m,ty,'t',w0,H*.16,'#FFFFFF','center',n(112),{weight:800}); tx('alt',sb,W/2,r.bot+n(36),n(30),'#D4E6EA',{w:w0,weight:600}); const py=r.bot+n(80); rc(m,py,w0,n(14),YL); sl(m,py+n(14),w0,bt-py-n(14)-n(30),'in-9',{fy:.4}); info(bt,H-bt,'#FFFFFF','#27474D',{a:1}); }
      else{ const x0=m, w0=W*.42-m, r=hx(x0,H*.18,'t',w0,H*.36,'#FFFFFF','left',n(100),{weight:800}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(26),'#D4E6EA',{align:'left',w:w0,weight:600}); rc(W*.46,0,n(14),H-n(130),YL); sl(W*.46+n(14),0,W*.54-n(14),H-n(130),'in-9',{fy:.4}); info(H-n(130),n(130),'#FFFFFF','#27474D',{x0:0,w:W,a:1,fs:.8}); } break; }
    case 100:{ const DK='#26413F'; full('in-10',{fy:.5}); gr(0,0,W,H*.5,'down',DK,.92,.62); gr(0,H*.5,W,H*.2,'down',DK,.62,0);
      if(!wide){ const w0=W-2*m, y0=m+tS+n(20); rc(m,y0,n(90),n(5),'#F2B632'); const r=hx(m,y0+n(40),'t',w0,H*.3,'#FFFFFF','left',n(130),{font:'Cormorant Garamond',weight:600}); tx('alt',sb,m+w0/2,r.bot+n(44),n(30),'#EEF4F3',{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF','#142826',{a:1}); }
      else{ const x0=m, w0=W*.6, y0=H*.1; rc(x0,y0,n(90),n(5),'#F2B632'); const r=hx(x0,y0+n(34),'t',w0,H*.36,'#FFFFFF','left',n(110),{font:'Cormorant Garamond',weight:600}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(26),'#EEF4F3',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#142826',{a:1,fs:.8}); } break; }
    case 101:{ const YL='#F2B632',DK='#1B1E22'; rc(0,0,W,H,DK);
      if(!wide){ const w0=W-2*m, bh=n(210), by=m+tS+n(10); rc(m,by,w0,bh,YL); hx(m+n(26),by+bh/2,'c',w0-n(52),bh-n(40),DK,'left',n(96),{weight:800,up:true}); tx('alt',sb,W/2,by+bh+n(44),n(28),'#FFFFFF',{w:w0,weight:600,ls:3,up:true}); const ay=by+bh+n(90); sl(0,ay,W,bt-ay,'in-8',{efekt:'bw',fy:.35}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const bw=W*.46, bh=n(200), by=H*.2; rc(m,by,bw,bh,YL); hx(m+n(24),by+bh/2,'c',bw-n(48),bh-n(36),DK,'left',n(84),{weight:800,up:true}); tx('alt',sb,m+bw/2,by+bh+n(44),n(24),'#FFFFFF',{align:'left',w:bw,weight:600,ls:3,up:true}); sl(W*.52,0,W*.48,H-n(130),'in-8',{efekt:'bw',fy:.4}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 102:{ const YL='#F2B632',NV='#17265A'; rc(0,0,W,H,'#FFFFFF'); const items=['Konut ve apartman inşaatı','Ofis ve ticari binalar','Tadilat ve yenileme','Mimari proje çizimi'];
      if(!wide){ it.push(Po(n(100),n(100),n(200),n(200),[[0,0],[1,0],[0,1]],YL)); it.push(Po(W-n(160),bt-n(55),n(320),n(110),[[1,0],[1,1],[0,1]],YL)); const w0=W-2*m-n(80), r=hx(m+n(80),m+tS+n(10),'t',w0,H*.2,NV,'left',n(96),{weight:800}); lst(items,m+n(80),r.bot+n(80),w0,n(tall?32:36),NV,n(tall?84:72),YL); const th=n(tall?300:290), ty=bt-th-n(150), tw=(W-2*m-n(24))/2; sl(m,ty,tw,th,'in-4',{radius:n(14)}); sl(m+tw+n(24),ty,tw,th,'in-5',{radius:n(14)}); info(bt,H-bt,'#FFFFFF',NV,{a:1}); }
      else{ it.push(Po(n(100),n(100),n(200),n(200),[[0,0],[1,0],[0,1]],YL)); const x0=m+n(60), w0=W*.46-x0, r=hx(x0,H*.12,'t',w0,H*.3,NV,'left',n(80),{weight:800}); lst(items,x0,r.bot+n(70),w0,n(24),NV,n(48),YL); sl(W*.5,m,W*.5-m,(H-2*m-n(130))/2-n(10),'in-4',{radius:n(14)}); sl(W*.5,m+(H-2*m-n(130))/2+n(10),W*.5-m,(H-2*m-n(130))/2,'in-5',{radius:n(14)}); info(H-n(130),n(130),'#FFFFFF',NV,{x0:0,w:W,a:1,fs:.8}); } break; }
    case 103:{ const YL='#F2B632',DK='#23282D'; rc(0,0,W,H,DK); const items=['Anahtar teslim yapı','Proje ve ruhsat','Kaba ve ince inşaat','Peyzaj ve çevre düzeni'];
      if(!wide){ const gy=m+tS+n(10), ph=Math.round((bt-gy)*(tall?.4:.36)), gw=(W-2*m-n(24))/2; sl(m,gy,gw,ph,'in-6',{radius:n(14)}); sl(m+gw+n(24),gy,gw,ph,'in-1',{radius:n(14)}); const w0=W-2*m, r=hx(m,gy+ph+n(40),'t',w0,H*.12,YL,'left',n(108),{weight:800,up:true}); tx('alt',sb,m+w0/2,r.bot+n(30),n(28),'#DADDE0',{align:'left',w:w0,weight:600}); lst(items,m,r.bot+n(110),w0,n(36),'#FFFFFF',n(tall?110:72),YL); info(bt,H-bt,'#FFFFFF','#14171A',{a:1}); }
      else{ const gh=(H-2*m-n(130)-n(20))/2, gw=W*.34; sl(m,m,gw,gh,'in-6',{radius:n(14)}); sl(m,m+gh+n(20),gw,gh,'in-1',{radius:n(14)}); const x0=m+gw+n(50), w0=W-x0-m, r=hx(x0,H*.1,'t',w0,H*.25,YL,'left',n(92),{weight:800,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(30),n(24),'#DADDE0',{align:'left',w:w0,weight:600}); lst(items,x0,r.bot+n(86),w0,n(26),'#FFFFFF',n(50),YL); info(H-n(130),n(130),'#FFFFFF','#14171A',{x0:0,w:W,a:1,fs:.8}); } break; }
    case 104:{ const GN='#B6F23D',DK='#101214'; rc(0,0,W,H,DK);
      if(!wide){ const pw=W*.6, ph=bt; sl(W-pw,0,pw,ph,'sp-4',{fy:.35}); gr(W-pw,0,pw*.4,ph,'right',DK,1,0); const x0=m, w0=W*.5-m, r=hx(x0,H*.18,'t',w0,H*.3,'#FFFFFF','left',n(100),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(44),n(28),GN,{align:'left',w:w0,weight:700}); const bw=n(240); rc(x0,r.bot+n(110),bw,n(70),GN,{radius:n(8)}); tx('dekor','KATIL',x0+bw/2,r.bot+n(145),n(32),DK,{w:bw-n(20),weight:800,ls:3}); info(bt,H-bt,'#FFFFFF','#0A0B0C',{a:1}); }
      else{ const pw=W*.5; sl(W-pw,0,pw,H-n(130),'sp-4',{fy:.35}); gr(W-pw,0,pw*.35,H-n(130),'right',DK,1,0); const x0=m, w0=W*.5-m, r=hx(x0,H*.14,'t',w0,H*.34,'#FFFFFF','left',n(96),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(24),GN,{align:'left',w:w0,weight:700}); const bw=n(220); rc(x0,r.bot+n(90),bw,n(62),GN,{radius:n(8)}); tx('dekor','KATIL',x0+bw/2,r.bot+n(121),n(28),DK,{w:bw-n(20),weight:800,ls:3}); info(H-n(130),n(130),'#FFFFFF','#0A0B0C',{a:1,fs:.8}); } break; }
    case 105:{ const RD='#E5484D',DK='#2A2D31'; rc(0,0,W,H,DK);
      if(!wide){ const pw=W*.56; sl(W-pw,0,pw,bt,'sp-3',{fy:.3}); it.push(Po(m*.5+n(160),n(160),n(320),n(320),[[0,0],[1,0],[0,1]],RD)); it.push(Po(W-n(150),bt-n(150),n(300),n(300),[[1,0],[1,1],[0,1]],RD)); const x0=m, w0=W*.34, r=hx(x0,H*.3,'t',w0,H*.34,'#FFFFFF','left',n(104),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(44),n(26),'#D9DADD',{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF','#16181B',{a:1}); }
      else{ sl(W*.5,0,W*.5,H-n(130),'sp-3',{fy:.3}); it.push(Po(n(130),n(130),n(260),n(260),[[0,0],[1,0],[0,1]],RD)); it.push(Po(W-n(110),H-n(130)-n(110),n(220),n(220),[[1,0],[1,1],[0,1]],RD)); const x0=m, w0=W*.42, r=hx(x0,H*.28,'t',w0,H*.34,'#FFFFFF','left',n(96),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(24),'#D9DADD',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#16181B',{a:1,fs:.8}); } break; }
    case 106:{ const TL='#3FB6B2',DK='#0F2B2B'; rc(0,0,W,H,'#EAF6F5');
      if(!wide){ const ph=Math.round(bt*.62); sl(0,0,W,ph,'sp-1',{fy:.5}); it.push(Po(W*.7,ph,W*.6,n(160),[[.25,0],[1,0],[.75,1],[0,1]],TL)); it.push(Po(W*.12,ph,W*.3,n(70),[[.25,0],[1,0],[.75,1],[0,1]],DK)); const w0=W-2*m, r=hx(m,ph+n(60),'t',w0,H*.18,DK,'left',n(100),{font:'Oswald',weight:700,up:true}); tx('alt',sb,m+w0/2,r.bot+n(40),n(30),'#33605E',{align:'left',w:w0,weight:700,ls:2,up:true}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ sl(W*.44,0,W*.56,H-n(130),'sp-1',{fy:.5}); it.push(Po(W*.44,(H-n(130))/2,n(200),H-n(130),[[0,0],[1,0],[0,1]],TL)); const x0=m, w0=W*.4, r=hx(x0,H*.2,'t',w0,H*.4,DK,'left',n(92),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(22),'#33605E',{align:'left',w:w0,weight:700,ls:2,up:true}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 107:{ const BL='#0B7EC2',DK='#06304D'; full('sp-10',{fy:.5}); gr(0,H*.45,W,H*.55,'down',DK,0,.92);
      if(!wide){ const w0=W-2*m, r=hx(m,bt-n(160),'b',w0,H*.26,'#FFFFFF','left',n(130),{font:'Oswald',weight:700,up:true}); const pw=Math.min(mw(sb,n(30),700,0)+n(80),w0); rc(m,bt-n(130),pw,n(70),BL,{radius:n(35)}); tx('alt',sb,m+pw/2,bt-n(95),n(30),'#FFFFFF',{w:pw-n(20),weight:700}); info(bt,H-bt,'#FFFFFF','#031A2B',{a:1}); }
      else{ gr(0,0,W*.6,H,'right',DK,.9,0); const x0=m, w0=W*.45, r=hx(x0,H*.18,'t',w0,H*.4,'#FFFFFF','left',n(110),{font:'Oswald',weight:700,up:true}); const pw=Math.min(mw(sb,n(26),700,0)+n(70),w0); rc(x0,r.bot+n(36),pw,n(62),BL,{radius:n(31)}); tx('alt',sb,x0+pw/2,r.bot+n(67),n(26),'#FFFFFF',{w:pw-n(20),weight:700}); info(H-n(130),n(130),'#FFFFFF','#031A2B',{a:1,fs:.8}); } break; }
    case 108:{ const NV='#0E1F4A',YL='#FFC83D'; rc(0,0,W,H,NV);
      if(!wide){ const pw=W*.52; sl(W-pw,0,pw,bt,'sp-2',{fy:.35}); gr(W-pw,0,pw*.3,bt,'right',NV,1,0); const x0=m, w0=W*.5-m; tx('alt','BUGÜN',x0+w0/2,m+tS+n(60),n(44),YL,{align:'left',w:w0,weight:800,ls:6}); const r=hx(x0,H*.2,'t',w0,H*.34,'#FFFFFF','left',n(130),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(46),n(26),'#C9D3F0',{align:'left',w:w0,weight:600}); const bw=n(250); rc(x0,r.bot+n(100),bw,n(66),YL,{radius:n(8)}); tx('dekor','KATIL',x0+bw/2,r.bot+n(133),n(30),NV,{w:bw-n(20),weight:800,ls:3}); info(bt,H-bt,'#FFFFFF','#081433',{a:1}); }
      else{ const pw=W*.45; sl(W-pw,0,pw,H-n(130),'sp-2',{fy:.35}); gr(W-pw,0,pw*.3,H-n(130),'right',NV,1,0); const x0=m, w0=W*.5-m; tx('alt','BUGÜN',x0+w0/2,H*.12,n(34),YL,{align:'left',w:w0,weight:800,ls:6}); const r=hx(x0,H*.2,'t',w0,H*.36,'#FFFFFF','left',n(110),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(22),'#C9D3F0',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#081433',{a:1,fs:.8}); } break; }
    case 109:{ const NV='#0F2A55',YL='#FFD23F'; rc(0,0,W,H,NV);
      if(!wide){ const d=Math.round(W*(tall?.8:.64)), cx=W*.56, cy=m+tS+d/2+n(20); ci(cx,cy,d+n(30),'#1B4C8F'); sl(cx-d/2,cy-d/2,d,d,'sp-6',{kind:'circle',fy:.5}); const w0=W-2*m, y0=cy+d/2+n(50), r=hx(m,y0,'t',w0,H*.14,'#FFFFFF','left',n(120),{font:'Oswald',weight:700,up:true}); rc(m,r.bot+n(18),n(150),n(6),YL); tx('alt',sb,m+w0/2,r.bot+n(66),n(30),'#C9D8F5',{align:'left',w:w0,weight:600}); const bw=n(250); rc(W-m-bw,r.bot+n(30),bw,n(66),YL,{radius:n(8)}); tx('dekor','KATIL',W-m-bw/2,r.bot+n(63),n(30),NV,{w:bw-n(20),weight:800,ls:3}); info(bt,H-bt,'#FFFFFF','#081733',{a:1}); }
      else{ const d=Math.round(H*.8), cx=W*.74, cy=(H-n(130))/2; ci(cx,cy,d+n(26),'#1B4C8F'); sl(cx-d/2,cy-d/2,d,d,'sp-6',{kind:'circle',fy:.5}); const x0=m, w0=W*.46-m, r=hx(x0,H*.2,'t',w0,H*.36,'#FFFFFF','left',n(100),{font:'Oswald',weight:700,up:true}); rc(x0,r.bot+n(16),n(130),n(5),YL); tx('alt',sb,x0+w0/2,r.bot+n(56),n(24),'#C9D8F5',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#081733',{a:1,fs:.8}); } break; }
    case 110:{ const OR='#FF7A1A',DK='#1C2B2F'; full('sp-9',{fy:wide?.12:.4}); gr(0,0,W,H*.5,'down',DK,.85,0); gr(0,H*.55,W,H*.45,'down',DK,0,.9);
      if(!wide){ const w0=W-2*m, ty=m+tS+n(10), r=hx(m,ty,'t',w0,H*.18,'#FFFFFF','left',n(120),{font:'Oswald',weight:700,up:true}); rc(m,r.bot+n(18),n(130),n(8),OR); tx('alt',sb,m+w0/2,r.bot+n(66),n(30),'#FFE1CC',{align:'left',w:w0,weight:600}); const bw=n(300); rc(m,bt-n(110),bw,n(70),OR,{radius:n(8)}); tx('dekor','HEMEN KAYIT OL',m+bw/2,bt-n(75),n(26),'#FFFFFF',{w:bw-n(20),weight:800,ls:2}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ gr(0,0,W*.6,H,'right',DK,.92,0); const x0=m, w0=W*.45, r=hx(x0,H*.18,'t',w0,H*.4,'#FFFFFF','left',n(108),{font:'Oswald',weight:700,up:true}); rc(x0,r.bot+n(18),n(130),n(8),OR); tx('alt',sb,x0+w0/2,r.bot+n(62),n(26),'#FFE1CC',{align:'left',w:w0,weight:600}); const bw=n(280); rc(x0,r.bot+n(110),bw,n(64),OR,{radius:n(8)}); tx('dekor','HEMEN KAYIT OL',x0+bw/2,r.bot+n(142),n(24),'#FFFFFF',{w:bw-n(20),weight:800,ls:2}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 111:{ const PL='#3A2F3F',PK='#F2D6E6'; rc(0,0,W,H,PL);
      if(!wide){ const ph=Math.round(bt*.62); sl(0,bt-ph,W,ph,'sp-7',{fy:0}); const w0=W-2*m, r=hx(m,m+tS+n(10),'t',w0,bt-ph-m-tS-n(120),'#FFFFFF','left',n(108),{font:'Oswald',weight:700,up:true,ls:1}); tx('alt',sb,m+w0/2,bt-ph-n(70),n(26),PK,{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF','#241C28',{a:1}); }
      else{ sl(W*.42,0,W*.58,H-n(130),'sp-7',{fy:.35}); it.push(Po(W*.42+n(100),(H-n(130))/2,n(260),H-n(130),[[0,0],[.5,0],[1,1],[0,1]],PL)); const x0=m, w0=W*.4, r=hx(x0,H*.16,'t',w0,H*.46,'#FFFFFF','left',n(96),{font:'Oswald',weight:700,up:true,ls:1}); tx('alt',sb,x0+w0/2,r.bot+n(40),n(22),PK,{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#241C28',{a:1,fs:.8}); } break; }
    case 112:{ const BL='#2F78D0',WH='#FFFFFF'; rc(0,0,W,H,BL);
      if(!wide){ for(let i=0;i<5;i++) for(let j=0;j<4;j++) ci(m+n(30)+i*n(50),bt-n(40)-j*n(50),n(16),'#FFFFFF',{alpha:.35}); const pw=W*.58; sl(W-pw,m+tS,pw-m,bt-m-tS-n(30),'sp-8',{radius:n(30),fy:.35}); const x0=m, w0=W*.4, r=hx(x0,H*.18,'t',w0,H*.34,WH,'left',n(100),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(46),n(26),'#D8E8FF',{align:'left',w:w0,weight:600}); const bw=n(240); rc(x0,r.bot+n(120),bw,n(66),WH,{radius:n(8)}); tx('dekor','KATIL',x0+bw/2,r.bot+n(153),n(30),BL,{w:bw-n(20),weight:800,ls:3}); info(bt,H-bt,'#FFFFFF','#1B4E91',{a:1}); }
      else{ const pw=W*.4; sl(W-pw-m,m,pw,H-2*m-n(130)+n(20),'sp-8',{radius:n(26),fy:.35}); const x0=m*1.2, w0=W*.5-m, r=hx(x0,H*.16,'t',w0,H*.4,WH,'left',n(100),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(40),n(24),'#D8E8FF',{align:'left',w:w0,weight:600}); const bw=n(220); rc(x0,r.bot+n(100),bw,n(60),WH,{radius:n(8)}); tx('dekor','KATIL',x0+bw/2,r.bot+n(130),n(26),BL,{w:bw-n(20),weight:800,ls:3}); info(H-n(130),n(130),'#FFFFFF','#1B4E91',{a:1,fs:.8}); } break; }
    case 113:{ const GN='#B6F23D',DK='#101214'; full('sp-11',{fy:wide?.2:.5}); gr(0,0,W,H*(wide?.2:.46),'down','#000000',wide?.4:.75,0); if(wide) gr(0,H*.4,W,H*.6,'down','#000000',0,.88);
      if(!wide){ const w0=W-2*m, r=hx(m,m+tS+n(20),'t',w0,H*.2,'#FFFFFF','left',n(120),{font:'Cormorant Garamond',weight:600}); const pw=Math.min(mw(sb,n(30),700,0)+n(80),w0); rc(m,r.bot+n(30),pw,n(70),GN,{radius:n(35)}); tx('alt',sb,m+pw/2,r.bot+n(65),n(30),DK,{w:pw-n(20),weight:800}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ gr(0,0,W*.6,H,'right','#000000',.8,0); const x0=m, w0=W*.46, r=hx(x0,H*.2,'t',w0,H*.4,'#FFFFFF','left',n(100),{font:'Cormorant Garamond',weight:600}); const pw=Math.min(mw(sb,n(26),700,0)+n(70),w0); rc(x0,r.bot+n(36),pw,n(62),GN,{radius:n(31)}); tx('alt',sb,x0+pw/2,r.bot+n(67),n(26),DK,{w:pw-n(20),weight:800}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 114:{ full('tk-8',{fy:wide?.08:.4}); gr(0,0,W,H,'down','#000000',.55,.55);
      if(!wide){ const w0=W-2*m, r=hx(m,H*.62,'c',w0,H*.3,'#FFFFFF','center',n(250),{font:'Cormorant Garamond',weight:500,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(60),n(28),'#E8E2D8',{w:w0,weight:500,ls:10,up:true}); rc(W/2-n(50),r.bot+n(110),n(100),n(2),'#E8E2D8'); info(bt,H-bt,'#FFFFFF','#0E0E0E',{a:1}); }
      else{ const w0=W-2*m, r=hx(m,H*.4,'c',w0,H*.5,'#FFFFFF','center',n(300),{font:'Cormorant Garamond',weight:500,up:true,ls:8}); tx('alt',sb,W/2,r.bot+n(50),n(26),'#E8E2D8',{w:w0,weight:500,ls:10,up:true}); info(H-n(130),n(130),'#FFFFFF','#0E0E0E',{a:1,fs:.8}); } break; }
    case 115:{ const BG='#E9DFD8',DK='#2A2420'; rc(0,0,W,H,BG);
      if(!wide){ const w0=W-2*m, r=hx(m,m+tS+n(10),'t',w0,H*.14,DK,'center',n(150),{font:'Great Vibes',weight:400}); tx('alt',sb,W/2,r.bot+n(40),n(28),'#6B5C52',{w:w0,weight:600,ls:6,up:true}); const py=r.bot+n(90), ph=bt-py-n(40), cw=w0*.5, sw=(w0-cw-n(40))/2; sl(m+sw+n(20),py,cw,ph,'tk-1',{fy:.3}); sl(m,py+ph*.15,sw,ph*.7,'tk-2',{fy:.5}); sl(m+sw+cw+n(40),py+ph*.15,sw,ph*.7,'tk-6',{fy:.5}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const x0=m, w0=W*.34, r=hx(x0,H*.2,'t',w0,H*.3,DK,'center',n(120),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(40),n(24),'#6B5C52',{w:w0,weight:600,ls:5,up:true}); const px=W*.4, pw=(W*.6-m-n(40))/3, ph=H-2*m-n(130)+n(20); sl(px,m,pw,ph,'tk-2',{fy:.5}); sl(px+pw+n(20),m+ph*.08,pw,ph*.84,'tk-1',{fy:.3}); sl(px+2*pw+n(40),m,pw,ph,'tk-6',{fy:.5}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 116:{ const OL='#454630'; rc(0,0,W,H,OL);
      if(!wide){ tx('dekor','YENİ KOLEKSİYON',W/2,m+tS+n(40),n(26),'#E4E0CC',{w:W-2*m,weight:600,ls:10}); const px=W*.14, pw=W-2*px, py=m+tS+n(100), ph=bt-py-n(220); sl(px,py,pw,ph,'tk-4',{fy:.3}); Fr(px+n(24),py+n(24),pw-n(48),ph-n(48),'#E4E0CC',n(2),.8); const r=hx(m,py+ph+n(30),'t',W-2*m,n(110),'#FFFFFF','center',n(84),{font:'Cormorant Garamond',weight:600,up:true,ls:10}); tx('alt',sb,W/2,r.bot+n(34),n(24),'#E4E0CC',{w:W-2*m,weight:500,ls:6,up:true}); info(bt,H-bt,'#FFFFFF','#2E2F1E',{a:1}); }
      else{ const pw=W*.34, px=W*.62; sl(px,m,pw,H-2*m-n(130)+n(20),'tk-4',{fy:.3}); Fr(px+n(20),m+n(20),pw-n(40),H-2*m-n(130)-n(20),'#E4E0CC',n(2),.8); tx('dekor','YENİ KOLEKSİYON',W*.3,H*.16,n(24),'#E4E0CC',{w:W*.5,weight:600,ls:10}); const r=hx(m,H*.3,'t',W*.5,H*.3,'#FFFFFF','center',n(92),{font:'Cormorant Garamond',weight:600,up:true,ls:10}); tx('alt',sb,W*.3,r.bot+n(40),n(22),'#E4E0CC',{w:W*.5,weight:500,ls:6,up:true}); info(H-n(130),n(130),'#FFFFFF','#2E2F1E',{a:1,fs:.8}); } break; }
    case 117:{ const BX='#8B3A2E'; full('tk-7',{fy:wide?.1:.5}); gr(0,0,W*.7,H,'right','#000000',.5,0); gr(0,H*.55,W,H*.45,'down','#000000',0,.7);
      if(!wide){ const bw=W*.62, bh=n(300), by=bt-bh-n(40); rc(m,by,bw,bh,BX); const w0=bw-n(60), r=hx(m+n(30),by+n(26),'t',w0,bh*.5,'#FFFFFF','left',n(80),{font:'Playfair Display',weight:800,up:true}); tx('alt',sb,m+n(30)+w0/2,by+bh-n(50),n(24),'#F2DCD6',{align:'left',w:w0,weight:600}); tx('dekor','STİL · HAFTANIN SEÇKİSİ',m+bw/2,m+tS+n(30),n(22),'#FFFFFF',{w:bw,align:'left',weight:600,ls:8}); info(bt,H-bt,'#FFFFFF','#1A0F0D',{a:1}); }
      else{ const bw=W*.4, bh=n(250), by=H-n(130)-bh-n(40); rc(m,by,bw,bh,BX); const w0=bw-n(50), r=hx(m+n(25),by+n(22),'t',w0,bh*.55,'#FFFFFF','left',n(70),{font:'Playfair Display',weight:800,up:true}); tx('alt',sb,m+n(25)+w0/2,by+bh-n(42),n(22),'#F2DCD6',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#1A0F0D',{a:1,fs:.8}); } break; }
    case 118:{ rc(0,0,W,H,'#FFFFFF'); const DK='#222222';
      if(!wide){ const ph=Math.round(bt*.62); sl(0,0,W,ph,'tk-1',{fy:.3}); gr(0,ph-n(260),W,n(260),'down','#FFFFFF',0,1); tx('dekor','MODA İNDİRİM GÜNÜ',W/2,ph+n(10),n(34),DK,{w:W-2*m,weight:600,ls:6,font:'Playfair Display'}); const r=hx(m,ph+n(40),'t',W-2*m,n(170),DK,'center',n(160),{font:'Playfair Display',weight:500,up:true}); const bw=n(300); Fr(W/2-bw/2,r.bot+n(30),bw,n(76),DK,n(2)); tx('dekor','ŞİMDİ AL',W/2,r.bot+n(68),n(28),DK,{w:bw-n(20),weight:700,ls:4}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ sl(0,0,W*.45,H-n(130),'tk-1',{fy:.3}); gr(W*.36,0,W*.1,H-n(130),'right','#FFFFFF',0,1); const x0=W*.48, w0=W-x0-m; tx('dekor','MODA İNDİRİM GÜNÜ',x0+w0/2,H*.2,n(26),DK,{w:w0,weight:600,ls:6,font:'Playfair Display'}); const r=hx(x0,H*.3,'t',w0,H*.3,DK,'center',n(150),{font:'Playfair Display',weight:500,up:true}); const bw=n(260); Fr(x0+w0/2-bw/2,r.bot+n(30),bw,n(66),DK,n(2)); tx('dekor','ŞİMDİ AL',x0+w0/2,r.bot+n(63),n(26),DK,{w:bw-n(20),weight:700,ls:4}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 119:{ const RD='#D4553F'; rc(0,0,W,H,'#EDEDED');
      if(!wide){ const ph=Math.round(bt*.58), py=bt-ph; sl(m,py,W-2*m,ph,'tk-6',{fy:.4}); const w0=W-2*m, r=hx(m,m+tS,'t',w0,py-m-tS-n(90),RD,'left',n(220),{font:'Oswald',weight:700,up:true}); tx('alt',sb,m+w0/2,py-n(50),n(30),'#2B2B2B',{align:'left',w:w0,weight:600,ls:4,up:true}); info(bt,H-bt,'#FFFFFF','#222222',{a:1}); }
      else{ const pw=W*.34; sl(W-pw-m,m,pw,H-2*m-n(130)+n(20),'tk-6',{fy:.4}); const x0=m, w0=W-pw-2*m-n(40), r=hx(x0,H*.12,'t',w0,H*.5,RD,'left',n(190),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(40),n(26),'#2B2B2B',{align:'left',w:w0,weight:600,ls:4,up:true}); info(H-n(130),n(130),'#FFFFFF','#222222',{a:1,fs:.8}); } break; }
    case 120:{ const BG='#D9D4CD',DK='#1F1F1F'; rc(0,0,W,H,'#FFFFFF');
      if(!wide){ const pw=W*.52; rc(0,0,pw,bt,BG); sl(0,0,pw,bt,'tk-7',{fy:.5}); const x0=pw+n(30), w0=W-x0-m, r=hx(x0,m+tS+n(30),'t',w0,H*.3,DK,'center',n(80),{font:'Playfair Display',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(26),'#6B6761',{w:w0,weight:600}); const sw=w0, sh=Math.min(sw*1.3,bt-r.bot-n(250)); sl(x0,bt-sh-n(40),sw,sh,'tk-2',{fy:.5}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const pw=W*.4; sl(0,0,pw,H-n(130),'tk-7',{fy:.5}); const x0=pw+n(40), w0=W-x0-m-W*.2, r=hx(x0,H*.2,'t',w0,H*.4,DK,'center',n(80),{font:'Playfair Display',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(24),'#6B6761',{w:w0,weight:600}); sl(W-W*.2-m,m,W*.2,H-2*m-n(130)+n(20),'tk-2',{fy:.5}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 121:{ const BG='#E3D4A8',DK='#0F0F0F'; rc(0,0,W,H,DK);
      if(!wide){ const pw=W*.54; rc(0,0,n(150),bt,BG); sl(n(150),0,pw,bt,'tk-3',{fy:.35}); const x0=n(150)+pw+n(24), w0=W-x0-m*.6, r=hx(x0,H*.2,'t',w0,H*.34,'#FFFFFF','left',n(110),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(22),'#D5D0C4',{align:'left',w:w0,weight:600}); const bw=Math.min(n(230),w0); rc(x0,r.bot+n(100),bw,n(62),'#FFFFFF'); tx('dekor','ALIŞVERİŞ',x0+bw/2,r.bot+n(131),n(22),DK,{w:bw-n(10),weight:800,ls:1}); info(bt,H-bt,'#FFFFFF','#000000',{a:1}); }
      else{ rc(0,0,n(110),H-n(130),BG); const pw=W*.34; sl(n(110),0,pw,H-n(130),'tk-3',{fy:.35}); const x0=n(110)+pw+n(40), w0=W-x0-m, r=hx(x0,H*.2,'t',w0,H*.4,'#FFFFFF','left',n(120),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(24),'#D5D0C4',{align:'left',w:w0,weight:600}); const bw=n(250); rc(x0,r.bot+n(100),bw,n(64),'#FFFFFF'); tx('dekor','ALIŞVERİŞ',x0+bw/2,r.bot+n(132),n(24),DK,{w:bw-n(10),weight:800,ls:1}); info(H-n(130),n(130),'#FFFFFF','#000000',{a:1,fs:.8}); } break; }
    case 122:{ rc(0,0,W,H,'#111111');
      if(!wide){ const sw=W/3; ['tk-3','tk-8','tk-6'].forEach((q,i)=>sl(i*sw,0,sw+1,bt,q,{fy:.4})); gr(0,0,W,bt,'down','#000000',.35,.5); const w0=W-2*m, r=hx(m,bt*.68,'c',w0,H*.2,'#FFFFFF','center',n(150),{font:'Cormorant Garamond',weight:500,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(50),n(26),'#F0EBE0',{w:w0,weight:500,ls:10,up:true}); info(bt,H-bt,'#FFFFFF','#0A0A0A',{a:1}); }
      else{ const sw=W/3; ['tk-3','tk-8','tk-6'].forEach((q,i)=>sl(i*sw,0,sw+1,H-n(130),q,{fy:.3})); gr(0,0,W,H-n(130),'down','#000000',.35,.5); const w0=W-2*m, r=hx(m,(H-n(130))*.45,'c',w0,H*.3,'#FFFFFF','center',n(170),{font:'Cormorant Garamond',weight:500,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(44),n(24),'#F0EBE0',{w:w0,weight:500,ls:10,up:true}); info(H-n(130),n(130),'#FFFFFF','#0A0A0A',{a:1,fs:.8}); } break; }
    case 123:{ const GD='#C8A96A',DK='#242424'; rc(0,0,W,H,DK);
      if(!wide){ const px=W*.14, pw=W-2*px, py=m+tS+n(20), ph=Math.round(bt*.56); sl(px,py,pw,ph,'tk-5',{fy:.4}); Fr(px-n(16),py-n(16),pw+n(32),ph+n(32),GD,n(2)); const w0=W-2*m, r=hx(m,py+ph+n(50),'t',w0,H*.14,'#FFFFFF','center',n(104),{font:'Cormorant Garamond',weight:600,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(40),n(36),GD,{w:w0,font:'Great Vibes',weight:400}); info(bt,H-bt,'#FFFFFF','#141414',{a:1}); }
      else{ const pw=W*.3, px=W*.62; sl(px,m+n(10),pw,H-2*m-n(130)-n(10),'tk-5',{fy:.4}); Fr(px-n(14),m-n(4),pw+n(28),H-2*m-n(130)+n(18),GD,n(2)); const x0=m, w0=W*.52, r=hx(x0,H*.2,'t',w0,H*.34,'#FFFFFF','center',n(96),{font:'Cormorant Garamond',weight:600,up:true,ls:6}); tx('alt',sb,x0+w0/2,r.bot+n(44),n(34),GD,{w:w0,font:'Great Vibes',weight:400}); info(H-n(130),n(130),'#FFFFFF','#141414',{a:1,fs:.8}); } break; }
case 124:{ const BG='#F1EAE0',DK='#2B221B',AC='#B5651D'; rc(0,0,W,H,BG);
      if(!wide){ const ph=Math.round(bt*.56); sl(0,0,W,ph,'tk-17',{fy:.5}); rc(m,ph-n(6),n(120),n(10),AC); const w0=W-2*m, r=hx(m,ph+n(56),'t',w0,H*.2,DK,'left',n(104),{font:'Playfair Display',weight:700}); tx('alt',sb,m+w0/2,r.bot+n(36),n(30),'#6B5A4B',{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const pw=W*.5; sl(W-pw,0,pw,H-n(130),'tk-17',{fy:.5,fx:.35}); rc(m,H*.16,n(110),n(8),AC); const x0=m, w0=W-pw-2*m, r=hx(x0,H*.22,'t',w0,H*.4,DK,'left',n(96),{font:'Playfair Display',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(26),'#6B5A4B',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 125:{ const BG='#14233A',AC='#F2A33A'; rc(0,0,W,H,BG);
      if(!wide){ const ph=Math.round(bt*.34); sl(0,0,W,ph,'tk-23',{fy:.5}); sl(0,bt-ph,W,ph,'tk-20',{fy:.5}); const my=ph, mh=bt-2*ph; rc(m,my+n(30),n(100),n(8),AC); const w0=W-2*m, r=hx(m,my+n(60),'t',w0,mh-n(120),'#FFFFFF','left',n(96),{font:'Oswald',weight:700,up:true}); tx('alt',sb,m+w0/2,r.bot+n(30),n(28),'#D7DEE8',{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF','#0A0A0A',{a:1}); }
      else{ sl(W*.4,0,W*.3,H-n(130),'tk-23',{fy:.5,fx:.4}); sl(W*.7,0,W*.3,H-n(130),'tk-20',{fy:.5}); rc(m,H*.2,n(90),n(8),AC); const w0=W*.4-2*m, r=hx(m,H*.26,'t',w0,H*.4,'#FFFFFF','left',n(80),{font:'Oswald',weight:700,up:true}); tx('alt',sb,m+w0/2,r.bot+n(30),n(24),'#D7DEE8',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#0A0A0A',{a:1,fs:.8}); } break; }
    case 126:{ const DK='#222222'; full('tk-14',{fx:.5}); gr(0,H*.5,W,H*.5,'down','#000000',0,.6);
      if(!wide){ const cw=W-2*m, ch=n(330), cy=bt-ch-n(40); rc(m,cy,cw,ch,'#FFFFFF'); const w0=cw-n(60), r=hx(m+n(30),cy+n(36),'t',w0,ch*.5,DK,'center',n(96),{font:'Playfair Display',weight:700}); tx('alt',sb,m+cw/2,cy+ch-n(60),n(28),'#6B6761',{w:w0,weight:600,ls:3}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const cw=W*.42, ch=H-n(130)-2*m; rc(m,m,cw,ch,'#FFFFFF'); const w0=cw-n(60), r=hx(m+n(30),m+ch*.22,'t',w0,ch*.4,DK,'center',n(84),{font:'Playfair Display',weight:700}); tx('alt',sb,m+cw/2,m+ch-n(60),n(24),'#6B6761',{w:w0,weight:600,ls:3}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 127:{ const GD='#D8B56A'; full('tk-22',{fy:wide?.5:.55}); gr(0,0,W,H,'down','#000000',.7,.15);
      if(!wide){ const w0=W-2*m, r=hx(m,m+tS+n(20),'t',w0,H*.2,'#FFFFFF','center',n(120),{font:'Cormorant Garamond',weight:600,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(40),n(28),GD,{w:w0,weight:600,ls:8,up:true}); info(bt,H-bt,'#FFFFFF','#0A0A0A',{a:1}); }
      else{ gr(0,0,W*.6,H,'right','#000000',.6,0); const w0=W*.5, r=hx(m,H*.18,'t',w0,H*.4,'#FFFFFF','left',n(100),{font:'Cormorant Garamond',weight:600,up:true,ls:6}); tx('alt',sb,m+w0/2,r.bot+n(40),n(26),GD,{align:'left',w:w0,weight:600,ls:8,up:true}); info(H-n(130),n(130),'#FFFFFF','#0A0A0A',{a:1,fs:.8}); } break; }
    case 128:{ const BG='#EFE6D6',DK='#3A2418',AC='#A8452E'; rc(0,0,W,H,BG);
      if(!wide){ const px=m, pw=W-2*m, py=m+tS, ph=Math.round(bt*.5); sl(px,py,pw,ph,'tk-18',{fy:.5}); Fr(px+n(18),py+n(18),pw-n(36),ph-n(36),'#FFFFFF',n(2),.8); const r=hx(m,py+ph+n(40),'t',pw,H*.2,DK,'center',n(100),{font:'Playfair Display',weight:700}); tx('alt',sb,W/2,r.bot+n(34),n(28),AC,{w:pw,weight:700,ls:4,up:true}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const pw=W*.5, px=W-pw-m, ph=H-2*m-n(130)+n(20); sl(px,m,pw,ph,'tk-18',{fy:.5}); Fr(px+n(18),m+n(18),pw-n(36),ph-n(36),'#FFFFFF',n(2),.8); const x0=m, w0=W-pw-2*m-n(30), r=hx(x0,H*.22,'t',w0,H*.4,DK,'center',n(88),{font:'Playfair Display',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(24),AC,{w:w0,weight:700,ls:4,up:true}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 129:{ const GD='#D8B56A'; full('tk-21',{fx:.45}); gr(0,H*.45,W,H*.55,'down','#000000',0,.85);
      if(!wide){ const w0=W-2*m, r=hx(m,bt-n(440),'t',w0,n(260),'#FFFFFF','left',n(104),{font:'Playfair Display',weight:700}); rc(m,r.bot+n(24),n(100),n(6),GD); tx('alt',sb,m+w0/2,r.bot+n(76),n(30),'#EADFCB',{align:'left',w:w0,weight:600}); info(bt,H-bt,'#FFFFFF','#0E0E0E',{a:1}); }
      else{ gr(0,0,W*.6,H,'right','#000000',.6,0); const w0=W*.5, r=hx(m,H*.4,'t',w0,H*.3,'#FFFFFF','left',n(92),{font:'Playfair Display',weight:700}); rc(m,r.bot+n(20),n(90),n(6),GD); tx('alt',sb,m+w0/2,r.bot+n(66),n(26),'#EADFCB',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#0E0E0E',{a:1,fs:.8}); } break; }

    case 130:{ full(wide?'tk-16':'tk-35',{fy:wide?.5:.4}); gr(0,0,W,H,'down','#000000',.55,.55);
      if(!wide){ const w0=W-2*m, r=hx(m,H*.62,'c',w0,H*.3,'#FFFFFF','center',n(250),{font:'Cormorant Garamond',weight:500,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(60),n(28),'#E8E2D8',{w:w0,weight:500,ls:10,up:true}); rc(W/2-n(50),r.bot+n(110),n(100),n(2),'#E8E2D8'); info(bt,H-bt,'#FFFFFF','#0E0E0E',{a:1}); }
      else{ const w0=W*.36, r=hx(m,H*.36,'c',w0,H*.5,'#FFFFFF','center',n(150),{font:'Cormorant Garamond',weight:500,up:true,ls:8}); tx('alt',sb,m+w0/2,r.bot+n(50),n(24),'#E8E2D8',{w:w0,weight:500,ls:8,up:true}); info(H-n(130),n(130),'#FFFFFF','#0E0E0E',{a:1,fs:.8}); } break; }
    case 131:{ const BG='#E9DFD8',DK='#2A2420'; rc(0,0,W,H,BG);
      if(!wide){ const w0=W-2*m, r=hx(m,m+tS+n(10),'t',w0,H*.14,DK,'center',n(150),{font:'Great Vibes',weight:400}); tx('alt',sb,W/2,r.bot+n(40),n(28),'#6B5C52',{w:w0,weight:600,ls:6,up:true}); const py=r.bot+n(90), ph=bt-py-n(40), cw=w0*.5, sw=(w0-cw-n(40))/2; sl(m+sw+n(20),py,cw,ph,'tk-29',{fy:.3}); sl(m,py+ph*.15,sw,ph*.7,'tk-27',{fy:.5}); sl(m+sw+cw+n(40),py+ph*.15,sw,ph*.7,'tk-31',{fy:.5}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const x0=m, w0=W*.34, r=hx(x0,H*.2,'t',w0,H*.3,DK,'center',n(120),{font:'Great Vibes',weight:400}); tx('alt',sb,x0+w0/2,r.bot+n(40),n(24),'#6B5C52',{w:w0,weight:600,ls:5,up:true}); const px=W*.4, pw=(W*.6-m-n(40))/3, ph=H-2*m-n(130)+n(20); sl(px,m,pw,ph,'tk-27',{fy:.5}); sl(px+pw+n(20),m+ph*.08,pw,ph*.84,'tk-29',{fy:.3}); sl(px+2*pw+n(40),m,pw,ph,'tk-31',{fy:.5}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 132:{ const OL='#454630'; rc(0,0,W,H,OL);
      if(!wide){ tx('dekor','YENİ KOLEKSİYON',W/2,m+tS+n(40),n(26),'#E4E0CC',{w:W-2*m,weight:600,ls:10}); const px=W*.14, pw=W-2*px, py=m+tS+n(100), ph=bt-py-n(220); sl(px,py,pw,ph,'tk-28',{fy:.3}); Fr(px+n(24),py+n(24),pw-n(48),ph-n(48),'#E4E0CC',n(2),.8); const r=hx(m,py+ph+n(30),'t',W-2*m,n(110),'#FFFFFF','center',n(84),{font:'Cormorant Garamond',weight:600,up:true,ls:10}); tx('alt',sb,W/2,r.bot+n(34),n(24),'#E4E0CC',{w:W-2*m,weight:500,ls:6,up:true}); info(bt,H-bt,'#FFFFFF','#2E2F1E',{a:1}); }
      else{ const pw=W*.34, px=W*.62; sl(px,m,pw,H-2*m-n(130)+n(20),'tk-28',{fy:.3}); Fr(px+n(20),m+n(20),pw-n(40),H-2*m-n(130)-n(20),'#E4E0CC',n(2),.8); tx('dekor','YENİ KOLEKSİYON',W*.3,H*.16,n(24),'#E4E0CC',{w:W*.5,weight:600,ls:10}); const r=hx(m,H*.3,'t',W*.5,H*.3,'#FFFFFF','center',n(92),{font:'Cormorant Garamond',weight:600,up:true,ls:10}); tx('alt',sb,W*.3,r.bot+n(40),n(22),'#E4E0CC',{w:W*.5,weight:500,ls:6,up:true}); info(H-n(130),n(130),'#FFFFFF','#2E2F1E',{a:1,fs:.8}); } break; }
    case 133:{ const BX='#8B3A2E'; full('tk-25',{fy:wide?.1:.5}); gr(0,0,W*.7,H,'right','#000000',.5,0); gr(0,H*.55,W,H*.45,'down','#000000',0,.7);
      if(!wide){ const bw=W*.62, bh=n(300), by=bt-bh-n(40); rc(m,by,bw,bh,BX); const w0=bw-n(60), r=hx(m+n(30),by+n(26),'t',w0,bh*.5,'#FFFFFF','left',n(80),{font:'Playfair Display',weight:800,up:true}); tx('alt',sb,m+n(30)+w0/2,by+bh-n(50),n(24),'#F2DCD6',{align:'left',w:w0,weight:600}); tx('dekor','STİL · HAFTANIN SEÇKİSİ',m+bw/2,m+tS+n(30),n(22),'#FFFFFF',{w:bw,align:'left',weight:600,ls:8}); info(bt,H-bt,'#FFFFFF','#1A0F0D',{a:1}); }
      else{ const bw=W*.4, bh=n(250), by=H-n(130)-bh-n(40); rc(m,by,bw,bh,BX); const w0=bw-n(50), r=hx(m+n(25),by+n(22),'t',w0,bh*.55,'#FFFFFF','left',n(70),{font:'Playfair Display',weight:800,up:true}); tx('alt',sb,m+n(25)+w0/2,by+bh-n(42),n(22),'#F2DCD6',{align:'left',w:w0,weight:600}); info(H-n(130),n(130),'#FFFFFF','#1A0F0D',{a:1,fs:.8}); } break; }
    case 134:{ rc(0,0,W,H,'#FFFFFF'); const DK='#222222';
      if(!wide){ const ph=Math.round(bt*.62); sl(0,0,W,ph,'tk-12',{fy:.3}); gr(0,ph-n(260),W,n(260),'down','#FFFFFF',0,1); tx('dekor','MODA İNDİRİM GÜNÜ',W/2,ph+n(10),n(34),DK,{w:W-2*m,weight:600,ls:6,font:'Playfair Display'}); const r=hx(m,ph+n(40),'t',W-2*m,n(170),DK,'center',n(160),{font:'Playfair Display',weight:500,up:true}); const bw=n(300); Fr(W/2-bw/2,r.bot+n(30),bw,n(76),DK,n(2)); tx('dekor','ŞİMDİ AL',W/2,r.bot+n(68),n(28),DK,{w:bw-n(20),weight:700,ls:4}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ sl(0,0,W*.45,H-n(130),'tk-12',{fy:.3}); gr(W*.36,0,W*.1,H-n(130),'right','#FFFFFF',0,1); const x0=W*.48, w0=W-x0-m; tx('dekor','MODA İNDİRİM GÜNÜ',x0+w0/2,H*.2,n(26),DK,{w:w0,weight:600,ls:6,font:'Playfair Display'}); const r=hx(x0,H*.3,'t',w0,H*.3,DK,'center',n(150),{font:'Playfair Display',weight:500,up:true}); const bw=n(260); Fr(x0+w0/2-bw/2,r.bot+n(30),bw,n(66),DK,n(2)); tx('dekor','ŞİMDİ AL',x0+w0/2,r.bot+n(63),n(26),DK,{w:bw-n(20),weight:700,ls:4}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 135:{ const RD='#D4553F'; rc(0,0,W,H,'#EDEDED');
      if(!wide){ const ph=Math.round(bt*.58), py=bt-ph; sl(m,py,W-2*m,ph,'tk-30',{fy:.4}); const w0=W-2*m, r=hx(m,m+tS,'t',w0,py-m-tS-n(90),RD,'left',n(220),{font:'Oswald',weight:700,up:true}); tx('alt',sb,m+w0/2,py-n(50),n(30),'#2B2B2B',{align:'left',w:w0,weight:600,ls:4,up:true}); info(bt,H-bt,'#FFFFFF','#222222',{a:1}); }
      else{ const pw=W*.34; sl(W-pw-m,m,pw,H-2*m-n(130)+n(20),'tk-30',{fy:.4}); const x0=m, w0=W-pw-2*m-n(40), r=hx(x0,H*.12,'t',w0,H*.5,RD,'left',n(190),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(40),n(26),'#2B2B2B',{align:'left',w:w0,weight:600,ls:4,up:true}); info(H-n(130),n(130),'#FFFFFF','#222222',{a:1,fs:.8}); } break; }
    case 136:{ const BG='#D9D4CD',DK='#1F1F1F'; rc(0,0,W,H,'#FFFFFF');
      if(!wide){ const pw=W*.52; rc(0,0,pw,bt,BG); sl(0,0,pw,bt,'tk-36',{fy:.5}); const x0=pw+n(30), w0=W-x0-m, r=hx(x0,m+tS+n(30),'t',w0,H*.3,DK,'center',n(80),{font:'Playfair Display',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(26),'#6B6761',{w:w0,weight:600}); const sw=w0, sh=Math.min(sw*1.3,bt-r.bot-n(250)); sl(x0,bt-sh-n(40),sw,sh,'tk-13',{fy:.5}); info(bt,H-bt,'#FFFFFF',DK,{a:1}); }
      else{ const pw=W*.4; sl(0,0,pw,H-n(130),'tk-36',{fy:.5}); const x0=pw+n(40), w0=W-x0-m-W*.2, r=hx(x0,H*.2,'t',w0,H*.4,DK,'center',n(80),{font:'Playfair Display',weight:700}); tx('alt',sb,x0+w0/2,r.bot+n(34),n(24),'#6B6761',{w:w0,weight:600}); sl(W-W*.2-m,m,W*.2,H-2*m-n(130)+n(20),'tk-13',{fy:.5}); info(H-n(130),n(130),'#FFFFFF',DK,{a:1,fs:.8}); } break; }
    case 137:{ const BG='#E3D4A8',DK='#0F0F0F'; rc(0,0,W,H,DK);
      if(!wide){ const pw=W*.54; rc(0,0,n(150),bt,BG); sl(n(150),0,pw,bt,'tk-37',{fy:.35}); const x0=n(150)+pw+n(24), w0=W-x0-m*.6, r=hx(x0,H*.2,'t',w0,H*.34,'#FFFFFF','left',n(110),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(22),'#D5D0C4',{align:'left',w:w0,weight:600}); const bw=Math.min(n(230),w0); rc(x0,r.bot+n(100),bw,n(62),'#FFFFFF'); tx('dekor','ALIŞVERİŞ',x0+bw/2,r.bot+n(131),n(22),DK,{w:bw-n(10),weight:800,ls:1}); info(bt,H-bt,'#FFFFFF','#000000',{a:1}); }
      else{ rc(0,0,n(110),H-n(130),BG); const pw=W*.34; sl(n(110),0,pw,H-n(130),'tk-37',{fy:.35}); const x0=n(110)+pw+n(40), w0=W-x0-m, r=hx(x0,H*.2,'t',w0,H*.4,'#FFFFFF','left',n(120),{font:'Oswald',weight:700,up:true}); tx('alt',sb,x0+w0/2,r.bot+n(36),n(24),'#D5D0C4',{align:'left',w:w0,weight:600}); const bw=n(250); rc(x0,r.bot+n(100),bw,n(64),'#FFFFFF'); tx('dekor','ALIŞVERİŞ',x0+bw/2,r.bot+n(132),n(24),DK,{w:bw-n(10),weight:800,ls:1}); info(H-n(130),n(130),'#FFFFFF','#000000',{a:1,fs:.8}); } break; }
    case 138:{ rc(0,0,W,H,'#111111');
      if(!wide){ const sw=W/3; ['tk-38','tk-35','tk-40'].forEach((q,i)=>sl(i*sw,0,sw+1,bt,q,{fy:.4})); gr(0,0,W,bt,'down','#000000',.35,.5); const w0=W-2*m, r=hx(m,bt*.68,'c',w0,H*.2,'#FFFFFF','center',n(150),{font:'Cormorant Garamond',weight:500,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(50),n(26),'#F0EBE0',{w:w0,weight:500,ls:10,up:true}); info(bt,H-bt,'#FFFFFF','#0A0A0A',{a:1}); }
      else{ const sw=W/3; ['tk-38','tk-35','tk-40'].forEach((q,i)=>sl(i*sw,0,sw+1,H-n(130),q,{fy:.3})); gr(0,0,W,H-n(130),'down','#000000',.35,.5); const w0=W-2*m, r=hx(m,(H-n(130))*.7,'c',w0,H*.3,'#FFFFFF','center',n(150),{font:'Cormorant Garamond',weight:500,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(44),n(24),'#F0EBE0',{w:w0,weight:500,ls:10,up:true}); info(H-n(130),n(130),'#FFFFFF','#0A0A0A',{a:1,fs:.8}); } break; }
    case 139:{ const GD='#C8A96A',DK='#242424'; rc(0,0,W,H,DK);
      if(!wide){ const px=W*.14, pw=W-2*px, py=m+tS+n(20), ph=Math.round(bt*.56); sl(px,py,pw,ph,'tk-11',{fy:.4}); Fr(px-n(16),py-n(16),pw+n(32),ph+n(32),GD,n(2)); const w0=W-2*m, r=hx(m,py+ph+n(50),'t',w0,H*.14,'#FFFFFF','center',n(104),{font:'Cormorant Garamond',weight:600,up:true,ls:6}); tx('alt',sb,W/2,r.bot+n(40),n(36),GD,{w:w0,font:'Great Vibes',weight:400}); info(bt,H-bt,'#FFFFFF','#141414',{a:1}); }
      else{ const pw=W*.3, px=W*.62; sl(px,m+n(10),pw,H-2*m-n(130)-n(10),'tk-11',{fy:.4}); Fr(px-n(14),m-n(4),pw+n(28),H-2*m-n(130)+n(18),GD,n(2)); const x0=m, w0=W*.52, r=hx(x0,H*.2,'t',w0,H*.34,'#FFFFFF','center',n(96),{font:'Cormorant Garamond',weight:600,up:true,ls:6}); tx('alt',sb,x0+w0/2,r.bot+n(44),n(34),GD,{w:w0,font:'Great Vibes',weight:400}); info(H-n(130),n(130),'#FFFFFF','#141414',{a:1,fs:.8}); } break; }
    default:{ rc(0,0,W,H,'#111827'); ci(W*.85,H*.12,Math.max(W,H)*.6,'#1F2A44'); ci(W*.1,H*.9,Math.max(W,H)*.4,'#1F2A44'); const cx=wide?W*.27:W/2, cy=wide?H*.5:H*.33, d=Math.min(W*.4,H*.3)*(wide?1.5:1.1); ci(cx,cy,d,'#E1306C',{shadow:'cevre',sc:'#E1306C',gp:55}); it.push(mk({t:'shape',kind:'ikon',ic:'ig',x:cx,y:cy,w:d*.58,h:d*.58,color:'#FFFFFF',plain:true,alpha:1}));
      const x0=wide?W*.5:m, w0=wide?W*.42:W-2*m, al=wide?'left':'center', yy=wide?H*.34:cy+d/2+n(50); const r=hx(x0,yy,wide?'c':'t',w0,H*.2,'#FFFFFF',al,n(130),{weight:800}); const pw=Math.min(w0,mw(sb,n(40),700,0)+n(90)); const px=wide?x0:W/2-pw/2; rc(px,r.bot+n(26),pw,n(74),'#E1306C',{radius:999}); tx('alt',sb,px+pw/2,r.bot+n(63),n(40),'#FFFFFF',{w:pw,weight:700}); mid(H-bS-m-n(30),'#FFFFFF'); it.push(mk({t:'logo',x:W/2,y:H-bS-m-n(130),w:n(150)})); }
    }
    it.forEach(o=>{ if(o.t==='logo'){ const hh=o.w/2, lo=H-Math.round(m*.12)-hh*.5, hi=Math.round(m*.12)+hh*.5; if(o.y>lo) o.y=Math.max(hi,lo); if(o.y<hi) o.y=Math.min(hi,lo); } });
    return it;
  }
  const LAYS=SOSN;
  /* V78: seçili şablonun kendi içinde farklı versiyonlar (VRN) ve "Bununla tasarla" metin düzenlemeleri (TXO) */
  let VRN=0, TXO=null;
  const FLDR={baslik:1,alt:1,firma:1,slogan:1,tel:1,kl:1};
  const VR_HF=['Poppins','Playfair Display','Oswald','Lora','Cormorant Garamond','Montserrat'];
  function txSay(it,side,cb){ const seen={}; it.forEach(i=>{ if(i.t!=='text'||FLDR[i.role]) return; const k0=side+'|'+i.text; const n=(seen[k0]=(seen[k0]||0)+1); cb(i,k0+'#'+n); }); }
  function varApply(it,F,li){ const vr=VRN, n=(F.brosur&&F.dl)?(F.k3?3:2):1, PW=F.w/n;
    const sos=!(F.brosur||F.dav||F.fly||F.kart||F.belge);
    if(sos){ const mq=vr%4, fx=(mq===1||mq===3), fy=(mq===2||mq===3); if(fx||fy) it.forEach(i=>{ if(i.t==='slot'&&i.w>=F.w*.95&&i.h>=F.h*.95) return; if(fx){ i.x=F.w-i.x; if(i.align==='left') i.align='right'; else if(i.align==='right') i.align='left'; if(i.kind==='grad'){ if(i.dir==='right') i.dir='left'; else if(i.dir!=='down'&&i.dir!=='up') i.dir='right'; } } if(fy){ i.y=F.h-i.y; if(i.kind==='grad'){ if(i.dir==='down') i.dir='up'; else if(i.dir==='up') i.dir='down'; } } }); }
    if(!sos&&vr%2===1&&(F.cift||MIRROR.includes(li))){ it.forEach(i=>{ if(i.t!=='text'&&i.w>=PW*1.05) return; const p=Math.min(n-1,Math.max(0,Math.floor(i.x/PW))), a=p*PW; i.x=a+(PW-(i.x-a)); if(i.align==='left') i.align='right'; else if(i.align==='right') i.align='left'; if(i.kind==='poly') i.fx=!i.fx; }); }
    if(vr%4===3&&F.brosur&&!it.some(i=>i.kind==='poly')) it.forEach(i=>{ if(i.t!=='text'&&i.h>=F.h*.95) return; i.y=F.h-i.y; });
    const hf=VR_HF[vr%VR_HF.length]; const HS={'Playfair Display':.9,'Lora':.92,'Poppins':.96}; it.forEach(i=>{ if(i.t==='text'&&!i.nofont&&i.role!=='kl'&&(i.size>=36)){ let L0=1; try{ const tx0=i.up?String(i.text).toLocaleUpperCase('tr-TR'):String(i.text); L0=wrap(scratch,tx0,i.w,i.size,i.weight||800,i.ls||0,i.font).length; i.font=hf; i.size=Math.round(i.size*(HS[hf]||1)); let g=0; while(g++<8&&wrap(scratch,tx0,i.w,i.size,i.weight||800,i.ls||0,i.font).length>L0&&i.size>24) i.size=Math.round(i.size*.94); }catch(_){ i.font=hf; } } });
    const sl=it.filter(i=>i.t==='slot');
    if(vr%3===2&&sl.length>1){ const b={}; sl.forEach(i=>{ const k=Math.round(Math.log(Math.max(1,i.w*i.h))/Math.log(1.35)); (b[k]=b[k]||[]).push(i); }); Object.keys(b).forEach(k=>{ const g=b[k]; if(g.length<2) return; const geo=g.map(i=>({x:i.x,y:i.y,w:i.w,h:i.h})); g.forEach((i,j)=>Object.assign(i,geo[(j+1)%g.length])); }); }
    if(((vr>>1)%2)===1) sl.forEach(i=>{ if(i.kind==='rect'||i.kind==='round'){ const r=i.kind==='rect'; i.kind=r?'round':'rect'; i.radius=r?Math.min(i.w,i.h)*.1:0; } });
    return it; }
  function build(li,Th,F,fl){ const it=build0(li,Th,F,fl), side=F.cift?KSIDE:'on'; if(TXO&&TXO.f===F&&TXO.li===li&&TXO.m) txSay(it,side,(i,k)=>{ if(TXO.m[k]!=null) i.text=TXO.m[k]; }); return VRN?varApply(it,F,li):it; }
  function build0(li,Th,F,fl){
    if(F.dav) return F.dd?davdBuild(li,Th,F,fl,KSIDE):davBuild(li,Th,F,fl,KSIDE); if(F.fly) return flyerBuild(li,Th,F,fl); if(F.brosur) return F.dl?dlBuild(li,Th,F,fl,KSIDE):brosurBuild(li,Th,F,fl,KSIDE); if(F.kart) return cardBuild(li,Th,F,fl,KSIDE); if(F.belge) return belgeBuild(li,Th,F,fl);
    return sosBuild(Math.max(0,Math.min(li,SOSN.length-1)),Th,F,fl);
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
  const CARD=['Gri diyagonal','Siyah-beyaz üçgen','Siyah-beyaz çizgili','Siyah-beyaz dikey','Gri-beyaz eğik bant','Turuncu-koyu hap','Kırmızı-siyah çizgili','Gri yaprak','Altıgen siyah-beyaz','Siyah-altın çizgi','Serif geometrik','Çelik mavisi'];
  const CARDTH=[1,1,1,1,1,1,1,1,1,1,1,1];
  const CARDMAP=[50,51,52,53,54,55,56,57,58,59,60,61];
  const GLIF={
    tel:['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'],
    mail:['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z','M22 6l-10 7L2 6'],
    web:['M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z','M2 12h20','M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
    pin:['M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z','M12 7a3 3 0 1 0 0 6a3 3 0 1 0 0-6z'],
    check:['M20 6L9 17l-5-5'], bolt:['M13 2L3 14h9l-1 8 10-12h-9l1-8z'], star:['M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z'],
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
  SAMP.push(['Kerem Aydoğan','Grafik Tasarımcı','Aydoğan Reklam','Tasarım Marka Kalite','0532 745 18 63\nkerem@aydoganreklam.com\nwww.aydoganreklam.com\nTunalı Hilmi Cd. No:48, Çankaya/Ankara']);
  NP.push({d:'#303030',a:'#FFFFFF',c:'#C4C4C4',tx:'#303030'});
  SAMP.push(['Serkan Demirci','Mimar','Demirci Mimarlık','Tasarım Planlama Uygulama','0535 612 47 90\nserkan@demircimimarlik.com\nwww.demircimimarlik.com\nAtatürk Blv. No:76, Çankaya/Ankara']);
  NP.push({d:'#151515',a:'#F3F3F3',c:'#2B2B2B',tx:'#1B1B1B'});
  SAMP.push(['Emre Yalçın','Yazılım Geliştirici','Yalçın Bilişim','Kod Sistem Çözüm','0544 391 27 58\nemre@yalcinbilisim.com\nwww.yalcinbilisim.com\nBilkent Center No:5, Çankaya/Ankara']);
  NP.push({d:'#0E0E0E',a:'#F1F1F1',c:'#2B2B2B',tx:'#1B1B1B'});
  SAMP.push(['Cem Karaca','Genel Müdür','Karaca Danışmanlık','Doğru Strateji','0537 288 41 06\ncem@karacadanismanlik.com\nwww.karacadanismanlik.com\nKavaklıdere Mh. Tunalı Hilmi Cd. No:90, Ankara']);
  NP.push({d:'#121212',a:'#FAFAFA',c:'#222222',tx:'#1B1B1B'});
  SAMP.push(['Mert Aksoy','Pazarlama Müdürü','Aksoy Reklam','Marka Strateji Medya','0538 417 29 63\nmert@aksoyreklam.com\nwww.aksoyreklam.com\nÇankaya Mh. Atatürk Blv. No:112, Ankara']);
  NP.push({d:'#2B2B2B',a:'#E3E3E5',c:'#2B2B2B',tx:'#1B1B1B'});
  SAMP.push(['Orhan Bozkurt','Proje Müdürü','Bozkurt İnşaat','Güvenle Yapar Kaliteyle Teslim Ederiz','0532 509 74 13\norhan@bozkurtinsaat.com\nwww.bozkurtinsaat.com\nÇayyolu Mh. 2519. Sk. No:6, Ankara']);
  NP.push({d:'#2F2F31',a:'#FFFFFF',c:'#F28C28',tx:'#1B1B1B'});
  SAMP.push(['Ali Rıza Demir','Satış Müdürü','Demir Makina','Kalite Güven Hız','0533 640 18 27\nali@demirmakina.com\nwww.demirmakina.com\nOstim OSB Mh. 1203. Sk. No:9, Ankara']);
  NP.push({d:'#000000',a:'#FFFFFF',c:'#B8312F',tx:'#1B1B1B'});
  SAMP.push(['Selim Kurt','Mimar','Kurt Mimarlık','Çizgiden Yapıya','0541 326 80 15\nselim@kurtmimarlik.com\nwww.kurtmimarlik.com\nMimar Sinan Cd. No:21, Ankara']);
  NP.push({d:'#D9D9DB',a:'#FFFFFF',c:'#1F1F1F',tx:'#1F1F1F'});
  SAMP.push(['Barış Ekinci','Proje Yöneticisi','Ekinci Yapı','Planlı Güvenli Zamanında','0530 214 67 38\nbaris@ekinciyapi.com\nwww.ekinciyapi.com\nAtatürk Mh. 1020. Sk. No:3, Ankara']);
  NP.push({d:'#2D2D2D',a:'#FFFFFF',c:'#111111',tx:'#1B1B1B'});
  SAMP.push(['Tarık Sezer','Genel Koordinatör','Sezer Organizasyon','Her Anı Özel Kılarız','0532 118 45 92\ntarik@sezerorganizasyon.com\nwww.sezerorganizasyon.com\nKızılay Mh. Atatürk Blv. No:76, Ankara']);
  NP.push({d:'#111111',a:'#FFFFFF',c:'#B8893C',tx:'#111111'});
  SAMP.push(['Levent Aksu','Girişimci & Yatırımcı','Aksu Holding','Vizyon Güven Gelecek','0532 764 20 18\nlevent@aksuholding.com\nwww.aksuholding.com\nKızılay Mh. Atatürk Blv. 76, Ankara']);
  NP.push({d:'#232325',a:'#FFFFFF',c:'#232325',tx:'#232325'});
  SAMP.push(['Murat Kaya','Genel Müdür','Kaya Teknoloji','Güvenilir Çözüm Ortağı','0312 345 67 89\nmurat@kayateknoloji.com\nwww.kayateknoloji.com\nÇankaya Mh. Tunalı Hilmi Cd. 48, Ankara']);
  NP.push({d:'#262B33',a:'#FFFFFF',c:'#6F93B5',tx:'#262B33'});
  function polyClip(poly){ let out=poly; const E=[[p=>p[0]>=0,(a,b)=>{const t=(0-a[0])/(b[0]-a[0]);return [0,a[1]+t*(b[1]-a[1])];}],[p=>p[0]<=1,(a,b)=>{const t=(1-a[0])/(b[0]-a[0]);return [1,a[1]+t*(b[1]-a[1])];}],[p=>p[1]>=0,(a,b)=>{const t=(0-a[1])/(b[1]-a[1]);return [a[0]+t*(b[0]-a[0]),0];}],[p=>p[1]<=1,(a,b)=>{const t=(1-a[1])/(b[1]-a[1]);return [a[0]+t*(b[0]-a[0]),1];}]];
    E.forEach(([ins,cut])=>{ const inp=out; out=[]; inp.forEach((cur,i)=>{ const prv=inp[(i+inp.length-1)%inp.length]; if(ins(cur)){ if(!ins(prv)) out.push(cut(prv,cur)); out.push(cur); } else if(ins(prv)) out.push(cut(prv,cur)); }); }); return out; }

  /* ---- el ilanı (flyer, A4): hazır şablonlar ---- */
  const FLY=['Dalgalı kurumsal','Fotoğraflı kıvrımlı','Seyahat dalgalı','Ajans altın','Seyahat fotoğraflı','Seyahat yuvarlak','Seyahat baklava','Doğa yeşil','Kurumsal petrol','Seyahat turuncu','İş dünyası dalgalı','Kurumsal etkinlik','SK Afiş kayıt','SK Afiş adımlar'];
  const FSAMP=[
    {baslik:'DİJİTAL ÇÖZÜMLER',alt:'İşinizi büyüten teknoloji',firma:'Aksoy Yazılım',slogan:'Kurumsal tanıtım',iletisim:'0312 345 67 89\ninfo@aksoyyazilim.com\nwww.aksoyyazilim.com\nTunalı Hilmi Cd. No:48, Çankaya/Ankara'},
    {baslik:'KAMPANYA',alt:'Yaratıcı çözüm stüdyosu',firma:'Aksoy Reklam',slogan:'Reklam & Tasarım',iletisim:'0312 345 67 89\ninfo@aksoyreklam.com\nwww.aksoyreklam.com\nTunalı Hilmi Cd. No:48, Çankaya/Ankara'},
    {baslik:'Tatil',alt:'Dünyayı keşfet',firma:'Rota Turizm',slogan:'%50’ye varan',iletisim:'0850 123 45 67\ninfo@rotaturizm.com\nwww.rotaturizm.com\nAtatürk Bulvarı No:112, Çankaya/Ankara'},
    {baslik:'Dijital Pazarlama Ajansı',alt:'Markanızı büyüten strateji, tasarım ve reklam çözümleri tek çatı altında.',firma:'Mavera Ajans',slogan:'“Pazarlama ve satış çözümleriyle işinizi büyütün”',iletisim:'0532 456 78 90\ninfo@maveraajans.com\nwww.maveraajans.com\nİnönü Bulvarı No:12, Çankaya/Ankara'},
    {baslik:'Tatil Fırsatları',alt:'Yurt içi ve yurt dışı tur paketleri',firma:'Ufuk Tur',slogan:'Seyahatin keyfi',iletisim:'0850 222 24 53\ninfo@ufuktur.com\nwww.ufuktur.com\nAtatürk Bulvarı No:7, Çankaya/Ankara'},
    {baslik:'Yaz 2027',alt:'Yeni sezon',firma:'Ufuk Tur',slogan:'Tur fırsatı',iletisim:'0850 222 24 53\ninfo@ufuktur.com\nwww.ufuktur.com\nAtatürk Bulvarı No:7, Çankaya/Ankara'},
    {baslik:'Kapadokya',alt:'Yeni tatil rotanız',firma:'Ufuk Tur',slogan:'Seyahatin keyfi',iletisim:'0850 222 24 53\ninfo@ufuktur.com\nwww.ufuktur.com\nAtatürk Bulvarı No:7, Çankaya/Ankara'},
    {baslik:'Doğa İçin',alt:'Çevre dostu yaşam rehberi',firma:'Yeşil Adım',slogan:'Çevre dostu iş yapmanın farklı yolları',iletisim:'0312 555 12 34\ninfo@yesiladim.com\nwww.yesiladim.com\nKızılay Meydanı No:5, Çankaya/Ankara'},
    {baslik:'Kampanya',alt:'Yeni sezon',firma:'Aksoy Mimarlık',slogan:'“En iyi hizmet sizin için”',iletisim:'0312 345 67 89\ninfo@aksoymimarlik.com\nwww.aksoymimarlik.com\nTunalı Hilmi Cd. No:48, Ankara'},
    {baslik:'Seyahat',alt:'Tatil fırsatı',firma:'Ufuk Tur',slogan:'Hemen ayırt',iletisim:'+90 850 222 24 53\ninfo@ufuktur.com\nwww.ufuktur.com\nAtatürk Bulvarı No:7, Çankaya/Ankara'},
    {baslik:'Kurumsal Tanıtım',alt:'Danışmanlık hizmetleri',firma:'Aksoy Danışmanlık',slogan:'Hakkımızda',iletisim:'0312 345 67 89\ninfo@aksoydanismanlik.com\nwww.aksoydanismanlik.com\nTunalı Hilmi Cd. No:48, Ankara'},
    {baslik:'Etkinlikler',alt:'Kurumsal',firma:'Aksoy Organizasyon',slogan:'Hakkımızda',iletisim:'0312 345 67 89\ninfo@aksoyorg.com\nwww.aksoyorg.com\nTunalı Hilmi Cd. No:48, Ankara'},
    {baslik:'EHLİYET YOLUNDA',alt:'Yeni dönem kayıtları başladı',firma:'Yıldız Sürücü Kursu',slogan:'Kayıt',iletisim:'0 (555) 000 00 00\nwww.yildizsurucukursu.com\nAtatürk Cd. No:12, Çankaya/Ankara'},
    {baslik:'Ehliyete 3 Adım',alt:'Kayıttan sınava yanındayız',firma:'Yıldız Sürücü Kursu',slogan:'Adımlar',iletisim:'0 (555) 000 00 00\nwww.yildizsurucukursu.com\nAtatürk Cd. No:12, Çankaya/Ankara'}
  ];
  function flyerBuild(li,Th,F,fl){
    const W=F.w,H=F.h,it=[], SM=FSAMP[li]||FSAMP[0], u=W/874;
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const hd=g('baslik'), sb=g('alt'), fm=g('firma'), kk=g('slogan');
    const L=kLines((fl.iletisim||'').trim()?fl:Object.assign({},fl,{iletisim:SM.iletisim}));
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
    const para=(text,x,top,w,sz,col,o)=>{ const n=Math.max(1,wrap(scratch,text,w,sz,(o&&o.weight)||400,0,(o&&o.font)||'Montserrat').length); const h=n*sz*1.15; it.push(T('ek',text,x+w/2,top+h/2,sz,col,Object.assign({align:'left',w,weight:400,font:'Montserrat'},o||{}))); return h; };
    const poly=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts,col,o));
    const curve=(f,from,to,n)=>{ const a=[]; for(let i=0;i<=n;i++){ const x=from+(to-from)*i/n; a.push([x,f(x)]); } return a; };
    const ico=(cx,cy,d,col,fg,ic,k)=>it.push(mk({t:'shape',kind:'ikon',role:'ki',k,x:cx,y:cy,w:d,h:d,color:col,fg,ic,plain:false,alpha:1}));
    const g2=t=>L.find(s0=>iconOf(s0)===t), rows=['pin','tel','mail','web'].map(g2).filter(Boolean);
    const webTxt=(L.find(s0=>iconOf(s0)==='web')||'').replace(/^https?:\/\//,'');
    if(li===1){ /* Fotoğraflı kıvrımlı: üstte fotoğraf, büyük dalga, koyu zemin + üç özellik */
      const AC='#8DB33A', DK='#2E3640', INK='#1D242C';
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.33,w:W,h:H*.66,color:'#D9DEE3',radius:0,img:null}));
      const yD=x=>.668-.39*Math.pow(x,1.8), wd=x=>.05, yU=x=>yD(x)-wd(x), yB=x=>.90-.10*Math.pow(x,1.5);
      poly(curve(yD,0,1,40).concat(curve(yB,1,0,40)),DK);
      poly(curve(yU,0,1,40).concat(curve(yD,1,0,40)),'#fff');
      poly(curve(x=>yU(x)-.036,0,1,40).concat(curve(yU,1,0,40)),AC);
      poly(curve(x=>yB(x)+.028,0,1,40).concat(curve(x=>yB(x)+.008,1,0,40)),AC);
      /* üst etiket */
      poly([[0,0],[1,0],[.92,1],[0,1]].map(q=>[q[0]*.46,.03+q[1]*.04]),AC);
      tt('kl',webTxt,W*.06,H*.05,W*.38,22*u,'#fff','left',{k:9,font:'Montserrat',weight:700,ls:4});
      /* başlık bloğu */
      it.push(Rc(0,H*.245,W*.74,H*.185,'#fff',{alpha:.86}));
      tt('slogan',kk,W*.06,H*.272,W*.66,26*u,INK,'left',{font:'Montserrat',weight:700,up:true,ls:8});
      poly([[0,0],[1,0],[.95,1],[0,1]].map(q=>[.06+q[0]*.6,.302+q[1]*.04]),AC);
      tt('alt',sb,W*.06+22*u,H*.322,W*.54,20*u,'#fff','left',{font:'Montserrat',weight:700,up:true,ls:4});
      const bs=Math.max(70,Math.min(190,Math.floor(W*.66/(hd.length*.78))));
      tt('baslik',hd,W*.06,H*.378,W*.68,bs,INK,'left',{font:'Montserrat',weight:800,up:true});
      it.push(Rc(W*.06,H*.425,W*.38,4*u,INK));
      /* üç özellik */
      const fe=[['Kaliteli Hizmet','Her projede titiz işçilik ve ayrıntıya özen gösteriyoruz.','check'],['Hızlı Teslimat','Söz verdiğimiz tarihte, eksiksiz ve zamanında teslim ediyoruz.','bolt'],['Uygun Fiyat','Bütçenize uygun, şeffaf ve sürpriz içermeyen fiyatlar sunuyoruz.','star']], ty=[.738,.703,.665];
      fe.forEach((f0,i)=>{ const x=W*(.06+i*.32), w=W*.25, y=H*ty[i]; ico(x+22*u,y,44*u,AC,'#fff',f0[2],10+i); tt('ek',f0[0],x+58*u,y,w-58*u,18*u,'#fff','left',{font:'Montserrat',weight:700}); para(f0[1],x,y+H*.028,w,16*u,'#E3E7EC',{font:'Montserrat'}); if(i<2) it.push(Rc(W*(.06+(i+1)*.32)-W*.03,H*(ty[i]+ty[i+1])/2-H*.02,2*u,H*.105,'#fff',{alpha:.5})); });
      /* alt: iletişim + logo */
      const c4=['tel','mail','web','pin'].map(g2).filter(Boolean);
      c4.forEach((s0,i)=>{ const cx=W*(.06+(i%2)*.29), cy=H*(.952+Math.floor(i/2)*.027); ico(cx+11*u,cy,22*u,AC,'#fff',iconOf(s0),i); tt('kl',s0,cx+30*u,cy,W*(i%2?.33:.25),14*u,INK,'left',{k:i,font:'Montserrat',weight:600}); });
      it.push(mk({t:'logo',x:W*.86,y:H*.905,w:110*u}));
      tt('firma',fm,W*.86,H*.968,W*.24,18*u,INK,'center',{font:'Montserrat',weight:800,up:true,ls:2});
      return it;
    }
    if(li===3){ /* Ajans: altın panel + fotoğraf, iki sütun hizmetler, alt bant */
      const GD='#B98C4F', CH='#3A3A3C', INK='#26292E', GR='#6B7078';
      it.push(Rc(0,0,W,H,'#fff'));
      poly([[0,0],[.56,0],[.40,.16],[0,.16]],'#EDEFF1');
      it.push(mk({t:'slot',kind:'rect',x:W*.62,y:H*.345,w:W*.76,h:H*.43,color:GD,radius:40*u,img:null}));
      poly([[0,.15],[.42,.15],[.63,.56],[0,.56]],GD,{alpha:.95});
      poly([[.42,.15],[.432,.15],[.642,.56],[.63,.56]],'#fff',{alpha:.9});
      poly([[.62,.027],[1,.027],[1,.11],[.58,.11]],GD);
      tt('slogan',kk,W*.81,H*.069,W*.33,15*u,'#fff','center',{font:'Montserrat',weight:600});
      it.push(mk({t:'logo',x:W*.1,y:H*.058,w:72*u}));
      tt('firma',fm,W*.18,H*.052,W*.34,24*u,INK,'left',{font:'Montserrat',weight:800});
      tt('ek','Şirket Sloganı',W*.18,H*.076,W*.34,12*u,GR,'left',{font:'Montserrat',weight:500});
      const bs=Math.max(40,Math.min(64*u,Math.floor(W*.4/(Math.max(6,hd.split(/\s+/).reduce((m,w0)=>Math.max(m,w0.length),0))*.62))));
      tt('baslik',hd,W*.06,H*.30,W*.42,bs,'#fff','left',{font:'Montserrat',weight:800});
      it.push(Rc(W*.06,H*.415,W*.09,3*u,'#fff'));
      tt('alt',sb,W*.06,H*.475,W*.38,15*u,'#fff','left',{font:'Montserrat',weight:500});
      /* hizmetler */
      tt('ek','Hizmetlerimiz',W*.06,H*.615,W*.4,21*u,INK,'left',{font:'Montserrat',weight:700});
      [['Yaratıcı Fikirler','Markanıza özel kampanya ve içerik fikirleri üretiyor, hedef kitlenize ulaştırıyoruz.','bolt'],['İş Planlaması','İhtiyacınıza uygun, ölçülebilir ve uygulanabilir bir yol haritası hazırlıyoruz.','star'],['Pazarlama Stratejisi','Reklam ve sosyal medya çalışmalarınızı tek bir strateji altında yönetiyoruz.','check']].forEach((s0,i)=>{ const y=H*(.665+i*.078); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x:W*.08,y,w:32*u,h:32*u,color:GD,fg:GD,ic:s0[2],plain:true,alpha:1})); tt('ek',s0[0],W*.125,y,W*.3,16*u,INK,'left',{font:'Montserrat',weight:700}); para(s0[1],W*.125,y+H*.014,W*.34,13*u,GR,{font:'Montserrat'}); });
      /* neden biz + hakkımızda */
      tt('ek','Neden Biz?',W*.55,H*.615,W*.4,21*u,INK,'left',{font:'Montserrat',weight:700});
      ['Deneyimli ve uzman ekip ile çalışırız, her aşamada size düzenli rapor veririz.','Şeffaf fiyatlandırma: sürpriz maliyet yok, süreç boyunca açık iletişim.','Zamanında teslim ve teslimden sonra ücretsiz destek sağlarız.'].forEach((s0,i)=>{ const y=H*(.662+i*.047); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:30+i,x:W*.565,y:y+H*.006,w:22*u,h:22*u,color:GD,fg:GD,ic:'check',plain:true,alpha:1})); para(s0,W*.6,y-H*.006,W*.34,13*u,GR,{font:'Montserrat'}); });
      tt('ek','Şirketimiz Hakkında',W*.55,H*.815,W*.4,21*u,INK,'left',{font:'Montserrat',weight:700});
      para('2012’den bu yana yüzlerce markanın dijital büyümesine destek verdik. Amacımız, işinizi doğru kitleyle buluşturmak.',W*.55,H*.835,W*.4,13*u,GR,{font:'Montserrat'});
      /* alt bant */
      poly([[0,.915],[.49,.915],[.56,1],[0,1]],GD); poly([[.50,.915],[1,.915],[1,1],[.57,1]],CH);
      it.push(Rc(W*.07,H*.93,3*u,H*.055,'#fff'));
      tt('ek','İLETİŞİM',W*.09,H*.935,W*.3,18*u,'#fff','left',{font:'Montserrat',weight:700});
      const tl=g2('tel'), ml=g2('mail'), pn=g2('pin');
      if(tl) tt('kl',tl,W*.09,H*.957,W*.38,13*u,'#fff','left',{k:0,font:'Montserrat',weight:500});
      if(ml) tt('kl',ml,W*.09,H*.975,W*.38,13*u,'#fff','left',{k:1,font:'Montserrat',weight:500});
      if(pn){ it.push(mk({t:'shape',kind:'ikon',role:'ki',k:3,x:W*.64,y:H*.958,w:22*u,h:22*u,color:GD,fg:GD,ic:'pin',plain:true,alpha:1})); tt('kl',pn,W*.665,H*.958,W*.32,13*u,'#fff','left',{k:3,font:'Montserrat',weight:500}); }
      return it;
    }
    if(li===2){ /* Seyahat: üstte fotoğraf, elle yazılmış başlık, turuncu-lacivert dalgalar */
      const AC='#F2994A', NV='#1E4670', GR='#46586B', BG='#F3F5F7';
      it.push(Rc(0,0,W,H,BG));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.29,w:W,h:H*.58,color:'#C9D6E2',radius:0,img:null}));
      const yP=x=>.425+.045*Math.sin(Math.PI*x*1.25), yB=x=>.90+.014*Math.sin(Math.PI*x*1.3)-.09*Math.pow(x,3);
      poly(curve(yP,0,1,60).concat([[1,1],[0,1]]),BG);
      poly(curve(x=>yP(x)+.003,0,1,60).concat(curve(x=>yP(x)+.036,1,0,60)),AC);
      poly(curve(x=>yP(x)+.044,0,1,60).concat(curve(x=>yP(x)+.09,1,0,60)),NV);
      poly(curve(yB,0,1,60).concat([[1,1],[0,1]]),NV);
      poly(curve(x=>yB(x)-.030,0,1,60).concat(curve(x=>yB(x)-.008,1,0,60)),AC);
      /* indirim sekmesi */
      it.push(Rc(W*.07,-H*.05,W*.2,H*.14,AC,{radius:W*.05}));
      tt('slogan',kk,W*.17,H*.019,W*.19,13*u,'#fff','center',{font:'Montserrat',weight:700,up:true,ls:1});
      tt('ek','İNDİRİM',W*.17,H*.05,W*.19,34*u,'#fff','center',{font:'Montserrat',weight:800});
      /* logo + firma */
      it.push(Rc(W*.66,H*.018,W*.3,H*.095,'#fff',{alpha:.7,radius:14*u}));
      it.push(mk({t:'logo',x:W*.81,y:H*.047,w:70*u}));
      tt('firma',fm,W*.81,H*.093,W*.27,16*u,NV,'center',{font:'Montserrat',weight:800,up:true,ls:1});
      /* başlık */
      const bs=Math.max(90,Math.min(230*u,Math.floor(W*.5/(Math.max(2,hd.length)*.5))));
      tt('baslik',hd,W*.06,H*.335,W*.55,bs,NV,'left',{font:'Kaushan Script',weight:400});
      poly([[0,0],[1,0],[.95,1],[.0,1]].map(q=>[.075+q[0]*.36,.378+q[1]*.03]),AC);
      tt('alt',sb,W*.095,H*.393,W*.33,17*u,'#fff','left',{font:'Montserrat',weight:700,up:true,ls:3});
      /* sol: hizmetler */
      tt('ek','Hizmetlerimiz',W*.07,H*.585,W*.4,24*u,NV,'left',{font:'Montserrat',weight:800});
      tt('ek','Tatil Paketi.',W*.07,H*.614,W*.4,24*u,NV,'left',{font:'Montserrat',weight:800});
      ['Uçak ve otel rezervasyonu','Transfer ve rehberlik','Vize danışmanlığı','Yurt içi ve yurt dışı turlar','Taksitli ödeme kolaylığı'].forEach((s0,i)=>{ const y=H*(.655+i*.034); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x:W*.085,y,w:24*u,h:24*u,color:AC,fg:AC,ic:'check',plain:true,alpha:1})); tt('ek',s0,W*.115,y,W*.34,16*u,NV,'left',{font:'Montserrat',weight:600}); });
      /* sağ: başlık + metin + iletişim */
      tt('ek','Gezinizi Biz',W*.53,H*.585,W*.42,38*u,AC,'left',{font:'Montserrat',weight:800});
      tt('ek','Planlıyoruz.',W*.53,H*.62,W*.42,38*u,AC,'left',{font:'Montserrat',weight:800});
      para('Hayalinizdeki tatili sizin için planlıyor, uçaktan otele her ayrıntıyı bizim ekibimiz hazırlıyor. Erken rezervasyon fırsatlarını kaçırmayın.',W*.53,H*.648,W*.41,16*u,GR);
      ['pin','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*(.737+i*.033); ico(W*.545,y,28*u,AC,'#fff',iconOf(s0),i); tt('kl',s0,W*.575,y,W*.37,14*u,NV,'left',{k:i,font:'Montserrat',weight:500}); });
      /* alt bant */
      const tl=g2('tel')||'';
      tt('ek','BİZE ULAŞIN:',W*.07,H*.936,W*.4,13*u,'#fff','left',{font:'Montserrat',weight:700,ls:3});
      tt('kl',tl,W*.07,H*.962,W*.5,28*u,'#fff','left',{k:0,font:'Montserrat',weight:700,ls:2});
      ['web','mail','pin'].forEach((t,i)=>ico(W*(.72+i*.095),H*.955,34*u,AC,'#fff',t,20+i));
      return it;
    }
    if(li===4){ /* Seyahat 2: tam genişlik fotoğraf, paralel şeritler, ortalı başlıklar */
      const NV='#2A4375', GD='#F2A93B', INK='#1F2D4D', GR='#6B7078';
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.27,w:W,h:H*.54,color:'#9DB4D3',radius:0,img:null}));
      const yS=x=>.435+.045*Math.sin(Math.PI*x), yF=x=>.925-.014*Math.sin(Math.PI*x);
      poly(curve(x=>yS(x)-.008,0,1,60).concat([[1,1],[0,1]]),'#fff');
      poly(curve(x=>yS(x)+.004,0,1,60).concat(curve(x=>yS(x)+.044,1,0,60)),NV);
      poly(curve(x=>yS(x)+.048,0,1,60).concat(curve(x=>yS(x)+.058,1,0,60)),GD);
      /* logo sekmesi */
      it.push(Rc(W*.7,-H*.05,W*.21,H*.19,NV,{radius:W*.04}));
      it.push(mk({t:'logo',x:W*.805,y:H*.048,w:64*u}));
      tt('firma',fm,W*.805,H*.095,W*.19,14*u,'#fff','center',{font:'Montserrat',weight:800,up:true});
      tt('slogan',kk,W*.805,H*.115,W*.19,10*u,'#fff','center',{font:'Montserrat',weight:500,up:true,ls:1});
      /* başlıklar */
      tt('baslik',hd,W/2,H*.595,W*.8,Math.max(34,Math.min(46*u,Math.floor(W*.8/(hd.length*.78)))),INK,'center',{font:'Montserrat',weight:800,up:true,ls:6*u});
      tt('alt',sb,W/2,H*.627,W*.8,19*u,GR,'center',{font:'Montserrat',weight:500,up:true,ls:2*u});
      tt('ek','Hayalinizdeki tatili birlikte planlıyoruz. Uçak, otel, transfer ve rehberlik hizmetlerini tek pakette sunuyor, erken rezervasyonda size özel fiyatlar sağlıyoruz.',W/2,H*.676,W*.72,14*u,GR,'center',{font:'Montserrat',weight:500});
      tt('ek','TUR PAKETLERİ',W/2,H*.762,W*.8,36*u,INK,'center',{font:'Montserrat',weight:800,ls:6*u});
      tt('ek','Size özel fırsatlar',W/2,H*.79,W*.8,17*u,GR,'center',{font:'Montserrat',weight:500,up:true,ls:2*u});
      [['Kültür Turları','Anadolu’nun tarihi şehirlerinde rehberli geziler.'],['Tatil Köyleri','Her bütçeye uygun, her şey dahil otel seçenekleri.'],['Yurt Dışı Turları','Vize ve transfer işlemleri bizden, keyfi sizden.']].forEach((c0,i)=>{ const cx=W*(.2+i*.3); tt('ek',c0[0],cx,H*.822,W*.24,15*u,INK,'center',{font:'Montserrat',weight:700}); tt('ek',c0[1],cx,H*.855,W*.23,13*u,GR,'center',{font:'Montserrat',weight:500}); if(i<2) it.push(Rc(W*(.35+i*.3),H*.812,2*u,H*.06,GD)); });
      /* alt şerit */
      poly(curve(x=>yF(x)-.016,0,1,60).concat(curve(x=>yF(x)-.006,1,0,60)),GD);
      poly(curve(yF,0,1,60).concat([[1,1],[0,1]]),NV);
      const tl=g2('tel'), ml=g2('mail'), wb=g2('web'), pn=g2('pin');
      if(pn){ it.push(mk({t:'shape',kind:'ikon',role:'ki',k:3,x:W*.075,y:H*.962,w:22*u,h:22*u,color:'#fff',fg:'#fff',ic:'pin',plain:true,alpha:1})); tt('kl',pn,W*.1,H*.962,W*.3,12*u,'#fff','left',{k:3,font:'Montserrat',weight:500}); }
      if(tl){ it.push(mk({t:'shape',kind:'ikon',role:'ki',k:0,x:W*.465,y:H*.962,w:22*u,h:22*u,color:'#fff',fg:'#fff',ic:'tel',plain:true,alpha:1})); tt('kl',tl,W*.49,H*.962,W*.2,14*u,'#fff','left',{k:0,font:'Montserrat',weight:600}); }
      if(ml) tt('kl',ml,W*.7,H*.954,W*.27,12*u,'#fff','left',{k:1,font:'Montserrat',weight:500});
      if(wb) tt('kl',wb,W*.7,H*.973,W*.27,12*u,'#fff','left',{k:2,font:'Montserrat',weight:500});
      return it;
    }
    if(li===5){ /* Seyahat 3: sol şerit, çapraz fotoğraf kenarı, iki yuvarlak fotoğraf */
      const OR='#F28A2E', PU='#3A3552', INK='#1B1B2B', GR='#6B7078';
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'rect',x:W*.58,y:H*.30,w:W*.84,h:H*.60,color:'#BBD0E6',radius:0,img:null}));
      const yC=x=>.60-.30*Math.pow(x,1.5);
      poly(curve(x=>yC(x)+.002,0,1,60).concat([[1,1],[0,1]]),'#fff');
      poly(curve(x=>yC(x)-.026,0,1,60).concat(curve(x=>yC(x)-.004,1,0,60)),PU);
      poly(curve(x=>yC(x)+.002,0,1,60).concat(curve(x=>yC(x)+.034,1,0,60)),OR);
      /* sol şerit */
      it.push(Rc(0,0,W*.165,H*.5,'#fff',{alpha:.94,radius:26*u}));
      [['tel',.30],['mail',.34],['web',.38]].forEach((q,i)=>ico(W*.082,H*q[1],30*u,OR,'#fff',q[0],i));
      /* logo + firma */
      it.push(Rc(W*.62,H*.03,W*.35,H*.07,'#fff',{alpha:.85,radius:12*u}));
      it.push(mk({t:'logo',x:W*.69,y:H*.065,w:50*u}));
      tt('firma',fm,W*.735,H*.057,W*.22,20*u,INK,'left',{font:'Montserrat',weight:800});
      tt('ek','Şirket Sloganı',W*.735,H*.08,W*.22,11*u,GR,'left',{font:'Montserrat',weight:500,up:true,ls:2});
      /* yuvarlak fotoğraflar */
      it.push(Ci(W*.75,H*.235,W*.27+22*u,'#fff')); it.push(mk({t:'slot',kind:'circle',x:W*.75,y:H*.235,w:W*.27,h:W*.27,color:'#6FA8C8',img:null}));
      it.push(Ci(W*.48,H*.50,W*.31+22*u,'#fff')); it.push(mk({t:'slot',kind:'circle',x:W*.48,y:H*.50,w:W*.31,h:W*.31,color:'#C9A88A',img:null}));
      /* sağ başlık */
      tt('slogan',kk,W*.73,H*.488,W*.26,18*u,OR,'left',{font:'Montserrat',weight:800,up:true,ls:3});
      tt('baslik',hd,W*.73,H*.527,W*.26,Math.max(30,Math.min(52*u,Math.floor(W*.26/(hd.length*.62)))),INK,'left',{font:'Montserrat',weight:800});
      /* sol alt başlık */
      tt('alt',sb,W*.07,H*.705,W*.4,20*u,OR,'left',{font:'Montserrat',weight:700,up:true,ls:3});
      tt('ek','TATİL REHBERİ',W*.07,H*.74,W*.5,38*u,INK,'left',{font:'Montserrat',weight:800});
      tt('ek','Uçak, otel ve transfer dahil, rehberli yurt içi ve yurt dışı tur paketlerimiz için bizi arayın.',W*.07,H*.8,W*.36,13*u,GR,'left',{font:'Montserrat',weight:500});
      /* alıntı */
      tt('ek','“',W*.585,H*.705,W*.08,70*u,OR,'left',{font:'Montserrat',weight:800});
      tt('ek','Seyahat etmek, kendini yeniden keşfetmenin en güzel yoludur. Hayalinizdeki rotayı birlikte çizelim.',W*.64,H*.745,W*.31,13*u,GR,'left',{font:'Montserrat',weight:500});
      /* alt dalga */
      const yG=x=>.935-.10*Math.pow(x,1.4);
      poly(curve(x=>yG(x)-.026,0,1,60).concat(curve(x=>yG(x)-.010,1,0,60)),OR);
      poly(curve(yG,0,1,60).concat([[1,1],[0,1]]),'#E4E5E8');
      const wb=g2('web'), ml=g2('mail');
      if(wb) tt('kl',wb,W*.07,H*.972,W*.3,13*u,INK,'left',{k:2,font:'Montserrat',weight:600});
      if(ml) tt('kl',ml,W*.40,H*.972,W*.3,13*u,INK,'left',{k:1,font:'Montserrat',weight:600});
      return it;
    }
    if(li===6){ /* Seyahat 4: baklava fotoğraflar, yeşil bant, üç ikonlu sütun */
      const GN='#6C8F55', DG='#1E3B2C', INK='#1F2D26', GR='#6B7078';
      it.push(Rc(0,0,W,H,'#fff'));
      poly([[0,0],[.30,0],[0,.12]],GN,{alpha:.28}); poly([[.10,0],[.21,0],[.155,.032]],GN,{alpha:.4}); poly([[.17,0],[.27,0],[.22,.03]],GN,{alpha:.3});
      poly([[1,0],[.70,0],[1,.12]],GN,{alpha:.28}); poly([[.90,0],[.79,0],[.845,.032]],GN,{alpha:.4}); poly([[.83,0],[.73,0],[.78,.03]],GN,{alpha:.3});
      poly([[.12,0],[.88,0],[1,.5],[.88,1],[.12,1],[0,.5]].map(q=>[.36+q[0]*.28,.03+q[1]*.07]),GN);
      it.push(mk({t:'logo',x:W*.5,y:H*.046,w:34*u}));
      tt('firma',fm,W*.5,H*.077,W*.24,15*u,'#fff','center',{font:'Montserrat',weight:800,up:true});
      tt('slogan',kk,W*.5,H*.091,W*.24,9*u,'#fff','center',{font:'Montserrat',weight:500,up:true,ls:1});
      tt('alt',sb,W/2,H*.148,W*.8,26*u,INK,'center',{font:'Montserrat',weight:800,up:true,ls:2*u});
      tt('baslik',hd,W/2,H*.205,W*.86,Math.max(60,Math.min(116*u,Math.floor(W*.84/(hd.length*.74)))),GN,'center',{font:'Montserrat',weight:800,up:true});
      const cx=W/2, cy=H*.495, a=W*.168, r=W*.152, cl=['#8CB5D6','#B79A7C','#7FA8C4','#A38B75'];
      [[-a,0],[a,0],[0,-a],[0,a]].forEach((d,i)=>it.push(mk({t:'slot',kind:'diamond',x:cx+d[0],y:cy+d[1],w:2*r,h:2*r,color:cl[i],img:null})));
      it.push(Ci(cx,cy,W*.115,GN,{}));
      tt('ek','%30',cx,cy-14*u,W*.1,32*u,'#fff','center',{font:'Montserrat',weight:800});
      tt('ek','İNDİRİM',cx,cy+16*u,W*.1,13*u,'#fff','center',{font:'Montserrat',weight:800});
      poly([[.04,0],[.96,0],[1,.5],[.96,1],[.04,1],[0,.5]].map(q=>[.17+q[0]*.665,.742+q[1]*.036]),GN);
      tt('ek','NE SUNUYORUZ?',W/2,H*.76,W*.6,24*u,'#fff','center',{font:'Montserrat',weight:800,up:true});
      [['En İyi Oteller','Konforlu ve merkezi konumdaki otellerde unutulmaz konaklama.','pin'],['Rehberli Turlar','Deneyimli rehberlerle, ayrıntılı planlanmış gezi programları.','star'],['Uygun Fiyatlar','Şeffaf fiyatlar ve taksit imkânıyla bütçenize uygun tatil.','check']].forEach((c0,i)=>{ const x=W*(.19+i*.31);
        it.push(mk({t:'shape',kind:'ring',x,y:H*.822,w:62*u,h:62*u,color:GN,lw:4,alpha:1}));
        it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x,y:H*.822,w:34*u,h:34*u,color:GN,fg:GN,ic:c0[2],plain:true,alpha:1}));
        tt('ek',c0[0],x,H*.868,W*.27,17*u,INK,'center',{font:'Montserrat',weight:800,up:true});
        tt('ek',c0[1],x,H*.9,W*.26,13*u,GR,'center',{font:'Montserrat',weight:500}); });
      it.push(Rc(0,H*.945,W,H*.055,DG));
      const tl=g2('tel'), ml=g2('mail'), wb=g2('web');
      if(tl) tt('kl',tl,W*.06,H*.973,W*.25,14*u,'#fff','left',{k:0,font:'Montserrat',weight:700});
      if(ml) tt('kl',ml,W*.5,H*.973,W*.3,14*u,'#fff','center',{k:1,font:'Montserrat',weight:700});
      if(wb) tt('kl',wb,W*.94,H*.973,W*.28,14*u,'#fff','right',{k:2,font:'Montserrat',weight:700});
      return it;
    }
    if(li===7){ /* Doğa: koyu başlık, yeşil hap şekilleri, geniş fotoğraf, üç kare ikon */
      const G1='#7AB648', G2='#3E9E5A', DK='#33343A', INK='#26302B', GR='#6B7078';
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.343,w:W,h:H*.39,color:'#9DBB9A',radius:0,img:null}));
      it.push(Rc(W*.07,H*.12,W*.86,H*.06,G2,{radius:34*u})); it.push(Rc(W*.19,H*.12,W*.62,H*.085,G1,{radius:40*u}));
      it.push(Rc(W*.07,H*.52,W*.86,H*.06,G2,{radius:34*u})); it.push(Rc(W*.19,H*.52,W*.62,H*.085,G1,{radius:40*u}));
      it.push(Rc(0,0,W,H*.149,DK));
      tt('baslik',hd,W*.05,H*.06,W*.62,Math.max(36,Math.min(58*u,Math.floor(W*.6/(hd.length*.74)))),'#8CCB52','left',{font:'Montserrat',weight:800,up:true});
      tt('alt',sb,W*.05,H*.107,W*.62,19*u,'#fff','left',{font:'Montserrat',weight:400,up:true,ls:1*u});
      it.push(mk({t:'logo',x:W*.915,y:H*.06,w:46*u}));
      tt('firma',fm,W*.87,H*.06,W*.3,14*u,'#fff','right',{font:'Montserrat',weight:800,up:true});
      tt('ek','Şirket sloganınız bu alana yazılır.',W*.95,H*.112,W*.34,10*u,'#fff','right',{font:'Montserrat',weight:500});
      tt('slogan',kk,W/2,H*.645,W*.86,21*u,G2,'center',{font:'Montserrat',weight:700});
      [['Geri Dönüşüm','Atıklarınızı ayrıştırarak doğaya ve ekonomiye katkı sağlayın.','check'],['Yeşil Enerji','Güneş ve rüzgâr gibi temiz enerji kaynaklarına geçiş yapın.','bolt'],['Doğa Dostu Ürünler','Sürdürülebilir malzemelerle üretilmiş ürünleri tercih edin.','star']].forEach((c0,i)=>{ const x=W*(.19+i*.31);
        it.push(Rc(x-26*u,H*.695-26*u,52*u,52*u,G2)); it.push(Rc(x-21*u,H*.695-21*u,42*u,42*u,'#fff'));
        it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x,y:H*.695,w:28*u,h:28*u,color:'#9AA0A6',fg:'#9AA0A6',ic:c0[2],plain:true,alpha:1}));
        tt('ek',c0[0],x,H*.745,W*.27,15*u,INK,'center',{font:'Montserrat',weight:800});
        tt('ek',c0[1],x,H*.795,W*.26,12*u,GR,'center',{font:'Montserrat',weight:500}); });
      it.push(Rc(0,H*.90,W,H*.10,G1));
      const tl=g2('tel'), ml=g2('mail'), wb=g2('web');
      if(tl){ ico(W*.075,H*.95,34*u,'#fff',G1,'tel',0); tt('kl',tl,W*.115,H*.95,W*.25,14*u,'#fff','left',{k:0,font:'Montserrat',weight:600}); }
      if(ml) tt('kl',ml,W*.50,H*.95,W*.3,14*u,'#fff','center',{k:1,font:'Montserrat',weight:600});
      if(wb) tt('kl',wb,W*.95,H*.95,W*.3,16*u,'#fff','right',{k:2,font:'Montserrat',weight:500,ls:1});
      return it;
    }
    if(li===8){ /* Kurumsal petrol-krem: fotoğraf + paralel şeritler + altıgen alıntı */
      const TL='#1F4152', PC='#E3BFA5', INK='#1B3040', GB='#8E9AA8', GR='#5F6B77';
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.26,w:W,h:H*.52,color:'#B9C7D3',radius:0,img:null}));
      const yC=x=>x<=.55?.35+.13*Math.sin(Math.PI/2*x/.55):.48-.28*Math.pow((x-.55)/.45,1.6);
      poly(curve(yC,0,1,60).concat([[1,1],[0,1]]),'#fff');
      poly(curve(yC,0,1,60).concat(curve(x=>yC(x)+.032,1,0,60)),PC);
      poly(curve(x=>yC(x)+.032,0,1,60).concat(curve(x=>yC(x)+.075,1,0,60)),TL);
      /* logo + başlık */
      it.push(mk({t:'logo',x:W*.09,y:H*.05,w:56*u}));
      tt('firma',fm,W*.15,H*.05,W*.3,20*u,TL,'left',{font:'Montserrat',weight:800,up:true});
      tt('alt',sb,W*.95,H*.125,W*.5,28*u,'#fff','right',{font:'Montserrat',weight:800,up:true});
      tt('baslik',hd,W*.95,H*.165,W*.5,Math.max(36,Math.min(66*u,Math.floor(W*.5/(hd.length*.74)))),PC,'right',{font:'Montserrat',weight:800,up:true});
      /* altıgen alıntı */
      const hx=W*.745, hy=H*.375, hw=W*.40, hh=H*.215, HP=[[.2,0],[.8,0],[1,.5],[.8,1],[.2,1],[0,.5]];
      it.push(Po(hx,hy,hw,hh,HP,PC)); it.push(Po(hx,hy,hw*.975,hh*.975,HP,TL));
      tt('slogan',kk,hx,hy-4*u,hw*.74,30*u,'#fff','center',{font:'Montserrat',weight:700,up:true});
      tt('ek','- Sektör Dergisi',hx,hy+hh*.25,hw*.7,13*u,'#fff','center',{font:'Montserrat',weight:500});
      /* sol: hakkımızda + liste */
      tt('ek','HAKKIMIZDA',W*.07,H*.57,W*.5,28*u,INK,'left',{font:'Montserrat',weight:800,up:true});
      tt('ek','Güvenilir çözüm ortağınız',W*.07,H*.597,W*.5,20*u,GB,'left',{font:'Montserrat',weight:700,up:true});
      [['Deneyimli Ekip','Alanında uzman ekibimizle her projede yanınızdayız ve süreci birlikte yönetiriz.'],['Zamanında Teslim','Söz verdiğimiz tarihte, eksiksiz ve kaliteli şekilde teslim ediyoruz.'],['Satış Sonrası Destek','Teslimden sonra da ihtiyaç duyduğunuz her an yanınızdayız.']].forEach((c0,i)=>{ const y=H*(.643+i*.07); tt('ek',String(i+1),W*.075,y+H*.004,W*.05,32*u,INK,'left',{font:'Montserrat',weight:800}); tt('ek',c0[0],W*.125,y,W*.34,14*u,INK,'left',{font:'Montserrat',weight:800,up:true}); para(c0[1],W*.125,y+H*.012,W*.34,11*u,GR,{font:'Montserrat'}); });
      /* sağ: hizmetler */
      it.push(Rc(W*.488,H*.62,2*u,H*.24,'#C9CFD6'));
      tt('ek','HİZMETLERİMİZ',W*.54,H*.592,W*.4,17*u,INK,'left',{font:'Montserrat',weight:800,up:true});
      [['Mimari Tasarım','Konsept çizimden uygulama projesine kadar tüm tasarım hizmetleri.','pin'],['Proje Yönetimi','Bütçe, süre ve kalite takibini tek elden yürütüyoruz.','star'],['Keşif ve Danışmanlık','Yerinde inceleme ve size özel öneriler sunuyoruz.','check']].forEach((c0,i)=>{ const y=H*(.655+i*.06); it.push(Ci(W*.555,y,56*u,PC)); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x:W*.555,y,w:26*u,h:26*u,color:TL,fg:TL,ic:c0[2],plain:true,alpha:1})); tt('ek',c0[0],W*.615,y-H*.016,W*.33,12*u,INK,'left',{font:'Montserrat',weight:800,up:true}); para(c0[1],W*.615,y-H*.003,W*.33,11*u,GR,{font:'Montserrat'}); });
      /* alt şeritler */
      const yF=x=>x<=.4?.83+.06*Math.sin(Math.PI/2*x/.4):.89-.12*Math.pow((x-.4)/.6,1.5);
      poly(curve(yF,0,1,60).concat(curve(x=>yF(x)+.03,1,0,60)),PC);
      poly(curve(x=>yF(x)+.03,0,1,60).concat([[1,1],[0,1]]),TL);
      const pn=g2('pin'), tl=g2('tel'), ml=g2('mail'), wb=g2('web');
      if(pn) tt('kl',pn,W*.05,H*.955,W*.4,13*u,'#fff','left',{k:3,font:'Montserrat',weight:700});
      if(tl) tt('kl',tl,W*.05,H*.977,W*.3,13*u,'#fff','left',{k:0,font:'Montserrat',weight:500});
      if(wb) tt('kl',wb,W*.45,H*.966,W*.2,12*u,'#fff','left',{k:2,font:'Montserrat',weight:500});
      if(ml) tt('kl',ml,W*.64,H*.966,W*.22,12*u,'#fff','left',{k:1,font:'Montserrat',weight:500});
      tt('ek','2027',W*.95,H*.966,W*.12,30*u,PC,'right',{font:'Montserrat',weight:500});
      return it;
    }
    if(li===9){ /* Seyahat turuncu baklava: büyük baklava fotoğraf + iki küçük baklava */
      const OR='#F2A03D', DG='#4B4F55', GR='#6B7078', DM=[[.5,0],[1,.5],[.5,1],[0,.5]];
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'diamond',x:W*.66,y:H*.33,w:W*.82,h:W*.82,color:'#E7B77E',img:null}));
      it.push(mk({t:'slot',kind:'diamond',x:W*.235,y:H*.455,w:W*.38,h:W*.38,color:'#8FC1DC',img:null}));
      it.push(Po(W*.635,H*.855,W*.2,W*.2,DM,OR,{alpha:.92}));
      it.push(mk({t:'slot',kind:'diamond',x:W*.735,y:H*.86,w:W*.41,h:W*.41,color:'#E9B98A',img:null}));
      it.push(mk({t:'logo',x:W*.09,y:H*.04,w:40*u}));
      tt('firma',fm,W*.14,H*.04,W*.3,17*u,DG,'left',{font:'Montserrat',weight:800,up:true});
      tt('baslik',hd,W*.06,H*.098,W*.55,Math.max(44,Math.min(72*u,Math.floor(W*.5/(hd.length*.72)))),OR,'left',{font:'Montserrat',weight:800,up:true});
      tt('alt',sb,W*.06,H*.145,W*.5,26*u,DG,'left',{font:'Montserrat',weight:700,up:true});
      poly([[0,0],[1,0],[.5,1]].map(q=>[.06+q[0]*.37,.205+q[1]*.125]),OR);
      tt('slogan',kk,W*.245,H*.226,W*.34,19*u,'#fff','center',{font:'Montserrat',weight:800,up:true});
      poly([[0,0],[1,0],[.5,1]].map(q=>[.225+q[0]*.04,.247+q[1]*.014]),'#fff');
      it.push(Po(W*.465,H*.585,W*.24,W*.24,DM,OR));
      tt('ek','ÖZEL FİYAT',W*.465,H*.572,W*.2,11*u,'#fff','center',{font:'Montserrat',weight:700,up:true});
      tt('ek','₺5.500',W*.465,H*.596,W*.2,26*u,'#fff','center',{font:'Montserrat',weight:800});
      [['Uçak Bileti','Tüm destinasyonlara uygun fiyatlı uçak bileti ve esnek tarih seçenekleri.','star'],['Otel Rezervasyonu','Her bütçeye uygun, merkezi konumlarda konforlu konaklama imkânı.','pin'],['Transfer ve Rehber','Havalimanı transferi ve deneyimli rehberlerle rahat bir yolculuk.','check']].forEach((c0,i)=>{ const y=H*(.682+i*.065);
        it.push(mk({t:'shape',kind:'ring',x:W*.075,y:y+H*.012,w:40*u,h:40*u,color:DG,lw:3,alpha:1}));
        it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x:W*.075,y:y+H*.012,w:22*u,h:22*u,color:DG,fg:DG,ic:c0[2],plain:true,alpha:1}));
        tt('ek',c0[0],W*.125,y,W*.4,14*u,OR,'left',{font:'Montserrat',weight:800,up:true}); para(c0[1],W*.125,y+H*.011,W*.4,10*u,GR,{font:'Montserrat'}); });
      poly([[0,0],[.74,0],[.86,1],[0,1]].map(q=>[q[0]*.75,.92+q[1]*.08]),OR);
      const tl=g2('tel'), wb=g2('web');
      if(tl) tt('kl',tl,W*.06,H*.95,W*.4,24*u,'#fff','left',{k:0,font:'Montserrat',weight:700});
      if(wb) tt('kl',wb,W*.06,H*.981,W*.4,11*u,'#fff','left',{k:2,font:'Montserrat',weight:500});
      return it;
    }
    if(li===10){ /* İş dünyası: dalgalı fotoğraf, turkuaz şeritler, organik fotoğraf */
      const BL='#2E7DA3', DB='#1D4E6E', TQ='#7AD9C6', GR='#5F6B77', INK='#4B4F55';
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.31,w:W,h:H*.54,color:'#35566E',radius:0,img:null}));
      const yT=x=>.26-.22*Math.sin(Math.PI/2*Math.pow(x,.9)), yB=x=>x<=.5?.50+.06*(x/.5):.56-.18*Math.pow((x-.5)/.5,1.4);
      poly([[0,0],[1,0]].concat(curve(yT,1,0,60)),'#fff');
      poly(curve(yB,0,1,60).concat([[1,1],[0,1]]),'#fff');
      poly(curve(x=>yT(x)-.028,0,1,60).concat(curve(x=>yT(x)-.012,1,0,60)),TQ);
      poly(curve(yT,0,1,60).concat(curve(x=>yT(x)+.032,1,0,60)),DB);
      poly(curve(x=>yB(x)-.034,0,1,60).concat(curve(x=>yB(x),1,0,60)),DB);
      poly(curve(x=>yB(x)+.006,0,1,60).concat(curve(x=>yB(x)+.026,1,0,60)),BL);
      poly(curve(x=>yB(x)+.034,0,1,60).concat(curve(x=>yB(x)+.06,1,0,60)),TQ,{alpha:.7});
      it.push(mk({t:'logo',x:W*.08,y:H*.045,w:46*u}));
      tt('firma',fm,W*.13,H*.045,W*.3,18*u,INK,'left',{font:'Montserrat',weight:800,up:true});
      tt('baslik',hd,W*.05,H*.442,W*.6,Math.max(30,Math.min(44*u,Math.floor(W*.58/(hd.length*.7)))),'#fff','left',{font:'Montserrat',weight:800,up:true});
      tt('alt',sb,W*.05,H*.485,W*.6,13*u,'#fff','left',{font:'Montserrat',weight:600,up:true,ls:7*u});
      tt('slogan',kk,W*.53,H*.64,W*.42,32*u,INK,'left',{font:'Montserrat',weight:800,up:true});
      [['Alanında uzman ekibimizle işletmenize özel çözümler üretiyor, her aşamada şeffaf ve ölçülebilir sonuçlar sunuyoruz.',.705],['Yılların deneyimi ve güçlü iş ortaklarımızla büyümenize destek oluyor, hedeflerinize birlikte ulaşıyoruz.',.80]].forEach(([tx0,y])=>{ para(tx0,W*.53,H*y,W*.38,12*u,GR,{font:'Montserrat'}); it.push(Rc(W*.935,H*y,5*u,H*.07,TQ)); });
      it.push(Rc(W*.04,H*.672,W*.42,H*.27,TQ,{radius:110*u}));
      it.push(Rc(W*.05,H*.68,W*.4,H*.254,'#fff',{radius:100*u}));
      it.push(mk({t:'slot',kind:'rect',x:W*.25,y:H*.807,w:W*.38,h:H*.24,color:'#9FB6C8',radius:92*u,img:null}));
      it.push(Rc(0,H*.955,W,H*.045,BL));
      const tl=g2('tel'), ml=g2('mail'), wb=g2('web');
      if(tl) tt('kl',tl,W*.06,H*.9775,W*.25,12*u,'#fff','left',{k:0,font:'Montserrat',weight:600});
      if(ml) tt('kl',ml,W*.5,H*.9775,W*.3,12*u,'#fff','center',{k:1,font:'Montserrat',weight:600});
      if(wb) tt('kl',wb,W*.94,H*.9775,W*.28,12*u,'#fff','right',{k:2,font:'Montserrat',weight:600});
      return it;
    }
    if(li===11){ /* Kurumsal etkinlik: fotoğraf + sarı dalga + zaman çizgisi */
      const YL='#EDB958', BL='#244F8B', INK='#1B1F27', GR='#5F6670';
      it.push(Rc(0,0,W,H,'#fff'));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.25,w:W,h:H*.50,color:'#7E94AD',radius:0,img:null}));
      const yP=x=>.335+.105*Math.sin(Math.PI*Math.pow(x,.85));
      poly(curve(yP,0,1,60).concat([[1,1],[0,1]]),'#fff');
      poly(curve(yP,0,1,60).concat(curve(x=>yP(x)+.06,1,0,60)),YL);
      it.push(mk({t:'logo',x:W*.09,y:H*.045,w:44*u}));
      tt('firma',fm,W*.14,H*.045,W*.3,16*u,BL,'left',{font:'Montserrat',weight:800,up:true});
      tt('alt',sb,W*.07,H*.592,W*.5,32*u,INK,'left',{font:'Montserrat',weight:800,up:true});
      tt('baslik',hd,W*.07,H*.643,W*.52,Math.max(34,Math.min(60*u,Math.floor(W*.5/(hd.length*.74)))),BL,'left',{font:'Montserrat',weight:800,up:true});
      tt('slogan',kk,W*.07,H*.725,W*.4,22*u,INK,'left',{font:'Montserrat',weight:800});
      tt('ek','Sektörün deneyimli ekibiyle konferans, lansman ve kurumsal organizasyonlarınızı baştan sona planlıyor, her ayrıntıyı sizin için yönetiyoruz.',W*.07,H*.79,W*.42,13*u,GR,'left',{font:'Montserrat',weight:500});
      const tl=g2('tel'), ml=g2('mail'), wb=g2('web');
      if(tl){ it.push(Rc(W*.07-0,H*.883,30*u,30*u,YL,{radius:4*u})); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:0,x:W*.07+15*u,y:H*.883+15*u,w:18*u,h:18*u,color:'#fff',fg:'#fff',ic:'tel',plain:true,alpha:1})); tt('kl',tl,W*.07+40*u,H*.883+15*u,W*.22,11*u,INK,'left',{k:0,font:'Montserrat',weight:600}); }
      if(ml){ it.push(Rc(W*.34,H*.883,30*u,30*u,YL,{radius:4*u})); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:1,x:W*.34+15*u,y:H*.883+15*u,w:18*u,h:18*u,color:'#fff',fg:'#fff',ic:'mail',plain:true,alpha:1})); tt('kl',ml,W*.34+40*u,H*.883+15*u,W*.24,11*u,INK,'left',{k:1,font:'Montserrat',weight:600}); }
      const tm=[['Planlama','Etkinlik hedefleri ve bütçe birlikte belirlenir.','star',BL],['Uygulama','Mekân, ekip ve ekipman tek elden yönetilir.','bolt',YL],['Raporlama','Etkinlik sonrası sonuçlar size sunulur.','check',BL]];
      it.push(Rc(W*.628,H*.665,2*u,H*.145,BL));
      tm.forEach((c0,i)=>{ const y=H*(.64+i*.082); it.push(Rc(W*.62,y-18*u,36*u,36*u,c0[3],{radius:5*u})); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x:W*.62+18*u,y,w:20*u,h:20*u,color:'#fff',fg:'#fff',ic:c0[2],plain:true,alpha:1})); tt('ek',c0[0],W*.69,y-H*.008,W*.28,17*u,INK,'left',{font:'Montserrat',weight:700}); para(c0[1],W*.69,y+H*.003,W*.27,11*u,GR,{font:'Montserrat'}); });
      it.push(Rc(0,H*.948,W,H*.052,BL));
      if(wb) tt('kl',wb,W/2,H*.974,W*.5,14*u,'#fff','center',{k:2,font:'Montserrat',weight:600});
      return it;
    }
    if(li===12){ /* SK Afiş kayıt: üstte fotoğraf, sarı çizgi, koyu zemin, dört madde, sarı iletişim bandı */
      const NV='#0B2C6B', YL='#FFC629'; it.push(Rc(0,0,W,H,NV));
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.245,w:W,h:H*.49,color:'#9AA3A3',radius:0,img:null,demo:'sablon/stok/sk-koni.jpg',fx:.5,fy:.5}));
      it.push(mk({t:'shape',kind:'grad',x:W/2,y:H*.07,w:W,h:H*.14,color:'#06183F',dir:'down',a0:.75,a1:0,alpha:1}));
      it.push(Rc(0,H*.49,W,H*.012,YL));
      it.push(mk({t:'logo',x:W*.15,y:H*.05,w:150*u})); tt('firma',fm,W*.93,H*.05,W*.5,22*u,'#fff','right',{font:'Montserrat',weight:800,up:true,ls:2});
      const bs=Math.max(50,Math.min(104*u,Math.floor(W*.84/(hd.length*.68))));
      tt('baslik',hd,W*.07,H*.585,W*.86,bs,'#fff','left',{font:'Montserrat',weight:800,up:true});
      tt('alt',sb,W*.07,H*.64,W*.86,34*u,YL,'left',{font:'Montserrat',weight:600});
      ['Deneyimli eğitmen kadrosu','Teorik ve direksiyon dersleri','Sınav hazırlık desteği','Esnek ders saatleri'].forEach((t0,i)=>{ const y=H*(.705+i*.048); ico(W*.095,y,36*u,YL,NV,'check',20+i); tt('ek',t0,W*.14,y,W*.78,26*u,'#fff','left',{font:'Montserrat',weight:600}); });
      it.push(Rc(0,H*.885,W,H*.115,YL));
      const tl=L.find(s0=>iconOf(s0)==='tel'), wb=L.find(s0=>iconOf(s0)==='web'), pn=L.find(s0=>iconOf(s0)==='pin');
      if(tl) tt('kl',tl,W*.07,H*.922,W*.44,38*u,NV,'left',{k:L.indexOf(tl),font:'Montserrat',weight:800});
      if(wb) tt('kl',wb,W*.07,H*.962,W*.44,22*u,NV,'left',{k:L.indexOf(wb),font:'Montserrat',weight:600});
      if(pn) tt('kl',pn,W*.93,H*.942,W*.4,20*u,NV,'right',{k:L.indexOf(pn),font:'Montserrat',weight:600});
      return it;
    }
    if(li===13){ /* SK Afiş adımlar: koyu üst bant, sarı panel + kemer fotoğraf, adımlar, alt fotoğraf şeridi */
      const NV='#0B2C6B', YL='#FFC629'; it.push(Rc(0,0,W,H,'#FBF6EA'));
      it.push(Rc(0,0,W,H*.1,NV)); it.push(mk({t:'logo',x:W*.15,y:H*.05,w:150*u})); tt('firma',fm,W*.93,H*.05,W*.5,22*u,'#fff','right',{font:'Montserrat',weight:800,up:true,ls:2});
      it.push(Rc(W*.46,H*.1,W*.54,H*.5,YL));
      it.push(mk({t:'slot',kind:'rect',x:W*.73,y:H*.35,w:W*.54,h:H*.5,color:'#9AA3A3',radius:0,img:null,demo:'sablon/stok/sk-resepsiyon.jpg',fx:.72,fy:.5}));
      tt('baslik',hd,W*.07,H*.27,W*.36,Math.max(46,Math.min(92*u,Math.floor(W*.34/(Math.max(...hd.split(' ').map(x=>x.length),4)*.7)))),NV,'left',{font:'Montserrat',weight:800,up:true});
      tt('alt',sb,W*.07,H*.385,W*.36,28*u,'#5B6785','left',{font:'Montserrat',weight:600});
      [['Kayıt ol','Evraklarınla bize gel, kaydını yapalım.'],['Teorik dersler','Sınıf eğitimiyle sınava hazırlan.'],['Direksiyon','Eğitmenle araçta uygulamaya geç.']].forEach((c0,i)=>{ const y=H*(.5+i*.0)+0; });
      const st=[['1','Kayıt ol','Evraklarınla gel, kaydını yapalım.'],['2','Teorik dersler','Sınıf eğitimiyle sınava hazırlan.'],['3','Direksiyon','Eğitmenle araçta uygulamaya geç.']];
      st.forEach((c0,i)=>{ const y=H*(.635+i*.047); it.push(Ci(W*.1,y,56*u,i===2?YL:NV)); tt('ek',c0[0],W*.1,y,40*u,28*u,i===2?NV:'#fff','center',{font:'Montserrat',weight:800}); tt('ek',c0[1],W*.17,y-H*.011,W*.7,26*u,NV,'left',{font:'Montserrat',weight:800}); tt('ek',c0[2],W*.17,y+H*.013,W*.78,20*u,'#5B6785','left',{font:'Montserrat',weight:500}); });
      it.push(mk({t:'slot',kind:'rect',x:W/2,y:H*.885,w:W,h:H*.23,color:'#9AA3A3',radius:0,img:null,demo:'sablon/stok/sk-teorik.jpg',fx:.5,fy:.45}));
      it.push(mk({t:'shape',kind:'grad',x:W/2,y:H*.93,w:W,h:H*.14,color:'#06183F',dir:'down',a0:0,a1:.92,alpha:1}));
      const tl=L.find(s0=>iconOf(s0)==='tel'), wb=L.find(s0=>iconOf(s0)==='web'), pn=L.find(s0=>iconOf(s0)==='pin');
      if(tl) tt('kl',tl,W*.07,H*.953,W*.44,36*u,'#fff','left',{k:L.indexOf(tl),font:'Montserrat',weight:800});
      if(wb) tt('kl',wb,W*.93,H*.943,W*.4,22*u,YL,'right',{k:L.indexOf(wb),font:'Montserrat',weight:700});
      if(pn) tt('kl',pn,W*.93,H*.972,W*.5,18*u,'#fff','right',{k:L.indexOf(pn),font:'Montserrat',weight:500});
      return it;
    }
    const BL='#1F5FD1', NV='#14213D', GR='#5A6270';
    const yT=x=>.235-.11*x+.035*Math.sin(x*7.5+.4), yB=x=>.955-.035*x+.025*Math.sin(x*6);
    it.push(Rc(0,0,W,H,'#F4F6F9'));
    /* üst dalga */
    poly([[0,0],[1,0]].concat(curve(yT,1,0,28)),BL);
    poly(curve(x=>yT(x)+.006,0,1,28).concat(curve(x=>yT(x)+.04,1,0,28)),NV);
    it.push(mk({t:'logo',x:W*.19,y:H*.075,w:150*u}));
    tt('firma',fm,W*.07,H*.13,W*.5,22*u,'#fff','left',{font:'Montserrat',weight:700,up:true,ls:2});
    /* başlık bloğu */
    tt('slogan',kk,W/2,H*.335,W*.8,26*u,NV,'center',{font:'Montserrat',weight:700,up:true,ls:14*u});
    it.push(Rc(W*.12,H*.355,W*.76,2*u,'#9AA3AF'));
    const bs=Math.max(44,Math.min(120*u,Math.floor((W*.86-hd.length*8*u)/(hd.length*.66))));
    tt('baslik',hd,W/2,H*.408,W*.9,bs,NV,'center',{font:'Montserrat',weight:300,up:true,ls:8*u});
    it.push(Rc(W*.12,H*.46,W*.76,2*u,'#9AA3AF'));
    tt('alt',sb,W/2,H*.492,W*.8,30*u,NV,'center',{font:'Montserrat',weight:400,up:true,ls:5*u});
    /* sol sütun: üç bölüm */
    const sec=[['HİZMETLERİMİZ','Web sitesi, mobil uygulama ve kurumsal yazılımları işletmenize özel tasarlıyoruz. Projeler zamanında teslim edilir.'],['NEDEN BİZ?','Deneyimli ekip, şeffaf fiyat ve teslimden sonra ücretsiz destek ile her adımda yanınızdayız.'],['ÇALIŞMA SAATLERİ','Hafta içi 09.00 - 18.00, cumartesi 10.00 - 14.00. Randevu için bizi arayabilirsiniz.']];
    const x0=W*.07, cw=W*.4, y0=.545;
    sec.forEach((s0,i)=>{ const top=H*(y0+i*.1); it.push(Rc(x0,top,W*.27,34*u,BL,{radius:5*u})); tt('ek',s0[0],x0+14*u,top+17*u,W*.25,18*u,'#fff','left',{font:'Montserrat',weight:700}); para(s0[1],x0,top+46*u,cw,17*u,GR); });
    it.push(Rc(W*.5,H*y0,2*u,H*.29,'#B9C0CA'));
    /* sağ sütun */
    const x1=W*.54, cw2=W*.39;
    tt('ek','HAKKIMIZDA',x1,H*(y0+.012),cw2,22*u,NV,'left',{font:'Montserrat',weight:700});
    para('2014 yılından bu yana 300’den fazla işletmeye dijital dönüşümde destek verdik. Amacımız size zaman kazandıran, sağlam ve kolay çözümler üretmek.',x1,H*(y0+.036),cw2,17*u,GR);
    it.push(Rc(x1,H*(y0+.135),cw2,H*.092,BL,{radius:14*u})); tt('ek','İLK AY ÜCRETSİZ',x1+22*u,H*(y0+.163),cw2-30*u,30*u,'#fff','left',{font:'Montserrat',weight:700}); tt('ek','Yeni müşterilere özel bakım ve destek',x1+22*u,H*(y0+.197),cw2-30*u,16*u,'#fff','left',{font:'Montserrat',weight:500});
    rows.forEach((s0,i)=>{ const y=H*(y0+.249+i*.0225); ico(x1+13*u,y,26*u,BL,'#fff',iconOf(s0),i); tt('kl',s0,x1+36*u,y,cw2-40*u,15*u,NV,'left',{k:i,font:'Montserrat',weight:500}); });
    /* alt dalga */
    poly(curve(x=>yB(x)-.04,0,1,28).concat(curve(x=>yB(x)-.006,1,0,28)),NV);
    poly(curve(yB,0,1,28).concat([[1,1],[0,1]]),BL);
    tt('kl',webTxt,W/2,H*.968,W*.8,22*u,'#fff','center',{k:9,font:'Montserrat',weight:700,ls:2*u});
    return it;
  }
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
      if(k===31){ /* Çelik mavisi: koyu arduvaz + mavi-gri vurgu */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const AC='#6F93B5', SL='#262B33';
        if(arka){ /* ön: beyaz yüz, solda koyu çubuk içinde ikonlar, ad sağ üstte */
          full('#fff'); bar(0,0,W,H,[[.1,0],[.5,0],[.3,1],[.1,1]],'#EEF2F6'); it.push(Rc(0,0,W*.075,H,'#C5D0DA')); it.push(Rc(W*.075,0,W*.1,H,'#2A2F36'));
          tt('baslik',nm,W*.94,H*.14,W*.62,Math.max(24,Math.min(36,Math.floor(W*.62/(nm.length*.8)))),SL,'right',{font:'Montserrat',weight:800,up:true,ls:1});
          tt('alt',un,W*.94,H*.215,W*.62,19,AC,'right',{font:'Montserrat',weight:700,up:true,ls:2}); it.push(Rc(W*.3,H*.265,W*.64,3,'#B8C7D6'));
          const rows=['tel','mail','pin','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(23,Math.floor(W*.66/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.48+i*H*.12; ikon(W*.125,y,30,'#fff','#fff',iconOf(s0),i,true); tt('kl',s0,W*.22,y,W*.7,KS,'#2F343B','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: koyu arduvaz, cam çizgiler, logo + firma, alt bant */
          full(SL); bar(0,0,W,H,[[.2,0],[.34,0],[.14,.78],[.04,.78]],'#fff',{alpha:.07}); bar(0,0,W,H,[[.62,0],[.8,0],[.58,.78],[.42,.78]],'#fff',{alpha:.07});
          it.push(Rc(0,H*.78,W,H*.22,'#1C2027')); it.push(Rc(0,H*.78,W,4,'#C9D6E2'));
          logo(W*.27,H*.39,140);
          tt('firma',fm,W*.4,H*.36,W*.5,Math.max(26,Math.min(44,Math.floor(W*.5/(fm.length*.78)))),'#fff','left',{font:'Montserrat',weight:800,up:true});
          tt('slogan',sl,W*.4,H*.46,W*.5,16,AC,'left',{font:'Montserrat',weight:600,up:true,ls:2});
        } }
      else if(k===30){ /* Serif geometrik: koyu çevrik çizgili zemin + beyaz yüz */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const chev=(bx,by,bw,bh,n,tk,col)=>{ const st=1/n; for(let i=-4;i<n+1;i++){ const y0=i*st, a=.5*(bh>0?1:1); const q=[[0,y0],[.5,y0+st*3],[1,y0],[1,y0+tk],[.5,y0+st*3+tk],[0,y0+tk]]; const c2=polyClip(q); if(c2.length>2) bar(bx,by,bw,bh,c2,col); } };
        const DK='#232325', LN='#46464B';
        if(arka){ /* ön: beyaz yüz, üstte koyu şerit, ad serif solda, altta iki sütun iletişim */
          full('#fff'); it.push(Rc(0,0,W,H*.11,DK)); chev(0,0,W,H*.11,3,.18,LN);
          it.push(Rc(0,H*.33,W*.025,H*.2,DK)); it.push(Rc(W*.86,H*.33,W*.14,H*.2,DK));
          const x0=W*.07; tt('baslik',nm,x0,H*.4,W*.76,Math.max(30,Math.min(60,Math.floor(W*.76/(nm.length*.72)))),'#232325','left',{font:'Playfair Display',weight:500,up:true,ls:3});
          tt('alt',un,x0,H*.49,W*.76,15,'#232325','left',{font:'Montserrat',weight:600,up:true,ls:4});
          it.push(Rc(0,H*.63,W,2,'#CFCFD2')); it.push(Rc(W*.5,H*.7,2,H*.2,'#BDBDC2'));
          const g=t=>L.find(s0=>iconOf(s0)===t), c1=[g('pin'),g('mail')].filter(Boolean), c2=[g('tel'),g('web')].filter(Boolean);
          const KS=Math.max(11,Math.min(16,Math.floor(W*.36/(Math.max.apply(null,L.map(r=>r.length))*.74))));
          [[c1,W*.07],[c2,W*.55]].forEach(([col,xx])=>col.forEach((s0,i)=>{ const y=H*.75+i*H*.105; ikon(xx+10,y,20,'#232325','#232325',iconOf(s0),i,true); tt('kl',s0,xx+34,y,W*.4,KS,'#232325','left',{k:i,font:'Montserrat',weight:600,up:true,ls:1.5}); }));
        } else { /* arka: koyu zemin, çevrik çizgiler, logo + firma serif */
          full(DK); chev(0,0,W,H,7,.012,LN);
          logo(W/2,H*.36,170);
          tt('firma',fm,W/2,H*.6,W*.8,Math.max(30,Math.min(56,Math.floor(W*.8/(fm.length*.72)))),'#fff','center',{font:'Playfair Display',weight:500,up:true,ls:3});
          tt('slogan',sl,W/2,H*.7,W*.7,15,'#fff','center',{font:'Montserrat',weight:600,up:true,ls:5});
        } }
      else if(k===29){ /* Siyah-altın çizgi */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const GD=c, ln=(pts)=>bar(0,0,W,H,pts,GD);
        if(arka){ /* ön: solda beyaz + ad, sağda siyah, altın çizgi boyunca altın ikonlar */
          full('#fff'); dots(34,30,W*.52,H-60,44,3,'#BEBEBE');
          bar(0,0,W,H,[[.58,0],[1,0],[1,1],[.38,1]],'#111'); ln([[.58,0],[.588,0],[.388,1],[.38,1]]);
          const x0=W*.07; tt('baslik',nm,x0,H*.22,W*.4,Math.max(34,Math.min(62,Math.floor(W*.4/(nm.length*.5)))),'#111','left',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('alt',un,x0,H*.3,W*.4,22,'#111','left',{font:'Montserrat',weight:600}); it.push(Rc(x0,H*.345,130,3,'#111'));
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const pos=rows.map((r,i)=>{ const yf=n>1?(.3+i*(.5/(n-1))):.55; return [W*(.584-.2*yf), H*yf]; });
          const KS=Math.max(15,Math.min(22,Math.floor(Math.min.apply(null,pos.map((q,i)=>(W*.96-q[0]-60)/(rows[i].length*.62))))));
          rows.forEach((s0,i)=>{ const q=pos[i]; ikon(q[0],q[1],40,GD,'#111',iconOf(s0),i); tt('kl',s0,q[0]+34,q[1],W*.96-q[0]-40,KS,'#fff','left',{k:i,font:'Montserrat',weight:500,ls:1}); });
        } else { /* arka: siyah zemin, altın çizgiler, logo + firma */
          full('#111'); dots(34,30,W-68,H-60,44,3,GD,.6);
          ln([[.2,0],[.226,0],[0,.74],[0,.65]]); ln([[.8,1],[.774,1],[1,.26],[1,.35]]);
          logo(W/2,H*.38,190);
          tt('firma',fm,W/2,H*.62,W*.6,56,'#fff','center',{font:'Bebas Neue',weight:400,up:true,ls:5});
          tt('slogan',sl,W/2,H*.7,W*.6,16,'#fff','center',{font:'Montserrat',weight:600,up:true,ls:5});
        } }
      else if(k===28){ /* Altıgenli siyah-beyaz */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const HX=[[.5,0],[1,.25],[1,.75],[.5,1],[0,.75],[0,.25]], HT=[[.5,0],[1,.08],[1,.92],[.5,1],[0,.92],[0,.08]];
        full('#fff');
        if(arka){ /* ön: solda ad + altıgenli iletişim, sağda koyu panel */
          const px=W*.62; it.push(Rc(px,0,W-px,H,'#2D2D2D')); it.push(Rc(W*.585,0,W*.018,H,'#111')); it.push(Rc(W*.612,0,W*.006,H,'#111'));
          const cx=W*(.81); it.push(Po(cx,H*.43,200,220,HX,'#fff')); it.push(Po(cx,H*.43,182,201,HX,'#2D2D2D')); tx('ilk',ilk,cx,H*.43,140,64,'#fff','center',{font:'Montserrat',weight:800});
          tt('firma',fm,cx,H*.7,W*.3,20,'#fff','center',{font:'Montserrat',weight:800,up:true,ls:3}); tt('slogan',sl,cx,H*.77,W*.3,13,'#fff','center',{font:'Montserrat',weight:500});
          const x0=W*.07; it.push(Po(x0+24,H*.25,56,64,HX,'#111')); tx('ilk',ilk,x0+24,H*.25,50,20,'#fff','center',{font:'Montserrat',weight:800});
          tt('baslik',nm,x0+66,H*.235,W*.4,Math.max(22,Math.min(34,Math.floor(W*.4/(nm.length*.8)))),'#111','left',{font:'Montserrat',weight:800,up:true,ls:1});
          tt('alt',un,x0+66,H*.295,W*.4,21,'#444','left',{font:'Montserrat',weight:500});
          const rows=['tel','mail','web','pin'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length, st=H*.085, yc=H*.56;
          it.push(Po(x0+24,yc,56,(n-1)*st+70,HT,'#111'));
          const KS=Math.max(15,Math.min(22,Math.floor(W*.38/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=yc+(i-(n-1)/2)*st; ikon(x0+24,y,20,'#fff','#fff',iconOf(s0),i,true); tt('kl',s0,x0+66,y,W*.4,KS,'#222','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: logo + firma, altta iki koyu bant */
          logo(W/2,H*.37,190);
          tt('firma',fm,W/2,H*.59,W*.6,34,'#111','center',{font:'Montserrat',weight:800,up:true,ls:2});
          tt('slogan',sl,W/2,H*.67,W*.6,17,'#444','center',{font:'Montserrat',weight:500,ls:2});
          it.push(Rc(0,H*.8,W,H*.05,'#111')); it.push(Rc(0,H*.88,W,H*.12,'#2D2D2D'));
          tt('kl',(L.find(s0=>iconOf(s0)==='web')||'').replace(/^https?:\/\//,''),W/2,H*.94,W*.6,22,'#fff','center',{k:9,font:'Montserrat',weight:600,ls:2});
        } }
      else if(k===27){ /* Gri yaprak: gri zemin + beyaz yaprak şekil (müşteri şekli/yeri değiştirebilir) */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const bx=W*.07, by=H*.12, bw=W*.86, bh=H*.76;
        it.push(Rc(0,0,W,H,'#D9D9DB',{radius:40}));
        bar(0,0,W,H,[[.6,1],[1,.55],[1,1]],'#C6C6C9');
        it.push(Rc(bx,by,bw,bh,'#fff',{radius:Math.round(H*.3)})); it.push(Rc(bx,by,bw/2,bh/2,'#fff')); it.push(Rc(bx+bw/2,by+bh/2,bw/2,bh/2,'#fff'));
        if(arka){ /* ön: ad solda, iletişim sağda */
          const x0=W*.13; tt('baslik',nm,x0,H*.47,W*.36,Math.max(38,Math.min(66,Math.floor(W*.36/(nm.length*.5)))),'#1F1F1F','left',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('alt',un,x0,H*.555,W*.36,24,'#1F1F1F','left',{font:'Montserrat',weight:600});
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(22,Math.floor(W*.33/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.5+(i-(n-1)/2)*H*.095; ring(W*.545,y,34,'#1F1F1F',2,1); ikon(W*.545,y,17,'#1F1F1F','#1F1F1F',iconOf(s0),i,true); tt('kl',s0,W*.585,y,W*.33,KS,'#1F1F1F','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: logo + firma */
          logo(W/2,H*.43,200);
          tt('firma',fm,W/2,H*.62,W*.6,52,'#1F1F1F','center',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('slogan',sl,W/2,H*.7,W*.6,15,'#1F1F1F','center',{font:'Montserrat',weight:600,up:true,ls:5});
        } }
      else if(k===26){ /* Kırmızı + koyu gri çizgili doku */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const clip=(poly)=>{ let out=poly; const edges=[[p=>p[0]>=0,(a,b)=>{const t=(0-a[0])/(b[0]-a[0]);return [0,a[1]+t*(b[1]-a[1])];}],[p=>p[0]<=1,(a,b)=>{const t=(1-a[0])/(b[0]-a[0]);return [1,a[1]+t*(b[1]-a[1])];}],[p=>p[1]>=0,(a,b)=>{const t=(0-a[1])/(b[1]-a[1]);return [a[0]+t*(b[0]-a[0]),0];}],[p=>p[1]<=1,(a,b)=>{const t=(1-a[1])/(b[1]-a[1]);return [a[0]+t*(b[0]-a[0]),1];}]];
          edges.forEach(([ins,cut])=>{ const inp=out; out=[]; inp.forEach((cur,i)=>{ const prv=inp[(i+inp.length-1)%inp.length]; if(ins(cur)){ if(!ins(prv)) out.push(cut(prv,cur)); out.push(cur); } else if(ins(prv)) out.push(cut(prv,cur)); }); }); return out; };
        const dg=(bx,by,bw,bh,st,lw,col,al)=>{ const d=bh/bw*.9; for(let x=0;x<1+d;x+=st){ const q=clip([[x,0],[x+lw,0],[x+lw-d,1],[x-d,1]]); if(q.length>2) bar(bx,by,bw,bh,q,col,{alpha:al}); } };
        const RD=c;
        if(arka){ /* ön: solda koyu panel (monogram), sağda ad + iletişim */
          full('#fff'); const pw=W*.36; it.push(Rc(0,0,pw,H,d)); dg(0,0,pw,H,.05,.006,'#fff',.14);
          ring(pw/2,H*.44,150,RD,5,1); tx('ilk',ilk,pw/2,H*.44,100,54,'#fff','center',{font:'Montserrat',weight:800});
          tt('firma',fm,pw/2,H*.7,pw-30,17,RD,'center',{font:'Montserrat',weight:800,up:true,ls:1}); tt('slogan',sl,pw/2,H*.77,pw-30,13,'#fff','center',{font:'Montserrat',weight:600});
          const x0=W*.43; tt('baslik',nm,x0,H*.2,W*.5,Math.max(24,Math.min(36,Math.floor(W*.5/(nm.length*.8)))),'#1B1B1B','left',{font:'Montserrat',weight:800,up:true,ls:1});
          tt('alt',un,x0,H*.275,W*.5,21,RD,'left',{font:'Montserrat',weight:600});
          const rows=['web','pin','tel','mail'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(22,Math.floor(W*.46/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.85-(n-1-i)*H*.125; ikon(x0+20,y,40,RD,'#fff',iconOf(s0),i); tt('kl',s0,x0+54,y,W*.46,KS,'#333','left',{k:i,font:'Montserrat',weight:500}); });
          it.push(Rc(W*.962,H*.3,W*.038,H*.28,RD));
        } else { /* arka: koyu çizgili zemin, logo + firma, altta kırmızı bant */
          full(d); dg(0,0,W,H,.03,.004,'#fff',.14); it.push(Rc(0,H*.92,W,H*.08,RD));
          logo(W/2,H*.38,200);
          tt('firma',fm,W/2,H*.64,W*.7,30,'#fff','center',{font:'Montserrat',weight:800,up:true,ls:2});
          tt('slogan',sl,W/2,H*.73,W*.6,16,'#fff','center',{font:'Montserrat',weight:500,ls:2});
        } }
      else if(k===25){ /* Turuncu + koyu gri: dikey çizgi + hap ikonlar; arkada alt bant */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        full('#fff');
        if(arka){ /* ön: solda ad, sağda koyu panel + hap */
          const sx=W*.42; it.push(Rc(sx,0,W-sx,H,'#2F2F31')); it.push(Rc(sx-3,0,6,H,c));
          const x0=W*.06; tt('baslik',nm,x0,H*.43,W*.33,Math.max(20,Math.min(34,Math.floor(W*.31/(nm.length*.8)))),'#1B1B1B','left',{font:'Montserrat',weight:800,up:true,ls:2});
          tt('alt',un,x0,H*.495,W*.33,22,c,'left',{font:'Montserrat',weight:700}); it.push(Rc(x0,H*.55,80,5,c));
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length, st=H*.14, ph=(n-1)*st+84;
          it.push(Rc(sx-38,H*.5-ph/2,76,ph,'#fff',{radius:38})); it.push(Rc(sx-30,H*.5-ph/2+8,60,ph-16,c,{radius:30}));
          const KS=Math.max(15,Math.min(24,Math.floor(W*.48/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.5+(i-(n-1)/2)*st; ikon(sx,y,26,'#fff','#fff',iconOf(s0),i,true);
            tt('kl',s0,sx+62,y,W*.5,KS,'#fff','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: ortada logo, altta turuncu çizgi + koyu bant + firma hapı */
          logo(W/2,H*.4,240);
          it.push(Rc(0,H*.82,W,7,c)); it.push(Rc(0,H*.82+7,W,H*.18-7,'#2F2F31'));
          const pw=W*.46; it.push(Rc(W/2-pw/2,H*.82+3.5-38,pw,76,'#fff',{radius:38})); it.push(Rc(W/2-pw/2+8,H*.82+3.5-30,pw-16,60,c,{radius:30}));
          tt('firma',fm,W/2,H*.82+3.5,pw-50,24,'#fff','center',{font:'Montserrat',weight:800,up:true,ls:4});
        } }
      else if(k===24){ /* Gri-beyaz eğik bant */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const fac=(pts,col,al)=>bar(0,0,W,H,pts,col,al==null?{}:{alpha:al});
        full('#E3E3E5');
        if(arka){ /* ön: ad solda üstte, eğik koyu şeritte ikonlar, iletişim sağda */
          fac([[0,0],[.5,0],[.2,1],[0,1]],'#fff',.35); fac([[.5,0],[1,0],[1,1],[.28,1]],'#fff');
          const x0=W*.07; tt('baslik',nm,x0,H*.15,W*.42,Math.max(38,Math.min(70,Math.floor(W*.42/(nm.length*.5)))),'#1B1B1B','left',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('alt',un,x0,H*.235,W*.42,24,'#333','left',{font:'Montserrat',weight:600}); it.push(Rc(x0,H*.285,120,3,'#1B1B1B'));
          fac([[.46,.34],[.57,.34],[.47,.94],[.36,.94]],'#2B2B2B');
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(24,Math.floor(W*.36/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.64+(i-(n-1)/2)*H*.12-(4-n)*0, bx=W*(.515-.1*((y/H)-.34)/.6); ikon(bx,y,24,'#fff','#fff',iconOf(s0),i,true);
            tt('kl',s0,W*.6,y,W*.37,KS,'#2B2B2B','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: koyu yatay bant içinde logo + firma, altta üç kelime */
          fac([[.62,0],[1,0],[1,1],[.4,1]],'#fff'); fac([[0,.3],[.8,.3],[.66,.74],[0,.74]],'#2B2B2B');
          logo(W*.19,H*.52,140);
          tt('firma',fm,W*.34,H*.48,W*.4,50,'#fff','left',{font:'Bebas Neue',weight:400,up:true,ls:3});
          tt('slogan',sl,W*.34,H*.58,W*.4,15,'#fff','left',{font:'Montserrat',weight:600,up:true,ls:4});
          tt('kl',(L.find(s0=>iconOf(s0)==='web')||'').replace(/^https?:\/\//,''),W*.07,H*.88,W*.5,22,'#2B2B2B','left',{k:9,font:'Montserrat',weight:600});
        } }
      else if(k===23){ /* Siyah-beyaz dikey dilimler */
        const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const fac=(pts,col,al)=>bar(0,0,W,H,pts,col,{alpha:al});
        if(arka){ /* ön: beyaz, solda gri dilimler, ad + iletişim sağda */
          full('#FAFAFA');
          fac([[0,0],[.3,0],[.16,1],[0,1]],'#000',.05); fac([[.3,0],[.47,0],[.35,1],[.16,1]],'#000',.025); fac([[.47,0],[.58,0],[.5,1],[.35,1]],'#000',.07); fac([[.58,0],[1,0],[1,1],[.5,1]],'#fff',.5);
          const x0=W*.5; tt('baslik',nm,x0,H*.25,W*.45,Math.max(26,Math.min(40,Math.floor(W*.45/(nm.length*.66)))),'#1B1B1B','left',{font:'Montserrat',weight:800,up:true,ls:2});
          tt('alt',un,x0,H*.33,W*.45,21,'#333','left',{font:'Montserrat',weight:600}); it.push(Rc(x0,H*.375,W*.38,2,'#1B1B1B',{alpha:.6})); it.push(Rc(x0,H*.372,70,6,'#1B1B1B'));
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(23,Math.floor((W*.44)/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.9-(n-1-i)*H*.1; ring(x0+20,y,40,'#222',2,1); ikon(x0+20,y,20,'#222','#222',iconOf(s0),i,true);
            tt('kl',s0,x0+56,y,W*.44,KS,'#2B2B2B','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: siyah, sağda dikey dilimler, solda logo + firma */
          full('#121212');
          fac([[.56,0],[.74,0],[.62,1],[.44,1]],'#fff',.05); fac([[.74,0],[.9,0],[.8,1],[.62,1]],'#000',.35); fac([[.9,0],[1,0],[1,1],[.8,1]],'#fff',.09); fac([[.3,0],[.34,0],[.24,1],[.2,1]],'#fff',.04);
          logo(W*.28,H*.36,170);
          tt('firma',fm,W*.28,H*.59,W*.42,34,'#fff','center',{font:'Montserrat',weight:800,up:true,ls:3});
          tt('slogan',sl,W*.28,H*.66,W*.42,15,'#fff','center',{font:'Montserrat',weight:600,up:true,ls:4});
          tt('kl',(L.find(s0=>iconOf(s0)==='web')||'').replace(/^https?:\/\//,''),W*.07,H*.9,W*.4,24,'#fff','left',{k:9,font:'Montserrat',weight:700});
        } }
      else if(k===22){ /* Siyah-beyaz eğik çizgili */
        const R=40, tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const st=(x,w,col,al)=>bar(0,0,W,H,[[x+.14,0],[x+.14+w,0],[x+w-.1,1],[x-.1,1]],col,{alpha:al});
        if(arka){ /* ön: açık gri çizgili, ad üstte solda, iletişim sağda */
          it.push(Rc(0,0,W,H,'#F1F1F1',{radius:R}));
          st(.16,.12,'#fff',.8); st(.36,.05,'#fff',.7); st(.5,.16,'#fff',.55); st(.74,.08,'#000',.04); st(.3,.04,'#000',.05); st(.62,.03,'#000',.06);
          const nmx=W*.07; tt('baslik',nm,nmx,H*.25,W*.5,Math.max(40,Math.min(74,Math.floor(W*.5/(nm.length*.5)))),'#1B1B1B','left',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('alt',un,nmx,H*.345,W*.5,26,'#444','left',{font:'Montserrat',weight:600}); it.push(Rc(nmx,H*.4,90,3,'#1B1B1B'));
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(25,Math.floor(W*.5/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.8-(n-1-i)*H*.105; it.push(Ci(W*.915,y,42,'#1B1B1B')); ikon(W*.915,y,20,'#fff','#fff',iconOf(s0),i,true);
            tt('kl',s0,W*.86,y,W*.55,KS,'#2B2B2B','right',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: siyah eğik çizgiler + logo + firma */
          it.push(Rc(0,0,W,H,'#0E0E0E',{radius:R}));
          st(.1,.1,'#fff',.07); st(.3,.03,'#fff',.12); st(.42,.12,'#fff',.05); st(.62,.04,'#fff',.1); st(.76,.1,'#fff',.06);
          logo(W/2,H*.37,190);
          tt('firma',fm,W/2,H*.64,W*.6,58,'#fff','center',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('slogan',sl,W/2,H*.73,W*.6,17,'#fff','center',{font:'Montserrat',weight:600,up:true,ls:5});
        } }
      else if(k===21){ /* Siyah-beyaz üçgen yüzeyler (kırık cam dokusu) */
        const R=40, tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        const fac=(pts,col,al)=>bar(0,0,W,H,pts,col,{alpha:al});
        if(arka){ /* ön: açık gri üçgenler, ad + iletişim */
          it.push(Rc(0,0,W,H,'#F3F3F3',{radius:R}));
          fac([[.1,0],[.6,0],[.35,.55]],'#fff',.8); fac([[.6,0],[.9,0],[1,.3],[.35,.55]],'#000',.035); fac([[0,.15],[.35,.55],[0,.9]],'#000',.03); fac([[.35,.55],[1,.3],[1,.85],[.8,1],[.55,1]],'#fff',.7); fac([[0,.9],[.35,.55],[.55,1],[.1,1]],'#000',.05);
          const nmx=W*.07; tt('baslik',nm,nmx,H*.46,W*.38,Math.max(40,Math.min(74,Math.floor(W*.38/(nm.length*.5)))),'#1B1B1B','left',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('alt',un,nmx,H*.555,W*.38,26,'#444','left',{font:'Montserrat',weight:600}); it.push(Rc(nmx,H*.6,130,3,'#1B1B1B'));
          it.push(Rc(W*.49,H*.27,2,H*.46,'#1B1B1B',{alpha:.18}));
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(25,Math.floor(W*.4/(Math.max.apply(null,rows.map(r=>r.length))*.58))));
          rows.forEach((s0,i)=>{ const y=H*.5+(i-(n-1)/2)*H*.115; it.push(Rc(W*.53,y-20,40,40,'#1B1B1B',{radius:8})); ikon(W*.53+20,y,22,'#fff','#fff',iconOf(s0),i,true);
            tt('kl',s0,W*.53+58,y,W*.4,KS,'#2B2B2B','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: siyah üçgenler + logo + firma */
          it.push(Rc(0,0,W,H,'#151515',{radius:R}));
          fac([[.12,0],[.55,0],[.28,.5]],'#fff',.05); fac([[.55,0],[.9,0],[1,.25],[.62,.45]],'#000',.35); fac([[0,.2],[.28,.5],[0,.85]],'#fff',.035); fac([[.28,.5],[.62,.45],[.5,1],[.1,1],[0,.85]],'#000',.3); fac([[.62,.45],[1,.25],[1,.8],[.9,1],[.5,1]],'#fff',.045);
          logo(W/2,H*.37,190);
          tt('firma',fm,W/2,H*.64,W*.6,58,'#fff','center',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('slogan',sl,W/2,H*.73,W*.6,17,'#fff','center',{font:'Montserrat',weight:600,up:true,ls:5});
        } }
      else if(k===20){ /* Gri diyagonal: beyaz + koyu gri, yarım daire girintili, yuvarlak köşe (1:1 örnek) */
        const R=40, DK=d, tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w},o||{})));
        if(arka){ /* ön: ad + iletişim */
          it.push(Rc(0,0,W,H,'#fff',{radius:R}));
          const px=W*.488; it.push(Rc(px,0,W-px,H,DK,{radius:R})); it.push(Rc(px,0,70,H,DK));
          const nmx=W*.086; tt('baslik',nm,nmx,H*.39,W*.36,Math.max(40,Math.min(80,Math.floor(W*.36/(nm.length*.5)))),DK,'left',{font:'Bebas Neue',weight:400,up:true,ls:4});
          tt('alt',un,nmx,H*.495,W*.38,27,DK,'left',{font:'Montserrat',weight:500});
          const rows=['pin','tel','mail','web'].map(t=>L.find(s0=>iconOf(s0)===t)).filter(Boolean), n=rows.length;
          const KS=Math.max(15,Math.min(26,Math.floor(W*.42/(Math.max.apply(null,rows.map(r=>r.length))*.58)))); rows.forEach((s0,i)=>{ const y=H*.5+(i-(n-1)/2)*H*.15; it.push(Ci(px,y,104,'#fff')); ikon(px,y,56,DK,'#fff',iconOf(s0),i);
            tt('kl',s0,W*.565,y,W*.42,KS,'#fff','left',{k:i,font:'Montserrat',weight:500}); });
        } else { /* arka: düz beyaz + logo */
          it.push(Rc(0,0,W,H,'#fff',{radius:R}));
          logo(W/2,H*.5,260);
        } }
      else if(k===0){ /* Designer: koyu kahve + ince çizgi dokusu, beyaz arka + kahve bant */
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

  /* ---- broşür DL (2 katlı, 99 × 210 mm): dış yüz = arka + ön kapak, iç yüz = iki sayfa ---- */
  const BSAMP=[
    {baslik:'Yeşil Köşe',alt:'Kafe ve çiçek atölyesi',firma:'Yeşil Köşe',slogan:'Doğal, taze, size özel',iletisim:'0312 555 12 34\ninfo@yesilkose.com\nwww.yesilkose.com\nKızılay Sk. No:15, Çankaya/Ankara'},
    {baslik:'Mimar Atölye',alt:'İç mimarlık ve dekorasyon',firma:'Atölye Bej',slogan:'Yaşam alanlarınıza stil katıyoruz',iletisim:'0312 444 55 66\ninfo@atolyebej.com\nwww.atolyebej.com\nÇankaya Cd. No:21, Çankaya/Ankara'},
    {baslik:'Pınar Klinik',alt:'Sağlık ve estetik merkezi',firma:'Pınar Klinik',slogan:'Sağlığınız için, her zaman yanınızdayız.',iletisim:'0312 333 44 55\ninfo@pinarklinik.com\nwww.pinarklinik.com\nTunalı Hilmi Cd. No:44, Çankaya/Ankara'},
    {baslik:'Atlas Spor',alt:'Fitness ve yaşam merkezi',firma:'Atlas Spor Merkezi',slogan:'Sağlıklı yaşam, doğru adreste.',iletisim:'0312 222 33 44\ninfo@atlasspor.com\nwww.atlasspor.com\nAtatürk Blv. No:120, Çankaya/Ankara'},
    {baslik:'Atölye Mimarlık',alt:'Mimarlık ve iç tasarım',firma:'Atölye Mimarlık',slogan:'Zamansız mekânlar tasarlıyoruz.',iletisim:'0312 666 77 88\ninfo@atolyemimarlik.com\nwww.atolyemimarlik.com\nCinnah Cd. No:60, Çankaya/Ankara'},
    {baslik:'Nilüfer Spa',alt:'Güzellik ve bakım merkezi',firma:'Nilüfer Spa',slogan:'Kendinize zaman ayırın.',iletisim:'0312 777 88 99\ninfo@niluferspa.com\nwww.niluferspa.com\nTunalı Hilmi Cd. No:12, Çankaya/Ankara'},
    {baslik:'Elif Güzellik',alt:'Cilt bakımı ve spa',firma:'Elif Güzellik',slogan:'Güzelliğiniz bizim işimiz.',iletisim:'0312 888 99 00\ninfo@elifguzellik.com\nwww.elifguzellik.com\nBahçelievler 7. Cd. No:9, Çankaya/Ankara'},
    {baslik:'Maison Mobilya',alt:'Ev ve ofis mobilyaları',firma:'Maison Mobilya',slogan:'Evinizin her köşesi bir hikâye.',iletisim:'0312 999 00 11\ninfo@maisonmobilya.com\nwww.maisonmobilya.com\nİvedik OSB No:24, Yenimahalle/Ankara'},
    {baslik:'Zirve Danışmanlık',alt:'Kurumsal danışmanlık',firma:'Zirve Danışmanlık',slogan:'İşinizi geleceğe birlikte taşıyoruz. Güçlü strateji, net sonuç.',iletisim:'0312 111 22 33\ninfo@zirvedanismanlik.com\nwww.zirvedanismanlik.com\nKızılay Mah. No:8, Çankaya/Ankara'},
    {baslik:'Kuzey Mobilya',alt:'Ev ve ofis mobilyaları',firma:'Kuzey Mobilya',slogan:'Tasarım kolay değil, ama doğru mobilyayla çok keyifli.',iletisim:'0312 555 66 77\ninfo@kuzeymobilya.com\nwww.kuzeymobilya.com\nİvedik OSB No:12, Yenimahalle/Ankara'},
    {baslik:'Kurumsal Broşür',alt:'Reklam ve tasarım ajansı',firma:'Ajans Atölye',slogan:'Markanızın sesi oluyoruz.',iletisim:'0312 333 22 11\ninfo@ajansatolye.com\nwww.ajansatolye.com\nKızılay Mah. No:30, Çankaya/Ankara'},
    {baslik:'Dijital Pazarlama ve SEO',alt:'Kurumsal broşür',firma:'Piksel Ajans',slogan:'Veriye dayalı büyüme.',iletisim:'0312 444 11 22\ninfo@pikselajans.com\nwww.pikselajans.com\nKızılay Mah. No:45, Çankaya/Ankara'}
  ];
  function dlBuild(li,Th,F,fl,side){
    const W=F.w,H=F.h,PW=F.k3?W/3:W/2,it=[], SM=(F.k3?BSAMP[[3,4,5,6,7,10][li]||3]:F.a4?BSAMP[[2,8,9,11][li]||2]:BSAMP[li])||BSAMP[0];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const hd=g('baslik'), sb=g('alt'), fm=g('firma'), kk=g('slogan');
    const L=kLines((fl.iletisim||'').trim()?fl:Object.assign({},fl,{iletisim:SM.iletisim}));
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat'},o||{})));
    const para=(text,x,top,w,sz,col,o)=>{ const n=Math.max(1,wrap(scratch,text,w,sz,(o&&o.weight)||500,0,'Montserrat').length); const h=n*sz*1.2; it.push(T('ek',text,x+w/2,top+h/2,sz,col,Object.assign({align:'left',w,weight:500,font:'Montserrat'},o||{}))); return h; };
    const ico=(cx,cy,d,col,fg,ic,k)=>it.push(mk({t:'shape',kind:'ikon',role:'ki',k,x:cx,y:cy,w:d,h:d,color:col,fg,ic,plain:false,alpha:1}));
    const g2=t=>L.find(s0=>iconOf(s0)===t);
    const SG='#6E806C', SD='#54664F', SL='#8A9B86', INK='#2B332A', GR='#6B726A';
    if(F.k3&&li===5){ /* A4 3 katlı: ajans, turkuaz çift tonlu fotoğraf + sarı vurgu */
      const TQ='#2BA4B8', TD='#1B7F90', YL='#F4B31F', DK='#1D2A33', GY='#5C6770', WH='#FFFFFF';
      const sl=(x,y,w,h,demo,fx,fy)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#9FD2DB',radius:0,img:null,demo,fx:fx==null?.5:fx,fy:fy==null?.5:fy}));
      const hs=(len,w,mx)=>Math.max(30,Math.min(mx,Math.floor(w/(Math.max(6,len)*.6))));
      const X0=0,X1=PW,X2=PW*2,P='sablon/img/';
      it.push(Rc(0,0,W,H,WH));
      if(side!=='arka'){ /* DIŞ YÜZ: biz kimiz | iletişim | ön kapak */
        tt('ek','Biz kimiz?',X0+44,H*.11,PW-88,42,DK,'left',{weight:800});
        it.push(Rc(X0+44,H*.15,70,6,YL));
        para('Reklam, tasarım ve dijital çözümlerde işletmenizin sesi oluyoruz. Fikirden uygulamaya tek ekip, net sonuç.',X0+44,H*.20,PW-88,19,GY);
        para('Her projeye markanızın kimliğini yansıtan özgün bir bakışla yaklaşıyoruz.',X0+44,H*.35,PW-88,19,GY);
        sl(X0+44,H*.49,PW-88,H*.30,P+'is-2.jpg',.5,.2);
        tt('ek','25+',X0+44,H*.88,200,70,TQ,'left',{weight:800});
        tt('ek','uzman ekip arkadaşı',X0+190,H*.89,PW-250,20,DK,'left',{weight:700});
        it.push(Rc(X1,0,PW,H,TQ));
        it.push(mk({t:'logo',x:X1+PW/2,y:H*.14,w:120}));
        tt('firma',fm,X1+PW/2,H*.26,PW-60,hs(fm.length,PW-60,32),WH,'center',{weight:800,up:true,ls:2});
        tt('ek',kk,X1+PW/2,H*.33,PW-80,19,'#E8F7FA','center',{weight:500});
        it.push(Rc(X1+PW/2-35,H*.38,70,6,YL));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*(.50+i*.085); ico(X1+66,y,44,YL,DK,iconOf(s0),i); tt('kl',s0,X1+102,y,PW-130,18,WH,'left',{k:i,weight:600}); });
        it.push(mk({t:'logo',x:X2+80,y:H*.09,w:90}));
        tt('firma',fm,X2+150,H*.09,PW-200,20,DK,'left',{weight:800,up:true,ls:2});
        sl(X2+40,H*.17,PW-80,H*.58,P+'is-1.jpg',.5,.5);
        it.push(Rc(X2+40,H*.17,PW-80,H*.58,TQ,{alpha:.62}));
        tt('baslik',hd,X2+76,H*.64,PW-150,hs(hd.length,PW-150,56),WH,'left',{weight:800});
        tt('alt',sb,X2+76,H*.705,PW-150,20,YL,'left',{weight:700,up:true,ls:2});
        tt('ek',g2('web')||'',X2+PW/2,H*.86,PW-60,18,GY,'center',{weight:700,ls:2});
        it.push(Rc(X2+PW/2-35,H*.91,70,6,YL));
        it.push(Rc(X1-1,0,2,H,'#000',{alpha:.14})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.14}));
        return it;
      }
      /* İÇ YÜZ: hizmetler | neden biz | süreç */
      tt('ek','Hizmetlerimiz',X0+44,H*.10,PW-88,40,DK,'left',{weight:800});
      it.push(Rc(X0+44,H*.14,70,6,YL));
      [['Marka kimliği','Logo, renk ve kurumsal dil.'],['Dijital reklam','Sosyal medya ve arama reklamları.'],['Web tasarım','Hızlı, mobil uyumlu siteler.'],['Baskı ve tasarım','Broşür, katalog, afiş ve daha fazlası.']].forEach((c0,i)=>{ const y=H*(.22+i*.19); it.push(Rc(X0+44,y,56,56,YL)); tt('ek','0'+(i+1),X0+72,y+28,56,24,DK,'center',{weight:800}); tt('ek',c0[0],X0+125,y+14,PW-170,23,DK,'left',{weight:800}); para(c0[1],X0+125,y+38,PW-170,17,GY); });
      it.push(Rc(X1,0,PW,H,TQ));
      sl(X1,0,PW,H*.46,P+'is-2.jpg',.5,.22);
      tt('ek','Neden biz?',X1+44,H*.55,PW-88,40,WH,'left',{weight:800});
      it.push(Rc(X1+44,H*.595,70,6,YL));
      [['Deneyimli ekip','Alanında uzman kadro.'],['Hızlı teslim','Planlı ve zamanında iş teslimi.'],['Şeffaf fiyat','Gizli maliyet yok.']].forEach((c0,i)=>{ const y=H*(.67+i*.1); ico(X1+66,y,44,YL,DK,'check',20+i); tt('ek',c0[0],X1+102,y-14,PW-140,22,WH,'left',{weight:800}); tt('ek',c0[1],X1+102,y+14,PW-140,16,'#E8F7FA','left',{weight:500}); });
      tt('ek','Çalışma sürecimiz',X2+44,H*.10,PW-88,38,DK,'left',{weight:800});
      it.push(Rc(X2+44,H*.14,70,6,YL));
      it.push(Rc(X2+71,H*.25,3,H*.46,TQ));
      [['Tanışma','İhtiyaçlarınızı dinleriz.'],['Strateji','Hedef ve yol haritası.'],['Tasarım','Fikirleri görselleştiririz.'],['Yayın','Uygular, raporlarız.']].forEach((c0,i)=>{ const y=H*(.25+i*.153); it.push(Ci(X2+72,y,40,TQ)); tt('ek',String(i+1),X2+72,y,40,20,WH,'center',{weight:800}); tt('ek',c0[0],X2+116,y-12,PW-160,22,DK,'left',{weight:800}); tt('ek',c0[1],X2+116,y+14,PW-160,16,GY,'left',{weight:500}); });
      sl(X2+44,H*.78,PW-88,H*.16,P+'is-3.jpg',.45,.3);
      it.push(Rc(X1-1,0,2,H,'#000',{alpha:.14})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.14}));
      return it;
    }
    if(F.k3&&li===4){ /* A4 3 katlı: mobilya / iç mekân, kömür grisi + beyaz, geniş harf aralıklı */
      const CH='#2C3535', CD='#222A2A', LG='#C8C8C6', WH='#FFFFFF', DK='#2A2D2D', GY='#6F7373', SF='Playfair Display';
      const sl=(x,y,w,h,demo,fx)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#9AA3A3',radius:0,img:null,demo,fx:fx==null?.5:fx}));
      const hs=(len,w,mx)=>Math.max(26,Math.min(mx,Math.floor(w/(Math.max(5,len)*.95))));
      const X0=0,X1=PW,X2=PW*2,P='sablon/img/';
      it.push(Rc(0,0,W,H,WH));
      if(side!=='arka'){ /* DIŞ YÜZ: söz | iletişim | ön kapak */
        const bx=X0+PW/2-150; it.push(Rc(bx,H*.08,300,2,DK)); it.push(Rc(bx,H*.08+46,300,2,DK)); it.push(Rc(bx,H*.08,2,48,DK)); it.push(Rc(bx+298,H*.08,2,48,DK));
        tt('ek','KOLEKSİYON 2026',X0+PW/2,H*.08+24,290,15,DK,'center',{weight:600,ls:5});
        para('Yaşam alanlarınıza sıcaklık ve karakter katan, el işçiliği detaylarla üretilmiş mobilyalar.',X0+44,H*.21,PW-88,18,GY);
        it.push(Rc(X0+PW/2-30,H*.37,60,2,DK));
        tt('ek','“Evinizin her köşesi bir hikâye anlatsın.”',X0+PW/2,H*.47,PW-110,34,DK,'center',{weight:700,font:SF});
        sl(X0+44,H*.60,PW-88,H*.33,P+'saglik-b.jpg',.55);
        it.push(Rc(X1,0,PW,H,CH));
        tt('firma',fm,X1+PW/2,H*.07,PW-40,hs(fm.length,PW-40,22),WH,'center',{weight:500,up:true,ls:9});
        sl(X1+44,H*.12,PW-88,H*.32,P+'tekstil-c.jpg',.5);
        tt('ek','İLETİŞİM',X1+PW/2,H*.52,PW-60,16,LG,'center',{weight:600,ls:7});
        it.push(Rc(X1+PW/2-30,H*.555,60,2,LG));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ tt('kl',s0,X1+PW/2,H*(.62+i*.065),PW-70,17,WH,'center',{k:i,weight:500}); });
        it.push(mk({t:'logo',x:X1+PW/2,y:H*.92,w:90}));
        sl(X2,0,PW,H*.76,P+'saglik-blob3.jpg',.4);
        it.push(Rc(X2,0,PW,H*.76,CD,{alpha:.35}));
        it.push(Rc(X2,H*.76,PW,H*.24,LG));
        tt('baslik',hd,X2+PW/2,H*.835,PW-50,hs(hd.length,PW-50,30),DK,'center',{weight:500,up:true,ls:9});
        tt('alt',sb,X2+PW/2,H*.895,PW-60,15,GY,'center',{weight:600,up:true,ls:4});
        tt('ek',g2('web')||'',X2+PW/2,H*.955,PW-60,14,GY,'center',{weight:600,ls:2});
        it.push(Rc(X1-1,0,2,H,'#000',{alpha:.18})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.18}));
        return it;
      }
      /* İÇ YÜZ: ürünler | öne çıkan | galeri */
      sl(X0+40,40,PW-80,H*.43,P+'tekstil-b.jpg',.5);
      tt('ek','OTURMA GRUBU',X0+44,H*.535,PW-88,16,DK,'left',{weight:700,ls:6});
      it.push(Rc(X0+44,H*.565,50,2,DK));
      para('Yumuşak hatlı koltuklar, doğal dokular ve zamansız tasarım. Her parça dayanıklılık için özenle seçilmiş malzemeden.',X0+44,H*.60,PW-88,17,GY);
      tt('ek','YEMEK MASASI',X0+44,H*.76,PW-88,16,DK,'left',{weight:700,ls:6});
      it.push(Rc(X0+44,H*.79,50,2,DK));
      para('Geniş aile sofraları için masif ahşap masa ve sandalye takımları.',X0+44,H*.82,PW-88,17,GY);
      it.push(Rc(X0+44,H*.915,190,H*.06,CH)); tt('ek','Sipariş ver',X0+139,H*.945,180,17,WH,'center',{weight:700,ls:2});
      it.push(Rc(X1,0,PW,H,CH));
      sl(X1+30,30,PW-60,H*.56,P+'saglik-b.jpg',.5);
      tt('ek','ÖNE ÇIKAN',X1+PW/2,H*.64,PW-60,16,LG,'center',{weight:600,ls:7});
      tt('ek','Antik kol koltuk',X1+PW/2,H*.70,PW-60,34,WH,'center',{weight:700,font:SF});
      para('Klasik çizgileri modern mekânlarla buluşturan, el yapımı dokuma kumaşlı koltuk.',X1+44,H*.75,PW-88,17,LG);
      it.push(Rc(X1+PW/2-40,H*.86,80,2,LG));
      tt('firma',fm,X1+PW/2,H*.93,PW-40,hs(fm.length,PW-40,18),WH,'center',{weight:500,up:true,ls:8});
      sl(X2+40,40,PW-80,H*.43,P+'tekstil-hero.jpg',.5);
      sl(X2+40,H*.50,PW-80,H*.43,P+'saglik-blob3.jpg',.4);
      tt('ek',g2('web')||'',X2+PW/2,H*.965,PW-60,14,GY,'center',{weight:600,ls:2});
      it.push(Rc(X1-1,0,2,H,'#000',{alpha:.18})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.18}));
      return it;
    }
    if(F.k3&&li===3){ /* A4 3 katlı: güzellik / spa, bej + elle yazılmış başlıklar */
      const BJ='#E7E3D3', TP='#B8B39B', TD='#A8A38B', DK='#2A2926', GY='#6B675C', WH='#FFFFFF', SC='Dancing Script';
      const sl=(x,y,w,h,demo,fx)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:TP,radius:0,img:null,demo,fx:fx==null?.5:fx}));
      const hs=(len,w,mx)=>Math.max(34,Math.min(mx,Math.floor(w/(Math.max(6,len)*.42))));
      const X0=0,X1=PW,X2=PW*2, P='sablon/img/';
      it.push(Rc(0,0,W,H,WH));
      if(side!=='arka'){ /* DIŞ YÜZ: hikâyemiz | iletişim | ön kapak */
        sl(X0+30,40,300,400,P+'guzel-4.jpg'); sl(X0+350,40,205,190,P+'guzel-1.jpg',.4); sl(X0+350,250,205,190,P+'guzel-5.jpg',.65);
        tt('ek','Hikâyemiz',X0+PW/2,H*.45,PW-80,58,DK,'center',{weight:700,font:SC});
        para('Güzellik ve bakımı bir yaşam biçimi olarak görüyoruz. Uzman ekibimiz, doğal ürünler ve size özel uygulamalarla kendinizi yenilemeniz için burada.',X0+44,H*.52,PW-88,19,GY);
        para('Her ziyaretinizde huzurlu bir ortam ve kişiye özel ilgi sizi bekliyor.',X0+44,H*.69,PW-88,19,GY);
        tt('ek','Ayşe Demir',X0+PW-70,H*.86,PW-100,40,DK,'right',{weight:700,font:SC});
        tt('firma',fm,X0+PW/2,H*.95,PW-60,15,GY,'center',{weight:700,up:true,ls:3});
        sl(X1,0,PW,H*.50,P+'guzel-3.jpg',.9);
        it.push(Rc(X1,H*.50,PW,H*.50,BJ));
        it.push(mk({t:'logo',x:X1+PW/2,y:H*.60,w:100}));
        tt('firma',fm,X1+PW/2,H*.69,PW-60,22,DK,'center',{weight:800,up:true,ls:3});
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*(.76+i*.055); ico(X1+66,y,36,DK,BJ,iconOf(s0),i); tt('kl',s0,X1+100,y,PW-130,17,DK,'left',{k:i,weight:600}); });
        it.push(Rc(X2,0,PW,H,'#C9C7C0'));
        it.push(mk({t:'logo',x:X2+PW/2,y:H*.08,w:100}));
        sl(X2+40,H*.15,PW-80,H*.60,P+'guzel-2.jpg',.5);
        tt('baslik',hd,X2+PW/2,H*.83,PW-60,hs(hd.length,PW-60,70),DK,'center',{weight:700,font:SC});
        tt('alt',sb,X2+PW/2,H*.91,PW-60,18,GY,'center',{weight:700,up:true,ls:3});
        it.push(Rc(X1-1,0,2,H,'#000',{alpha:.12})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.12}));
        return it;
      }
      /* İÇ YÜZ: paketler | ana görsel | a la carte */
      tt('ek','Paketlerimiz',X0+PW/2,H*.09,PW-60,54,DK,'center',{weight:700,font:SC});
      para('Size özel hazırlanan bakım paketlerimizden birini seçin.',X0+44,H*.15,PW-88,18,GY);
      [['Paket 1','1.500 ₺','Cilt analizi, derin temizlik ve nem maskesi.'],['Paket 2','2.400 ₺','Masaj, cilt bakımı ve aroma terapi.'],['Paket 3','3.800 ₺','Tam gün bakım, masaj ve ikram.']].forEach((c0,i)=>{ const y=H*(.25+i*.23); it.push(Rc(X0,y,PW,H*.2,i%2?TD:BJ)); tt('ek',c0[0],X0+44,y+H*.05,200,34,DK,'left',{weight:700,font:SC}); tt('ek',c0[1],X0+PW-44,y+H*.05,200,26,DK,'right',{weight:800}); it.push(Rc(X0+44,y+H*.085,PW-88,1,DK,{alpha:.3})); para(c0[2],X0+44,y+H*.105,PW-88,17,GY); });
      sl(X1,0,PW,H*.72,P+'guzel-1.jpg',.42);
      it.push(Rc(X1,H*.72,PW,H*.28,WH));
      it.push(mk({t:'logo',x:X1+PW/2,y:H*.775,w:70}));
      tt('ek','Kendinize iyi bakın',X1+PW/2,H*.845,PW-60,46,DK,'center',{weight:700,font:SC});
      para('Yoğun tempoda kendinize ayıracağınız zaman, her şeyden değerli.',X1+44,H*.89,PW-88,17,GY);
      it.push(Rc(X2,0,PW,H*.52,BJ)); it.push(Rc(X2,H*.52,PW,H*.48,WH));
      sl(X2+36,40,255,200,P+'guzel-4.jpg',.5); sl(X2+309,40,240,200,P+'guzel-5.jpg',.65);
      tt('ek','A la Carte',X2+PW/2,H*.235,PW-60,52,DK,'center',{weight:700,font:SC});
      [['Cilt bakımı',['Klasik','Derin','Nemlendirici','Leke karşıtı','Yaşlanma karşıtı'],['600','750','650','800','900']],['Masaj',['Klasik','Aroma','Sıcak taş','Bölgesel','Çift kişilik'],['700','850','900','450','1.600']]].forEach((c0,ci)=>{ const x=X2+36+ci*(PW-72)/2; tt('ek',c0[0],x,H*.31,200,22,DK,'left',{weight:800}); c0[1].forEach((n0,i)=>{ const y=H*(.355+i*.034); tt('ek',n0,x,y,150,16,GY,'left',{weight:600}); tt('ek',c0[2][i]+' ₺',x+(PW-72)/2-24,y,90,16,DK,'right',{weight:800}); }); });
      tt('ek','Hediye paketleri',X2+36,H*.575,PW-72,22,DK,'left',{weight:800});
      para('Sevdiklerinize özel hediye kartları ve paketler mevcuttur. Detaylar için bize ulaşın.',X2+36,H*.61,PW-72,17,GY);
      tt('ek',g2('web')||'',X2+PW/2,H*.93,PW-60,16,GY,'center',{weight:700,ls:2});
      it.push(Rc(X1-1,0,2,H,'#000',{alpha:.12})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.12}));
      return it;
    }
    if(F.k3&&li===2){ /* A4 3 katlı: spa, turkuaz + şeftali, daire fotoğraflar */
      const TL='#2A8C97', TD='#1D6F80', TS='#5FB3C4', PE='#F6B99C', WH='#FFFFFF', PS='#DDF0F3', SF='Playfair Display';
      const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
      const sl=(x,y,w,h,demo)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#7FBBC6',radius:0,img:null,demo}));
      const cs=(cx,cy,d,demo)=>it.push(mk({t:'slot',kind:'circle',x:cx,y:cy,w:d,h:d,color:'#7FBBC6',radius:0,img:null,demo}));
      const wave=(x0,yb,amp,col,th)=>{ const pts=[]; for(let k=0;k<=24;k++){ const t=k/24; pts.push([x0+t*PW,yb+amp*Math.sin(t*Math.PI*2+.4)]); } for(let k=24;k>=0;k--){ const t=k/24; pts.push([x0+t*PW,yb+th+amp*Math.sin(t*Math.PI*2+.4)]); } pp(pts,col); };
      const hs=(len,w,mx)=>Math.max(30,Math.min(mx,Math.floor(w/(Math.max(6,len)*.55))));
      const X0=0,X1=PW,X2=PW*2;
      it.push(Rc(0,0,W,H,TL));
      if(side!=='arka'){ /* DIŞ YÜZ: iç kanat | arka kapak | ön kapak */
        it.push(Rc(X0,0,PW,H,TL));
        tt('ek','Yenilen & Dinlen',X0+PW/2,H*.11,PW-80,36,WH,'center',{weight:700,font:SF});
        para('Uzman terapistlerimizle bedeninizi ve zihninizi dinlendiren, doğal içerikli bakımlar sunuyoruz.',X0+44,H*.17,PW-88,18,PS);
        sl(X0,H*.34,PW,H*.22,'sablon/img/saglik-blob3.jpg');
        wave(X0,H*.545,10,TS,H*.04);
        tt('ek','Doğal bir yaşam tarzı',X0+PW/2,H*.66,PW-60,26,WH,'center',{weight:700,font:SF});
        [['Masaj','Rahatlatıcı tam vücut masajı.','750 ₺'],['Cilt bakımı','Nemlendirici yüz bakımı.','650 ₺']].forEach((c0,i)=>{ const x=X0+44+i*(PW-88)/2, w=(PW-88)/2-14; tt('ek',c0[0],x,H*.725,w,22,WH,'left',{weight:700,font:SF}); para(c0[1],x,H*.75,w,16,PS); tt('ek',c0[2],x,H*.835,w,22,PE,'left',{weight:800}); });
        it.push(Rc(X0+44,H*.89,PW-88,H*.06,PE,{radius:30})); tt('ek','Seçilmiş doğal bitkilerle',X0+PW/2,H*.92,PW-110,18,TD,'center',{weight:800});
        /* arka kapak */
        it.push(Rc(X1,0,PW,H,TD));
        it.push(mk({t:'logo',x:X1+PW/2,y:H*.14,w:130}));
        tt('firma',fm,X1+PW/2,H*.27,PW-60,hs(fm.length,PW-60,44),WH,'center',{weight:700,font:SF});
        tt('ek',kk,X1+PW/2,H*.34,PW-80,19,PS,'center',{weight:500});
        it.push(Rc(X1+PW/2-35,H*.39,70,4,PE));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*(.50+i*.085); ico(X1+66,y,42,PE,TD,iconOf(s0),i); tt('kl',s0,X1+102,y,PW-130,18,WH,'left',{k:i,weight:600}); });
        wave(X1,H*.86,12,TL,H*.15);
        /* ön kapak */
        sl(X2,0,PW,H*.62,'sablon/img/saglik-b.jpg');
        wave(X2,H*.60,12,TS,H*.04);
        wave(X2,H*.64,12,TL,H*.4);
        it.push(mk({t:'logo',x:X2+PW/2,y:H*.72,w:110}));
        tt('baslik',hd,X2+PW/2,H*.82,PW-60,hs(hd.length,PW-60,50),WH,'center',{weight:700,font:SF});
        tt('alt',sb,X2+PW/2,H*.885,PW-60,20,PS,'center',{weight:600,up:true,ls:3});
        it.push(Rc(X1-1,0,2,H,'#000',{alpha:.15})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.15}));
        return it;
      }
      /* İÇ YÜZ: fiyat listesi | randevu | daire fotoğraflar */
      it.push(Rc(X0,0,PW,H,TD)); it.push(Rc(X1,0,PW,H,TL)); it.push(Rc(X2,0,PW,H,TL));
      tt('ek','Spa Uygulamaları',X0+PW/2,H*.09,PW-60,34,WH,'center',{weight:700,font:SF});
      [['Rahatlatıcı masaj','750 ₺'],['Aroma terapi','850 ₺'],['Cilt bakımı','650 ₺'],['Sıcak taş masajı','900 ₺'],['Vücut peelingi','500 ₺'],['Paket bakım','1.450 ₺']].forEach((c0,i)=>{ const y=H*(.17+i*.075); tt('ek',c0[0],X0+44,y,PW-170,20,WH,'left',{weight:700,font:SF}); tt('ek',c0[1],X0+PW-44,y,120,20,PE,'right',{weight:800}); it.push(Rc(X0+44,y+H*.027,PW-88,1,PS,{alpha:.5})); });
      sl(X0,H*.66,PW,H*.34,'sablon/img/saglik-blob3.jpg');
      wave(X0,H*.645,10,TS,H*.035);
      sl(X1,0,PW,H*.30,'sablon/img/saglik-blob1.jpg');
      wave(X1,H*.285,10,TS,H*.035);
      it.push(mk({t:'logo',x:X1+PW/2,y:H*.40,w:90}));
      tt('ek','Hemen randevu alın',X1+PW/2,H*.50,PW-60,30,WH,'center',{weight:700,font:SF});
      tt('ek',g2('tel')||'',X1+PW/2,H*.57,PW-60,28,WH,'center',{weight:800});
      tt('ek','İLK SEANSTA',X1+PW/2,H*.66,PW-60,20,PS,'center',{weight:600,ls:4});
      tt('ek','%50',X1+PW/2,H*.75,PW-60,110,PE,'center',{weight:800});
      tt('ek','İNDİRİM',X1+PW/2,H*.84,PW-60,26,WH,'center',{weight:700,ls:5});
      tt('ek','Güzellik ve bakım paketleri',X1+PW/2,H*.93,PW-60,20,PS,'center',{weight:600,font:SF});
      cs(X2+PW/2,H*.24,330,'sablon/img/saglik-b.jpg');
      cs(X2+PW/2-100,H*.46,150,'sablon/img/saglik-blob3.jpg'); cs(X2+PW/2+100,H*.46,150,'sablon/img/saglik-blob1.jpg');
      tt('ek','Kendinizi iyi hissedin',X2+PW/2,H*.60,PW-60,30,WH,'center',{weight:700,font:SF});
      para('Günlük yoğunluğun yorgunluğunu geride bırakın. Size özel hazırladığımız bakım ve masaj programlarıyla kendinizi yenileyin.',X2+44,H*.65,PW-88,19,PS);
      it.push(Rc(X2,H*.84,PW,H*.16,TD)); tt('ek','Sizi bekliyoruz',X2+PW/2,H*.92,PW-60,26,WH,'center',{weight:700,font:SF});
      it.push(Rc(X1-1,0,2,H,'#000',{alpha:.15})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.15}));
      return it;
    }
    if(F.k3&&li===1){ /* A4 3 katlı: mimari, çelik mavisi + bej çubuk */
      const SL='#5F8396', SD='#3F5B6B', GO='#B7A57E', IN='#1F2A33', GY='#5C666E', PL='#E8EFF2', WH='#FFFFFF';
      const sl=(x,y,w,h,demo)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#C9D6DD',radius:0,img:null,demo}));
      const hs=(len,w,mx)=>Math.max(30,Math.min(mx,Math.floor(w/(Math.max(6,len)*.62))));
      const X0=0,X1=PW,X2=PW*2;
      it.push(Rc(0,0,W,H,WH));
      if(side!=='arka'){ /* DIŞ YÜZ: hakkımızda | iletişim | ön kapak */
        sl(X0,0,PW,H*.42,'sablon/img/saglik-blob3.jpg');
        it.push(Rc(X0,H*.36,80,32,GO));
        tt('ek','HAKKIMIZDA',X0+44,H*.52,PW-88,30,IN,'left',{weight:800,ls:2});
        it.push(Rc(X0+44,H*.555,60,5,GO));
        para('Yılların deneyimiyle konut, ofis ve ticari projelerde işlevsel, zamansız ve estetik çözümler üretiyoruz.',X0+44,H*.60,PW-88,19,GY);
        para('Fikirden uygulamaya tüm süreci tek ekiple yönetir, her aşamada şeffaf ilerleriz.',X0+44,H*.74,PW-88,19,GY);
        tt('firma',fm,X0+44,H*.95,PW-88,16,SL,'left',{weight:800,up:true,ls:2});
        sl(X1+44,44,PW-88,H*.46,'sablon/img/saglik-b.jpg');
        tt('ek','İLETİŞİM',X1+44,H*.64,PW-88,30,IN,'left',{weight:800,ls:2});
        it.push(Rc(X1+44,H*.675,60,5,GO));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*(.74+i*.065); ico(X1+66,y,40,SL,WH,iconOf(s0),i); tt('kl',s0,X1+100,y,PW-130,18,IN,'left',{k:i,weight:600}); });
        it.push(Rc(X2,0,PW,H,SL));
        sl(X2,0,PW,H,'sablon/img/tekstil-hero.jpg');
        it.push(Rc(X2,0,PW,H,SD,{alpha:.58}));
        it.push(mk({t:'logo',x:X2+90,y:H*.09,w:90}));
        it.push(Rc(X2+44,H*.68,80,6,GO));
        tt('baslik',hd,X2+44,H*.76,PW-88,hs(hd.length,PW-88,58),WH,'left',{weight:800});
        tt('alt',sb,X2+44,H*.84,PW-88,22,'#E3EBEF','left',{weight:600,up:true,ls:2});
        it.push(Rc(X1-1,0,2,H,'#000',{alpha:.14})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.14}));
        return it;
      }
      /* İÇ YÜZ: hizmetler | projeler | süreç */
      tt('ek','HİZMETLERİMİZ',X0+44,H*.10,PW-88,30,IN,'left',{weight:800,ls:2});
      it.push(Rc(X0+44,H*.135,60,5,GO));
      [['Konsept tasarım','Mekâna özel plan, kroki ve üç boyutlu görselleştirme.'],['Uygulama projesi','Teknik çizim, malzeme listesi ve detay çözümleri.'],['Şantiye kontrolü','Uygulama sürecinin yerinde takibi ve teslimi.']].forEach((c0,i)=>{ const y=H*(.21+i*.25); tt('ek','0'+(i+1),X0+44,y+14,100,44,SL,'left',{weight:800}); tt('ek',c0[0],X0+44,y+72,PW-88,23,IN,'left',{weight:800}); para(c0[1],X0+44,y+100,PW-88,18,GY); it.push(Rc(X0+44,y+175,PW-88,2,'#000',{alpha:.1})); });
      it.push(Rc(X1,0,PW,H,PL));
      tt('ek','PROJELERİMİZ',X1+44,H*.10,PW-88,30,IN,'left',{weight:800,ls:2});
      it.push(Rc(X1+44,H*.135,60,5,GO));
      sl(X1+44,H*.18,PW-88,H*.30,'sablon/img/saglik-b.jpg');
      tt('ek','Merkez ofis',X1+44,H*.505,PW-88,21,IN,'left',{weight:800}); tt('ek','Ankara · 2024',X1+44,H*.535,PW-88,16,GY,'left',{weight:600});
      sl(X1+44,H*.58,PW-88,H*.30,'sablon/img/tekstil-hero.jpg');
      tt('ek','Mağaza projesi',X1+44,H*.905,PW-88,21,IN,'left',{weight:800}); tt('ek','İstanbul · 2023',X1+44,H*.935,PW-88,16,GY,'left',{weight:600});
      it.push(Rc(X2,0,PW,H,SD));
      tt('ek','SÜRECİMİZ',X2+44,H*.10,PW-88,30,WH,'left',{weight:800,ls:2});
      it.push(Rc(X2+44,H*.135,60,5,GO));
      [['Keşif','Yerinde inceleme ve ihtiyaç analizi.'],['Tasarım','Konsept ve görsellerin onayı.'],['Uygulama','Ekip ve malzeme yönetimi.'],['Teslim','Son kontrol ve anahtar teslim.']].forEach((c0,i)=>{ const y=H*(.22+i*.14); it.push(Ci(X2+70,y+16,52,GO)); tt('ek',String(i+1),X2+70,y+16,40,26,IN,'center',{weight:800}); tt('ek',c0[0],X2+125,y,PW-170,22,WH,'left',{weight:800}); para(c0[1],X2+125,y+22,PW-170,17,'#D6E0E6'); });
      it.push(Rc(X2+44,H*.80,PW-88,2,GO));
      tt('ek','120+',X2+44,H*.865,PW-88,64,GO,'left',{weight:800}); tt('ek','tamamlanan proje',X2+44,H*.935,PW-88,20,WH,'left',{weight:600});
      it.push(Rc(X1-1,0,2,H,'#000',{alpha:.14})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.14}));
      return it;
    }
    if(F.k3){ /* A4 3 katlı: lacivert + mercan, daire fotoğraflı, açık 297 × 210 mm */
      const NV='#1E2A5A', ND='#17214A', NL='#2A386F', CO='#EE6B5B', YL='#F2B134', WH='#FFFFFF', SO='#C9D1EE';
      const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
      const cs=(cx,cy,d,demo)=>it.push(mk({t:'slot',kind:'circle',x:cx,y:cy,w:d,h:d,color:'#3A4A86',radius:0,img:null,demo}));
      const dots=(x,y,r,c,n,m)=>{ for(let a=0;a<n;a++) for(let b=0;b<m;b++) it.push(Ci(x+a*20,y+b*20,4,c)); };
      const hs=(len,w,mx)=>Math.max(30,Math.min(mx,Math.floor(w/(Math.max(6,len)*.62))));
      if(side!=='arka'){ /* DIŞ YÜZ: iç kanat | arka kapak | ön kapak */
        const X0=0,X1=PW,X2=PW*2;
        it.push(Rc(X0,0,PW,H,NL)); it.push(Rc(X1,0,PW,H,NV)); it.push(Rc(X2,0,PW,H,NV));
        /* kanat: neden biz */
        tt('ek','Neden biz?',X0+44,H*.12,PW-88,40,WH,'left',{weight:800});
        it.push(Rc(X0+44,H*.165,70,5,YL));
        [['Uzman kadro','Alanında deneyimli, sertifikalı eğitmenler.','star'],['Modern ekipman','Düzenli bakımı yapılan yeni nesil cihazlar.','bolt'],['Esnek saatler','Sabah 07.00 – gece 23.00 arası açık.','check'],['Kolay ulaşım','Merkezi konum, ücretsiz otopark.','pin']].forEach((c0,i)=>{ const y=H*(.28+i*.17); it.push(Ci(X0+70,y,34,CO)); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x:X0+70,y,w:30,h:30,color:WH,fg:WH,ic:c0[2],plain:true,alpha:1})); tt('ek',c0[0],X0+130,y-14,PW-170,24,WH,'left',{weight:800}); para(c0[1],X0+130,y+8,PW-170,20,SO); });
        /* arka kapak */
        it.push(mk({t:'logo',x:X1+PW/2,y:H*.13,w:110}));
        tt('firma',fm,X1+PW/2,H*.23,PW-80,26,WH,'center',{weight:800,up:true,ls:2});
        tt('ek',kk,X1+PW/2,H*.30,PW-100,21,SO,'center',{weight:500});
        it.push(Rc(X1+PW/2-35,H*.35,70,5,YL));
        tt('ek','Bize ulaşın',X1+44,H*.45,PW-88,30,CO,'left',{weight:800});
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*(.54+i*.085); ico(X1+66,y,44,CO,WH,iconOf(s0),i); tt('kl',s0,X1+102,y,PW-130,19,WH,'left',{k:i,weight:600}); });
        it.push(Rc(X1,H*.89,PW,H*.11,CO)); tt('ek','İlk hafta ücretsiz deneme',X1+PW/2,H*.945,PW-60,22,NV,'center',{weight:800});
        /* ön kapak */
        const pts=[[X2,0],[X2+PW,0]]; for(let k=20;k>=0;k--){ const t=k/20; pts.push([X2+t*PW,H*(.43+.05*Math.sin(t*Math.PI*1.4+.6))]); }
        pp(pts,CO);
        dots(X2+PW-150,H*.12,4,YL,5,5);
        it.push(mk({t:'logo',x:X2+70,y:H*.07,w:80}));
        cs(X2+PW/2,H*.275,360,'sablon/img/spor-a.jpg');
        it.push(mk({t:'shape',kind:'ring',x:X2+PW/2,y:H*.275,w:392,h:392,color:YL,alpha:1,lw:6}));
        tt('baslik',hd,X2+44,H*.60,PW-88,hs(hd.length,PW-88,62),WH,'left',{weight:800});
        tt('alt',sb,X2+44,H*.69,PW-88,24,YL,'left',{weight:700});
        para('Sağlıklı yaşam için doğru adres. Size özel programlar, uzman eğitmenler ve modern salon.',X2+44,H*.74,PW-88,22,SO);
        tt('firma',fm,X2+44,H*.945,PW-88,17,WH,'left',{weight:700,up:true,ls:2});
        it.push(Rc(X1-1,0,2,H,'#000',{alpha:.18})); it.push(Rc(X2-1,0,2,H,'#000',{alpha:.18}));
        return it;
      }
      /* İÇ YÜZ: programlar | yorumlar | paketler */
      it.push(Rc(0,0,PW,H,NV)); it.push(Rc(PW,0,PW,H,ND)); it.push(Rc(PW*2,0,PW,H,CO));
      tt('ek','Programlarımız',44,H*.10,PW-88,38,WH,'left',{weight:800});
      it.push(Rc(44,H*.145,70,5,YL));
      [['Kardiyo','Koşu bandı ve bisiklet ile kondisyon.','spor-a'],['Fitness','Her seviyeye uygun cihaz alanı.','spor-b'],['Ağırlık','Serbest ağırlık ve kuvvet bölümü.','spor-c'],['Geniş salon','Işıklı, ferah ve havadar ortam.','spor-hero']].forEach((c0,i)=>{ const y=H*(.27+i*.19); cs(110,y,150,'sablon/img/'+c0[2]+'.jpg'); tt('ek',c0[0],205,y-26,PW-250,24,CO,'left',{weight:800}); para(c0[1],205,y-4,PW-250,19,SO); });
      const X1=PW;
      tt('ek','Üye yorumları',X1+44,H*.10,PW-88,38,WH,'left',{weight:800});
      it.push(Rc(X1+44,H*.145,70,5,YL));
      [['Hem ekipman hem eğitmenler çok iyi. İlk ayda farkı hissettim.','Elif Yıldız'],['Ferah ve temiz bir salon. Programım tam bana göre hazırlandı.','Mehmet Kaya'],['Esnek saatler sayesinde işten sonra rahatça gelebiliyorum.','Ayşe Demir'],['Eğitmenler çok ilgili, motivasyonum hiç düşmüyor.','Burak Şahin']].forEach((c0,i)=>{ const y=H*(.21+i*.19); const h=para('“'+c0[0]+'”',X1+44,y,PW-88,20,SO); tt('ek',c0[1],X1+44,y+h+24,PW-88,20,YL,'left',{weight:800}); });
      const X2=PW*2;
      tt('ek','Üyelik paketleri',X2+44,H*.10,PW-88,38,NV,'left',{weight:800});
      it.push(Rc(X2+44,H*.145,70,5,NV));
      [['Aylık','1.250 ₺'],['6 aylık','6.000 ₺'],['Yıllık','10.500 ₺']].forEach((c0,i)=>{ const y=H*(.27+i*.15); it.push(Rc(X2+44,y-H*.0575,PW-88,H*.115,WH,{radius:18})); tt('ek',c0[0],X2+70,y,200,24,NV,'left',{weight:800}); tt('ek',c0[1],X2+PW-70,y,200,28,CO,'right',{weight:800}); });
      tt('ek','Tüm paketlerde',X2+PW/2,H*.74,PW-88,20,NV,'center',{weight:600});
      tt('ek','sınırsız giriş + ücretsiz danışmanlık',X2+PW/2,H*.775,PW-60,19,NV,'center',{weight:700});
      it.push(Rc(X2+44,H*.90-H*.045,PW-88,H*.09,NV,{radius:45})); tt('ek','Hemen üye olun',X2+PW/2,H*.90,PW-120,24,WH,'center',{weight:800});
      it.push(Rc(PW-1,0,2,H,'#000',{alpha:.18})); it.push(Rc(PW*2-1,0,2,H,'#000',{alpha:.18}));
      return it;
    }
    if(F.a4&&li===3){ /* A4 tek kırım: dijital pazarlama, antrasit + sarı paralel çapraz bantlar */
      const DK='#1C2226', YL='#F2B233', WH='#FFFFFF', GY='#5C666B', LG='#C9CFD2', AB='Archivo Black';
      const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
      const sl=(x,y,w,h,demo,fx,fy,rad)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#7C878C',radius:rad||0,img:null,demo,fx:fx==null?.5:fx,fy:fy==null?.5:fy}));
      const hs=(len,w,mx)=>Math.max(44,Math.min(mx,Math.floor(w/(Math.max(8,len)*.34))));
      const P='sablon/img/';
      it.push(Rc(0,0,W,H,WH));
      if(side!=='arka'){ /* DIŞ YÜZ */
        pp([[0,0],[PW,0],[0,H*.40]],DK);
        pp([[PW,0],[PW,H*.05],[0,H*.45],[0,H*.40]],YL);
        pp([[PW,H*.075],[PW,H*.095],[0,H*.495],[0,H*.475]],DK);
        it.push(mk({t:'logo',x:170,y:H*.58,w:110}));
        tt('firma',fm,260,H*.58,PW-380,28,DK,'left',{weight:800,up:true,ls:3});
        tt('ek','İLETİŞİM',110,H*.66,PW-220,34,DK,'left',{weight:800,font:AB,ls:3});
        it.push(Rc(110,H*.695,100,8,YL));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*.755+i*95; ico(138,y,56,YL,DK,iconOf(s0),i); tt('kl',s0,200,y,PW-330,28,DK,'left',{k:i,weight:600}); });
        sl(PW,0,PW,H*.66,P+'is-1.jpg',.5,.5);
        it.push(Rc(PW,0,PW,H*.66,DK,{alpha:.55}));
        pp([[PW,H*.66],[W,H*.52],[W,H],[PW,H]],WH);
        pp([[PW,H*.66],[W,H*.52],[W,H*.565],[PW,H*.705]],YL);
        pp([[PW,H*.735],[W,H*.595],[W,H*.615],[PW,H*.755]],DK);
        it.push(mk({t:'logo',x:PW+170,y:150,w:110}));
        tt('baslik',hd,PW+110,H*.85,PW-220,Math.min(70,hs(hd.length,PW-220,70)),DK,'left',{weight:400,font:AB,up:true});
        tt('alt',sb,PW+110,H*.935,PW-220,26,GY,'left',{weight:700,up:true,ls:4});
        it.push(Rc(PW-1,0,2,H,'#000',{alpha:.1}));
        return it;
      }
      /* İÇ YÜZ */
      pp([[0,0],[PW,0],[PW,H*.11],[0,H*.19]],YL);
      tt('ek','HOŞ GELDİNİZ',110,H*.075,PW-220,70,DK,'left',{weight:400,font:AB});
      sl(110,H*.26,PW-220,H*.40,P+'is-1.jpg',.5,.5);
      pp([[110/1,H*.66],[PW-110,H*.66],[PW-110,H*.675],[110,H*.675]].map(q=>[q[0],q[1]]),YL);
      tt('ek','BİZ KİMİZ',110,H*.735,PW-220,40,DK,'left',{weight:400,font:AB});
      para('Dijital pazarlama ve arama motoru optimizasyonunda markaların büyümesine destek oluyoruz. Veriye dayalı stratejilerle doğru kitleye ulaşırız.',110,H*.775,PW-220,30,GY);
      para('Uzman ekibimiz her aşamada yanınızda; planlama, uygulama ve raporlama tek elden.',110,H*.89,PW-220,30,GY);
      it.push(Rc(PW,0,PW,H,DK));
      tt('ek','HİZMETLERİMİZ',PW+110,H*.085,PW-220,60,YL,'left',{weight:400,font:AB});
      [['SEO','Arama sonuçlarında üst sıralara çıkın.','1.500'],['Sosyal medya','Düzenli içerik ve topluluk yönetimi.','2.500'],['Dijital reklam','Google ve sosyal reklam yönetimi.','3.000'],['Web analitik','Ölçüm, rapor ve iyileştirme.','1.200']].forEach((c0,i)=>{ const y=H*(.20+i*.14); it.push(Ci(PW+170,y+40,130,YL)); tt('ek','₺'+c0[2],PW+170,y+40,120,30,DK,'center',{weight:800}); tt('ek',c0[0],PW+270,y+14,PW-390,34,WH,'left',{weight:800}); para(c0[1],PW+270,y+52,PW-390,22,LG); it.push(Rc(PW+110,y+H*.12-10,PW-220,2,WH,{alpha:.18})); });
      sl(PW+110,H*.78,PW-220,H*.17,P+'is-3.jpg',.45,.3);
      pp([[PW+0,H*.76],[W,H*.76],[W,H*.775],[PW,H*.775]],YL);
      return it;
    }
    if(F.a4&&li===2){ /* A4 tek kırım: mobilya, lacivert + sarı, yuvarlak köşeli bloklar */
      const NV='#0B1F3F', YL='#F5C518', WH='#FFFFFF', IN='#1B2430', GY='#5F6872';
      const sl=(x,y,w,h,demo,rad,fx)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#B9C2D0',radius:rad||0,img:null,demo,fx:fx==null?.5:fx}));
      const hs=(len,w,mx)=>Math.max(44,Math.min(mx,Math.floor(w/(Math.max(6,len)*.55))));
      const rr=(x,y,w,h,col,r)=>it.push(Rc(x,y,w,h,col,{radius:r}));
      const P='sablon/img/';
      it.push(Rc(0,0,W,H,WH));
      if(side!=='arka'){ /* DIŞ YÜZ */
        sl(110,110,PW-220,700,P+'tekstil-c.jpg',110,.5);
        rr(110,880,PW-220,760,NV,90);
        it.push(mk({t:'logo',x:190,y:980,w:100}));
        tt('firma',fm,270,980,PW-460,26,YL,'left',{weight:800,up:true,ls:3});
        tt('ek','Bize ulaşın',170,1110,PW-340,52,WH,'left',{weight:800});
        it.push(Rc(170,1160,100,6,YL));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=1250+i*95; ico(196,y,56,YL,NV,iconOf(s0),i); tt('kl',s0,260,y,PW-420,26,WH,'left',{k:i,weight:600}); });
        rr(PW+360,-120,PW-360+120,700,NV,110);
        it.push(mk({t:'logo',x:PW+170,y:150,w:110}));
        tt('baslik',hd,PW+420,250,PW-540,hs(hd.length,PW-540,104),YL,'left',{weight:800});
        tt('alt',sb,PW+420,430,PW-540,28,WH,'left',{weight:600,up:true,ls:3});
        sl(PW+90,480,860,820,P+'saglik-b.jpg',210,.45);
        rr(PW+300,1180,PW-420,520,NV,200);
        para(kk,PW+380,1310,PW-580,36,WH,{weight:700});
        it.push(Rc(PW-1,0,2,H,'#000',{alpha:.08}));
        return it;
      }
      /* İÇ YÜZ */
      tt('ek','Ürün Genel Bakış',110,200,PW-220,56,IN,'left',{weight:800});
      sl(110,290,330,380,P+'tekstil-b.jpg',60,.55);
      para('Konforu ve şıklığı bir araya getiren koltuk, kanepe ve masa gruplarımız, her tarza uygun modeller sunar.',480,300,PW-590,26,GY);
      para('Sağlam gövde, yüksek kaliteli kumaş ve uzun ömürlü mekanizmalarla üretilen ürünlerimiz günlük kullanıma uygun tasarlandı.',480,480,PW-590,26,GY);
      para('Renk, ölçü ve kumaş seçeneklerini mekânınıza göre birlikte belirleyelim. Ücretsiz keşif için bizi arayın.',110,760,PW-220,26,GY);
      para('Siparişleriniz özenle paketlenir ve randevulu olarak adresinize teslim edilir.',110,920,PW-220,26,GY);
      rr(110,1180,PW-220,460,NV,130);
      tt('ek','Kalite ve konfor',200,1300,PW-400,50,YL,'left',{weight:800});
      para('Her parça, size uzun yıllar eşlik etmesi için titizlikle seçilen malzemelerden üretilir.',200,1380,PW-400,30,WH);
      rr(PW+300,110,640,150,NV,75);
      tt('ek','Ürünlerimiz',PW+620,185,560,56,YL,'center',{weight:800});
      sl(PW+110,330,500,640,P+'saglik-blob3.jpg',70,.4);
      [['Koltuk','12.900 ₺','tekstil-c.jpg'],['Yemek masası','18.500 ₺','tekstil-hero.jpg'],['Kanepe','24.900 ₺','saglik-b.jpg'],['Sehpa','4.200 ₺','tekstil-b.jpg']].forEach((c0,i)=>{ const x=PW+650+(i%2)*255, y=330+Math.floor(i/2)*400; sl(x,y,225,200,P+c0[2],36,.5); tt('ek',c0[0],x,y+240,225,24,IN,'left',{weight:800}); tt('ek',c0[1],x,y+285,225,26,NV,'left',{weight:800}); it.push(Rc(x,y+318,60,6,YL)); });
      para('Fiyatlara KDV dahildir.',PW+110,1010,500,20,GY);
      rr(PW+110,1250,PW-220,390,NV,110);
      tt('ek','Ücretsiz teslimat ve kurulum',PW+190,1370,PW-380,40,YL,'left',{weight:800});
      para('Şehir içi siparişlerde teslimat ve montaj ücretsizdir. Detaylar için bizi arayın.',PW+190,1430,PW-380,30,WH);
      return it;
    }
    if(F.a4&&li===1){ /* A4 tek kırım (4 sayfa): kurumsal turkuaz, yuvarlak köşeli fotoğraf + daire, içindekiler */
      const TL='#2E8B8E', TD='#1F6F73', PA='#EAF3F3', IN='#1E2A2E', GY='#667275', WH='#FFFFFF';
      const sl=(x,y,w,h,demo,rad,fx)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:'#9CC6C7',radius:rad||0,img:null,demo,fx:fx==null?.5:fx}));
      const hs=(len,w,mx)=>Math.max(44,Math.min(mx,Math.floor(w/(Math.max(6,len)*.62))));
      const P='sablon/img/';
      it.push(Rc(0,0,W,H,WH));
      if(side!=='arka'){ /* DIŞ YÜZ: solda arka kapak, sağda ön kapak */
        it.push(mk({t:'logo',x:170,y:150,w:110}));
        tt('firma',fm,250,150,PW-400,28,IN,'left',{weight:800,up:true,ls:3});
        sl(110,260,PW-220,620,P+'saglik-blob3.jpg',90,.5);
        tt('ek','Bize ulaşın',110,1010,PW-220,50,TL,'left',{weight:800});
        it.push(Rc(110,1060,100,6,TL));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=1150+i*100; ico(138,y,56,TL,WH,iconOf(s0),i); tt('kl',s0,200,y,PW-330,28,IN,'left',{k:i,weight:600}); });
        sl(PW+110,150,PW-220,780,P+'saglik-blob1.jpg',390,.4);
        it.push(Ci(PW+260,800,520,TL,{alpha:.88}));
        tt('ek','Kurumsal',PW+110,1130,PW-220,70,IN,'left',{weight:400});
        tt('baslik',hd,PW+110,1235,PW-220,hs(hd.length,PW-220,110),IN,'left',{weight:800});
        tt('alt',sb,PW+110,1345,PW-220,30,TL,'left',{weight:700,up:true,ls:3});
        para(kk,PW+110,1420,PW-220,26,GY);
        it.push(Rc(PW-1,0,2,H,'#000',{alpha:.08}));
        return it;
      }
      /* İÇ YÜZ */
      it.push(Rc(0,0,PW,H,TL));
      tt('ek','Geleceğe',110,230,PW-220,104,WH,'left',{weight:800});
      tt('ek','hoş geldiniz',110,350,PW-220,104,WH,'left',{weight:800});
      it.push(Rc(110,440,100,6,WH,{alpha:.7}));
      para('Güçlü ortaklıklar, düşünülmüş stratejiler ve sektörü derinden tanıyan bir ekiple ilerlediğimize inanıyoruz.',110,520,PW-220,28,WH);
      para('İşletmenizin hedeflerini birlikte belirler, yaratıcılığımızı ve deneyimimizi anlamlı sonuçlara dönüştürürüz. Her projede şeffaf süreç ve ölçülebilir başarı bizim önceliğimiz.',110,710,PW-220,28,WH);
      para('Birlikte çalışmaya başlamak için bize ulaşmanız yeterli.',110,980,PW-220,28,WH);
      it.push(Rc(110,1480,PW-220,2,WH,{alpha:.4}));
      tt('ek','Bize ulaşın',110,1550,PW-220,34,WH,'left',{weight:800});
      tt('ek',g2('tel')||'',110,1610,PW-220,28,WH,'left',{weight:600});
      tt('ek',g2('mail')||'',110,1660,PW-220,28,WH,'left',{weight:600});
      tt('ek','İçindekiler',PW+110,210,PW-220,84,IN,'left',{weight:800});
      it.push(Rc(PW+110,290,100,6,TL));
      [['Hoş geldiniz','Kısa tanıtım'],['Hakkımızda','Hikâyemiz ve değerlerimiz'],['Vizyon ve misyon','Hedeflerimiz'],['Hizmetlerimiz','Sunduğumuz çözümler'],['Çalışma sürecimiz','Adım adım yöntem'],['Referanslar','Birlikte çalıştıklarımız']].forEach((c0,i)=>{ const y=380+i*115; tt('ek','0'+(i+1),PW+110,y+30,110,64,TL,'left',{weight:400}); tt('ek',c0[0],PW+260,y+14,PW-420,32,IN,'left',{weight:800}); tt('ek',c0[1],PW+260,y+54,PW-420,22,GY,'left',{weight:500}); it.push(Rc(PW+110,y+92,PW-220,2,'#000',{alpha:.1})); });
      sl(PW+PW-110-300,1110,300,420,P+'saglik-b.jpg',36,.35);
      tt('ek','Genel Müdür',PW+110,1380,PW-540,26,IN,'left',{weight:800});
      para('“Güven, kalite ve sürekli gelişim.”',PW+110,1420,PW-540,24,GY);
      return it;
    }
    if(F.a4){ /* A4 sayfalı 2 katlı broşür: sade, serif başlıklı, açık 420 × 297 mm */
      const IN='#1F1F1F', GD='#C9A227', MU='#66625A', LT='#F4F0E7', PH='#E4DDCB', SF='Playfair Display';
      const sl=(x,y,w,h,demo)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:PH,radius:0,img:null,demo}));
      const hs=(len,w,mx)=>Math.max(44,Math.min(mx,Math.floor(w/(Math.max(6,len)*.55))));
      it.push(Rc(0,0,W,H,'#fff'));
      if(side!=='arka'){ /* DIŞ YÜZ: solda arka kapak, sağda ön kapak */
        sl(110,110,PW-220,760,'sablon/img/saglik-blob3.jpg');
        tt('ek','İLETİŞİM',110,1010,PW-220,26,IN,'left',{weight:800,ls:5});
        it.push(Rc(110,1052,90,5,GD));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=1135+i*90; ico(134,y,50,GD,'#fff',iconOf(s0),i); tt('kl',s0,188,y,PW-330,26,IN,'left',{k:i,weight:600}); });
        it.push(mk({t:'logo',x:170,y:1640,w:110}));
        tt('firma',fm,250,1640,PW-400,26,IN,'left',{weight:800,up:true,ls:2});
        it.push(Rc(PW,0,PW,H,LT));
        sl(PW+110,110,PW-220,1010,'sablon/img/saglik-b.jpg');
        it.push(Rc(PW+110,1225,90,5,GD));
        tt('baslik',hd,PW+110,1345,PW-220,hs(hd.length,PW-220,104),IN,'left',{weight:900,font:SF});
        tt('alt',sb,PW+110,1445,PW-220,28,MU,'left',{weight:600,up:true,ls:3});
        para(kk,PW+110,1500,PW-220,26,MU);
        it.push(Rc(PW-1,0,2,H,'#000',{alpha:.1}));
        return it;
      }
      /* İÇ YÜZ */
      tt('ek','Hakkımızda',110,190,PW-220,76,IN,'left',{weight:900,font:SF});
      it.push(Rc(110,262,90,5,GD));
      para('Yılların deneyimiyle müşterilerimize güvenilir, şeffaf ve kaliteli hizmet sunuyoruz. Uzman ekibimiz her adımda yanınızda.',110,330,PW-220,26,MU);
      para('Amacımız yalnızca bir hizmet vermek değil, uzun soluklu bir güven ilişkisi kurmak. Modern altyapımız ve kişiye özel yaklaşımımızla beklentilerin ötesine geçiyoruz.',110,500,PW-220,26,MU);
      sl(110,780,480,640,'sablon/img/saglik-b.jpg');
      tt('ek','“',650,830,80,170,GD,'left',{weight:900,font:SF});
      para('Her detayda kalite, her adımda güven.',650,960,PW-760,48,IN,{weight:900,font:SF});
      it.push(Rc(650,1250,70,5,GD));
      tt('ek','Kurucu',650,1310,PW-760,24,MU,'left',{weight:700,up:true,ls:3});
      tt('firma',fm,110,1680,PW-220,22,MU,'left',{weight:700,up:true,ls:3});
      it.push(Rc(PW-1,0,2,H,'#000',{alpha:.08}));
      sl(PW,0,PW,760,'sablon/img/saglik-blob1.jpg');
      tt('ek','Hizmetlerimiz',PW+110,880,PW-220,76,IN,'left',{weight:900,font:SF});
      it.push(Rc(PW+110,952,90,5,GD));
      [['Ücretsiz ön görüşme','Beklentilerinizi dinler, size uygun planı birlikte belirleriz.'],['Kişiye özel çözüm','Her ihtiyaca özel hazırlanan, net ve anlaşılır teklif.'],['Uygulama ve takip','Süreç boyunca düzenli bilgilendirme ve kontrol.'],['Satış sonrası destek','İşiniz bittikten sonra da yanınızdayız.']].forEach((c0,i)=>{ const y=1075+i*150; tt('ek',String(i+1).padStart(2,'0'),PW+110,y,100,56,GD,'left',{weight:900,font:SF}); tt('ek',c0[0],PW+240,y-16,PW-350,30,IN,'left',{weight:800}); tt('ek',c0[1],PW+240,y+26,PW-350,22,MU,'left',{weight:500}); it.push(Rc(PW+110,y+70,PW-220,2,'#000',{alpha:.1})); });
      return it;
    }
    it.push(Rc(0,0,W,H,'#fff'));
    if(li===1){ /* Bej iç mimari: fotoğraflı kapak, bej paneller, numaralı hizmetler */
      const poly=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts,col,o));
      const BG='#F6F3EC', BE='#D4C7AE', BD='#B9A98A', DK='#2B2A28', TP='#6F6350';
      const sl=(x,y,w,h,demo)=>it.push(mk({t:'slot',kind:'rect',x:x+w/2,y:y+h/2,w,h,color:BD,radius:0,img:null,demo}));
      it.push(Rc(0,0,W,H,BG));
      if(side!=='arka'){ /* DIŞ YÜZ */
        /* arka kapak */
        sl(0,0,PW,H*.46,'sablon/img/saglik-blob3.jpg');
        it.push(Rc(0,H*.46,PW,H*.54,BE));
        tt('ek','BİZE ULAŞIN',44,H*.53,PW-88,30,DK,'left',{weight:800});
        it.push(Rc(44,H*.565,60,4,DK));
        ['pin','tel','mail','web'].map(g2).filter(Boolean).forEach((s0,i)=>{ const y=H*.62+i*H*.062; ico(62,y,34,DK,BE,iconOf(s0),i); tt('kl',s0,92,y,PW-130,18,DK,'left',{k:i,weight:600}); });
        it.push(mk({t:'logo',x:80,y:H*.925,w:80}));
        tt('firma',fm,135,H*.925,PW-180,22,DK,'left',{weight:800,up:true});
        /* ön kapak */
        it.push(Rc(PW,0,PW,H,BG));
        sl(PW,0,PW,H*.40,'sablon/img/saglik-b.jpg');
        poly([[PW/W,.34],[1,.30],[1,.40],[PW/W,.44]],BE);
        tt('baslik',hd,PW+40,H*.505,PW-80,Math.max(34,Math.min(50,Math.floor((PW-80)/(Math.max(6,hd.length)*.7)))),DK,'left',{weight:800,up:true});
        tt('alt',sb,PW+40,H*.57,PW-80,20,TP,'left',{weight:600,up:true,ls:2});
        para('İç mekânlarınızı kişiliğinize uygun, işlevsel ve estetik çözümlerle yeniden tasarlıyoruz.',PW+40,H*.61,PW-80,19,TP);
        tt('ek','HİZMETLERİMİZ',PW+40,H*.715,PW-80,22,DK,'left',{weight:800,ls:2});
        [['Konsept','star'],['3D Tasarım','bolt'],['Uygulama','check'],['Danışmanlık','pin']].forEach((c0,i)=>{ const x=PW+40+(i%2)*255, y=H*(.78+Math.floor(i/2)*.09); it.push(Rc(x,y-26,52,52,BE)); it.push(mk({t:'shape',kind:'ikon',role:'ki',k:20+i,x:x+26,y,w:28,h:28,color:DK,fg:DK,ic:c0[1],plain:true,alpha:1})); tt('ek',c0[0],x+66,y,170,20,DK,'left',{weight:700}); });
        it.push(Rc(PW,H*.94,PW,H*.06,BE)); tt('firma',fm,PW+PW/2,H*.97,PW-80,18,DK,'center',{weight:800,up:true,ls:3});
        it.push(Rc(PW-1,0,2,H,'#000',{alpha:.12}));
        return it;
      }
      /* İÇ YÜZ */
      it.push(Rc(40,70,230,H*.5,BE));
      tt('firma',fm,60,H*.115,190,24,DK,'left',{weight:800,up:true});
      for(let r=0;r<5;r++) for(let c0=0;c0<8;c0++) it.push(Ci(66+c0*22,H*.165+r*22,6,BD));
      tt('ek','BİLGİ',60,H*.285,190,18,DK,'left',{weight:800,ls:2});
      ['pin','tel','mail'].map(g2).filter(Boolean).forEach((s0,i)=>{ tt('kl',s0,60,H*.33+i*H*.07,190,15,DK,'left',{k:i,weight:600}); });
      sl(285,70,260,300,'sablon/img/saglik-b.jpg');
      sl(285,385,260,300,'sablon/img/tekstil-b.jpg');
      it.push(Rc(40,H*.58,230,H*.37,BE));
      it.push(mk({t:'logo',x:155,y:H*.67,w:90}));
      tt('firma',fm,155,H*.76,190,20,DK,'center',{weight:800,up:true});
      para('Her proje, yaşam alanınızın size özel hikâyesidir.',285,H*.585,260,18,TP);
      para('Ölçü, çizim ve uygulama aşamalarını tek elden yönetiyoruz. Malzeme seçiminden son detaya kadar yanınızdayız.',285,H*.65,260,18,TP);
      it.push(Rc(PW-1,0,2,H,'#000',{alpha:.08}));
      sl(PW,0,PW,H*.36,'sablon/img/saglik-blob3.jpg');
      para('Yılların deneyimiyle ev, ofis ve mağaza projelerinde fonksiyonel ve şık çözümler üretiyoruz. Renk, doku ve ışığı bir araya getirerek yaşam alanlarınıza karakter katıyoruz.',PW+44,H*.395,PW-88,20,TP);
      para('Ücretsiz keşif ve ilk görüşme için bizi arayabilirsiniz.',PW+44,H*.5,PW-88,20,TP);
      it.push(Rc(PW,H*.58,PW,H*.42,BE));
      tt('ek','HİZMETLERİMİZ',PW+44,H*.64,PW-88,32,DK,'left',{weight:800});
      [['Konsept ve proje çizimi','Mekâna özel plan ve görselleştirme.'],['3D görselleştirme','Uygulamadan önce sonucu görün.'],['Uygulama ve takip','Süreç boyunca yerinde kontrol.']].forEach((c0,i)=>{ const y=H*(.72+i*.088); tt('ek',String(i+1),PW+60,y,40,34,TP,'left',{weight:800}); tt('ek',c0[0],PW+110,y-12,PW-150,22,DK,'left',{weight:800}); tt('ek',c0[1],PW+110,y+16,PW-150,17,TP,'left',{weight:500}); });
      return it;
    }
    if(side!=='arka'){ /* DIŞ YÜZ: solda arka kapak, sağda ön kapak */
      it.push(Rc(0,0,PW,H,SL));
      const cx=PW/2;
      it.push(mk({t:'logo',x:cx,y:H*.27,w:170}));
      tt('slogan',kk,cx,H*.43,PW-110,34,'#fff','center',{weight:800});
      it.push(Rc(cx-40,H*.485,80,5,'#fff'));
      tt('ek','Taze çiçekler, günlük kavrulan kahveler ve ev yapımı lezzetler. Bizi ziyaret edin, birlikte keşfedelim.',cx,H*.57,PW-120,21,'#fff','center',{weight:500});
      const rows=['tel','mail','web','pin'].map(g2).filter(Boolean);
      rows.forEach((s0,i)=>{ const y=H*.72+i*H*.055; ico(70,y,34,'#fff',SD,iconOf(s0),i); tt('kl',s0,95,y,PW-130,18,'#fff','left',{k:i,weight:600}); });
      it.push(Rc(PW,0,PW,H,SG));
      it.push(mk({t:'slot',kind:'rect',x:PW+PW/2,y:H*.62,w:PW,h:H*.76,color:'#C9D8C4',radius:0,img:null,demo:'sablon/img/saglik-b.jpg'}));
      it.push(Rc(PW,H*.86,PW,H*.14,'#000',{alpha:.32}));
      tt('baslik',hd,PW+44,H*.115,PW-88,Math.max(40,Math.min(66,Math.floor((PW-88)/(Math.max(6,hd.length)*.62)))),'#fff','left',{weight:800,up:true});
      tt('alt',sb,PW+44,H*.215,PW-88,22,'#fff','left',{weight:500});
      it.push(Rc(PW+44,H*.255,70,4,'#fff'));
      it.push(mk({t:'logo',x:PW+88,y:H*.93,w:70}));
      tt('firma',fm,PW+140,H*.93,PW-190,24,'#fff','left',{weight:800,up:true});
      it.push(Rc(PW-1,0,2,H,'#000',{alpha:.12}));
      return it;
    }
    /* İÇ YÜZ: sol sayfa hakkımızda, sağ sayfa ürünler */
    tt('ek','Hakkımızda',44,H*.085,PW-88,38,SD,'left',{weight:800});
    it.push(Rc(44,H*.118,60,5,SG));
    para('Kafemiz ve çiçek atölyemizde her gün taze ürünlerle sizi ağırlıyoruz. Doğal malzemeler, özenli hazırlık ve samimi hizmet anlayışıyla mahallenin buluşma noktası olmayı hedefliyoruz.',44,H*.15,PW-88,21,GR);
    para('Özel günleriniz için çiçek aranjmanları, toplantı ve davetleriniz için ikram menüleri hazırlıyoruz. Sorularınız için bizi arayabilirsiniz.',44,H*.30,PW-88,21,GR);
    it.push(mk({t:'slot',kind:'rect',x:PW/2,y:H*.66,w:PW-88,h:H*.32,color:SG,radius:0,img:null,demo:'sablon/img/saglik-blob3.jpg'}));
    tt('ek','“Her fincanda bir sıcaklık, her çiçekte bir gülümseme.”',PW/2,H*.9,PW-100,23,SD,'center',{weight:700});
    it.push(Rc(PW-1,0,2,H,'#000',{alpha:.08}));
    const x1=PW+44, w1=PW-88;
    tt('ek','Ürünlerimiz',x1,H*.085,w1,38,SD,'left',{weight:800});
    it.push(Rc(x1,H*.118,60,5,SG));
    [['Filtre Kahve','Günlük kavrulmuş çekirdekten, el yapımı demleme.','₺85'],['Çiçek Aranjmanı','Mevsim çiçekleriyle hazırlanan özel tasarım buket.','₺450'],['Ev Yapımı Pasta','Taze meyveli, katkısız ve günlük hazırlanır.','₺120']].forEach((c0,i)=>{ const y=H*(.2+i*.22);
      it.push(mk({t:'slot',kind:'rect',x:x1+85,y:y+85,w:170,h:170,color:SG,radius:0,img:null}));
      tt('ek',c0[0],x1+195,y+25,w1-195,26,INK,'left',{weight:800});
      para(c0[1],x1+195,y+50,w1-195,19,GR);
      tt('ek',c0[2],x1+195,y+150,w1-195,30,SD,'left',{weight:800}); });
    it.push(Rc(x1,H*.87,w1,2,'#000',{alpha:.12}));
    const tl=g2('tel'), wb=g2('web');
    if(tl) tt('kl',tl,x1,H*.915,w1,20,SD,'left',{k:0,weight:700});
    if(wb) tt('kl',wb,x1,H*.95,w1,20,GR,'left',{k:2,weight:600});
    return it;
  }
  /* ---- broşür: 3 katlı, dış + iç yüz, fotoğraf yerli ---- */
  const BRO=['Adaçayı yeşili','Bej iç mimari'];
  const BRA4=['Sade altın serif','Kurumsal turkuaz','Mobilya lacivert sarı','Dijital pazarlama sarı'];
  const BRK3=['Lacivert mercan','Mimari çelik mavisi','Spa turkuaz','Bej güzellik','Mobilya kömür','Ajans turkuaz sarı'];
  const BROTH=[1,1,1,1,1,1,1,1,1];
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
  const DEMOIMG={}; function demoGet(u){ let e=DEMOIMG[u]; if(!e){ e=DEMOIMG[u]={im:new Image(),ok:false}; e.im.onload=()=>{ e.ok=true; if(window.__tdRedraw) window.__tdRedraw(); }; e.im.src=u; } return e.ok?e.im:null; }
  function slotTasi(eski,yeni){ const es=eski.filter(x=>x.t==='slot'), ys=yeni.filter(x=>x.t==='slot'); es.forEach((x,k)=>{ if(x.efU&&ys[k]){ ys[k].efekt=x.efekt; ys[k].efU=true; } }); const im=eski.filter(x=>x.t==='slot'&&x.img).map(x=>x.img); let k=0; yeni.forEach(x=>{ if(x.t==='slot'&&k<im.length) x.img=im[k++]; }); }
  function slotYol(c2,i){ const x=i.x-i.w/2,y=i.y-i.h/2,w=i.w,h=i.h; c2.beginPath(); if(i.kind==='circle'){ c2.ellipse(i.x,i.y,w/2,h/2,0,0,7); } else if(i.kind==='diamond'){ c2.moveTo(i.x,y); c2.lineTo(x+w,i.y); c2.lineTo(i.x,y+h); c2.lineTo(x,i.y); c2.closePath(); } else if(i.kind==='arch'){ c2.moveTo(x,y+h); c2.lineTo(x,y+w/2); c2.arc(x+w/2,y+w/2,w/2,Math.PI,0); c2.lineTo(x+w,y+h); c2.closePath(); } else rrect(c2,x,y,w,h,i.radius||0); }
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

  /* ---- davetiye: kare, ön yüz (tarihi not et) + arka yüz (davet) ---- */
  const DAV=['Siyah altın'];
  const DSAMP=[{baslik:'Elif & Mert',alt:'evleniyoruz',firma:'Elif ve Mert',slogan:'Mutluluğumuza ortak olun',iletisim:'Grand Salon\nAtatürk Bulvarı No: 12, Ankara\nDüğün sonrası yemek ikramı vardır'},{baslik:'Zeynep & Emre',alt:'',firma:'Zeynep ve Emre',slogan:'Bu özel günümüzde bizimle olduğunuz için teşekkür ederiz',iletisim:'Grand Salon\nAtatürk Bulvarı No: 12, Ankara\nCevap için: 0532 555 12 34'},{baslik:'Ayşe & Kerem',alt:'',firma:'Ayşe ve Kerem',slogan:'Düğün sonrası yemek ikramı',iletisim:'Grand Salon, Ankara\nSaat 17:00\nCevap için: 0532 555 12 34'},{baslik:'Selin & Kaan',alt:'',firma:'Selin ve Kaan',slogan:'Düğün sonrası yemek ikramı',iletisim:'Grand Salon, Ankara\nSaat 17:00\nCevap için: 0532 555 12 34'},{baslik:'Elif & Mert',alt:'',firma:'Elif ve Mert',slogan:'Düğün sonrası yemek ikramı',iletisim:'Grand Salon, Ankara\nSaat 17:00\nCevap için: 0532 555 12 34'},{baslik:'Yıl Sonu Akşam Yemeği',alt:'',firma:'Demir Holding',slogan:'Yıl sonu buluşmamızda sizi de aramızda görmekten onur duyarız.',iletisim:'Grand Hotel, Ankara\n18 Aralık 2026 · 20:00\nCevap için: 0532 555 12 34'},{baslik:'Yıl Sonu Yemeği',alt:'Kurumsal buluşma',firma:'Demir Holding',slogan:'',iletisim:'Cumartesi, 18 Aralık · 20:00\nGrand Hotel, Ankara\nCevap için: 0532 555 12 34'},{baslik:'Yönetim Toplantısı Daveti',alt:'Yıllık değerlendirme ve akşam yemeği',firma:'Demir Holding',slogan:'Güvenle büyüyoruz',iletisim:'Grand Hotel, Ankara\n18 Aralık 2026\n20:00\nwww.demirholding.com'},{baslik:'Lansman ve Gala Yemeği',alt:'Yeni dönem tanıtım buluşması',firma:'Demir Holding',slogan:'Birlikte daha güçlü',iletisim:'Grand Hotel, Ankara\n18 Aralık 2026\n20:00\n0532 555 12 34\ninfo@demirholding.com\nwww.demirholding.com'},{baslik:'Yıl Sonu Gala Gecesi',alt:'Resepsiyon ve akşam yemeği',firma:'Demir Holding',slogan:'Mehmet Demir',iletisim:'Grand Hotel, Ankara\n18 Aralık 2026\n19:30\nwww.demirholding.com\n0532 555 12 34'},{baslik:'Defne & Kerem',alt:'',firma:'Defne ve Kerem',slogan:'Mutluluğumuza ortak olun',iletisim:'R Otel & Bağ Evi\nCumartesi, 12 Haziran 2026\nÇankaya, Ankara'},{baslik:'Yeni Yıl Partisi',alt:'Yılbaşı gecesi',firma:'Demir Holding',slogan:'BİRLİKTE KUTLAYALIM',iletisim:'Grand Hotel, Ankara\nSaat 20:00\nCevap için: 0532 555 12 34\nwww.demirholding.com'}];
  function davBuild(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[li]||DSAMP[0];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), sb=g('alt'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BK='#0E0E10', GD='#D9C47A', GL='#EAD99A', GS='#9C8A4C';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Playfair Display',weight:400},o||{})));
    const SC='Mrs Saint Delafield';
    it.push(Rc(0,0,W,H,BK));
    /* sulu boya bulutları */
    [[.12,.12,.55,.10],[.9,.82,.6,.13],[.5,.98,.7,.08],[.88,.12,.4,.07]].forEach(a=>it.push(Ci(W*a[0],H*a[1],W*a[2],'#34353A',{alpha:a[3]})));
    /* altın toz: yan kenarda dağınık noktalar */
    let sd=side==='arka'?7:3; const rnd=()=>{ sd=(sd*9301+49297)%233280; return sd/233280; };
    const dust=(cx,cy0,cy1,wd,n)=>{ for(let i=0;i<n;i++){ const y=cy0+(cy1-cy0)*rnd(), dx=(rnd()+rnd()-1)*wd*(.4+.6*Math.sin(Math.PI*(y-cy0)/(cy1-cy0))); const r=3+rnd()*rnd()*11; it.push(Ci(cx+dx,y,r*2,rnd()>.5?GD:GL,{alpha:.35+rnd()*.6})); } };
    if(side!=='arka'){
      dust(W*.08,H*.28,H*.80,W*.12,55);
      tt('alt','Save',W*.46,H*.24,W*.7,Math.round(W*.17),GL,'center',{font:SC,weight:400});
      tt('ek','TARİHİ',W*.50,H*.395,W*.5,Math.round(W*.032),GS,'center',{ls:4});
      tt('ek','not    et',W*.52,H*.525,W*.8,Math.round(W*.2),GL,'center',{font:SC,weight:400});
      tt('baslik',nm,W*.50,H*.69,W*.7,Math.round(W*.058),GL,'center');
      tt('alt',sb,W*.50,H*.745,W*.6,Math.round(W*.027),GD,'center');
      [['14',-.07],['10',0],['23',.07]].forEach(d=>tt('ek',d[0],W*(.5+d[1]),H*.83,W*.07,Math.round(W*.034),GD,'center',{ls:2}));
      [-.035,.035].forEach(dx=>it.push(Rc(W*(.5+dx)-1.5,H*.805,3,H*.05,GD)));
    } else {
      dust(W*.94,H*.14,H*.72,W*.12,60);
      tt('ek','Evlilik törenimize davetlisiniz',W*.50,H*.17,W*.7,Math.round(W*.027),GD,'center');
      tt('baslik',nm.split('&')[0].trim(),W*.48,H*.31,W*.8,Math.round(W*.16),GL,'center',{font:SC,weight:400});
      tt('ek','&',W*.50,H*.43,W*.2,Math.round(W*.09),GD,'center',{font:SC,weight:400});
      tt('ek',(nm.split('&')[1]||'').trim(),W*.52,H*.55,W*.8,Math.round(W*.16),GL,'center',{font:SC,weight:400});
      [['14',-.07],['10',0],['23',.07]].forEach(d=>tt('ek',d[0],W*(.5+d[1]),H*.70,W*.07,Math.round(W*.034),GD,'center',{ls:2}));
      [-.035,.035].forEach(dx=>it.push(Rc(W*(.5+dx)-1.5,H*.675,3,H*.05,GD)));
      if(L[0]) tt('kl',L[0],W*.50,H*.775,W*.8,Math.round(W*.03),GD,'center',{k:0,weight:700});
      if(L[1]) tt('kl',L[1],W*.50,H*.82,W*.7,Math.round(W*.028),GD,'center',{k:1});
      tt('slogan',kk,W*.50,H*.92,W*.8,Math.round(W*.032),GL,'center');
    }
    return it;
  }

  const DAVD=['Koyu çiçekli','Zeytin dalı krem','Çiçekli çerçeve krem','Monogram kemer','İş daveti siyah altın','İş daveti beyaz mühür','İş daveti lacivert köşeli','İş daveti siyah mühür','Daktilo gala','Işıklı tel siyah','Yılbaşı lacivert altın'];
  function davd3(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[2];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BG='#F8F5F2', INK='#7B7773';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Cormorant Garamond',weight:600},o||{})));
    const SC='Mrs Saint Delafield';
    const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
    const lens=(cx,cy,len,wid,ang,k)=>{ const a=[],c=[]; for(let i=0;i<=16;i++){ const s=i/16, x=(s-.5)*len*(k>.9?1:.93), h=wid/2*Math.pow(Math.sin(Math.PI*s),.8)*k; a.push([x,h]); c.push([x,-h]); } const q=a.concat(c.reverse()), ca=Math.cos(ang), sa=Math.sin(ang); return q.map(p=>[cx+p[0]*ca-p[1]*sa,cy+p[0]*sa+p[1]*ca]); };
    const leaf=(bx,by,len,wid,ang)=>{ const cx=bx+Math.cos(ang)*len/2, cy=by+Math.sin(ang)*len/2; pp(lens(cx,cy,len,wid,ang,1),INK); pp(lens(cx,cy,len,wid,ang,.78),BG); };
    const branch=(p0,p1,p2,n,sz,flip)=>{ const q=t=>[(1-t)*(1-t)*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0],(1-t)*(1-t)*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]]; const tg=t=>{ const a=q(Math.max(0,t-.01)), b=q(Math.min(1,t+.01)); return Math.atan2(b[1]-a[1],b[0]-a[0]); };
      const L1=[],L2=[]; for(let i=0;i<=20;i++){ const t=i/20, p=q(t), a=tg(t)+Math.PI/2; L1.push([p[0]+Math.cos(a)*2.5,p[1]+Math.sin(a)*2.5]); L2.push([p[0]-Math.cos(a)*2.5,p[1]-Math.sin(a)*2.5]); } pp(L1.concat(L2.reverse()),INK);
      for(let i=1;i<=n;i++){ const t=i/(n+1), p=q(t), a=tg(t), s=(i%2?1:-1)*(flip?-1:1), len=sz*(1.05-.5*Math.abs(t-.45)), wid=len*.36; leaf(p[0],p[1],len,wid,a+s*.75); }
      const e=q(1), a=tg(1); leaf(e[0],e[1],sz*.95,sz*.4,a-.15); };
    it.push(Rc(0,0,W,H,BG));
    const bw=4, x1=W*.133, x2=W*.874, y1=H*.081, y2=H*.918;
    if(side!=='arka'){
      it.push(Rc(x1,y1,W*.36,bw,INK)); it.push(Rc(x1,y1,bw,H*.18,INK));
      it.push(Rc(x2,H*.426,bw,H*.492,INK)); it.push(Rc(W*.661,y2,W*.213+bw,bw,INK));
      branch([W*.56,H*.075],[W*.62,H*.30],[W*.88,H*.43],9,W*.15,false);
      tt('baslik',nm.split('&')[0].trim().toLocaleUpperCase('tr-TR'),W*.107,H*.33,W*.8,150,INK,'left');
      tt('ek','ve',W*.107,H*.455,W*.4,130,INK,'left',{font:SC});
      tt('baslik',(nm.split('&')[1]||'').trim().toLocaleUpperCase('tr-TR'),W*.107,H*.55,W*.8,150,INK,'left');
      tt('ek','DÜĞÜNÜMÜZE DAVETLİSİNİZ',W*.107,H*.655,W*.8,36,INK,'left',{ls:3});
      tt('ek','TARİH',W*.107,H*.72,W*.4,30,INK,'left',{ls:3});
      tt('ek','26 AĞUSTOS 2026',W*.107,H*.75,W*.8,44,INK,'left',{ls:3});
      if(L[0]) tt('kl',L[0].toLocaleUpperCase('tr-TR'),W*.107,H*.805,W*.8,34,INK,'left',{k:0,ls:3});
      if(L[1]) tt('kl',L[1].toLocaleUpperCase('tr-TR'),W*.107,H*.83,W*.8,34,INK,'left',{k:1,ls:3});
      tt('slogan',kk,W*.107,H*.885,W*.5,40,INK,'left',{ls:1});
    } else {
      
      it.push(Rc(x2,y1,bw,H*.492,INK)); it.push(Rc(W*.661,y1,W*.213+bw,bw,INK));
      branch([W*.04,H*.96],[W*.2,H*.84],[W*.45,H*.80],8,W*.14,true);
      tt('ek','PROGRAM',W*.107,H*.16,W*.7,40,INK,'left',{ls:5});
      tt('ek','AYŞE & KEREM',W*.107,H*.24,W*.8,84,INK,'left');
      [['17:00','Nikah töreni'],['19:00','Akşam yemeği'],['21:00','Eğlence ve pasta']].forEach((r,i)=>{ const y=H*(.36+i*.08); tt('ek',r[0],W*.107,y,W*.2,48,INK,'left',{ls:2}); tt('ek',r[1].toLocaleUpperCase('tr-TR'),W*.30,y,W*.55,34,INK,'left',{ls:3}); });
      if(L[0]) tt('kl',L[0].toLocaleUpperCase('tr-TR'),W*.107,H*.62,W*.8,36,INK,'left',{k:0,ls:3});
      if(L[1]) tt('kl',L[1].toLocaleUpperCase('tr-TR'),W*.107,H*.65,W*.8,30,INK,'left',{k:1,ls:3});
      if(L[2]) tt('kl',L[2].toLocaleUpperCase('tr-TR'),W*.107,H*.68,W*.8,30,INK,'left',{k:2,ls:3});
    }
    return it;
  }
  function davd4(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[3];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BG='#F3EDE5', INK='#333333', BR='#8A6A4E', LB='#B9A58E';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat',weight:500},o||{})));
    const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
    const lens=(cx,cy,len,wid,ang,k)=>{ const a=[],c=[]; for(let i=0;i<=14;i++){ const s=i/14, x=(s-.5)*len*(k>.9?1:.93), h=wid/2*Math.pow(Math.sin(Math.PI*s),.8)*k; a.push([x,h]); c.push([x,-h]); } const q=a.concat(c.reverse()), ca=Math.cos(ang), sa=Math.sin(ang); return q.map(p=>[cx+p[0]*ca-p[1]*sa,cy+p[0]*sa+p[1]*ca]); };
    const petal=(bx,by,len,wid,ang,col)=>{ const cx=bx+Math.cos(ang)*len/2, cy=by+Math.sin(ang)*len/2; pp(lens(cx,cy,len,wid,ang,1),col); pp(lens(cx,cy,len,wid,ang,.78),BG); };
    const flower=(cx,cy,R,n,a0,col)=>{ for(let i=0;i<n;i++) petal(cx,cy,R,R*.62,a0+i*2*Math.PI/n,col); it.push(Ci(cx,cy,R*.34,col)); it.push(Ci(cx,cy,R*.2,BG)); };
    const stem=(p0,p1,p2,col)=>{ const q=t=>[(1-t)*(1-t)*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0],(1-t)*(1-t)*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]]; const A=[],B=[]; for(let i=0;i<=16;i++){ const t=i/16, p=q(t), a=q(Math.min(1,t+.02)), b=q(Math.max(0,t-.02)), ang=Math.atan2(a[1]-b[1],a[0]-b[0])+Math.PI/2; A.push([p[0]+Math.cos(ang)*2,p[1]+Math.sin(ang)*2]); B.push([p[0]-Math.cos(ang)*2,p[1]-Math.sin(ang)*2]); } pp(A.concat(B.reverse()),col); const e=q(1); it.push(Ci(e[0],e[1],14,col)); };
    const corner=(fx,fy)=>{ const X=x=>(fx?1-x:x)*W, Y=y=>(fy?1-y:y)*H, s=fx?-1:1;
      stem([X(.2),Y(.10)],[X(.31),Y(.13)],[X(.44),Y(.065)],BR); stem([X(.13),Y(.15)],[X(.10),Y(.21)],[X(.15),Y(.27)],BR); stem([X(.19),Y(.15)],[X(.26),Y(.21)],[X(.21),Y(.265)],BR);
      flower(X(.14),Y(.08),W*.1,6,.3,BR); flower(X(.42),Y(.125),W*.05,5,.9,BR); flower(X(.07),Y(.27),W*.045,5,1.5,BR); flower(X(.34),Y(.04),W*.035,5,.2,BR); };
    const orn=(cx,cy,fl_)=>{ [-1,1].forEach(s=>{ flower(cx+s*W*.07,cy,W*.028,5,s>0?.4:2.4,LB); stem([cx+s*W*.045,cy+H*.004],[cx+s*W*.02,cy+H*.012],[cx+s*W*.005,cy+H*.004],LB); }); };
    it.push(Rc(0,0,W,H,BG));
    const lw=3, o=W*.013;
    const frame=(a)=>{ it.push(Rc(W*.457,H*.033+a,W*.483-a,lw,LB)); it.push(Rc(W*.94-a,H*.033+a,lw,H*.16,LB)); it.push(Rc(W*.045+a,H*.29,lw,H*.67-a,LB)); it.push(Rc(W*.045+a,H*.955-a,W*.5,lw,LB)); };
    frame(0); frame(o);
    if(side!=='arka'){
      corner(false,false); corner(true,true);
      tt('ek','LÜTFEN DÜĞÜNÜMÜZE',W*.5,H*.305,W*.7,22,BR,'center',{ls:9,weight:500}); tt('ek','KATILIN',W*.5,H*.33,W*.7,22,BR,'center',{ls:9,weight:500});
      orn(W*.5,H*.385);
      tt('baslik',nm.split('&')[0].trim().toLocaleUpperCase('tr-TR'),W*.5,H*.45,W*.8,100,INK,'center',{weight:800,ls:30});
      it.push(Rc(W*.34,H*.52,W*.14,3,INK)); it.push(Rc(W*.52,H*.52,W*.14,3,INK)); tt('ek','&',W*.5,H*.52,W*.1,66,INK,'center',{font:'Playfair Display',weight:700});
      tt('baslik',(nm.split('&')[1]||'').trim().toLocaleUpperCase('tr-TR'),W*.5,H*.595,W*.8,100,INK,'center',{weight:800,ls:30});
      orn(W*.5,H*.68);
      tt('ek','21 HAZİRAN 2026',W*.5,H*.74,W*.7,28,INK,'center',{ls:8,weight:800});
      if(L[0]) tt('kl',L[0].toLocaleUpperCase('tr-TR'),W*.5,H*.772,W*.7,24,INK,'center',{k:0,ls:7});
      tt('slogan',kk.toLocaleUpperCase('tr-TR'),W*.46,H*.815,W*.6,20,INK,'center',{ls:7});
    } else {
      corner(true,false); corner(false,true);
      tt('ek','PROGRAM',W*.5,H*.26,W*.6,26,BR,'center',{ls:12,weight:600});
      tt('ek',nm.toLocaleUpperCase('tr-TR').replace('&','&'),W*.5,H*.33,W*.8,52,INK,'center',{weight:800,ls:10});
      orn(W*.5,H*.40);
      [['17:00','NİKAH TÖRENİ'],['19:00','AKŞAM YEMEĞİ'],['21:00','EĞLENCE VE PASTA']].forEach((r,i)=>{ const y=H*(.49+i*.07); tt('ek',r[0],W*.44,y,W*.2,34,INK,'right',{weight:800,ls:3}); tt('ek',r[1],W*.47,y,W*.4,26,INK,'left',{ls:6}); });
      if(L[0]) tt('kl',L[0].toLocaleUpperCase('tr-TR'),W*.5,H*.74,W*.7,26,INK,'center',{k:0,ls:7,weight:800});
      if(L[1]) tt('kl',L[1].toLocaleUpperCase('tr-TR'),W*.5,H*.775,W*.7,22,INK,'center',{k:1,ls:6});
      if(L[2]) tt('kl',L[2].toLocaleUpperCase('tr-TR'),W*.5,H*.81,W*.7,22,INK,'center',{k:2,ls:6});
    }
    return it;
  }
  function davd5(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[4];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BG='#FAF8F4', PN='#E6EBE1', INK='#2F3D36', GD='#A57E3A', GY='#7D857F';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat',weight:500},o||{})));
    const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
    const lens=(cx,cy,len,wid,ang,k)=>{ const a=[],c=[]; for(let i=0;i<=14;i++){ const s=i/14, x=(s-.5)*len*(k>.9?1:.93), h=wid/2*Math.pow(Math.sin(Math.PI*s),.8)*k; a.push([x,h]); c.push([x,-h]); } const q=a.concat(c.reverse()), ca=Math.cos(ang), sa=Math.sin(ang); return q.map(p=>[cx+p[0]*ca-p[1]*sa,cy+p[0]*sa+p[1]*ca]); };
    const leaf=(bx,by,len,wid,ang,bgc)=>{ const cx=bx+Math.cos(ang)*len/2, cy=by+Math.sin(ang)*len/2; pp(lens(cx,cy,len,wid,ang,1),INK); pp(lens(cx,cy,len,wid,ang,.74),bgc); };
    const sprig=(x0,y0,x1,y1,n,sz,bgc)=>{ const ang=Math.atan2(y1-y0,x1-x0), len=Math.hypot(x1-x0,y1-y0), nx=-Math.sin(ang), ny=Math.cos(ang); pp([[x0+nx*1.5,y0+ny*1.5],[x1+nx*1.5,y1+ny*1.5],[x1-nx*1.5,y1-ny*1.5],[x0-nx*1.5,y0-ny*1.5]],INK);
      for(let i=1;i<=n;i++){ const t=i/(n+1), px=x0+(x1-x0)*t, py=y0+(y1-y0)*t, s=i%2?1:-1; leaf(px,py,sz*(1.1-.5*t),sz*.3,ang+s*.8,bgc); } leaf(x1,y1,sz*.7,sz*.24,ang,bgc); it.push(Ci(x0+(x1-x0)*.7+nx*sz*.5,y0+(y1-y0)*.7+ny*sz*.5,16,INK)); it.push(Ci(x0+(x1-x0)*.45-nx*sz*.5,y0+(y1-y0)*.45-ny*sz*.5,13,INK)); };
    const arch=(cx,top,w,h,col)=>{ const r=w/2, a=[]; for(let i=0;i<=24;i++){ const t=Math.PI*(1-i/24); a.push([cx+Math.cos(t)*r,top+r-Math.sin(t)*r]); } a.push([cx+r,top+h]); a.push([cx-r,top+h]); pp(a,col); };
    it.push(Rc(0,0,W,H,BG));
    it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-W*.09,h:H-H*.065,color:GD,lw:3}));
    it.push(mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W-W*.12,h:H-H*.09,color:GD,lw:1.5}));
    const [a1,a2]=(nm.split('&').concat(['','']));
    const n1=a1.trim(), n2=(a2||'').trim();
    if(side!=='arka'){
      arch(W*.5,H*.085,W*.44,H*.30,PN);
      tt('ek',(n1[0]||'E').toLocaleUpperCase('tr-TR'),W*.425,H*.20,W*.2,170,INK,'center',{font:'Playfair Display',weight:700});
      tt('ek',(n2[0]||'M').toLocaleUpperCase('tr-TR'),W*.585,H*.315,W*.2,170,INK,'center',{font:'Playfair Display',weight:700});
      sprig(W*.46,H*.335,W*.535,H*.205,4,W*.05,PN);
      tt('ek','DÜĞÜNÜMÜZE',W*.5,H*.44,W*.7,24,INK,'center',{ls:9,weight:500});
      tt('ek','DAVETLİSİNİZ',W*.5,H*.466,W*.7,24,INK,'center',{ls:9,weight:500});
      tt('baslik',n1,W*.34,H*.57,W*.4,120,INK,'center',{font:'Dancing Script',weight:700});
      tt('ek','ile',W*.5,H*.585,W*.1,40,GD,'center',{font:'Dancing Script',weight:700});
      tt('baslik',n2,W*.66,H*.57,W*.4,120,INK,'center',{font:'Dancing Script',weight:700});
      it.push(Rc(W*.36,H*.655,W*.28,2,GD)); it.push(mk({t:'shape',kind:'diamond',x:W*.5,y:H*.655+1,w:16,h:16,color:GD,alpha:1}));
      tt('ek','12 EKİM 2026',W*.5,H*.71,W*.7,32,GD,'center',{ls:10,weight:800});
      if(L[0]) tt('kl',L[0],W*.5,H*.765,W*.7,28,GY,'center',{k:0,ls:3});
      if(L[1]) tt('kl',L[1],W*.5,H*.795,W*.7,28,GY,'center',{k:1,ls:3});
      tt('slogan',kk,W*.5,H*.87,W*.7,24,INK,'center',{ls:6});
    } else {
      sprig(W*.49,H*.14,W*.36,H*.115,4,W*.05,BG); sprig(W*.51,H*.14,W*.64,H*.115,4,W*.05,BG); it.push(Ci(W*.5,H*.14,16,INK));
      tt('ek','PROGRAM',W*.5,H*.25,W*.6,28,GD,'center',{ls:12,weight:800});
      tt('baslik',n1+' ile '+n2,W*.5,H*.33,W*.8,90,INK,'center',{font:'Dancing Script',weight:700});
      it.push(Rc(W*.36,H*.395,W*.28,2,GD)); it.push(mk({t:'shape',kind:'diamond',x:W*.5,y:H*.395+1,w:16,h:16,color:GD,alpha:1}));
      [['17:00','Nikah töreni'],['19:00','Akşam yemeği'],['21:00','Eğlence ve pasta']].forEach((r,i)=>{ const y=H*(.48+i*.08); tt('ek',r[0],W*.44,y,W*.2,36,GD,'right',{weight:800,ls:3}); tt('ek',r[1],W*.47,y,W*.4,30,INK,'left',{ls:2}); });
      if(L[0]) tt('kl',L[0],W*.5,H*.76,W*.7,32,INK,'center',{k:0,weight:700,ls:3});
      if(L[1]) tt('kl',L[1],W*.5,H*.795,W*.7,28,GY,'center',{k:1,ls:3});
      if(L[2]) tt('kl',L[2],W*.5,H*.83,W*.7,28,GY,'center',{k:2,ls:3});
    }
    return it;
  }
  function davd6(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[5];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), kk=g('slogan'), fm=g('firma');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BG='#2A2A2F', FT='#35343B', GD='#D4A24C', GL='#F0CF8A';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat',weight:500},o||{})));
    const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
    const lens=(cx,cy,len,wid,ang,k)=>{ const a=[],c=[]; for(let i=0;i<=12;i++){ const s=i/12, x=(s-.5)*len*(k>.9?1:.93), h=wid/2*Math.pow(Math.sin(Math.PI*s),.8)*k; a.push([x,h]); c.push([x,-h]); } const q=a.concat(c.reverse()), ca=Math.cos(ang), sa=Math.sin(ang); return q.map(p=>[cx+p[0]*ca-p[1]*sa,cy+p[0]*sa+p[1]*ca]); };
    const petal=(cx,cy,r0,len,wid,ang,col,bgc)=>{ const mx=cx+Math.cos(ang)*(r0+len/2), my=cy+Math.sin(ang)*(r0+len/2); pp(lens(mx,my,len,wid,ang,1),col); pp(lens(mx,my,len,wid,ang,.7),bgc); };
    const mandala=(cx,cy,R,col,bgc,fine)=>{ const n=fine?18:16; for(let i=0;i<n;i++) petal(cx,cy,R*.5,R*.5,R*.26,i*2*Math.PI/n,col,bgc); for(let i=0;i<n;i++) petal(cx,cy,R*.22,R*.36,R*.2,(i+.5)*2*Math.PI/n,col,bgc); it.push(Ci(cx,cy,R*.5,col)); it.push(Ci(cx,cy,R*.4,bgc)); it.push(Ci(cx,cy,R*.22,col)); it.push(Ci(cx,cy,R*.12,bgc)); for(let i=0;i<n;i++){ const a=i*2*Math.PI/n; it.push(Ci(cx+Math.cos(a)*R*1.04,cy+Math.sin(a)*R*1.04,Math.max(5,R*.05),col)); } };
    it.push(Rc(0,0,W,H,BG));
    if(side!=='arka'){
      mandala(W*.5,H*.07,W*.36,FT,BG,true); mandala(W*.5,H*.93,W*.36,FT,BG,true);
      it.push(Rc(W*.1,H*.30,W*.8,2,GD)); it.push(Rc(W*.1,H*.70,W*.8,2,GD));
      mandala(W*.5,H*.42,W*.09,GD,BG,false);
      tt('ek','DAVET',W*.5,H*.525,W*.5,24,GD,'center',{ls:12,weight:600});
      tt('baslik',nm.toLocaleUpperCase('tr-TR'),W*.5,H*.585,W*.8,58,GL,'center',{font:'Cormorant Garamond',weight:600,ls:4});
      it.push(Rc(W*.45,H*.64,W*.1,2,GD));
      if(L[1]) tt('kl',L[1].toLocaleUpperCase('tr-TR'),W*.5,H*.745,W*.7,28,GD,'center',{k:1,ls:5,weight:700});
      if(L[0]) tt('kl',L[0].toLocaleUpperCase('tr-TR'),W*.5,H*.78,W*.7,24,GL,'center',{k:0,ls:5});
      tt('slogan',kk,W*.5,H*.855,W*.62,26,GD,'center');
    } else {
      mandala(W*.5,H*.07,W*.36,FT,BG,true); mandala(W*.5,H*.93,W*.36,FT,BG,true);
      it.push(mk({t:'logo',x:W*.5,y:H*.2,w:220}));
      tt('firma',fm.toLocaleUpperCase('tr-TR'),W*.5,H*.29,W*.7,28,GL,'center',{ls:8,weight:600});
      it.push(Rc(W*.1,H*.335,W*.8,2,GD));
      tt('ek','PROGRAM',W*.5,H*.40,W*.6,26,GD,'center',{ls:12,weight:600});
      [['19:30','Karşılama'],['20:00','Akşam yemeği'],['22:00','Teşekkür konuşması']].forEach((r,i)=>{ const y=H*(.48+i*.075); tt('ek',r[0],W*.42,y,W*.2,34,GD,'right',{weight:800,ls:3}); tt('ek',r[1],W*.45,y,W*.45,30,GL,'left',{ls:2}); });
      it.push(Rc(W*.1,H*.70,W*.8,2,GD));
      if(L[0]) tt('kl',L[0].toLocaleUpperCase('tr-TR'),W*.5,H*.77,W*.8,30,GL,'center',{k:0,ls:5,weight:700});
      if(L[2]) tt('kl',L[2].toLocaleUpperCase('tr-TR'),W*.5,H*.815,W*.8,26,GD,'center',{k:2,ls:4});
    }
    return it;
  }
  function davd7(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[6];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), sb=g('alt'), fm=g('firma');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const NV='#232A36', LN='#55627A', WH='#FFFFFF', GR='#C9CBC8', DK='#262C38';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat',weight:500},o||{})));
    const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
    const lens=(cx,cy,len,wid,ang,k)=>{ const a=[],c=[]; for(let i=0;i<=12;i++){ const s=i/12, x=(s-.5)*len*(k>.9?1:.95), h=wid/2*Math.pow(Math.sin(Math.PI*s),.8)*k; a.push([x,h]); c.push([x,-h]); } const q=a.concat(c.reverse()), ca=Math.cos(ang), sa=Math.sin(ang); return q.map(p=>[cx+p[0]*ca-p[1]*sa,cy+p[0]*sa+p[1]*ca]); };
    const petal=(cx,cy,r0,len,wid,ang,col,bgc)=>{ const mx=cx+Math.cos(ang)*(r0+len/2), my=cy+Math.sin(ang)*(r0+len/2); pp(lens(mx,my,len,wid,ang,1),col); pp(lens(mx,my,len,wid,ang,.95),bgc); };
    const line=(cx,cy,R,n,col,bgc)=>{ for(let i=0;i<n;i++) petal(cx,cy,R*.1,R*.9,R*.38,i*2*Math.PI/n,col,bgc); for(let i=0;i<n;i++) petal(cx,cy,R*.1,R*.62,R*.26,(i+.5)*2*Math.PI/n,col,bgc); it.push(mk({t:'shape',kind:'ring',x:cx,y:cy,w:R*2.1,h:R*2.1,color:col,lw:2,alpha:1})); it.push(mk({t:'shape',kind:'ring',x:cx,y:cy,w:R*1.5,h:R*1.5,color:col,lw:2,alpha:1})); };
    if(side!=='arka'){
      it.push(Rc(0,0,W,H,WH));
      const cx=W*.5, cy=H*.37, R=W*.27;
      for(let i=0;i<40;i++){ const a=i*2*Math.PI/40; it.push(Ci(cx+Math.cos(a)*R,cy+Math.sin(a)*R,W*.03,'#D9DBD8')); }
      it.push(mk({t:'shape',kind:'ring',x:cx,y:cy,w:R*1.76,h:R*1.76,color:'#D9DBD8',lw:3,alpha:1}));
      it.push(Ci(cx,cy,R*1.6,DK)); it.push(Ci(cx,cy,R*1.52,WH)); it.push(Ci(cx,cy,R*1.44,GR));
      tt('ek','ÖZEL DAVET',cx,cy-R*.42,R*1.2,22,DK,'center',{ls:8,weight:800});
      tt('ek','2026',cx,cy+R*.0,R*1.4,130,WH,'center',{font:'Playfair Display',weight:700});
      tt('ek','yılsonu buluşması',cx,cy+R*.42,R*1.2,26,DK,'center',{font:'Playfair Display',weight:400});
      it.push(Rc(W*.36,H*.715,W*.28,2,GR)); it.push(Rc(W*.36,H*.86,W*.28,2,GR));
      tt('firma',fm.toLocaleUpperCase('tr-TR'),W*.5,H*.79,W*.8,40,DK,'center',{font:'Playfair Display',weight:700,ls:6});
    } else {
      it.push(Rc(0,0,W,H,NV));
      line(W*.5,H*.0,W*.34,12,LN,NV); line(W*.5,H*1.0,W*.52,14,LN,NV);
      tt('ek','SİZİ DAVET EDİYORUZ',W*.5,H*.285,W*.8,22,WH,'center',{ls:8,weight:700});
      tt('baslik',nm,W*.5,H*.35,W*.9,110,'#E8EAEE','center',{font:'Dancing Script',weight:700});
      tt('alt',sb.toLocaleUpperCase('tr-TR'),W*.5,H*.415,W*.8,20,WH,'center',{ls:7,weight:700});
      it.push(Rc(W*.22,H*.465,W*.56,2,'#C8CDD6')); it.push(Rc(W*.22,H*.53,W*.56,2,'#C8CDD6'));
      tt('firma',fm.toLocaleUpperCase('tr-TR'),W*.5,H*.4975,W*.7,34,'#E8EAEE','center',{font:'Playfair Display',weight:700,ls:6});
      if(L[0]) tt('kl',L[0],W*.5,H*.585,W*.8,26,WH,'center',{k:0,weight:700});
      if(L[1]) tt('kl',L[1],W*.5,H*.625,W*.8,24,WH,'center',{k:1});
      if(L[2]) tt('kl',L[2],W*.5,H*.66,W*.8,22,'#C8CDD6','center',{k:2});
    }
    return it;
  }
  function davd8(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[7];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), sb=g('alt'), fm=g('firma'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const NV='#242B3A', GD='#E0B070', CR='#F2E6D0', WH='#FFFFFF', TX='#3A4150';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat',weight:500},o||{})));
    const para=(text,x,top,w,sz,col,o)=>{ const n=Math.max(1,wrap(scratch,text,w,sz,(o&&o.weight)||500,0,'Montserrat').length); const h=n*sz*1.45; it.push(T('ek',text,x+w/2,top+h/2,sz,col,Object.assign({align:'left',w,weight:500,font:'Montserrat'},o||{}))); return h; };
    const brackets=()=>{ const m=W*.04, l=W*.1, t=14; [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]].forEach(c=>{ const x=c[0], y=c[1], sx=c[2], sy=c[3]; it.push(Rc(sx>0?x:x-l,sy>0?y:y-t,l,t,GD)); it.push(Rc(sx>0?x:x-t,sy>0?y:y-l,t,l,GD)); }); };
    const box=(cx,cy,w,h,col)=>{ it.push(mk({t:'shape',kind:'frame',x:cx,y:cy,w,h,color:col,lw:5})); it.push(Rc(cx-w/2+22,cy-h/2,4,h,col)); it.push(Rc(cx+w/2-26,cy-h/2,4,h,col)); };
    if(side!=='arka'){
      it.push(Rc(0,0,W,H,NV)); brackets();
      box(W*.5,H*.34,W*.74,H*.165,GD);
      tt('firma',fm.toLocaleUpperCase('tr-TR'),W*.5,H*.325,W*.62,70,GD,'center',{ls:8,weight:500});
      tt('slogan',kk.toLocaleUpperCase('tr-TR'),W*.5,H*.375,W*.6,26,GD,'center',{ls:12,weight:700});
      it.push(Rc(W*.45,H*.505,W*.1,3,GD));
      tt('ek','DAVET',W*.5,H*.55,W*.5,24,GD,'center',{ls:12,weight:700});
      tt('baslik',nm.toLocaleUpperCase('tr-TR'),W*.5,H*.62,W*.72,44,CR,'center',{ls:5,weight:600});
      tt('alt',sb,W*.5,H*.71,W*.7,28,CR,'center',{ls:2});
      if(L[3]) tt('kl',L[3].toLocaleUpperCase('tr-TR'),W*.5,H*.915,W*.7,22,GD,'center',{k:3,ls:6,weight:600});
    } else {
      it.push(Rc(0,0,W,H,WH)); brackets();
      it.push(Rc(W*.28,H*.09,W*.44,H*.1,NV)); it.push(mk({t:'shape',kind:'frame',x:W*.5,y:H*.14,w:W*.42,h:H*.088,color:GD,lw:3}));
      tt('firma',fm.toLocaleUpperCase('tr-TR'),W*.5,H*.133,W*.4,38,GD,'center',{ls:6,weight:500});
      tt('slogan',kk.toLocaleUpperCase('tr-TR'),W*.5,H*.166,W*.4,14,GD,'center',{ls:8,weight:700});
      tt('ek','Değerli Konuğumuz,',W*.19,H*.27,W*.62,30,NV,'left',{weight:800});
      para('Şirketimizin düzenleyeceği toplantı ve akşam yemeğinde sizi de aramızda görmekten memnuniyet duyarız. Katılımınız bizim için büyük bir onur olacaktır.',W*.19,H*.30,W*.62,24,TX);
      [['YER',L[0]],['TARİH',L[1]],['SAAT',L[2]]].forEach((r,i)=>{ const y=H*(.5+i*.065); tt('ek',r[0],W*.19,y,W*.2,20,GD,'left',{ls:6,weight:800}); if(r[1]) tt('kl',r[1],W*.36,y,W*.45,28,NV,'left',{k:i,weight:600}); it.push(Rc(W*.19,y+H*.027,W*.62,2,'#E4E4E8')); });
      tt('ek','Saygılarımızla',W*.81,H*.73,W*.3,24,TX,'right',{weight:500}); it.push(Rc(W*.57,H*.775,W*.24,3,NV));
      tt('ek',fm,W*.81,H*.80,W*.4,22,NV,'right',{weight:700});
      if(L[3]) tt('kl',L[3],W*.19,H*.905,W*.5,20,TX,'left',{k:3});
    }
    return it;
  }
  function davd9(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[8];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), sb=g('alt'), fm=g('firma'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BK='#161617', GD='#D6A83E', GH='#F2D27A', CR='#E9E1CF', MT='#B7B0A0';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat',weight:500},o||{})));
    const para=(text,x,top,w,sz,col,o)=>{ const n=Math.max(1,wrap(scratch,text,w,sz,(o&&o.weight)||500,0,'Montserrat').length); const h=n*sz*1.5; it.push(T('ek',text,x+w/2,top+h/2,sz,col,Object.assign({align:'left',w,weight:500,font:'Montserrat'},o||{}))); return h; };
    it.push(Rc(0,0,W,H,BK));
    it.push(Rc(0,0,W,H,'#FFFFFF',{alpha:.02}));
    if(side!=='arka'){
      const cx=W*.5, cy=H*.27, R=W*.15;
      for(let i=0;i<16;i++){ const a=i*2*Math.PI/16; it.push(Ci(cx+Math.cos(a)*R*.88,cy+Math.sin(a)*R*.88,R*.5,GD)); }
      it.push(Ci(cx,cy,R*1.85,GD)); it.push(Ci(cx,cy,R*1.55,GH)); it.push(Ci(cx,cy,R*1.45,GD));
      it.push(mk({t:'logo',x:cx,y:cy,w:R*1.1}));
      tt('ek','ÖZEL DAVET',W*.5,H*.50,W*.6,24,GD,'center',{ls:12,weight:700});
      tt('baslik',nm,W*.5,H*.585,W*.8,62,CR,'center',{ls:3,weight:600});
      it.push(Rc(W*.44,H*.67,W*.12,3,GD));
      tt('alt',sb,W*.5,H*.715,W*.7,28,MT,'center',{ls:1});
      if(L[1]) tt('kl',L[1].toLocaleUpperCase('tr-TR')+(L[2]?'  ·  '+L[2]:''),W*.5,H*.79,W*.8,26,GD,'center',{k:1,ls:5,weight:700});
      if(L[0]) tt('kl',L[0].toLocaleUpperCase('tr-TR'),W*.5,H*.83,W*.8,22,CR,'center',{k:0,ls:5});
      tt('firma',fm.toLocaleUpperCase('tr-TR'),W*.5,H*.92,W*.7,24,GD,'center',{ls:10,weight:700});
    } else {
      it.push(mk({t:'logo',x:W*.15,y:H*.095,w:170}));
      tt('firma',fm,W*.27,H*.075,W*.6,26,GD,'left',{weight:800});
      tt('slogan',kk,W*.27,H*.105,W*.6,18,MT,'left');
      tt('kl',L[1]||'',W*.27,H*.23,W*.4,24,CR,'left',{k:1});
      tt('ek','Sayın Konuğumuz,',W*.27,H*.285,W*.6,26,CR,'left',{weight:700});
      para('Şirketimizin düzenleyeceği özel toplantı ve akşam yemeğinde sizi de aramızda görmekten onur duyarız. Katılımınız bizim için çok değerlidir.',W*.27,H*.31,W*.62,24,CR);
      [['YER',L[0]],['SAAT',L[2]]].forEach((r,i)=>{ const y=H*(.52+i*.055); tt('ek',r[0],W*.27,y,W*.2,18,GD,'left',{ls:6,weight:800}); if(r[1]) tt('kl',r[1],W*.40,y,W*.5,26,CR,'left',{k:i?2:0,weight:600}); });
      tt('ek','Saygılarımızla,',W*.27,H*.66,W*.5,24,CR,'left',{weight:500});
      tt('ek',fm,W*.27,H*.70,W*.5,26,GD,'left',{weight:800});
      [['TEL',L[3]],['MAİL',L[4]],['WEB',L[5]]].forEach((r,i)=>{ const y=H*(.82+i*.034); tt('ek',r[0],W*.10,y,W*.14,16,GD,'left',{ls:4,weight:800}); if(r[1]) tt('kl',r[1],W*.20,y,W*.6,20,CR,'left',{k:i+3}); });
    }
    return it;
  }
  function davd10(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[9];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), sb=g('alt'), fm=g('firma'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const CH='#3E3E40', CR='#EADBC3', MT='#B9AE9C', GD='#D9B97A';
    const CP='Courier Prime';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:CP,weight:400},o||{})));
    const dots=(x0,y0,n,m,sp)=>{ for(let i=0;i<n;i++) for(let j=0;j<m;j++) it.push(Ci(x0+j*sp,y0+i*sp,5,CR,{alpha:.7})); };
    it.push(Rc(0,0,W,H,CH));
    if(side!=='arka'){
      dots(W*.1,H*.06,6,6,22); dots(W*.78,H*.90,6,6,22);
      it.push(Rc(W*.12,H*.235,4,H*.1,GD));
      tt('baslik',nm,W*.15,H*.27,W*.72,64,CR,'left',{weight:700});
      tt('alt',sb,W*.15,H*.37,W*.72,28,MT,'left');
      const rows=[['TARİH',L[1]],['SAAT',L[2]],['YER',L[0]]];
      rows.forEach((r,i)=>{ const y=H*(.5+i*.065); tt('ek',r[0],W*.12,y,W*.2,22,GD,'left',{weight:700}); if(r[1]) tt('kl',r[1],W*.30,y,W*.6,28,CR,'left',{k:i===0?1:i===1?2:0}); });
      tt('ek','Katılımınız bizi onurlandıracaktır.',W*.12,H*.72,W*.8,24,MT,'left');
      tt('ek',kk.split(' ')[0].toLowerCase(),W*.12,H*.82,W*.5,66,CR,'left',{font:'Dancing Script',weight:700});
      tt('slogan',kk,W*.12,H*.885,W*.6,30,CR,'left',{weight:700});
      tt('ek','Genel Müdür',W*.12,H*.915,W*.6,22,MT,'left',{weight:700});
    } else {
      dots(W*.1,H*.06,6,6,22); dots(W*.78,H*.90,6,6,22);
      tt('firma',fm.toLowerCase(),W*.5,H*.42,W*.8,72,CR,'center',{weight:700});
      if(L[3]) tt('kl',L[3],W*.5,H*.48,W*.8,26,MT,'center',{k:3});
      it.push(Rc(W*.46,H*.54,W*.08,3,GD));
      tt('ek','CEVAP İÇİN',W*.5,H*.6,W*.6,20,GD,'center',{weight:700});
      if(L[4]) tt('kl',L[4],W*.5,H*.64,W*.8,28,CR,'center',{k:4});
    }
    return it;
  }
  function davd11(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[10];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BK='#0C0C0E', TN='#C79F6E', WH='#F4F1EC', CP='#D9915A', GL='#FFE3B8';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Playfair Display',weight:400},o||{})));
    const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
    const cr=(P,n)=>{ const out=[]; const p=[P[0]].concat(P,[P[P.length-1]]); for(let i=1;i<p.length-2;i++){ for(let k=0;k<n;k++){ const t=k/n,t2=t*t,t3=t2*t; out.push([0,1].map(d=>.5*((2*p[i][d])+(-p[i-1][d]+p[i+1][d])*t+(2*p[i-1][d]-5*p[i][d]+4*p[i+1][d]-p[i+2][d])*t2+(-p[i-1][d]+3*p[i][d]-3*p[i+1][d]+p[i+2][d])*t3))); } } out.push(P[P.length-1]); return out; };
    const wire=(P,bulbs)=>{ const Q=cr(P.map(q=>[q[0]*W,q[1]*H]),10), A=[],B=[]; Q.forEach((p,i)=>{ const a=Q[Math.min(Q.length-1,i+1)], b=Q[Math.max(0,i-1)], ang=Math.atan2(a[1]-b[1],a[0]-b[0])+Math.PI/2; A.push([p[0]+Math.cos(ang)*1.6,p[1]+Math.sin(ang)*1.6]); B.push([p[0]-Math.cos(ang)*1.6,p[1]-Math.sin(ang)*1.6]); }); pp(A.concat(B.reverse()),CP);
      bulbs.forEach(b=>{ const x=b[0]*W, y=b[1]*H, s=b[2]; it.push(Ci(x,y,s*12,GL,{alpha:.10})); it.push(Ci(x,y,s*7,GL,{alpha:.2})); it.push(Ci(x,y,s*3,'#FFF6E6',{alpha:1}));
        if(b[3]){ const L1=s*16, w=3; pp([[x-L1,y],[x,y-w],[x+L1,y],[x,y+w]],GL,{alpha:.8}); pp([[x,y-L1*.9],[x+w,y],[x,y+L1*.9],[x-w,y]],GL,{alpha:.8}); } }); };
    it.push(Rc(0,0,W,H,BK));
    [[.05,.05],[.95,.95]].forEach(c=>[1.3,1.05,.8,.55,.3].forEach(k=>it.push(Ci(W*c[0],H*c[1],W*k,'#2A2B2F',{alpha:.09}))));
    if(side!=='arka'){
      wire([[.58,0],[.50,.05],[.47,.10],[.45,.15],[.42,.19],[.33,.16],[.22,.13],[.10,.15],[0,.19]],[[.44,.17,6,true],[.33,.155,5,false],[.22,.135,5,false],[.53,.075,5,false]]);
      wire([[.50,1],[.57,.965],[.65,.935],[.78,.93],[.88,.93],[.93,.88],[.96,.82],[1,.74]],[[.55,.97,6,true],[.74,.93,5,false],[.89,.93,5,false],[.94,.86,5,false]]);
      tt('ek','12   06   26',W*.5,H*.265,W*.7,86,TN,'center',{ls:6});
      tt('ek','DÜĞÜNÜMÜZE',W*.5,H*.322,W*.7,26,WH,'center',{ls:14});
      tt('ek','DAVETLİSİNİZ',W*.5,H*.348,W*.7,26,WH,'center',{ls:14});
      const a=nm.split('&'), n1=a[0].trim(), n2=(a[1]||'').trim();
      tt('baslik',n1,W*.40,H*.48,W*.4,78,TN,'right',{ls:3});
      tt('ek','&',W*.5,H*.485,W*.12,110,WH,'center');
      it.push(Rc(W*.445,H*.455,2,H*.08,TN)); it.push(Rc(W*.555,H*.47,2,H*.08,TN));
      tt('baslik',n2,W*.60,H*.48,W*.4,78,TN,'left',{ls:3});
      if(L[0]) tt('kl',L[0],W*.5,H*.655,W*.8,38,WH,'center',{k:0});
      if(L[1]) tt('kl',L[1],W*.5,H*.695,W*.7,30,WH,'center',{k:1});
      if(L[2]) tt('kl',L[2],W*.5,H*.73,W*.7,30,WH,'center',{k:2});
    } else {
      wire([[.30,0],[.35,.05],[.45,.07],[.6,.06],[.72,.08],[.82,.07],[.9,.04],[1,.02]],[[.45,.07,6,true],[.6,.06,5,false],[.82,.07,5,false]]);
      tt('ek','PROGRAM',W*.5,H*.20,W*.6,28,TN,'center',{ls:14});
      tt('ek',nm,W*.5,H*.27,W*.8,64,WH,'center');
      [['17:00','Nikah töreni'],['19:00','Akşam yemeği'],['21:00','Eğlence ve pasta']].forEach((r,i)=>{ const y=H*(.42+i*.085); tt('ek',r[0],W*.42,y,W*.2,44,TN,'right',{ls:3}); it.push(Rc(W*.435,y-24,2,48,TN)); tt('ek',r[1],W*.46,y,W*.45,36,WH,'left'); });
      tt('slogan',kk,W*.5,H*.80,W*.7,34,TN,'center',{ls:2});
    }
    return it;
  }
  function davd12(li,Th,F,fl,side){
    const W=F.w,H=F.h,it=[], SM=DSAMP[11];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), sb=g('alt'), fm=g('firma'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const NV='#0E1420', NV2='#161D2B', GD='#E0B56B', GL='#F3D9A4', WH='#F2EFE9', MT='#9AA3B5';
    const MS='Montserrat';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:MS,weight:500},o||{})));
    const pp=(pts,col,o)=>it.push(Po(W/2,H/2,W,H,pts.map(q=>[q[0]/W,q[1]/H]),col,o));
    const ln=(x1,y1,x2,y2,w,col,o)=>{ const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2, dx=Math.cos(a)*w/2, dy=Math.sin(a)*w/2; pp([[x1+dx,y1+dy],[x2+dx,y2+dy],[x2-dx,y2-dy],[x1-dx,y1-dy]],col,o); };
    const star=(x,y,r,col,o)=>pp([[x,y-r],[x+r*.22,y-r*.22],[x+r,y],[x+r*.22,y+r*.22],[x,y+r],[x-r*.22,y+r*.22],[x-r,y],[x-r*.22,y-r*.22]],col,o);
    const dust=(x0,y0,x1,y1,n,seed)=>{ let s=seed; const r=()=>{ s=(s*9301+49297)%233280; return s/233280; }; for(let i=0;i<n;i++){ const x=x0+(x1-x0)*r(), y=y0+(y1-y0)*r(), d=2+r()*5; it.push(Ci(x,y,d,GD,{alpha:.35+r()*.5})); if(r()>.85){ it.push(Ci(x,y,d*4,GL,{alpha:.12})); } } };
    const ring=(cx,cy,d,col,lw)=>{ it.push(mk({t:'shape',kind:'ring',x:cx,y:cy,w:d,h:d,color:col,lw:lw||3,alpha:1})); };
    const drop=(x,y0,len,kind)=>{ ln(x,y0,x,y0+len,2.5,GD);
      const cy=y0+len;
      if(kind===0){ ring(x,cy+22,44,GD,3); ring(x,cy+22,22,GD,2); }
      else if(kind===1){ star(x,cy+26,30,GD); }
      else if(kind===2){ it.push(Ci(x,cy+20,40,GD,{alpha:1})); it.push(Ci(x-6,cy+14,10,GL,{alpha:.8})); }
      else { pp([[x,cy],[x+22,cy+34],[x,cy+68],[x-22,cy+34]],GD); pp([[x,cy+14],[x+11,cy+34],[x,cy+54],[x-11,cy+34]],NV); } };
    it.push(Rc(0,0,W,H,NV));
    it.push(Po(W/2,H/2,W,H,[[0,0],[1,0],[1,.38],[.0,.8]].map(q=>q),NV2,{alpha:.55}));
    if(side!=='arka'){
      [0,1,2].forEach(i=>ln(0,H*(.06+i*.035),W*(.10+i*.05),0,2.6,GD));
      ln(W*.78,0,W,H*.075,2.6,GD); ln(W*.86,0,W,H*.05,2.2,GD);
      star(W*.82,H*.20,26,GD); star(W*.11,H*.33,20,GD,{alpha:.8});
      ring(W*.035,H*.4,90,GD,3);
      tt('ek','YENİ YIL DAVETİ',W*.5,H*.175,W*.8,30,WH,'center',{weight:800,ls:8});
      tt('baslik','Yeni Yıl',W*.5,H*.245,W*.9,112,GD,'center',{weight:500});
      tt('ek','PARTİSİ',W*.5,H*.31,W*.7,56,WH,'center',{weight:500,ls:12});
      [.30,.37,.44,.51,.58,.66,.73].forEach((x,i)=>drop(W*x,H*.355,[60,120,80,150,60,110,50][i],[0,1,2,3,1,2,0][i]));
      tt('ek','2027',W*.5,H*.595,W*.9,230,GD,'center',{weight:500,ls:6});
      tt('slogan',kk,W*.5,H*.675,W*.8,28,MT,'center',{ls:5});
      tt('ek','31 ARALIK',W*.5,H*.735,W*.8,56,GL,'center',{weight:800});
      tt('kl',L[0]||'',W*.5,H*.80,W*.8,28,WH,'center',{k:0,weight:500});
      tt('kl',L[1]||'',W*.5,H*.835,W*.8,26,MT,'center',{k:1});
      tt('kl',L[2]||'',W*.5,H*.87,W*.8,26,MT,'center',{k:2});
      dust(W*.05,H*.60,W*.95,H*.97,34,11);
    } else {
      ln(W*.78,0,W,H*.075,2.6,GD); ln(0,H,W*.22,H*.93,2.6,GD); ln(0,H*.96,W*.14,H*.915,2.2,GD);
      star(W*.84,H*.2,22,GD); star(W*.14,H*.82,18,GD,{alpha:.8});
      it.push(mk({t:'logo',x:W*.5-90,y:H*.12,w:180}));
      tt('firma',fm.toLocaleUpperCase('tr-TR'),W*.5,H*.31,W*.8,44,WH,'center',{weight:800,ls:6});
      tt('alt',sb,W*.5,H*.36,W*.8,28,MT,'center',{ls:3});
      it.push(Rc(W*.46,H*.41,W*.08,3,GD));
      tt('ek','PROGRAM',W*.5,H*.47,W*.6,26,GD,'center',{weight:800,ls:10});
      [['20:00','Karşılama ve kokteyl'],['21:00','Akşam yemeği'],['23:00','DJ performansı'],['00:00','Yeni yıl geri sayımı']].forEach((r,i)=>{ const y=H*(.53+i*.06); tt('ek',r[0],W*.43,y,W*.2,34,GD,'right',{weight:800}); ln(W*.455,y-20,W*.455,y+20,2.5,GD); tt('ek',r[1],W*.48,y,W*.45,30,WH,'left'); });
      tt('ek','DJ ŞADOW  ★  DJ KAAN',W*.5,H*.82,W*.8,30,GL,'center',{weight:800,ls:3});
      tt('ek','Giriş ücretsiz · Otopark mevcut',W*.5,H*.865,W*.8,24,MT,'center');
      if(L[3]) tt('kl',L[3],W*.5,H*.91,W*.8,24,WH,'center',{k:3});
      dust(W*.05,H*.65,W*.95,H*.97,28,23);
    }
    return it;
  }
  function davdBuild(li,Th,F,fl,side){
    if(li===1) return davd3(li,Th,F,fl,side);
    if(li===2) return davd4(li,Th,F,fl,side);
    if(li===3) return davd5(li,Th,F,fl,side);
    if(li===4) return davd6(li,Th,F,fl,side);
    if(li===5) return davd7(li,Th,F,fl,side);
    if(li===6) return davd8(li,Th,F,fl,side);
    if(li===7) return davd9(li,Th,F,fl,side);
    if(li===8) return davd10(li,Th,F,fl,side);
    if(li===9) return davd11(li,Th,F,fl,side);
    if(li===10) return davd12(li,Th,F,fl,side);
    const W=F.w,H=F.h,it=[], SM=DSAMP[1];
    const g=k=>(fl[k]||'').trim()?fl[k]:SM[k];
    const nm=g('baslik'), kk=g('slogan');
    const L=(g('iletisim')||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const BG='#1B1B1D', LN='#76767A', WH='#FFFFFF';
    const ex=(e,al,w)=>al==='left'?e+w/2:al==='right'?e-w/2:e;
    const tt=(role,text,x,y,w,sz,col,al,o)=>it.push(T(role,text,ex(x,al,w),y,sz,col,Object.assign({align:al,w,font:'Montserrat',weight:500},o||{})));
    const SC='Great Vibes';
    it.push(Rc(0,0,W,H,BG));
    const rose=(cx,cy,R)=>{ for(let i=0;i<9;i++){ const r=R*(1-i*.105), a=i*1.9; it.push(mk({t:'shape',kind:'ring',x:cx+Math.cos(a)*R*.035*i,y:cy+Math.sin(a)*R*.035*i,w:r*2,h:r*2,color:LN,lw:3,alpha:.85-i*.04})); }
      for(let k=0;k<6;k++){ const a=k*Math.PI/3+.4, d=R*.95; it.push(mk({t:'shape',kind:'ring',x:cx+Math.cos(a)*d,y:cy+Math.sin(a)*d,w:R*.9,h:R*.9,color:LN,lw:3,alpha:.5})); } };
    const parts=(names)=>{ const n=names.split('&'); return [(n[0]||'').trim(),(n[1]||'').trim()]; };
    const [a1,a2]=parts(nm);
    if(side!=='arka'){
      rose(W*.12,H*.08,W*.17); rose(W*.97,H*.03,W*.14); rose(W*.97,H*.84,W*.2);
      tt('ek','EVLİLİK TÖRENİMİZE HOŞ GELDİNİZ',W*.5,H*.14,W*.85,30,WH,'center',{ls:2});
      tt('baslik',a1,W*.30,H*.30,W*.7,210,WH,'left',{font:SC,weight:400});
      tt('ek','&',W*.55,H*.45,W*.2,120,WH,'center',{font:SC,weight:400});
      tt('baslik',a2,W*.40,H*.585,W*.7,210,WH,'left',{font:SC,weight:400});
      tt('ek','16 - 08 - 2023',W*.5,H*.76,W*.6,40,WH,'center',{ls:4});
      tt('slogan',kk,W*.5,H*.86,W*.8,30,WH,'center',{ls:1});
    } else {
      rose(W*.03,H*.04,W*.14); rose(W*.92,H*.07,W*.17); rose(W*.05,H*.92,W*.18);
      tt('ek','DÜĞÜN PROGRAMI',W*.5,H*.14,W*.7,34,WH,'center',{ls:5,weight:700});
      tt('ek','Zeynep & Emre',W*.5,H*.23,W*.8,120,WH,'center',{font:SC,weight:400});
      [['17:00','Nikah töreni'],['19:00','Akşam yemeği'],['21:00','Eğlence ve pasta']].forEach((r,i)=>{ const y=H*(.37+i*.095); tt('ek',r[0],W*.30,y,W*.2,44,WH,'right',{weight:700}); it.push(Rc(W*.33-1.5,y-26,3,52,LN)); tt('ek',r[1],W*.36,y,W*.45,36,WH,'left'); });
      if(L[0]) tt('kl',L[0],W*.5,H*.70,W*.8,40,WH,'center',{k:0,weight:700});
      if(L[1]) tt('kl',L[1],W*.5,H*.75,W*.8,32,WH,'center',{k:1});
      if(L[2]) tt('kl',L[2],W*.5,H*.80,W*.8,28,WH,'center',{k:2});
      tt('ek','16 - 08 - 2023',W*.5,H*.89,W*.6,36,WH,'center',{ls:4});
    }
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

  const DBN=pid=>'aipro_td_'+(pid||'x');
  function dbAll(pid){ return new Promise(res=>{ try{ const r=indexedDB.open(DBN(pid),1); r.onupgradeneeded=()=>r.result.createObjectStore('proje',{keyPath:'id'}); r.onsuccess=()=>{ const q=r.result.transaction('proje').objectStore('proje').getAll(); q.onsuccess=()=>res((q.result||[]).sort((a,b)=>b.t-a.t)); q.onerror=()=>res([]); }; r.onerror=()=>res([]); }catch(_){ res([]); } }); }
  function dbDel(pid,id){ return new Promise(res=>{ try{ const r=indexedDB.open(DBN(pid),1); r.onupgradeneeded=()=>r.result.createObjectStore('proje',{keyPath:'id'}); r.onsuccess=()=>{ const t=r.result.transaction('proje','readwrite'); t.objectStore('proje').delete(id); t.oncomplete=()=>res(); t.onerror=()=>res(); }; r.onerror=()=>res(); }catch(_){ res(); } }); }
  window.TasarimStudyo={ liste:dbAll, sil:dbDel, fmtAd:k=>(FORMATS[k]||{}).ad||'', render(root,ctx){
    const P=ctx.P||{}, days=(ctx.days||[]).filter(d=>/Özel|Dini|Resmî/.test(d.tur));
    const S={started:false,fmt:'post',th:0,li:0,flip:false,fld:{baslik:'',alt:'',firma:P.firma_adi||'',iletisim:P.telefon||'',slogan:''},side:'on',other:null,
      items:[],sel:null,bg:{foto:null,dim:.35,renk:null},logo:null,tab:'sablon',fotoMod:'bg',hist:[],ups:[],lib:null,ara:'',ad:'',pid:null,projeler:null,marka:[],bos:false,vlist:null};
    try{ S.marka=JSON.parse(localStorage.getItem('aipro_marka')||'[]')||[]; }catch(_){ S.marka=[]; }
    const F=()=>FORMATS[S.fmt], Th=()=>THEMES[S.th], ThE=()=>Object.assign({},THEMES[S.th],S.bg.foto?{fg:'#FFFFFF'}:{});
    const $=s=>root.querySelector(s);
    const mir=li=>!F().cift&&!F().belge&&MIRROR.includes(li);
    let cv=null,c=null,drag=null,yenile=()=>{}; S.demo=false; window.__tdRedraw=()=>{ clearTimeout(window.__tdT); window.__tdT=setTimeout(()=>{ try{ yenile(); }catch(_){} },80); };

    /* ---- Projelerim: cihazda (IndexedDB) saklanır ---- */
    const DBAD='aipro_td_'+(P.id||'x');
    const DB={ open(){ return new Promise((res,rej)=>{ const r=indexedDB.open(DBAD,1); r.onupgradeneeded=()=>r.result.createObjectStore('proje',{keyPath:'id'}); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); },
      async all(){ try{ const d=await this.open(); return await new Promise(res=>{ const q=d.transaction('proje').objectStore('proje').getAll(); q.onsuccess=()=>res((q.result||[]).sort((a,b)=>b.t-a.t)); q.onerror=()=>res([]); }); }catch(_){ return []; } },
      async put(o){ const d=await this.open(); return new Promise((res,rej)=>{ const t=d.transaction('proje','readwrite'); t.objectStore('proje').put(o); t.oncomplete=()=>res(); t.onerror=()=>rej(t.error); }); },
      async del(id){ const d=await this.open(); return new Promise(res=>{ const t=d.transaction('proje','readwrite'); t.objectStore('proje').delete(id); t.oncomplete=()=>res(); t.onerror=()=>res(); }); } };
    async function indirYap(fm,tas,kes){ const f=F(), sel=S.sel; S.sel=null; const mime=fm==='png'?'image/png':'image/jpeg', ext=fm==='png'?'png':'jpg'; const pm=f.pm||(300/25.4), B=f.bas&&tas?Math.round(tas*pm):0;
      const foto=(items,tur)=>new Promise(res=>{ const src=document.createElement('canvas'); src.width=f.w; src.height=f.h; const sg=src.getContext('2d'); if(tur!=='image/png'){ sg.fillStyle='#FFFFFF'; sg.fillRect(0,0,f.w,f.h); } const keep=S.items; S.items=items; draw(sg,f.w,f.h,1,false); S.items=keep;
        let out=src; if(B){ out=document.createElement('canvas'); out.width=f.w+2*B; out.height=f.h+2*B; const g=out.getContext('2d'); g.imageSmoothingEnabled=false; const W=f.w, H=f.h;
          g.drawImage(src,0,0,1,H,0,B,B,H); g.drawImage(src,W-1,0,1,H,W+B,B,B,H); g.drawImage(src,0,0,W,1,B,0,W,B); g.drawImage(src,0,H-1,W,1,B,H+B,W,B);
          g.drawImage(src,0,0,1,1,0,0,B,B); g.drawImage(src,W-1,0,1,1,W+B,0,B,B); g.drawImage(src,0,H-1,1,1,0,H+B,B,B); g.drawImage(src,W-1,H-1,1,1,W+B,H+B,B,B); g.imageSmoothingEnabled=true; g.drawImage(src,B,B); if(kes){ g.strokeStyle='#FF0000'; g.lineWidth=Math.max(1,Math.round(pm*.15)); g.strokeRect(B,B,W,H); } }
        out.toBlob(res,tur,.95); });
      const indir=(bl,ad)=>{ try{ const tc=document.createElement('canvas'); const r0=Math.min(1,240/Math.max(cv.width,cv.height)); tc.width=Math.max(1,Math.round(cv.width*r0)); tc.height=Math.max(1,Math.round(cv.height*r0)); tc.getContext('2d').drawImage(cv,0,0,tc.width,tc.height); window.indirKayit&&window.indirKayit({ad:(S.ad||'').trim()||ad,tur:F().ad,thumb:tc.toDataURL('image/jpeg',.7)}); }catch(_){} const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download=ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); };
      try{ let list=[], names=[]; if(f.cift){ if(!S.other){ KSIDE=S.side==='on'?'arka':'on'; S.other=build(S.li,ThE(),f,S.fld); KSIDE=S.side; } const on=S.side==='on'?S.items:S.other, ar=S.side==='on'?S.other:S.items; list=[on,ar]; names=f.kart?['kartvizit-on-yuz','kartvizit-arka-yuz']:f.dav?['davetiye-on-yuz','davetiye-arka-yuz']:['brosur-dis-yuz','brosur-ic-yuz']; } else { list=[S.items]; names=['ai-pro-tasarim']; }
        if(fm==='pdf'){ const sf=[]; for(const it of list){ const bl=await foto(it,'image/jpeg'); sf.push({b:new Uint8Array(await bl.arrayBuffer()),w:f.w+2*B,h:f.h+2*B}); } indir(pdfYap(sf,pm,B),(f.cift?names[0].replace(/-(on|dis)-yuz$/,''):'ai-pro-tasarim')+'.pdf'); }
        else for(let i=0;i<list.length;i++){ indir(await foto(list[i],mime),names[i]+'.'+ext); if(i<list.length-1) await new Promise(r=>setTimeout(r,600)); }
      }catch(err){ alert('Dosya hazırlanamadı. Lütfen tekrar dene.'); }
      S.sel=sel; ciz(); }
    function pdfYap(sf,pm,B){ const k=72/25.4/pm; const enc=new TextEncoder(), parts=[]; let pos=0; const off=[]; const push=u=>{ parts.push(u); pos+=u.length; }, txt=t=>push(enc.encode(t)); const n=sf.length;
      txt('%PDF-1.4\n'); off[1]=pos; txt('1 0 obj\n<</Type/Catalog/Pages 2 0 R>>\nendobj\n'); off[2]=pos; txt('2 0 obj\n<</Type/Pages/Count '+n+'/Kids['+sf.map((_,i)=>(3+3*i)+' 0 R').join(' ')+']>>\nendobj\n');
      sf.forEach((q,i)=>{ const pw=(q.w*k).toFixed(2), ph=(q.h*k).toFixed(2), bp=(B*k).toFixed(2), tw=((q.w-2*B)*k+B*k).toFixed(2), th=((q.h-2*B)*k+B*k).toFixed(2), id=3+3*i, cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';
        off[id]=pos; txt(id+' 0 obj\n<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw+' '+ph+']/BleedBox[0 0 '+pw+' '+ph+']/TrimBox['+bp+' '+bp+' '+tw+' '+th+']/Resources<</XObject<</Im0 '+(id+2)+' 0 R>>>>/Contents '+(id+1)+' 0 R>>\nendobj\n');
        off[id+1]=pos; txt((id+1)+' 0 obj\n<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream\nendobj\n');
        off[id+2]=pos; txt((id+2)+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+q.w+'/Height '+q.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+q.b.length+'>>\nstream\n'); push(q.b); txt('\nendstream\nendobj\n'); });
      const total=3+3*n, xr=pos; txt('xref\n0 '+total+'\n0000000000 65535 f \n'); for(let i=1;i<total;i++) txt(String(off[i]).padStart(10,'0')+' 00000 n \n'); txt('trailer\n<</Size '+total+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF'); return new Blob(parts,{type:'application/pdf'}); }
    function imgData(im,max){ const r=Math.min(1,max/Math.max(im.width,im.height)), o=document.createElement('canvas'); o.width=Math.max(1,Math.round(im.width*r)); o.height=Math.max(1,Math.round(im.height*r)); o.getContext('2d').drawImage(im,0,0,o.width,o.height); return /^data:image\/png|\.png(\?|$)/i.test(im.src||'')?o.toDataURL('image/png'):o.toDataURL('image/jpeg',.86); }
    async function kaydet(){
      const sel=S.sel; S.sel=null; const f=F(), tc=document.createElement('canvas'); tc.width=340; tc.height=Math.round(340*f.h/f.w); draw(tc.getContext('2d'),f.w,f.h,340/f.w,false); S.sel=sel;
      const items=S.items.map(i=>{ const o=Object.assign({},i); if(i.t==='image'){ o.img=null; o.src=imgData(i.img,1200); } else if(i.t==='slot'){ o.img=null; if(i.img) o.src=imgData(i.img,1200); } return o; });
      const bg=Object.assign({},S.bg,{foto:null,fsrc:S.bg.foto?imgData(S.bg.foto,1400):null});
      if(!S.pid) S.pid='p'+Date.now(); if(!S.ad) S.ad=(S.fld.baslik||'Adsız tasarım').slice(0,40);
      const rec={id:S.pid,ad:S.ad,fmt:S.fmt,ow:FORMATS.ozel.w,oh:FORMATS.ozel.h,th:S.th,li:S.li,flip:S.flip,fld:S.fld,side:S.side,other:S.other?S.other.filter(i=>i.t!=='image').map(i=>i.t==='slot'?Object.assign({},i,{img:null}):i):null,items,bg,thumb:tc.toDataURL('image/jpeg',.8),t:Date.now()};
      try{ await DB.put(rec); S.projeler=null; const ad=$('#tdAd'); if(ad&&!ad.value) ad.value=S.ad; return true; }catch(_){ alert('Kaydedilemedi: tarayıcı depolamaya izin vermiyor.'); return false; } }
    async function projeAc(rec){
      varSifirla(); S.bos=false; if(rec.fmt==='ozel'&&rec.ow){ FORMATS.ozel.w=rec.ow; FORMATS.ozel.h=rec.oh; } S.fmt=rec.fmt; S.th=rec.th; S.li=rec.li; S.flip=rec.flip; S.fld=Object.assign({slogan:''},rec.fld); S.side=rec.side||'on'; KSIDE=S.side; S.other=rec.other||null; S.pid=rec.id; S.ad=rec.ad; S.bg=Object.assign({foto:null,dim:.35,renk:null},rec.bg); S.bg.foto=rec.bg.fsrc?await loadImg(rec.bg.fsrc):null; delete S.bg.fsrc;
      S.items=[]; for(const i of rec.items){ const o=Object.assign({},i); if(o.t==='image'){ o.img=await loadImg(o.src); delete o.src; if(!o.img) continue; } else if(o.t==='slot'){ o.img=o.src?await loadImg(o.src):null; delete o.src; } S.items.push(o); UID=Math.max(UID,(o.id||0)+1); }
      editor(true); }

    /* ---- başlangıç ekranı ---- */
    function baslangic(){
      S.started=false; root.innerHTML='<div class="tdBas"><h1>Tasarım stüdyosu</h1><p class="muted">Ne tasarlayalım? Boyutu seç, şablonlar hazır gelir.</p><input id="tdAra" type="search" placeholder="Ara: gönderi, hikaye, kartvizit, afiş..." autocomplete="off"><div id="tdHizli"></div><div id="tdSon"></div><div id="tdK"></div></div>';
      const SAMPLE={baslik:'Başlığını yaz',alt:'Alt yazı',firma:P.firma_adi||'Firma adı',iletisim:''};
      const KARTT={davetiye:1,davetiyed:1,kartvizit:1,antetli:1,cv:1,fatura:1,flyer:1,brosur:1,brosura4:1,brosur3:1};
      const onTema=(k,n)=>k==='kartvizit'?CARDTH[0]:k==='brosur'?BROTH[0]:KARTT[k]?1:[0,2,7,16,5,17,3,15,1,14][n%10];
      const boy=k=>{ const f=FORMATS[k], r=f.w/f.h; let h=150, w=Math.round(h*r); if(w>250){ w=250; h=Math.round(w/r); } return [w,h]; };
      const kart=(k,n)=>{ const f=FORMATS[k], [w,h]=boy(k); return '<button class="tdKart" data-f="'+k+'"><span class="tdOnizle"><canvas data-pv="'+k+'" data-n="'+n+'" width="'+w*2+'" height="'+h*2+'" style="width:'+w+'px;height:'+h+'px"></canvas></span><b>'+esc(f.ad)+'</b><small>'+f.w+' × '+f.h+' px · '+esc(f.not)+'</small></button>'; };
      const pvCiz=()=>{ root.querySelectorAll('canvas[data-pv]').forEach(tc=>{ const k=tc.dataset.pv, n=+tc.dataset.n, f=FORMATS[k]; const sv={items:S.items,th:S.th,bg:S.bg,sel:S.sel,snap:S.snap,fmt:S.fmt}; try{ S.fmt=k; S.th=onTema(k,n); S.bg={foto:null,dim:.35,renk:null}; S.sel=null; S.snap=null; const fl=(f.fly||f.dl)?{}:f.brosur?{baslik:'Broşür Başlığı',alt:'Kısa açıklama cümlesi buraya',firma:SAMPLE.firma,iletisim:'0555 000 00 00\nad@firma.com\nwww.firma.com',slogan:'Sloganınız burada'}:f.kart?{baslik:'Ad Soyad',alt:'Unvan',firma:SAMPLE.firma,iletisim:'0555 000 00 00\nad@firma.com\nwww.firma.com',slogan:'Sloganınız burada'}:f.belge==='cv'?{baslik:'Ad Soyad',alt:'Unvan',firma:'',iletisim:'0555 000 00 00 · ad@firma.com'}:SAMPLE; KSIDE='on'; S.demo=true; S.items=build(0,THEMES[S.th],f,fl); tc.getContext('2d').clearRect(0,0,tc.width,tc.height); draw(tc.getContext('2d'),f.w,f.h,tc.width/f.w,false); }catch(_){} finally{ S.demo=false; S.items=sv.items; S.th=sv.th; S.bg=sv.bg; S.sel=sv.sel; S.snap=sv.snap; S.fmt=sv.fmt; } }); };
      const ciz2=q=>{ q=(q||'').toLowerCase(); let h='',n=0; KATS.forEach((kn,ki)=>{ const ks=Object.keys(FORMATS).filter(k=>FORMATS[k].kat===ki&&!FORMATS[k].gizli&&(!q||(FORMATS[k].ad+' '+FORMATS[k].not+' '+kn).toLowerCase().includes(q))); if(!q||'özel ölçü custom'.includes(q)) ks.push('ozel'); if(ks.length) h+='<h2 class="tdKat">'+kn+'</h2><div class="tdSiraW"><button class="tdOk l" data-sk="-1" aria-label="Sola kaydır">‹</button><div class="tdSira">'+ks.map(k=>kart(k,n++)).join('')+'</div><button class="tdOk r" data-sk="1" aria-label="Sağa kaydır">›</button></div>'; }); $('#tdK').innerHTML=h||'<p class="muted">Bulunamadı.</p>'; pvCiz(); };
      $('#tdHizli').innerHTML='<div class="tdHiz">'+[['kartvizit','Kartvizit'],['brosur','Broşür'],['post','Instagram gönderisi'],['hikaye','Instagram hikayesi'],['logo','Logo'],['sunum','Yatay tasarım'],['afis','Afiş'],['davetiyed','Davetiye'],['flyer','El ilanı'],['cv','Özgeçmiş'],['kapak','YouTube kapağı']].map(a=>'<button data-f="'+a[0]+'"><i>'+esc(a[1].charAt(0))+'</i><span>'+esc(a[1])+'</span></button>').join('')+'</div>';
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
    function H2(){ return F().h; }
    function rotP(i,x,y){ const r=(i.rot||0)*Math.PI/180; if(!r||i.t==='bokeh') return {x,y}; const dx=x-i.x, dy=y-i.y, cs=Math.cos(r), sn=Math.sin(r); return {x:i.x+dx*cs-dy*sn,y:i.y+dx*sn+dy*cs}; }
    function locP(i,p){ const r=-(i.rot||0)*Math.PI/180; if(!r||i.t==='bokeh') return p; const dx=p.x-i.x, dy=p.y-i.y, cs=Math.cos(r), sn=Math.sin(r); return {x:i.x+dx*cs-dy*sn,y:i.y+dx*sn+dy*cs}; }
    function kenar(i){ if(i.t==='text') return 'w'; if(i.t==='shape'&&(i.kind==='rect'||i.kind==='frame'||i.kind==='poly'||i.kind==='grad')) return 'wh'; return ''; }
    function hp(i,b){ const K=Math.max(1,cv.width/Math.max(1,cv.getBoundingClientRect().width)), kn=kenar(i), th=b.h<44*K, tw=b.w<44*K, o={K}; o.rot={x:i.x,y:b.y-60*K}; o.corner=((th||tw)&&kn==='wh')||i.t==='bokeh'?null:{x:b.x+b.w,y:b.y+b.h}; if(kn.includes('w')) o.right={x:b.x+b.w+(tw?24*K:0),y:i.y}; if(kn.includes('h')) o.bottom={x:i.x,y:b.y+b.h+(th?24*K:0)}; if(i.t==='bokeh') o.rot={x:-9999,y:-9999}; return o; }
    function bbox(i){
      if(i.t==='text'){ const L=wrap(scratch,disp(i),i.w,i.size,i.weight,i.ls,i.font); const h=Math.max(1,L.length)*i.size*1.15; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h,L}; }
      if(i.t==='logo'){ if(!S.logo) return {x:i.x-i.w/2,y:i.y-i.w/4,w:i.w,h:i.w/2}; const h=i.w*S.logo.height/S.logo.width; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h}; }
      if(i.t==='image'){ const h=i.w*i.img.height/i.img.width; return {x:i.x-i.w/2,y:i.y-h/2,w:i.w,h}; }
      return {x:i.x-i.w/2,y:i.y-i.h/2,w:i.w,h:i.h};
    }
    function bgGeo(im,W,H){ const z=Math.max(1,Math.min(4,S.bg.z||1)), r=Math.max(W/im.width,H/im.height)*z, w=im.width*r, h=im.height*r, mx=(w-W)/2, my=(h-H)/2, ox=Math.max(-mx,Math.min(mx,S.bg.ox||0)), oy=Math.max(-my,Math.min(my,S.bg.oy||0)); return {x:(W-w)/2+ox,y:(H-h)/2+oy,w,h,mx,my,ox,oy}; }
    function logoW(im){ const W=F().w,H=F().h, rt=im?im.width/im.height:2; return Math.round(Math.max(60,Math.min(W*.22,H*.09*rt))); }
    function logoBoya(im,w,h,col){ const k=document.createElement('canvas'); k.width=Math.max(1,Math.round(w)); k.height=Math.max(1,Math.round(h)); const x=k.getContext('2d'); x.drawImage(im,0,0,k.width,k.height); x.globalCompositeOperation='source-in'; x.fillStyle=col; x.fillRect(0,0,k.width,k.height); return k; }
    const BKN=[['vin','Siyah vinyet','vin','#000000',.8],['sic','Sıcak bokeh','disk','#FFC46B',.9],['mavi','Mavi sinematik bokeh','disk','#6FB6FF',.9],['bey','Beyaz bokeh','disk','#FFFFFF',.8],['alt','Alttan dalgalı ışık','dA','#FFB45A',.9],['ust','Üstten dalgalı ışık','dU','#5AA8FF',.9],['asy','Alttan siyah dalga','dA','#000000',.85],['usy','Üstten siyah dalga','dU','#000000',.85]];
    function rgbOf(h){ const n=parseInt((h||'#000000').slice(1),16); return [n>>16,(n>>8)&255,n&255]; }
    function rng(sd){ let a=(sd||1)>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
    function bokehCiz(c2,i){ const bx=i.x-i.w/2, by=i.y-i.h/2, bw=i.w, bh=i.h, cc=rgbOf(i.color), A=i.alpha==null?1:i.alpha, rg=a=>'rgba('+cc[0]+','+cc[1]+','+cc[2]+','+Math.max(0,Math.min(1,a))+')'; c2.save();
      if(i.kind==='vin'){ c2.save(); c2.translate(i.x,i.y); c2.scale(1,bh/bw); const g=c2.createRadialGradient(0,0,bw*.18,0,0,bw*.72); g.addColorStop(0,rg(0)); g.addColorStop(.55,rg(.25*A)); g.addColorStop(1,rg(A)); c2.fillStyle=g; c2.fillRect(-bw/2,-bw/2,bw,bw); c2.restore(); }
      else if(i.kind==='disk'){ const r=rng(i.seed||7), N=Math.max(8,Math.round(bw*bh/(1080*1350)*30+10)), light=lum(i.color||'#000000')>.3; c2.globalCompositeOperation=light?'screen':'source-over';
        for(let q=0;q<N;q++){ const rr=Math.min(bw,bh)*(.025+r()*r()*.1), x=bx+r()*bw, y=by+r()*bh, a=A*(.18+r()*.5); const g=c2.createRadialGradient(x,y,0,x,y,rr); g.addColorStop(0,rg(a*.55)); g.addColorStop(.7,rg(a*.8)); g.addColorStop(.9,rg(a)); g.addColorStop(1,rg(0)); c2.fillStyle=g; c2.beginPath(); c2.arc(x,y,rr,0,7); c2.fill(); } }
      else{ const up=i.kind==='dU', r=rng(i.seed||5), light=lum(i.color||'#000000')>.3; c2.globalCompositeOperation=light?'screen':'source-over'; const n=5; for(let q=0;q<n;q++){ const cx=bx+bw*((q+.5)/n+(r()-.5)*.18), rx=bw*(.28+r()*.2), ry=bh*(.55+r()*.45), cy=up?by+bh*(.05+r()*.12):by+bh*(.95-r()*.12); c2.save(); c2.translate(cx,cy); c2.scale(1,ry/rx); const g=c2.createRadialGradient(0,0,0,0,0,rx); g.addColorStop(0,rg(A*.7)); g.addColorStop(.5,rg(A*.32)); g.addColorStop(1,rg(0)); c2.fillStyle=g; c2.beginPath(); c2.arc(0,0,rx,0,7); c2.fill(); c2.restore(); } }
      c2.restore(); }
    function bokehIc(i,p){ if(i.t!=='bokeh'||i.kind!=='vin') return true; const m=Math.min(i.w,i.h)*.12, b=bbox(i); return p.x<b.x+m||p.x>b.x+b.w-m||p.y<b.y+m||p.y>b.y+b.h-m; }
    function bokehYap(k,p){ const W=F().w,H=F().h, d=BKN.find(x=>x[0]===k)||BKN[1]; const o={t:'bokeh',kind:d[2],color:d[3],alpha:d[4],bk:d[0],seed:1+Math.floor(Math.random()*9999)};
      if(d[2]==='vin'){ o.x=W/2; o.y=H/2; o.w=W; o.h=H; } else if(d[2]==='disk'){ o.x=p?p.x:W/2; o.y=p?p.y:H/2; o.w=W; o.h=H*.7; } else { o.w=W*1.1; o.h=H*.42; o.x=p?p.x:W/2; o.y=p?p.y:(d[2]==='dA'?H-o.h/2:o.h/2); }
      return mk(o); }
    function bokehEkle(k,p){ snapshot(); const n=bokehYap(k,p); const ix=S.items.findIndex(x=>x.t==='text'||x.t==='logo'||x.t==='qr'); if(ix>=0) S.items.splice(ix,0,n); else S.items.push(n); S.sel=n.id; S.bgSel=false; oz(); ciz(); }
    function bokehThumbs(){ root.querySelectorAll('canvas[data-bkc]').forEach(cv2=>{ const x=cv2.getContext('2d'), w=cv2.width, h=cv2.height; const g=x.createLinearGradient(0,0,w,h); g.addColorStop(0,'#5b6b86'); g.addColorStop(1,'#2b3445'); x.fillStyle=g; x.fillRect(0,0,w,h); const d=BKN.find(q=>q[0]===cv2.dataset.bkc); const it={t:'bokeh',kind:d[2],color:d[3],alpha:d[4],seed:11,x:w/2,y:d[2]==='dA'?h*.7:d[2]==='dU'?h*.3:h/2,w:d[2]==='vin'?w:w*1.1,h:d[2]==='vin'?h:d[2]==='disk'?h:h*.6}; bokehCiz(x,it); }); }
    function koyu(){ return S.bg.foto?true:lum(S.bg.renk||Th().bg)<0.45; }
    function logoKoyu(im){ try{ if(!im) return true; if(im.__koyu!==undefined) return im.__koyu; const c=document.createElement('canvas'); c.width=c.height=24; const g=c.getContext('2d'); g.drawImage(im,0,0,24,24); const d=g.getImageData(0,0,24,24).data; let t=0,n=0; for(let k=0;k<d.length;k+=4){ if(d[k+3]<40) continue; t+=(0.2126*d[k]+0.7152*d[k+1]+0.0722*d[k+2])/255; n++; } im.__koyu=n?(t/n<0.5):true; return im.__koyu; }catch(_){ return true; } }
    function draw(c2,W,H,scale,ui){
      c2.save(); c2.scale(scale,scale); c2.clearRect(0,0,W,H);
      const t=Th(); if(S.bg.renk){ c2.fillStyle=S.bg.renk; } else{ const g=c2.createLinearGradient(0,0,W,H); g.addColorStop(0,t.bg); g.addColorStop(1,t.bg2); c2.fillStyle=g; } c2.fillRect(0,0,W,H);
      if(S.bg.foto){ const im=fxSrc(S.bg.foto,S.bg.efekt), g=bgGeo(im,W,H); c2.drawImage(im,g.x,g.y,g.w,g.h); c2.fillStyle='rgba(0,0,0,'+S.bg.dim+')'; c2.fillRect(0,0,W,H); }
      S.items.forEach(i=>{ if(ui&&S.edId===i.id) return; c2.save(); if(i.rot&&i.t!=='bokeh'){ c2.translate(i.x,i.y); c2.rotate(i.rot*Math.PI/180); c2.translate(-i.x,-i.y); }
        if(i.t==='shape'){ c2.globalAlpha=i.alpha==null?1:i.alpha; c2.fillStyle=i.color; c2.strokeStyle=i.color; gol(c2,i);
          if(i.kind==='circle'){ c2.beginPath(); c2.arc(i.x,i.y,i.w/2,0,7); c2.fill(); }
          else if(i.kind==='grad'){ const gx=i.x-i.w/2, gy=i.y-i.h/2; const g=i.dir==='down'?c2.createLinearGradient(0,gy,0,gy+i.h):i.dir==='up'?c2.createLinearGradient(0,gy+i.h,0,gy):i.dir==='right'?c2.createLinearGradient(gx,0,gx+i.w,0):c2.createLinearGradient(gx+i.w,0,gx,0); for(let q=0;q<=6;q++){ const tt=q/6, e=tt*tt*(3-2*tt); g.addColorStop(tt,rgba(i.color,Math.max(0,Math.min(1,i.a0+(i.a1-i.a0)*e)))); } c2.globalAlpha=1; c2.fillStyle=g; c2.fillRect(gx,gy,i.w,i.h); }
          else if(i.kind==='frame'){ c2.lineWidth=i.lw||10; c2.strokeRect(i.x-i.w/2,i.y-i.h/2,i.w,i.h); }
          else if(i.kind==='poly'){ c2.beginPath(); i.pts.forEach((p,k)=>{ const px=i.x-i.w/2+(i.fx?1-p[0]:p[0])*i.w, py=i.y-i.h/2+p[1]*i.h; k?c2.lineTo(px,py):c2.moveTo(px,py); }); c2.closePath(); c2.fill(); }
          else if(i.kind==='ring'){ c2.lineWidth=i.lw||6; c2.beginPath(); c2.arc(i.x,i.y,i.w/2,0,7); c2.stroke(); }
          else if(i.kind==='ikon'){ const d=i.w; if(!i.plain){ c2.beginPath(); c2.arc(i.x,i.y,d/2,0,7); c2.fill(); } const g=(i.plain?1:.5)*d/24; c2.shadowColor='transparent'; c2.translate(i.x-12*g,i.y-12*g); c2.scale(g,g); c2.lineWidth=2.3; c2.lineCap='round'; c2.lineJoin='round'; c2.strokeStyle=i.plain?i.color:(i.fg||'#FFFFFF'); (GLIF[i.ic]||GLIF.pin).forEach(pp=>c2.stroke(new Path2D(pp))); }
          else{ rrect(c2,i.x-i.w/2,i.y-i.h/2,i.w,i.h,i.radius||0); c2.fill(); } }
        else if(i.t==='slot'){ slotYol(c2,i); const im0=i.img||(i.demo?demoGet(i.demo):null); if(im0){ c2.save(); c2.clip(); const im=fxSrc(im0,i.efekt), r=Math.max(i.w/im.width,i.h/im.height), iw=im.width*r, ih=im.height*r; const fx=i.img?.5:(i.fx==null?.5:i.fx), fy=i.img?.5:(i.fy==null?.5:i.fy); c2.drawImage(im,i.x-i.w/2-(iw-i.w)*fx,i.y-i.h/2-(ih-i.h)*fy,iw,ih); c2.restore(); } else{ c2.globalAlpha=.3; c2.fillStyle=i.color; c2.fill(); c2.globalAlpha=1; if(ui){ c2.setLineDash([14,10]); c2.lineWidth=4; c2.strokeStyle=i.color; c2.stroke(); c2.setLineDash([]); c2.fillStyle=i.color; c2.font=FONT(700,Math.max(13,Math.min(36,i.w*.1))); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('Fotoğraf ekle',i.x,i.y); } } }
        else if(i.t==='qr'){ gol(c2,i); const b=bbox(i), q=qrOf(i.text); c2.fillStyle=i.bg||'#FFFFFF'; rrect(c2,b.x,b.y,b.w,b.h,b.w*.06); c2.fill(); c2.shadowColor='transparent'; if(q){ const n=q.getModuleCount(), pad=b.w*.07, sz=(b.w-2*pad)/n; c2.fillStyle=i.color; for(let r=0;r<n;r++) for(let cc=0;cc<n;cc++) if(q.isDark(r,cc)) c2.fillRect(b.x+pad+cc*sz,b.y+pad+r*sz,sz+.6,sz+.6); } }
        else if(i.t==='bokeh'){ bokehCiz(c2,i); }
        else if(i.t==='text'){ const b=bbox(i); gol(c2,i); c2.fillStyle=i.color; c2.textBaseline='top'; setF(c2,i.weight,i.size,i.ls,i.font); c2.textAlign=i.align==='left'?'left':i.align==='right'?'right':'center';
          const tx=i.align==='left'?b.x:i.align==='right'?b.x+b.w:i.x; b.L.forEach((l,k)=>c2.fillText(l,tx,b.y+k*i.size*1.15+i.size*0.075)); }
        else if(i.t==='logo'||i.t==='image'){ const im=i.t==='logo'?S.logo:fxSrc(i.img,i.efekt); const b=bbox(i);
          if(!im){ if(ui){ c2.setLineDash([14,10]); c2.lineWidth=4; c2.strokeStyle=koyu()?'#fff':'#0F1F4A'; c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]); c2.fillStyle=c2.strokeStyle; c2.font=FONT(700,28); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('LOGO YÜKLE',i.x,i.y); } else if(S.demo){ const r=Math.min(b.h,b.w/2)*.42; c2.fillStyle=Th().ac; c2.beginPath(); c2.arc(i.x-b.w*.2,i.y,r,0,7); c2.fill(); c2.fillStyle=lum(Th().ac)<.55?'#FFFFFF':'#222222'; c2.font=FONT(800,r*1.1); c2.textAlign='center'; c2.textBaseline='middle'; c2.fillText('L',i.x-b.w*.2,i.y+r*.05); c2.fillStyle=Th().fg; c2.font=FONT(800,r*1.05); c2.textAlign='left'; c2.fillText('LOGO',i.x-b.w*.2+r*1.3,i.y+r*.05); } }
          else{ if(i.t==='logo'&&((i.plate==='var')||(i.plate!=='yok'&&!i.tint&&koyu()&&logoKoyu(S.logo)))){ const p=b.h*0.18; c2.fillStyle='#fff'; rrect(c2,b.x-p,b.y-p,b.w+2*p,b.h+2*p,p*1.2); c2.fill(); }
            gol(c2,i); if(i.rad){ rrect(c2,b.x,b.y,b.w,b.h,i.rad*Math.min(b.w,b.h)/2); c2.save(); c2.clip(); c2.drawImage(im,b.x,b.y,b.w,b.h); c2.restore(); } else if(i.t==='logo'&&i.tint) c2.drawImage(logoBoya(im,b.w,b.h,i.tint),b.x,b.y,b.w,b.h); else c2.drawImage(im,b.x,b.y,b.w,b.h); } }
        c2.restore(); });
      if(ui){
        if(S.snap){ c2.strokeStyle='rgba(47,91,211,.9)'; c2.lineWidth=3; if(S.snap.x){ c2.beginPath(); c2.moveTo(W/2,0); c2.lineTo(W/2,H); c2.stroke(); } if(S.snap.y){ c2.beginPath(); c2.moveTo(0,H/2); c2.lineTo(W,H/2); c2.stroke(); } }
        if(S.bgSel&&S.bg.foto){ c2.strokeStyle='#2F5BD3'; c2.lineWidth=8; c2.setLineDash([22,14]); c2.strokeRect(6,6,W-12,H-12); c2.setLineDash([]); }
        const i=S.items.find(x=>x.id===S.sel); if(i){ const b=bbox(i), H=hp(i,b), K=H.K; c2.save(); if(i.rot&&i.t!=='bokeh'){ c2.translate(i.x,i.y); c2.rotate(i.rot*Math.PI/180); c2.translate(-i.x,-i.y); }
          const MBL=innerWidth<=860; c2.strokeStyle=MBL?'#8B3DFF':'#2F5BD3'; c2.lineWidth=Math.max(2,(MBL?1.5:2)*K); if(!MBL) c2.setLineDash([16*K,10*K]); c2.strokeRect(b.x,b.y,b.w,b.h); c2.setLineDash([]);
          if(!MBL){ c2.beginPath(); c2.moveTo(i.x,b.y); c2.lineTo(H.rot.x,H.rot.y); c2.stroke(); }
          const dot=(q,r,fill)=>{ c2.beginPath(); c2.arc(q.x,q.y,r,0,7); c2.fillStyle=fill; c2.fill(); c2.strokeStyle=fill==='#fff'?'#2F5BD3':'#fff'; c2.lineWidth=Math.max(2,3*K); c2.stroke(); };
          if(!MBL){ dot(H.rot,13*K,'#fff'); c2.beginPath(); c2.arc(H.rot.x,H.rot.y,6*K,-2.3,1.2); c2.strokeStyle='#2F5BD3'; c2.lineWidth=Math.max(2,2.4*K); c2.stroke(); }
          if(H.corner&&!MBL) dot(H.corner,18*K,'#2F5BD3');
          const bar=(q,yatay)=>{ const L=30*K,Wd=13*K; c2.beginPath(); if(yatay){ c2.roundRect?c2.roundRect(q.x-Wd/2,q.y-L/2,Wd,L,Wd/2):c2.rect(q.x-Wd/2,q.y-L/2,Wd,L); } else { c2.roundRect?c2.roundRect(q.x-L/2,q.y-Wd/2,L,Wd,Wd/2):c2.rect(q.x-L/2,q.y-Wd/2,L,Wd); } c2.fillStyle='#fff'; c2.fill(); c2.strokeStyle='#2F5BD3'; c2.lineWidth=Math.max(2,2.4*K); c2.stroke(); };
          if(!MBL){ if(H.right) bar(H.right,true); if(H.bottom) bar(H.bottom,false); }
          c2.restore();
          if(S.rotGor!=null){ const q=rotP(i,i.x,b.y-60*K-34*K); c2.save(); c2.font='700 '+Math.round(24*K)+'px system-ui,sans-serif'; c2.textAlign='center'; c2.textBaseline='middle'; const tx=Math.round(S.rotGor)+'°', tw=c2.measureText(tx).width+18*K; c2.fillStyle='rgba(15,31,74,.92)'; c2.beginPath(); c2.rect(q.x-tw/2,q.y-18*K,tw,36*K); c2.fill(); c2.fillStyle='#fff'; c2.fillText(tx,q.x,q.y); c2.restore();
            if(S.rotGuide){ c2.save(); c2.strokeStyle='rgba(47,91,211,.9)'; c2.lineWidth=Math.max(2,2*K); const r=(i.rot||0)*Math.PI/180, ux=Math.cos(r), uy=Math.sin(r), L=Math.max(W,H2())*2; c2.beginPath(); c2.moveTo(i.x-ux*L,i.y-uy*L); c2.lineTo(i.x+ux*L,i.y+uy*L); c2.stroke(); c2.restore(); } } } }
      c2.restore();
    }
    function boyutla(){ if(!cv) return; const f=F(); const ozm=$('#tdOzM'); if(ozm){ ozm.hidden=S.fmt!=='ozel'; const a=$('#tdOW'),b=$('#tdOH'); if(a&&document.activeElement!==a) a.value=f.w; if(b&&document.activeElement!==b) b.value=f.h; } if(cv.width!==f.w||cv.height!==f.h){ cv.width=f.w; cv.height=f.h; } const sah=$('#tdSahne'); const mob=innerWidth<=860; const ozH=(($('#tdOz')||{}).offsetHeight||0)+(($('#tdSide')||{}).offsetHeight||0); const pO=document.body.classList.contains('pOpen'); const maxH=mob?(pO||cur()?Math.max(220,innerHeight-52-70-44-20-(pO?innerHeight*.40:(cur()?58:0))):Math.max(220,innerHeight-(58+50+12+56+ozH+64+24))):Math.max(300,innerHeight-150-ozH); const kw=Math.max(200,(sah?sah.clientWidth:600)-28); const wMax=Math.min(kw,maxH*f.w/f.h); cv.style.width=wMax+'px'; cv.style.height=(wMax*f.h/f.w)+'px'; ciz(); }
    function posFl(){ const fl=$('#tdFl'); if(!fl) return; const i=cur(); if(innerWidth>860||!i||!cv){ fl.hidden=true; return; }
      const bb=bbox(i), k=cv.clientWidth/F().w; fl.hidden=false; const fw=fl.offsetWidth||92, th=fl.offsetHeight||40; let x=cv.offsetLeft+(bb.x+bb.w/2)*k-fw/2; x=Math.max(cv.offsetLeft+2,Math.min(cv.offsetLeft+cv.clientWidth-fw-2,x));
      let y=cv.offsetTop+bb.y*k-th-8; if(y<cv.offsetTop+2) y=cv.offsetTop+(bb.y+bb.h)*k+8; y=Math.max(2,Math.min(cv.offsetTop+cv.clientHeight-th-2,y)); fl.style.left=x+'px'; fl.style.top=y+'px'; }
    function gez(d){ varSifirla(); let L=null; if(S.sek){ try{ const o=sekBul(S.sek); if(o&&o.r&&o.r.length) L=o.r; }catch(_){} }
      if(L){ let k=S.bos?-1:L.findIndex(e=>e.fm===S.fmt&&e.li===S.li); k=k<0?(d>0?0:L.length-1):(k+d+L.length)%L.length; const e=L[k]; if(e.fm!==S.fmt) fmtDegis(e.fm); uygula(e.li); return; }
      const n=lays(F()).length; if(!n) return; const k=S.bos?(d>0?0:n-1):(S.li+d+n)%n; uygula(k); }
    function navNo(){ const e=$('#tdNo2'); if(!e) return; let n=0,k=0; if(S.sek){ try{ const o=sekBul(S.sek); if(o&&o.r){ n=o.r.length; k=S.bos?0:o.r.findIndex(x=>x.fm===S.fmt&&x.li===S.li)+1; } }catch(_){} } else { n=lays(F()).length; k=S.bos?0:S.li+1; } e.textContent=n?((k||'-')+' / '+n):''; }
    function ciz(){ if(!c) return; draw(c,F().w,F().h,1,true); if(S.tab==='sablon') thumbCiz(); noGuncelle(); posFl(); navNo(); }
    function demoFld(){ const f=S.fld; if(F().kart||F().dav) return Object.assign({},f); const n=(f.iletisim||'').split(/\n+/).filter(x=>x.trim()).length; return Object.assign({},f,{baslik:f.baslik||'Elif Demir',alt:f.alt||'Genel Müdür',firma:f.firma||'Demir Tasarım Ltd.',slogan:f.slogan||'Yaratıcı Çözümler',iletisim:n>=3?f.iletisim:'0532 555 12 34\nelif@demirtasarim.com\nwww.demirtasarim.com\nMithatpaşa Cd. No:12, Ankara'}); }
    function duoCiz(tc,li,f,fl){ /* kartvizit vitrin görseli: üstte arka, altta ön yüz, gri çapraz zemin + gölge */
      const Wd=tc.width, Hd=Wd; tc.height=Hd; const g=tc.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,Wd,Hd);
      g.fillStyle='#CFD0D4'; g.beginPath(); g.moveTo(0,Hd*.42); g.lineTo(Wd,Hd*.16); g.lineTo(Wd,Hd*.5); g.lineTo(0,Hd*.8); g.closePath(); g.fill();
      const cw=Math.round(Wd*.62), ch=Math.round(cw*f.h/f.w), x0=Math.round((Wd-cw)/2), gap=Math.round(Hd*.07), y0=Math.round((Hd-(2*ch+gap))/2), r=Math.round(cw*.045);
      [['arka',y0],['on',y0+ch+gap]].forEach(([sd,y])=>{ KSIDE=sd; S.items=build(li,ThE(),f,fl); if(S.flip&&mir(li)) mirror(S.items,f.w); S.sel=null; S.snap=null;
        const tmp=document.createElement('canvas'); tmp.width=cw; tmp.height=ch; draw(tmp.getContext('2d'),f.w,f.h,cw/f.w,false);
        const rr=()=>{ g.beginPath(); g.moveTo(x0+r,y); g.arcTo(x0+cw,y,x0+cw,y+ch,r); g.arcTo(x0+cw,y+ch,x0,y+ch,r); g.arcTo(x0,y+ch,x0,y,r); g.arcTo(x0,y,x0+cw,y,r); g.closePath(); };
        g.save(); g.shadowColor='rgba(0,0,0,.35)'; g.shadowBlur=Math.round(Wd*.04); g.shadowOffsetY=Math.round(Wd*.018); g.fillStyle='#fff'; rr(); g.fill(); g.restore();
        g.save(); rr(); g.clip(); g.drawImage(tmp,x0,y); g.restore(); });
    }
    function efTarget(){ const i=cur(); if(i&&(i.t==='slot'||i.t==='image')) return {o:i,im:i.img||(i.demo?demoGet(i.demo):null)}; if(S.bg.foto) return {o:S.bg,im:S.bg.foto}; const sl=S.items.filter(x=>x.t==='slot').sort((a,b)=>b.w*b.h-a.w*a.h)[0]; if(sl) return {o:sl,im:sl.img||(sl.demo?demoGet(sl.demo):null)}; const im=S.items.find(x=>x.t==='image'); return im?{o:im,im:im.img}:null; }
    function efSig(){ const t=efTarget(); return t?(t.o.id||'bg')+':'+(t.o.efekt||''):'-'; }
    function fxThumbs(n){ const tg=efTarget(); let im=tg&&tg.im; if(!im) im=demoGet('sablon/stok/dugun-sahil.jpg'); const cs=root.querySelectorAll('canvas[data-fxc]'); if(!im){ if(n<20) setTimeout(()=>{ if(S.tab==='efekt') fxThumbs(n+1); },250); return; } cs.forEach(cv2=>{ const src=fxSrc(im,cv2.dataset.fxc||null), x=cv2.getContext('2d'), r=Math.max(cv2.width/src.width,cv2.height/src.height), w=src.width*r, h=src.height*r; x.drawImage(src,(cv2.width-w)/2,(cv2.height-h)*.38,w,h); }); }
    window.__tdDump=()=>S.items.map(i=>i.t+':'+(i.role||'')+':'+String(i.text||'').slice(0,18));
    window.__tdThumb=(fk,li,wd)=>{ const f=FORMATS[fk], sv={items:S.items,th:S.th,bg:S.bg,demo:S.demo,fmt:S.fmt,fld:S.fld}; try{ S.fmt=fk; S.th=0; S.bg={foto:null,dim:.35,renk:null}; S.demo=true; S.fld={baslik:'',alt:'',firma:'',iletisim:'',slogan:''}; S.items=build(li,ThE(),f,S.fld); const cv2=document.createElement('canvas'), sc=wd/f.w; cv2.width=wd; cv2.height=Math.round(f.h*sc); draw(cv2.getContext('2d'),f.w,f.h,sc,false); return cv2.toDataURL('image/jpeg',.86); } finally{ S.items=sv.items; S.th=sv.th; S.bg=sv.bg; S.demo=sv.demo; S.fmt=sv.fmt; S.fld=sv.fld; } };
    function sosOrnek(li){ if(lays(F())!==LAYS) return; const o=SORN[li]; if(!o) return; if(!S.fld.baslik||SORN.some(x=>x[0]===S.fld.baslik)) S.fld.baslik=o[0]; if(!S.fld.alt||SORN.some(x=>x[1]===S.fld.alt)) S.fld.alt=o[1]; }
    function thumbCiz(){ const v0=VRN, t0=TXO; VRN=0; TXO=null; try{ root.querySelectorAll('canvas[data-th]').forEach(tc=>{ const fm0=S.fmt; if(tc.dataset.fm&&FORMATS[tc.dataset.fm]) S.fmt=tc.dataset.fm; const li=+tc.dataset.th, f=F(); const sv={items:S.items,sel:S.sel,snap:S.snap,th:S.th,bg:S.bg,side:KSIDE,demo:S.demo}; let fl=S.fld; if(lays(f)===LAYS&&SORN[li]){ const o=SORN[li]; fl=Object.assign({},fl,{baslik:(!fl.baslik||SORN.some(x=>x[0]===fl.baslik))?o[0]:fl.baslik,alt:(!fl.alt||SORN.some(x=>x[1]===fl.alt))?o[1]:fl.alt}); } if(f.cift){ S.th=(f.kart?CARDTH:BROTH)[li]||0; S.bg={foto:null,dim:.35,renk:null}; KSIDE=tc.dataset.side||'on'; S.demo=true; fl=demoFld(); } if(tc.dataset.side==='duo'){ duoCiz(tc,li,f,fl); } else { S.items=build(li,ThE(),f,fl); if(S.flip&&mir(li)) mirror(S.items,f.w); S.sel=null; S.snap=null; const sc=tc.width/f.w; tc.height=Math.round(f.h*sc); const tx=tc.getContext('2d'); draw(tx,f.w,f.h,sc,false); } S.items=sv.items; S.sel=sv.sel; S.snap=sv.snap; S.th=sv.th; S.bg=sv.bg; KSIDE=sv.side; S.demo=sv.demo; S.fmt=fm0; }); } finally{ VRN=v0; TXO=t0; } }
    function snapshot(){ S.hist.push({items:S.items.map(i=>Object.assign({},i)),th:S.th,li:S.li,fmt:S.fmt,flip:S.flip,fld:Object.assign({},S.fld),bg:Object.assign({},S.bg),side:S.side,bos:S.bos,other:S.other?S.other.map(i=>Object.assign({},i)):null}); if(S.hist.length>50) S.hist.shift(); }
    function geri(){ const h=S.hist.pop(); if(!h) return; const fk=S.fmt!==h.fmt; S.items=h.items; S.th=h.th; S.li=h.li; S.fmt=h.fmt; S.flip=h.flip; S.fld=h.fld; S.bg=h.bg; S.side=h.side||'on'; S.bos=!!h.bos; S.other=h.other||null; KSIDE=S.side; sideUi(); S.sel=null; if(fk) $('#tdBoyut').textContent=F().ad; boyutla(); panel(); oz(); ciz(); }

    /* V77: Sektörel tasarımlar filtresi. Şablon adından sektör etiketi; etiketsiz olanlar 'Genel ve kurumsal' altında. */
    const SEKT=[['restoran','Restoran ve kafe'],['dugun','Düğün ve davet'],['oto','Otomotiv ve motosiklet'],['kurs','Sürücü kursu'],['egitim','Eğitim'],['emlak','Emlak'],['guzellik','Güzellik ve spa'],['saglik','Sağlık'],['turizm','Otel ve turizm'],['mobilya','Mobilya ve iç mimari'],['insaat','İnşaat ve mimari'],['tekstil','Tekstil ve giyim'],['spor','Spor'],['hukuk','Hukuk'],['nakliyat','Nakliyat'],['makine','Makine ve sanayi'],['foto','Fotoğraf'],['ajans','Reklam ve ajans'],['perakende','Perakende ve kampanya'],['genel','Genel ve kurumsal'],['ozel','Önemli gün ve hafta']];
    const SEKTAG={'Akşam menüsü':'restoran','Çerçeveli menü':'restoran','Kahve üst başlık':'restoran','Tabak ve zemin':'restoran','Kahve kemer':'restoran','İki fotoğraflı menü':'restoran','Burger kartı':'restoran','Pazar kahvaltısı':'restoran','Kapuçino çerçeve':'restoran','Gelin damat ışık':'dugun','Siyah beyaz düğün':'dugun','Koyu çiçekli':'dugun','Zeytin dalı krem':'dugun','Çiçekli çerçeve krem':'dugun','Monogram kemer':'dugun','Motor neon':'oto','Motor yol':'oto','Araç galerisi':'oto','Sürücü kursu':'kurs','Randevu al':'guzellik','Spa turkuaz':'guzellik','Bej güzellik':'guzellik','Büyük indirim':'perakende','Hafta sonu fırsatı':'perakende','Yeni ürün':'perakende','Seyahat dalgalı':'turizm','Seyahat fotoğraflı':'turizm','Seyahat yuvarlak':'turizm','Seyahat baklava':'turizm','Seyahat turuncu':'turizm','Doğa yeşil':'turizm','Bej iç mimari':'mobilya','Mobilya lacivert sarı':'mobilya','Mobilya kömür':'mobilya','Mimari çelik mavisi':'insaat','Ajans altın':'ajans','Dijital pazarlama sarı':'ajans','Ajans turkuaz sarı':'ajans'};
    const SEKPFX={SK:'kurs',OG:'oto',MB:'mobilya',SG:'saglik',DG:'dugun',ED:'egitim',EM:'emlak',IN:'insaat',SP:'spor',TK:'tekstil','ÖG':'ozel'}, adT=n=>String(n).replace(/^(SK|OG|MB|SG|DG|ED|EM|IN|SP|TK|ÖG) /,'');
    function sekListe(){ const soc=(lays(F())===LAYS)?S.fmt:'post'; const out=[]; [['kartvizit',CARD],['flyer',FLY],['brosura4',BRA4],['brosur3',BRK3],['brosur',BRO],['davetiyed',DAVD],['davetiye',DAV],['*',SOSN]].forEach(g=>{ const fm=g[0]==='*'?soc:g[0]; g[1].forEach((n,k)=>out.push({fm:fm,li:k,n:n,s:SEKTAG[n]||(g[0]==='*'?SEKPFX[String(n).slice(0,2)]:0)||'genel'})); }); return out; }
    function sekKart(e){ const f=FORMATS[e.fm]; const cv=f.cift?(f.kart?'<canvas data-th="'+e.li+'" data-fm="'+e.fm+'" data-side="duo" width="560"></canvas>':'<canvas data-th="'+e.li+'" data-fm="'+e.fm+'" data-side="on" width="560"></canvas>'):'<canvas data-th="'+e.li+'" data-fm="'+e.fm+'" width="140"></canvas>'; const fa=SBN[e.fm]||(f.fly?'El ilanı':'Sosyal medya'); return '<button class="tdTh'+((S.fmt===e.fm&&S.li===e.li&&!S.bos)?' on':'')+'" data-sfm="'+e.fm+'" data-sli="'+e.li+'">'+cv+'<span>'+adT(e.n)+'</span><span class="tdSekF">'+fa+'</span></button>'; }
    const SEKK={restoran:'restoran kafe cafe yemek menü lokanta pastane kahve burger kahvaltı yiyecek içecek tatlı pizza',dugun:'düğün gelin damat nikah davet çiçek organizasyon kına nişan',oto:'otomobil araç araba galeri oto sıfır ikinci el motosiklet motor motorcu lastik servis',kurs:'sürücü kursu ehliyet direksiyon sınav',egitim:'eğitim okul kurs öğretmen dershane öğrenci kayıt ders eğitmen',emlak:'emlak ev daire satılık kiralık konut gayrimenkul kira',guzellik:'güzellik spa kuaför berber makyaj cilt bakım randevu masaj',saglik:'sağlık doktor klinik diş hastane eczane tedavi hekim',turizm:'otel turizm tatil tur seyahat rezervasyon',mobilya:'mobilya koltuk dekorasyon ev iç mimari yatak masa',insaat:'inşaat mimari yapı müteahhit tadilat proje',tekstil:'tekstil giyim moda',ozel:'önemli gün hafta kutlama bayram',spor:'spor fitness salon yüzme tenis bisiklet antrenman',hukuk:'hukuk avukat danışmanlık',nakliyat:'nakliyat taşıma nakliye',makine:'makine sanayi fabrika üretim',foto:'fotoğraf stüdyo çekim',ajans:'reklam ajans pazarlama sosyal medya',perakende:'perakende kampanya indirim mağaza market telefon defter kırtasiye elektronik hediye fırsat dükkan satış ürün',genel:'genel kurumsal firma'};
    const TKW={"ÖG Öğretmenler Günü":"öğretmenler günü 24 kasım öğretmen kutlu olsun okul eğitim","ÖG Öğretmenler Günü sınıf":"öğretmenler günü 24 kasım öğretmen sınıf kutlu olsun okul eğitim","ÖG Öğretmenler Günü tahta":"öğretmenler günü 24 kasım öğretmen tahta kutlu olsun okul eğitim","ÖG Tıp Bayramı":"tıp bayramı 14 mart doktor hekim sağlık kutlu olsun","ÖG Hemşireler Haftası":"hemşireler haftası hemşire 12 mayıs sağlık kutlu olsun hastane","ÖG Hemşireler Günü":"hemşireler günü hemşire 12 mayıs sağlık kutlu olsun hastane","ÖG Eczacılar Günü":"eczacılar günü eczane eczacı 26 eylül sağlık kutlu olsun","ÖG Lösemili Çocuklar Haftası":"lösemili çocuklar haftası lösemi çocuk 2 kasım sağlık farkındalık","ÖG Ebeler Haftası":"ebeler haftası ebe 21 kasım sağlık kutlu olsun hastane","ÖG 1 Mayıs":"1 mayıs emek ve dayanışma günü işçi bayramı emek işçi kutlu olsun","ÖG 1 Mayıs işçi":"1 mayıs emek ve dayanışma günü işçi bayramı emek işçi inşaat kutlu olsun","ÖG Mühendisler Günü":"mühendisler günü mühendis 19 eylül inşaat mimarlık kutlu olsun","ÖG Kadınlar Günü":"kadınlar günü 8 mart kadın dünya kadınlar günü kutlu olsun","ÖG Anneler Günü":"anneler günü anne mayıs kutlu olsun","ÖG Babalar Günü":"babalar günü baba haziran kutlu olsun","ÖG Cumhuriyet Bayramı":"cumhuriyet bayramı 29 ekim cumhuriyet bayram milli türk bayrak kutlu olsun","ÖG 23 Nisan":"23 nisan ulusal egemenlik ve çocuk bayramı çocuk bayram milli bayrak kutlu olsun","ÖG 19 Mayıs":"19 mayıs gençlik ve spor bayramı genç spor milli bayram bayrak kutlu olsun","ÖG 30 Ağustos":"30 ağustos zafer bayramı zafer milli bayram bayrak kutlu olsun","ÖG 10 Kasım":"10 kasım anma saygıyla anıyoruz milli saygı","ÖG Yeni Yıl":"yeni yıl yılbaşı 31 aralık 2027 kutlu olsun","ÖG Ramazan Bayramı":"ramazan bayramı şeker bayramı bayram hilal fener dini kutlu olsun","ÖG Kurban Bayramı":"kurban bayramı bayram cami dini kutlu olsun","ÖG Miraç Kandili":"miraç kandili kandil mübarek gece dini","ÖG Regaip Kandili":"regaip kandili kandil mübarek gece dini","ÖG Mevlid Kandili":"mevlid kandili kandil fener mübarek gece dini","ÖG Kadir Gecesi":"kadir gecesi kandil mübarek gece dini ramazan","ÖG 18 Mart":"18 mart çanakkale zaferi şehitler anma saygı milli atatürk","ÖG Yeni Yıl kırmızı":"yeni yıl yılbaşı 31 aralık 2027 kutlu olsun kırmızı","TK Büyük moda": "erkek bay smokin", "TK Çok satanlar": "erkek bay takım elbise indirim", "TK Yakında": "erkek bay", "TK Casual kutu": "erkek bay", "TK İndirim günü": "erkek bay indirim", "TK Yeni sezon": "erkek bay", "TK Koleksiyon": "erkek bay takım elbise", "TK Erkek indirim": "erkek bay indirim", "TK Lookbook": "erkek bay kombin", "TK Premium": "erkek bay smokin portre", "TK Atölye": "atölye terzi dikiş kalıp", "TK Üretim": "üretim fabrika atölye toptan fason dikiş", "TK Butik": "butik mağaza açılış", "TK Defile": "defile podyum", "TK Kumaş": "kumaş çarşı", "TK Terzi": "terzi ölçü dikim erkek takım elbise", "TK Kadın moda": "kadın bayan elbise abiye", "TK Kadın çok satanlar": "kadın bayan elbise indirim", "TK Kadın yakında": "kadın bayan takım ceket", "TK Kadın casual": "kadın bayan portre", "TK Kadın indirim günü": "kadın bayan indirim", "TK Kadın yeni sezon": "kadın bayan takım ceket", "TK Kadın takım": "kadın bayan takım ceket ofis", "TK Kadın indirim": "kadın bayan elbise indirim", "TK Kadın lookbook": "kadın bayan elbise kombin", "TK Kadın premium": "kadın bayan abiye portre","ÖG Anneler Günü sevgi":"anneler günü anne kızı sevgi kutlu olsun mayıs fotoğraf gelincik","ÖG Anneler Günü pembe":"anneler günü anne kızı pembe kutlu olsun mayıs fotoğraf","ÖG Çanakkale Zaferi fotoğraflı":"18 mart çanakkale zaferi şehitler anma saygı minnet fotoğraf","ÖG Babalar Günü fotoğraflı":"babalar günü baba kızı anahtar kutlu olsun haziran fotoğraf","ÖG 23 Nisan fotoğraflı":"23 nisan ulusal egemenlik çocuk bayramı kutlu olsun fotoğraf","Ehliyet mi kart":"ehliyet mi belgelendirme sürücü kursu kayıt ödeme kolaylığı","Ehliyet zamanı":"ehliyet zamanı yaz kayıt sürücü kursu direksiyon","Emlak danışmanı eğitimi":"sorumlu emlak danışmanı seviye 5 belgelendirme kurs eğitim","Uzmanlık görüşme":"uzmanlık tanışın kariyer profesyonel görüşme el sıkışma","Avcılık kursu açık":"avcılık kursu meb onaylı av belge başvuru açık","Avcılık kursu mavi":"avcılık kursu meb onaylı av belge başvuru mavi","B sınıfı ehliyet":"b sınıfı ehliyet yaz araba sürücü kursu seyahat","Başarı kayıt":"başarı eğitim erken kayıt kurs yakala","Yazılım paketleri":"yazılım paketleri web sitesi otomasyon yönetim paneli demo ajans","ÖG 8 Mart çiçek":"8 mart dünya kadınlar günü çiçek kutlu olsun"};
    const aNorm=t=>String(t||'').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ö/g,'o').replace(/ü/g,'u');
    function sekSel(){ return '<input id="tdSek" class="tdSekS" type="search" placeholder="Şablon ara: kuaför, telefon, düğün, indirim..." value="'+esc(S.sek||'')+'" autocomplete="off" aria-label="Şablon ara">'; }
    function sekBul(q){ const tk=aNorm(q).split(/\s+/).filter(Boolean); const lab={}; SEKT.forEach(x=>lab[x[0]]=x[1]); const all=sekListe(); const hay=e=>aNorm(adT(e.n)+' '+(lab[e.s]||'')+' '+(SEKK[e.s]||'')+' '+(TKW[e.n]||'')+' '+(SBN[e.fm]||'')); let r=all.filter(e=>{ const h=hay(e); return tk.every(w=>/^\d+$/.test(w)?new RegExp('(^|[^0-9])'+w+'([^0-9]|$)').test(h):h.includes(w)); }); return {r:r,tip:r.length?'tam':'yok'}; }
    function sekGrid(){ const o=sekBul(S.sek); if(o.tip==='yok') return '<p class="muted small">“'+esc(S.sek)+'” için şablonumuz yok. Başka bir kelime dene.</p>'; const not=''; return not+'<div class="tdIzgara">'+o.r.map(sekKart).join('')+'</div>'; }
    const TPL=[['kartvizit','Kartvizit'],['flyer','El ilanı'],['brosura4','Broşür 2 katlı'],['brosur3','Broşür 3 katlı'],['brosur','Broşür DL'],['davetiyed','Davetiye'],['davetiye','Davetiye kare']];
    const HIZLIY='<div class="tdHizY"><button draggable="true" data-tx="baslik">Başlık ekle</button><button draggable="true" data-tx="alt">Alt başlık ekle</button><button draggable="true" data-tx="govde">Metin kutusu ekle</button></div>';
    function varSifirla(){ S.vr=0; VRN=0; TXO=null; }
    function fmtDegis(k){ if(!FORMATS[k]||k===S.fmt) return; varSifirla(); snapshot(); const was=lays(F()); S.fmt=k; S.li=lays(F())!==was?0:Math.min(S.li,lays(F()).length-1); const sel=$('#tdFmt'); if(sel) sel.value=k; boyutla(); S.hist.pop(); uygula(S.li); }
    function metinEkle(k){ snapshot(); const W=F().w,H=F().h; const n=T(null,k==='baslik'?'Başlığını yaz':k==='alt'?'Alt başlık':'Metnini buraya yaz',W/2,H*(k==='baslik'?.3:k==='alt'?.42:.55),Math.round(W*(k==='baslik'?.09:k==='alt'?.055:.036)),koyu()?'#FFFFFF':'#111111',{w:Math.round(W*.84),weight:k==='baslik'?800:k==='alt'?700:500}); S.items.push(n); S.sel=n.id; oz(); ciz(); }
    function varKapat(){ const b=$('#tdVar'); if(b){ b.hidden=true; b.innerHTML=''; } S.vlist=null; boyutla(); }
    function varCiz(){ const f=F(); root.querySelectorAll('canvas[data-vc]').forEach(tc=>{ const v=(S.vlist||[])[+tc.dataset.vc]; if(!v) return; const sv={items:S.items,sel:S.sel,snap:S.snap,th:S.th,bg:S.bg,side:KSIDE,demo:S.demo};
      try{ S.th=v.th; if(f.cift) S.bg=Object.assign({},S.bg,{renk:null}); else if(S.bos||S.bg.renk) S.bg=Object.assign({},S.bg,{renk:null}); KSIDE='on'; S.demo=!!f.cift; S.items=build(v.li,ThE(),f,f.cift?demoFld():S.fld); if(v.flip&&mir(v.li)) mirror(S.items,f.w); S.sel=null; S.snap=null; const sc=tc.width/f.w; tc.height=Math.round(f.h*sc); draw(tc.getContext('2d'),f.w,f.h,sc,false); }catch(_){}
      finally{ S.items=sv.items; S.sel=sv.sel; S.snap=sv.snap; S.th=sv.th; S.bg=sv.bg; KSIDE=sv.side; S.demo=sv.demo; } }); }

    const SBN={kartvizit:'Kartvizit',flyer:'El ilanı',brosura4:'Broşür (2 katlı)',brosur3:'Broşür (3 katlı)',brosur:'Broşür DL',davetiyed:'Davetiye',davetiye:'Davetiye (kare)'};
    const SBK={kartvizit:'KRT',flyer:'ELN',brosura4:'BR2',brosur3:'BR3',brosur:'BRD',davetiyed:'DVT',davetiye:'DVK'};
    function sablonKod(){ return (!S.bos&&SBK[S.fmt])?SBK[S.fmt]+'-'+String(S.li+1).padStart(2,'0'):''; }
    function sablonNo(){ if(S.bos) return 'Boş tuval · '+F().ad; if(SBN[S.fmt]) return SBN[S.fmt]+' '+(S.li+1)+' (No: '+sablonKod()+')'; return F().ad+' · '+(lays(F())[S.li]||''); }
    function noGuncelle(){ const e=$('#tdNo'); if(!e) return; const t=(!S.bos&&SBN[S.fmt])?sablonNo():''; e.hidden=!t; e.textContent=t?('Şablon: '+t):''; }
    function bosYap(){ varSifirla(); snapshot(); S.bos=true; S.items=[]; { const lg=otoLogo(); if(lg&&!F().cift) S.items.push(lg); } S.other=F().cift?[]:null; S.side='on'; KSIDE='on'; S.bg={foto:null,dim:.35,renk:'#FFFFFF'}; S.sel=null; varKapat(); sideUi(); if(S.tab==='sablon') panel(); oz(); ciz(); }
    function otoLogo(){ if(!S.logo) return null; const W=F().w,H=F().h, w=Math.round(Math.max(60,Math.min(W*.3,H*.11*S.logo.width/S.logo.height))), h=w*S.logo.height/S.logo.width; return mk({t:'logo',x:W/2,y:H-H*.05-h/2,w}); }
    function nSlot(){ return S.items.filter(i=>i.t==='slot').length; }
    function sablonMetin(){ const f=F(), sd0=KSIDE, sides=f.cift?['on','arka']:['on'], gen={}, kl=[], bl=[], pos={}, slots=[];
      sides.forEach(sd=>{ KSIDE=sd; const it=build(S.li,ThE(),f,S.fld), side=f.cift?sd:'on', lines=[];
        const bx=i=>{ const L=Math.max(1,String(i.text||'').split('\n').reduce((a,l)=>a+Math.max(1,Math.ceil(l.length*i.size*.52/Math.max(40,i.w||f.w))),0)); return {sd:side,x:i.x,y:i.y,w:Math.min(i.w||f.w*.5,f.w),h:Math.min(f.h,i.size*1.25*L),al:i.align||'center',sz:i.size}; };
        it.forEach(i=>{ if(i.t!=='text') return; const r=i.role, tx=String(i.text||''); if(r==='baslik'&&gen.baslik==null){ gen.baslik=tx; pos.baslik=bx(i); } else if(r==='alt'&&gen.alt==null){ gen.alt=tx; pos.alt=bx(i); } else if(r==='firma'&&gen.firma==null){ gen.firma=tx; pos.firma=bx(i); } else if(r==='slogan'&&gen.slogan==null){ gen.slogan=tx; pos.slogan=bx(i); } else if(r==='tel'&&gen.iletisim==null){ gen.iletisim=tx; pos.iletisim=bx(i); } else if(r==='kl') lines.push(tx); });
        if(lines.length&&gen.iletisim==null) gen.iletisim=lines.join('\n');
        txSay(it,side,(i,k)=>{ if(String(i.text||'').trim().length>2) bl.push({sd:side,k:k,t:String(i.text),p:bx(i)}); }); if(side==='on'||!f.cift) it.forEach(i=>{ if(i.t==='slot') slots.push({x:i.x,y:i.y,w:i.w,h:i.h}); }); });
      KSIDE=sd0; return {gen:gen,bl:bl,pos:pos,slots:slots}; }
    function nerede(p){ if(!p) return ''; const f=F(), fy=p.y/f.h, fx=p.x/f.w; const dik=fy<.33?'üst':fy<.66?'orta':'alt', yat=fx<.36?'sol':fx>.64?'sağ':''; const yer=(dik==='orta'&&!yat)?'tam ortasında':(dik+(yat?'-'+yat:''))+' kısmında'; return 'Görselin '+yer+' görünür'+(p.sz>=f.h*.05?' (büyük yazı)':p.sz<f.h*.022?' (küçük yazı)':'')+'.'; }
    function metinForm(MT){ const NT={baslik:'En dikkat çeken yazıdır. Ürün ya da kampanya adını buraya yaz.',alt:'Başlığı tamamlayan açıklama satırıdır. Kısa bir cümle yeter.',firma:'Firma ya da kişi adın. Tasarımın bilgi bölümünde görünür.',iletisim:'Telefon, adres ya da web adresin. Her satıra bir bilgi yazabilirsin.',slogan:'Firmanı anlatan kısa söz. Boş bırakırsan o yazı silinmez, şablondaki hali kalır.'}; const A=(id,ad,v,o,pk,pp)=>{ const uzun=o||v.length>70||/\n/.test(v); const bb=pp&&(!F().cift||pp.sd==='on')?' data-b="'+[(pp.x-pp.w/2)/F().w,(pp.y-pp.h/2)/F().h,pp.w/F().w,pp.h/F().h].map(q=>Math.max(0,Math.min(1,q)).toFixed(4)).join(',')+'"':''; return '<div class="bnFld"'+bb+'><label for="'+id+'">'+ad+'</label>'+(pk?'<p class="bnNot">'+pk+(pp?' <b>'+nerede(pp).replace(/\.$/,F().cift?(pp.sd==='on'?(F().brosur?' · dış yüzde.':' · ön yüzde.'):(F().brosur?' · iç yüzde.':' · arka yüzde.')):'.')+'</b>':'')+'</p>':'')+(uzun?'<textarea id="'+id+'" class="mdlAlan" rows="'+(/\n/.test(v)?Math.min(5,v.split('\n').length+1):2)+'" maxlength="400" data-o="'+esc(v)+'">'+esc(v)+'</textarea>':'<input id="'+id+'" class="mdlAlan" maxlength="200" data-o="'+esc(v)+'" value="'+esc(v)+'">')+'</div>'; };
      const G=MT.gen; let h=''; const PS=MT.pos||{}; const K0=F(); const LB=K0.kart?{b:['Ad soyad','Kartın en büyük yazısı. Adını ve soyadını yaz.'],a:['Unvan','Mesleğin ya da görevin. Örn. Yazılım Geliştirici.'],f:['Firma adı','Çalıştığın ya da sahibi olduğun firmanın adı.'],t:['Telefon, e-posta, adres, web','Her satıra bir bilgi yaz. Örn. telefon numaran, e-postan, adresin.']}:K0.dav?{b:['Davetin başlığı','Davetiyenin en büyük yazısı. Örn. isimler ya da etkinlik adı.'],a:['Davet cümlesi','Başlığın altındaki kısa davet yazısı.'],f:['Düzenleyen','Daveti kimin yaptığı. Örn. aile adı ya da firma.'],t:['Tarih, saat ve adres','Her satıra bir bilgi yaz. Örn. gün, saat, mekân.']}:null; if(LB){ NT.baslik=LB.b[1]; NT.alt=LB.a[1]; NT.firma=LB.f[1]; NT.iletisim=LB.t[1]; } if(G.baslik!=null) h+=A('bnB',LB?LB.b[0]:'Başlık',G.baslik,1,NT.baslik,PS.baslik); if(G.alt!=null) h+=A('bnA',LB?LB.a[0]:'Alt yazı / açıklama',G.alt,1,NT.alt,PS.alt); if(G.firma!=null) h+=A('bnF',LB?LB.f[0]:'Firma ya da kişi adı',G.firma,0,NT.firma,PS.firma); if(G.iletisim!=null) h+=A('bnT',LB?LB.t[0]:'Telefon / iletişim',G.iletisim,1,NT.iletisim,PS.iletisim); if(G.slogan!=null) h+=A('bnS','Slogan',G.slogan,0,NT.slogan,PS.slogan);
      if(MT.bl.length){ const nm=sd=>F().cift?(sd==='on'?(F().brosur?'Dış yüz':'Ön yüz'):(F().brosur?'İç yüz':'Arka yüz')):'Şablon', cnt={}; h+='<details class="bnDt"'+(MT.bl.length<=10?' open':'')+'><summary>Şablondaki diğer yazılar ('+MT.bl.length+')</summary>'+MT.bl.map((x,k)=>{ cnt[x.sd]=(cnt[x.sd]||0)+1; return A('bnX'+k,nm(x.sd)+' · yazı '+cnt[x.sd],x.t,0,'Şablondaki bu yazıyı istediğin gibi değiştir.',x.p).replace('<label','<label data-k="'+esc(x.k)+'"').replace(/<(input|textarea) /,'<$1 data-k="'+esc(x.k)+'" '); }).join('')+'</details>'; }
      return h; }
    function bununla(){ varKapat(); const prev=root.querySelector('.mdl.bnM'); if(prev) prev.remove();
      const n=S.bos?3:nSlot(); const MT=S.bos?null:sablonMetin(); const d=document.createElement('div'); d.className='mdl bnM';
      const alan=(id,ad,ph,v)=>'<label for="'+id+'">'+ad+'</label><input id="'+id+'" class="mdlAlan" maxlength="120" placeholder="'+ph+'" value="'+esc(v||'')+'">';
      d.innerHTML='<div class="mdlK" role="dialog" aria-modal="true"><h2>Bununla tasarla</h2><p class="muted small">'+(S.bos?'Metinlerinizi ve fotoğraflarınızı yükleyin, tasarımınızı hazırlayalım.':'Şablondaki yazıların yerine kendi yazılarını yaz, fotoğraflarını seç.')+' Seçtiğin şablon: <b>'+esc(sablonNo())+'</b></p>'
        +(S.bos?'':'<div class="bnPv"><div class="bnPvI"><img id="bnImg" alt=""><i id="bnHl"></i></div><p class="muted small">Aşağıdaki kutulardan birine tıklayınca, o yazının görselde nerede olacağı burada işaretlenir.</p></div>')
        +(S.bos?alan('bnB','Başlık','Örn. Yaz Kampanyası',S.fld.baslik)+alan('bnA','Alt yazı / açıklama','Örn. Tüm ürünlerde %20 indirim',S.fld.alt)+alan('bnF','Firma ya da kişi adı','Örn. Aydoğan Reklam',S.fld.firma)+alan('bnT','Telefon / iletişim','Örn. 0532 000 00 00',S.fld.iletisim)+alan('bnS','Slogan (isteğe bağlı)','',S.fld.slogan):metinForm(MT))
        +'<label for="bnL">Logo'+(S.logo?' · kayıtlı logon kullanılacak, değiştirmek için yeni logo seç':' · isteğe bağlı')+'</label><input id="bnL" type="file" accept="image/*"><p class="muted small" id="bnLS">'+(S.logo?'Kayıtlı logon tasarıma yerleşecek.':'Logonu yüklersen tasarıma yerleşir ve bu cihazda hatırlanır.')+'</p>'
        +'<label for="bnP">Fotoğraflar'+(S.bos?' · isteğe bağlı, en fazla 3':n?' · bu tasarımda <b>'+n+'</b> fotoğraf alanı var':' · bu tasarımda fotoğraf alanı yok')+'</label>'+(n?'<input id="bnP" type="file" accept="image/*" multiple><p class="muted small" id="bnPS">Fotoğraflarını seç ('+n+' adet). Seçtiğin ilk fotoğraf 1. alana, ikincisi 2. alana yerleşir.'+(MT&&MT.slots&&MT.slots.length?' Alanlar: '+MT.slots.map((q,k)=>(k+1)+'. alan '+(q.y/F().h<.33?'üstte':q.y/F().h<.66?'ortada':'altta')+(q.x/F().w<.36?'-solda':q.x/F().w>.64?'-sağda':'')+(q.w>=F().w*.95&&q.h>=F().h*.95?' (tüm arka plan)':'')).join(', ')+'.':'')+'</p>':'<p class="muted small">Bu şablon yalnızca yazıdan oluşuyor, fotoğraf gerekmiyor.</p>')
        +'<div class="row" style="margin-top:14px"><button class="btn pri" id="bnG">Tasarımı hazırla</button><button class="btn" id="bnI">Vazgeç</button></div></div>';
      root.appendChild(d); const kapat=()=>d.remove(); d.onclick=e=>{ if(e.target===d) kapat(); }; d.querySelector('#bnI').onclick=kapat;
      const li0=d.querySelector('#bnL'); if(li0) li0.onchange=()=>{ const f=li0.files[0]; d.querySelector('#bnLS').textContent=f?('Logo seçildi: '+f.name):(S.logo?'Kayıtlı logon tasarıma yerleşecek.':'Logonu yüklersen tasarıma yerleşir ve bu cihazda hatırlanır.'); };
      const pi=d.querySelector('#bnP'); if(pi) pi.onchange=()=>{ const k=pi.files.length; d.querySelector('#bnPS').textContent=k+' fotoğraf seçildi'+(k<n?' · '+(n-k)+' alan boş kalacak':k>n?' · ilk '+n+' tanesi kullanılacak':''); };
      if(pi&&window.KAMERA_FOTO){ try{ const dt=new DataTransfer(); dt.items.add(window.KAMERA_FOTO); pi.files=dt.files; pi.onchange(); }catch(_){} window.KAMERA_FOTO=null; }
      { const im=d.querySelector('#bnImg'), hl=d.querySelector('#bnHl'); if(im){ try{ const cvm=$('#tdC'); if(cvm){ const t=document.createElement('canvas'), k=Math.min(1,520/cvm.width); t.width=Math.round(cvm.width*k); t.height=Math.round(cvm.height*k); t.getContext('2d').drawImage(cvm,0,0,t.width,t.height); im.src=t.toDataURL('image/jpeg',.82); } }catch(_){} 
          const goster=(L)=>{ d.querySelectorAll('.bnHx').forEach(x=>x.remove()); hl.style.display='none'; if(!L||!L.length) return; L.forEach(b=>{ const e=document.createElement('i'); e.className='bnHx'; e.style.cssText='left:'+b[0]*100+'%;top:'+b[1]*100+'%;width:'+b[2]*100+'%;height:'+b[3]*100+'%'; hl.parentNode.appendChild(e); }); };
          d.addEventListener('focusin',e=>{ const fl=e.target.closest&&e.target.closest('.bnFld'); if(fl&&fl.dataset.b){ goster([fl.dataset.b.split(',').map(Number)]); } else if(e.target.id==='bnP'&&MT&&MT.slots){ goster(MT.slots.map(q=>[(q.x-q.w/2)/F().w,(q.y-q.h/2)/F().h,q.w/F().w,q.h/F().h])); } else goster(null); }); } }
      d.querySelector('#bnB').focus();
      d.querySelector('#bnG').onclick=async()=>{ const g=id=>d.querySelector(id).value.trim(); const files=pi?Array.from(pi.files).slice(0,Math.max(n,1)):[]; const logoF=li0&&li0.files[0]; kapat();
        snapshot();
        if(S.bos){ S.fld.baslik=g('#bnB'); S.fld.alt=g('#bnA'); S.fld.firma=g('#bnF'); S.fld.iletisim=g('#bnT'); S.fld.slogan=g('#bnS'); const NL=lays(F()).length; uygula(Math.floor(Math.random()*NL)); S.hist.pop(); }
        else { const q=id=>d.querySelector(id); if(q('#bnB')) S.fld.baslik=g('#bnB'); if(q('#bnA')) S.fld.alt=g('#bnA'); if(q('#bnF')) S.fld.firma=g('#bnF'); if(q('#bnT')) S.fld.iletisim=g('#bnT'); if(q('#bnS')) S.fld.slogan=g('#bnS');
          const m=(TXO&&TXO.f===F()&&TXO.li===S.li&&TXO.m)?Object.assign({},TXO.m):{}; d.querySelectorAll('[data-k][data-o]').forEach(e=>{ if(e.value!==e.dataset.o) m[e.dataset.k]=e.value; }); TXO={f:F(),li:S.li,m:m}; uygula(S.li); S.hist.pop(); }
        alanGuncelle();
        if(logoF){ try{ const rdL=await new Promise((ok,no)=>{ const r=new FileReader(); r.onload=()=>ok(r.result); r.onerror=no; r.readAsDataURL(logoF); }); const lim=await loadImg(rdL); if(lim){ S.logo=lim; try{ localStorage.setItem('aipro_logo',rdL); }catch(_){} try{ ctx.logoKaydet&&ctx.logoKaydet(logoF); }catch(_){} } }catch(_){} }
        if(S.logo&&!S.items.some(x=>x.t==='logo')){ const lg=otoLogo(); if(lg) S.items.push(lg); }
        const imgs=[]; for(const f of files){ const im=await loadImg(URL.createObjectURL(f)); if(im) imgs.push(im); }
        const slots=S.items.filter(i=>i.t==='slot'); imgs.forEach((im,k)=>{ if(slots[k]) slots[k].img=im; });
        S.sel=null; sideUi(); if(S.tab==='sablon') panel(); oz(); ciz();
        hazirKutu('Beğendiysen indir. Beğenmediysen aynı yazı, logo ve fotoğraflarla yerleşimi değiştirelim.'); }; }
    function hazirKutu(msg){ const box=$('#tdVar'); if(!box) return; box.hidden=false; box.innerHTML='<div class="tdVarB"><b>Tasarımın hazır</b><span class="muted small">'+msg+'</span></div><div class="row" style="margin:8px 0 2px"><button class="btn sm pri" id="bnInd">İndir</button><button class="btn sm" id="bnFark">Farklı bir tasarım yap</button><button class="btn sm" id="vKapat">Kapat</button></div>'; boyutla(); }
    function farkliTasarim(){ if(S.bos){ hazirKutu('Önce bir şablon seç. Farklı bir tasarım, seçtiğin şablonun başka versiyonunu hazırlar.'); return; }
      S.vr=((S.vr||0)+1)%13; VRN=S.vr;
      const fotolu=!!S.bg.foto||S.items.some(i=>(i.t==='slot'&&i.img)||(i.t==='image'&&i.img));
      snapshot(); if(!fotolu&&!F().cift){ let th=Math.floor(Math.random()*THEMES.length); if(th===S.th) th=(th+1)%THEMES.length; S.th=th; S.bg.renk=null; }
      uygula(S.li); S.hist.pop();
      hazirKutu(S.vr===0?'Şablonun ilk haline döndü. Tekrar bas, yeni versiyon gelsin.':'Seçtiğin şablonun '+S.vr+'. versiyonu hazır: fotoğraf, yazı ve şekil yerleri değişti. Beğenmediysen tekrar bas.');
      const cvx=$('#tdC'); if(cvx&&cvx.scrollIntoView) cvx.scrollIntoView({block:'nearest',behavior:'smooth'}); }

    function varyant(){ const f=F(), NL=lays(f).length, box=$('#tdVar'); if(!box) return;
      const cand=[...Array(NL).keys()].filter(k=>k!==S.li).sort(()=>Math.random()-.5); const pick=[]; for(let k=0;k<3;k++) pick.push(cand.length?cand[k%cand.length]:S.li);
      const th=[...THEMES.keys()].filter(k=>k!==S.th).sort(()=>Math.random()-.5);
      S.vlist=pick.map((li,k)=>({li,th:f.cift?((f.kart?CARDTH:BROTH)[li]||0):th[k%th.length],flip:Math.random()<.5}));
      box.hidden=false; box.innerHTML='<div class="tdVarB"><b>Bununla tasarla</b><span class="muted small">Elindeki içerikle 3 farklı tarz hazırladım. Birine dokun.</span><button class="btn sm" id="vKapat">Kapat</button></div><div class="tdVarL">'+S.vlist.map((v,k)=>'<button data-vk="'+k+'" class="tdVarK"><canvas data-vc="'+k+'" width="360"></canvas><span>Tarz '+(k+1)+'</span></button>').join('')+'</div>';
      varCiz(); boyutla(); }
    function varUygula(v){ snapshot(); S.th=v.th; S.bg.renk=null; S.hist.pop(); uygula(v.li,v.flip); varKapat(); }
    function uygula(li,flip){ snapshot(); S.bos=false; sosOrnek(li); const keep=S.items.filter(i=>(i.t==='image')||(i.t==='text'&&!i.role)); S.li=li; if(flip!=null) S.flip=flip; S.other=null; S.side='on'; KSIDE='on'; if(F().cift){ S.th=(F().kart?CARDTH:BROTH)[li]||0; S.bg.renk=null; } sideUi(); const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(y,F().w); slotTasi(S.items,y); S.items=y.concat(keep); S.sel=null; if(S.tab==='sablon') panel(); oz(); ciz(); }
    function sideUi(){ const e=$('#tdSide'); if(!e) return; if(!F().cift){ e.hidden=true; e.innerHTML=''; return; } e.hidden=false; e.innerHTML='<button data-sd="on" class="'+(S.side==='on'?'on':'')+'">'+(F().brosur?'Dış yüz':'Ön yüz')+'</button><button data-sd="arka" class="'+(S.side==='arka'?'on':'')+'">'+(F().brosur?'İç yüz':'Arka yüz')+'</button>'; }
    function yuz(sd){ if(S.side===sd) return; const cur0=S.items; let o=S.other; if(!o){ KSIDE=sd; o=build(S.li,ThE(),F(),S.fld); } S.items=o; S.other=cur0; S.side=sd; KSIDE=sd; S.sel=null; sideUi(); oz(); ciz(); }
    function yenidenKur(){ S.other=null; const keep=S.items.filter(x=>x.t==='image'||(x.t==='text'&&!x.role)); const y=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(y,F().w); slotTasi(S.items,y); S.items=y.concat(keep); }
    function kartGuncelle(){ const DN=F().brosur?['Broşür Başlığı','Kısa açıklama cümlesi buraya']:['Ad Soyad','Unvan']; const L=kLines(S.fld); const bad=l=>{ const n=l.filter(x=>x.role==='kl').length; return n&&n!==L.length; }; if(bad(S.items)||(S.other&&bad(S.other))){ const o=S.other; yenidenKur(); return; }
      const ilk=(S.fld.baslik||'Ad Soyad').split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
      [S.items].concat(S.other?[S.other]:[]).forEach(l=>l.forEach(i=>{ if(i.t==='qr'){ if(i.auto) i.text=webOf(S.fld); } else if(i.role==='baslik') i.text=S.fld.baslik||DN[0]; else if(i.role==='alt') i.text=S.fld.alt||DN[1]; else if(i.role==='firma') i.text=S.fld.firma||'Firma Adı'; else if(i.role==='slogan') i.text=S.fld.slogan||'Sloganınız burada'; else if(i.role==='ilk') i.text=ilk; else if(i.role==='kl'&&L[i.k]!=null) i.text=L[i.k]; else if(i.role==='ki'&&L[i.k]!=null) i.ic=iconOf(L[i.k]); })); }
    function alanGuncelle(){ if(S.bos) return; if(F().cift){ kartGuncelle(); return; } const gerek=r=>!S.items.some(x=>x.role===r); if((S.fld.alt&&gerek('alt'))||(S.fld.firma&&gerek('firma'))||(S.fld.iletisim&&gerek('tel'))){ yenidenKur(); return; } S.items.forEach(i=>{ if(i.role==='baslik') i.text=S.fld.baslik||'Başlığını yaz'; if(i.role==='alt') i.text=S.fld.alt; if(i.role==='firma') i.text=S.fld.firma; if(i.role==='tel') i.text=S.fld.iletisim; }); }
    function renkGecis(eski,yeni){ const m={}; ['bg','bg2','fg','ac','acfg'].forEach(k=>{ if(S.bg.foto&&k==='fg') return; m[eski[k].toUpperCase()]=yeni[k]; }); S.items.forEach(i=>{ if(i.color){ const k=i.color.toUpperCase(); if(m[k]) i.color=m[k]; } ['sc','fg','bg'].forEach(q=>{ if(typeof i[q]==='string'&&i[q][0]==='#'){ const k=i[q].toUpperCase(); if(m[k]) i[q]=m[k]; } }); }); }
    function yaziRengi(){ const fg=S.bg.foto?'#FFFFFF':Th().fg, eski=S.bg.foto?Th().fg:'#FFFFFF'; if(eski.toUpperCase()===fg.toUpperCase()) return; S.items.forEach(i=>{ if(i.t==='text'&&i.role&&(i.color||'').toUpperCase()===eski.toUpperCase()) i.color=fg; }); }

    /* ---- sürükleme ---- */
    function pos(e){ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}; }
    function baglaTuval(){
      function ustte(p,sc){ const sl=Math.round(12*Math.max(1,sc)), mn=Math.round(22*Math.max(1,sc)); for(let pas=0;pas<2;pas++){ for(let k=S.items.length-1;k>=0;k--){ const i=S.items[k]; const b=bbox(i); const q=locP(i,p); const pd=(i.t==='logo'||i.t==='text'||i.t==='qr')?sl:0; let px=pd,py=pd; if(pas===1){ if(i.t!=='shape') continue; px=Math.max(pd,(mn-b.w)/2); py=Math.max(pd,(mn-b.h)/2); } if(q.x>=b.x-px&&q.x<=b.x+b.w+px&&q.y>=b.y-py&&q.y<=b.y+b.h+py&&bokehIc(i,q)) return i; } } return null; }
      function tutamac(p,sc){ if(innerWidth<=860) return null; const cu=S.items.find(x=>x.id===S.sel); if(!cu) return null; const b=bbox(cu), H=hp(cu,b), R=Math.max(26,30*Math.max(1,sc*.7)), yak=q=>q&&Math.hypot(p.x-rotP(cu,q.x,q.y).x,p.y-rotP(cu,q.x,q.y).y)<R; if(yak(H.rot)) return 'dondur'; if(yak(H.corner)) return 'olcek'; if(yak(H.right)) return 'kw'; if(yak(H.bottom)) return 'kh'; return null; }
      const IMLC={dondur:'url(\"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27><path d=%27M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5%27 fill=%27none%27 stroke=%27white%27 stroke-width=%275%27 stroke-linecap=%27round%27/><path d=%27M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272.4%27 stroke-linecap=%27round%27/></svg>\") 12 12, crosshair'};
      function imlecSec(p,sc){ const t=tutamac(p,sc), cu=S.items.find(x=>x.id===S.sel); if(t==='dondur') return IMLC.dondur; if(t&&cu){ const r=(((cu.rot||0)+(t==='kw'?0:t==='kh'?90:45))%180+180)%180; return r<22.5||r>=157.5?'ew-resize':r<67.5?'nwse-resize':r<112.5?'ns-resize':'nesw-resize'; } return ustte(p,sc)?'move':'default'; }
      cv.addEventListener('pointerdown',e=>{ const p=pos(e); const sc=cv.width/cv.getBoundingClientRect().width;
        const cur=S.items.find(x=>x.id===S.sel); const tt=tutamac(p,sc);
        if(cur&&tt){ snapshot(); const b=bbox(cur);
          if(tt==='olcek') drag={m:'olcek',i:cur,s0:cur.size,w0:cur.w,h0:cur.h,d0:Math.hypot(p.x-cur.x,p.y-cur.y)};
          else if(tt==='dondur') drag={m:'dondur',i:cur,moved:true};
          else if(tt==='kw') drag={m:'kw',i:cur,w0:cur.w,A:rotP(cur,cur.x-cur.w/2,cur.y)};
          else drag={m:'kh',i:cur,h0:cur.h,A:rotP(cur,cur.x,cur.y-cur.h/2)};
          cv.setPointerCapture(e.pointerId); cv.style.cursor=tt==='dondur'?IMLC.dondur:cv.style.cursor; return; }
        const hit=ustte(p,sc); const onceki=S.sel;
        S.sel=hit?hit.id:null; S.bgSel=!hit&&!!S.bg.foto;
        if(hit){ snapshot(); drag={m:'tasi',i:hit,dx:p.x-hit.x,dy:p.y-hit.y,duz:innerWidth<=860&&hit.t==='text'&&onceki===hit.id}; cv.setPointerCapture(e.pointerId); cv.style.cursor='move'; }
        else if(S.bgSel){ snapshot(); const im=fxSrc(S.bg.foto,S.bg.efekt), g=bgGeo(im,F().w,F().h); drag={m:'bg',px:p.x,py:p.y,ox:g.ox,oy:g.oy}; cv.setPointerCapture(e.pointerId); }
        oz(); ciz(); });
      let _raf=0; const cizR=()=>{ if(_raf) return; _raf=requestAnimationFrame(()=>{ _raf=0; ciz(); }); };
      cv.addEventListener('pointermove',e=>{ if(!drag){ if(e.pointerType==='mouse'){ const p0=pos(e); cv.style.cursor=imlecSec(p0,cv.width/cv.getBoundingClientRect().width); } return; } const p=pos(e), i=drag.i;
        if(drag.m==='dondur'){ let a=Math.atan2(p.y-i.y,p.x-i.x)*180/Math.PI+90; a=((a+180)%360+360)%360-180; const yak=Math.round(a/15)*15; S.rotGuide=false; if(e.shiftKey||Math.abs(a-yak)<4){ a=yak; S.rotGuide=true; } else a=Math.round(a*2)/2; i.rot=a===-180?180:a; S.rotGor=i.rot; cizR(); return; }
        if(drag.m==='kw'){ const r=(i.rot||0)*Math.PI/180, ux=Math.cos(r), uy=Math.sin(r); let nw=Math.max(i.t==='text'?60:4,(p.x-drag.A.x)*ux+(p.y-drag.A.y)*uy); i.w=nw; i.x=drag.A.x+ux*nw/2; i.y=drag.A.y+uy*nw/2; drag.moved=true; cizR(); return; }
        if(drag.m==='kh'){ const r=(i.rot||0)*Math.PI/180, vx=-Math.sin(r), vy=Math.cos(r); let nh=Math.max(1,(p.x-drag.A.x)*vx+(p.y-drag.A.y)*vy); i.h=nh; i.x=drag.A.x+vx*nh/2; i.y=drag.A.y+vy*nh/2; drag.moved=true; cizR(); return; }
        if(drag.m==='bg'){ drag.moved=true; S.bg.ox=drag.ox+(p.x-drag.px); S.bg.oy=drag.oy+(p.y-drag.py); const g=bgGeo(fxSrc(S.bg.foto,S.bg.efekt),F().w,F().h); S.bg.ox=g.ox; S.bg.oy=g.oy; cizR(); return; }
        if(drag.m==='tasi'){ drag.moved=true; let x=p.x-drag.dx,y=p.y-drag.dy; S.snap={x:Math.abs(x-F().w/2)<14,y:Math.abs(y-F().h/2)<14}; if(S.snap.x) x=F().w/2; if(S.snap.y) y=F().h/2; i.x=x; i.y=y; }
        else{ const k=Math.max(.15,Math.hypot(p.x-i.x,p.y-i.y)/Math.max(10,drag.d0)); if(i.t==='text') i.size=Math.max(16,Math.min(400,Math.round(drag.s0*k))); else{ i.w=Math.max(30,drag.w0*k); if(i.h) i.h=drag.h0*k; } }
        cizR(); });
      const bit=()=>{ if(drag){ const duzI=(drag.duz&&!drag.moved)?drag.i:null; if(duzI) setTimeout(()=>metinDuz(duzI),0); if(drag.m==='bg'&&!drag.moved) S.hist.pop(); const lgAc=(drag.m==='tasi'&&!drag.moved&&drag.i.t==='logo'&&!S.logo); if(drag.m==='tasi'&&!drag.moved) S.hist.pop(); drag=null; S.snap=null; S.rotGor=null; S.rotGuide=false; oz(); ciz(); if(lgAc) logoSec(); } };
      function logoSec(){ let inp=root.querySelector('#tsLogo'); if(!inp){ inp=document.createElement('input'); inp.type='file'; inp.accept='image/*'; inp.id='tsLogo'; inp.hidden=true; root.appendChild(inp); } inp.click(); }
      cv.addEventListener('pointerup',bit); cv.addEventListener('pointercancel',bit);
      cv.addEventListener('wheel',e=>{ if(!S.bgSel||!S.bg.foto) return; e.preventDefault(); S.bg.z=Math.max(1,Math.min(4,(S.bg.z||1)*(e.deltaY<0?1.06:1/1.06))); const g=bgGeo(fxSrc(S.bg.foto,S.bg.efekt),F().w,F().h); S.bg.ox=g.ox; S.bg.oy=g.oy; const z=$('#bgZ'); if(z) z.value=Math.round((S.bg.z||1)*100); ciz(); },{passive:false});
      cv.addEventListener('dragover',e=>{ if(e.dataTransfer&&[...e.dataTransfer.types].includes('text/aipro-foto')){ e.preventDefault(); e.dataTransfer.dropEffect='copy'; } });
      cv.addEventListener('drop',async e=>{ const v=e.dataTransfer&&e.dataTransfer.getData('text/aipro-foto'); if(!v) return; e.preventDefault(); const p=pos(e);
        if(v[0]==='b'){ bokehEkle(v.slice(1),p); return; }
        if(v[0]==='s'||v[0]==='x'){ const bt=root.querySelector(v[0]==='s'?'[data-st="'+v.slice(1)+'"]':'[data-tx="'+v.slice(1)+'"]'); if(!bt) return; const n0=S.items.length; bt.click(); const nw=S.items.slice(n0); if(nw.length){ const an=nw[nw.length-1], dx=p.x-an.x, dy=p.y-an.y; nw.forEach(q=>{ q.x+=dx; q.y+=dy; }); oz(); ciz(); } return; }
        let im=null; if(v[0]==='u'){ const q=S.ups[+v.slice(1)]; im=q&&q.im; } else{ const x=fotoKaynak()[+v.slice(1)]; if(x) im=await loadImg(x.url); } if(!im) return;
        snapshot(); let sl=null; for(let k=S.items.length-1;k>=0;k--){ const i=S.items[k]; if(i.t!=='slot') continue; const b=bbox(i); if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){ sl=i; break; } }
        if(sl){ sl.img=im; S.sel=sl.id; S.bgSel=false; } else if(S.fotoMod==='bg'&&!seffaf(im)){ S.bg.foto=im; S.bg.z=1; S.bg.ox=0; S.bg.oy=0; S.bgSel=false; yaziRengi(); }
        else{ const n=mk({t:'image',img:im,x:p.x,y:p.y,w:seffaf(im)?Math.min(F().w*.3,F().h*.12*im.width/im.height):F().w*.6,rad:0}); S.items.push(n); S.sel=n.id; S.bgSel=false; }
        panel(); oz(); ciz(); });
      cv.addEventListener('contextmenu',e=>{ e.preventDefault(); const p=pos(e), sc=cv.width/cv.getBoundingClientRect().width; const hit=ustte(p,sc);
        S.sel=hit?hit.id:null; S.bgSel=!hit&&!!S.bg.foto; oz(); ciz(); if(!hit&&!S.bg.foto) return; menuAc(e.clientX,e.clientY,hit); });
      cv.addEventListener('dblclick',()=>{ const t=$('#oT'); if(t){ t.focus(); t.select(); } });
    }

    /* ---- sağ tık menüsü ---- */
    function menuKapat(){ const m=document.querySelector('.tdCm'); if(m) m.remove(); }
    function sirala(i,mode){ let a=S.items, k=a.indexOf(i); if(k<0) return;
      if(S.bg.foto&&(mode==='arka'||(mode==='geri'&&k===0))){ bgSerbest(); const ph=S.items[0]; S.items.shift(); S.items=S.items.filter(x=>x!==i); S.items.unshift(i); S.items.splice(1,0,ph); S.sel=i.id; return; }
      a.splice(k,1); if(mode==='on') a.push(i); else if(mode==='arka') a.unshift(i); else if(mode==='bir') a.splice(Math.min(a.length,k+1),0,i); else a.splice(Math.max(0,k-1),0,i); }
    function bgSerbest(){ const im=S.bg.foto; if(!im) return; const W=F().w,H=F().h, src=fxSrc(im,S.bg.efekt), g=bgGeo(src,W,H); let img=src; if(S.bg.dim>0){ const k=document.createElement('canvas'); k.width=src.width; k.height=src.height; const x=k.getContext('2d'); x.drawImage(src,0,0); x.fillStyle='rgba(0,0,0,'+S.bg.dim+')'; x.fillRect(0,0,k.width,k.height); img=k; } const n=mk({t:'image',img:img,x:g.x+g.w/2,y:g.y+g.h/2,w:g.w,rad:0}); S.items.unshift(n); S.bg.foto=null; S.bgSel=false; S.sel=n.id; }
    function logoYap(i){ if(!i||i.t!=='image'||!i.img) return; const k=document.createElement('canvas'); k.width=i.img.width; k.height=i.img.height; k.getContext('2d').drawImage(i.img,0,0); S.logo=i.img; try{ localStorage.setItem('aipro_logo',k.toDataURL('image/png')); }catch(_){} i.t='logo'; i.w=logoW(S.logo); delete i.img; delete i.efekt; delete i.rad; }
    function menuAc(x,y,i){ menuKapat(); const m=document.createElement('div'); m.className='tdCm'; m.style.cssText='position:fixed;z-index:99999;min-width:210px;background:#fff;color:#111;border:1px solid #cfd4e0;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.28);padding:6px;font:14px/1.2 system-ui,sans-serif';
      const L=i?[['on','En öne getir'],['bir','Bir öne getir'],['geri','Bir arkaya gönder'],['arka','En arkaya gönder'],null,['ort','Ortala'],['kop','Kopyala'],['coz','Çoğalt…']].concat(i.t==='image'?[['logoyap','Logo olarak ayarla']]:[]).concat([null,['sil','Sil']]):[['serbest','Serbest fotoğraf yap (taşı, büyüt, katmanla)'],['bgort','Ortala / sıfırla'],null,['bgsil','Arka planı kaldır']];
      m.innerHTML=L.map(a=>a?'<button type="button" data-cm="'+a[0]+'" style="display:block;width:100%;text-align:left;border:0;background:none;padding:8px 12px;border-radius:6px;cursor:pointer;font:inherit;color:'+(a[0]==='sil'||a[0]==='bgsil'?'#c0172b':'inherit')+'">'+a[1]+'</button>':'<div style="height:1px;background:#e3e6ee;margin:4px 2px"></div>').join('');
      document.body.appendChild(m); const r=m.getBoundingClientRect(); m.style.left=Math.max(4,Math.min(x,innerWidth-r.width-6))+'px'; m.style.top=Math.max(4,Math.min(y,innerHeight-r.height-6))+'px';
      m.querySelectorAll('button').forEach(bt=>{ bt.onmouseenter=()=>{ bt.style.background='#eef2ff'; }; bt.onmouseleave=()=>{ bt.style.background='none'; }; });
      m.onclick=e=>{ const bt=e.target.closest('[data-cm]'); if(!bt) return; const a=bt.dataset.cm; menuKapat(); snapshot();
        if(a==='serbest') bgSerbest(); else if(a==='bgort'){ S.bg.z=1; S.bg.ox=0; S.bg.oy=0; } else if(a==='bgsil'){ S.bg.foto=null; S.bgSel=false; yaziRengi(); panel(); }
        else if(i){ if(a==='on'||a==='bir'||a==='arka') sirala(i,a); else if(a==='geri') sirala(i,'geri'); else if(a==='ort'){ i.x=F().w/2; } else if(a==='kop'){ const n=Object.assign({},i,{id:UID++,x:i.x+40,y:i.y+40}); if(n.role) n.role=null; S.items.push(n); S.sel=n.id; } else if(a==='coz'){ S.hist.pop(); cozAc(i); return; } else if(a==='logoyap') logoYap(i); else if(a==='sil'){ S.items=S.items.filter(q=>q.id!==i.id); S.sel=null; } }
        panel(); oz(); ciz(); };
      setTimeout(()=>{ const k=ev=>{ if(ev.type==='keydown'&&ev.key!=='Escape') return; if(ev.type==='click'&&ev.target.closest&&ev.target.closest('.tdCm')) return; menuKapat(); document.removeEventListener('click',k,true); document.removeEventListener('keydown',k,true); document.removeEventListener('scroll',k,true); }; document.addEventListener('click',k,true); document.addEventListener('keydown',k,true); document.addEventListener('scroll',k,true); },0); }

    /* ---- yan panel ---- */
    const cur=()=>S.items.find(x=>x.id===S.sel);
    function fotoKaynak(){ const L=(S.lib||[]).concat(BUILTIN); const q=S.ara.trim().toLowerCase(); return q?L.filter(x=>(x.ad+' '+x.etiket).toLowerCase().includes(q)):L; }
    function etiketler(){ const m={}; (S.lib||[]).concat(BUILTIN).forEach(x=>String(x.etiket||'').split(/[,\s]+/).filter(t=>t.length>2).forEach(t=>{ t=t.toLowerCase(); m[t]=(m[t]||0)+1; })); return Object.keys(m).sort((a,b)=>m[b]-m[a]).slice(0,12); }
    function fotoPanel(){
      const g=fotoKaynak();
      return '<div class="tdSeg"><button data-fm="bg" class="'+(S.fotoMod==='bg'?'on':'')+'">Arka plan yap</button><button data-fm="ekle" class="'+(S.fotoMod==='ekle'?'on':'')+'">Üstüne ekle</button></div>'+
      '<input id="fAra" type="search" placeholder="Fotoğraf ara: bayrak, 29 Ekim, spor..." value="'+esc(S.ara)+'" style="width:100%;margin-top:8px">'+
      '<div class="tdChip">'+etiketler().map(t=>'<button data-et="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div>'+
      '<div class="tdFotolar" id="fG">'+(g.length?g.map((x,k)=>'<button draggable="true" data-fk="'+k+'" title="'+esc(x.etiket||x.ad)+'"><img src="'+esc(x.thumb)+'" alt="" loading="lazy"></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Sonuç yok.</p>')+'</div>';
    }
    function panel(){
      root.querySelectorAll('#tdRail button').forEach(b=>b.classList.toggle('on',b.dataset.k===S.tab||(b.dataset.k==='daha'&&['efekt','bokeh','yukle','arka','proje'].includes(S.tab))));
      const p=$('#tdPanel'), f=S.fld;
      if(S.tab==='daha'){ p.innerHTML='<h3>Diğer araçlar</h3><div class="tdOge tdDaha">'+[['efekt','Efektler'],['bokeh','Bokeh ve ışık'],['yukle','Yüklemelerim'],['arka','Arka plan'],['proje','Projelerim']].map(x=>'<button data-k2="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>'; }
      else if(S.tab==='sablon'){ p.innerHTML='<h3>'+(TPL.some(t=>t[0]===S.fmt)||lays(F())===LAYS?'Şablonlar':'Düzenler')+'</h3><div class="tdTf">'+TPL.map(t=>'<button data-tf="'+t[0]+'" class="'+(t[0]===S.fmt?'on':'')+'">'+t[1]+'</button>').join('')+'</div>'+sekSel()+'<div id="tdSekG">'+(S.sek?sekGrid():'<div class="tdIzgara'+(F().cift?' tdB':'')+'"><button class="tdTh tdBosK'+(S.bos?' on':'')+'" data-bos="1"><span class="tdBosR" style="aspect-ratio:'+F().w+'/'+F().h+'"><i>+</i></span><span>Boş şablon</span></button>'+lays(F()).map((n,k)=>'<button class="tdTh'+(k===S.li&&!S.bos?' on':'')+'" data-li="'+k+'">'+(F().cift?(F().kart?'<canvas data-th="'+k+'" data-side="duo" width="560"></canvas>':'<canvas data-th="'+k+'" data-side="on" width="560"></canvas><canvas data-th="'+k+'" data-side="arka" width="560"></canvas>'):'<canvas data-th="'+k+'" width="140"></canvas>')+'<span>'+adT(n)+'</span></button>').join('')+'</div>')+'</div><p class="muted small">Şablona tıklayınca yazın ve logon otomatik yerleşir. Sonra istediğini sürükle.</p>'; thumbCiz(); }
      else if(S.tab==='efekt'){ const tg=efTarget(); S._efSig=efSig(); p.innerHTML='<h3>Fotoğraf efektleri</h3><p class="muted small">'+(tg?'Seçili fotoğrafa uygulanır. Yenisine tıklayınca değişir.':'Tuvaldeki bir fotoğrafa dokun, sonra efekti seç. Şablonda fotoğraf yoksa önce fotoğraf ekle.')+'</p><div class="tdEf">'+EFK.map(e=>'<button data-efk="'+e[0]+'" class="'+((tg&&(tg.o.efekt||'')===e[0])?'on':'')+'"><canvas data-fxc="'+e[0]+'" width="120" height="120"></canvas><span>'+e[1]+'</span></button>').join('')+'</div>'; fxThumbs(0); }
      else if(S.tab==='bokeh'){ p.innerHTML='<h3>Bokeh ve ışık</h3><p class="muted small">Tıkla ya da tuvale sürükle. Seçince rengini, yoğunluğunu ve boyutunu üstteki çubuktan değiştir. Sağ tıkla öne ya da arkaya gönder.</p><div class="tdEf">'+BKN.map(d=>'<button draggable="true" data-bk="'+d[0]+'"><canvas data-bkc="'+d[0]+'" width="160" height="120" style="aspect-ratio:4/3"></canvas><span>'+d[1]+'</span></button>').join('')+'</div>'; bokehThumbs(); }
      else if(S.tab==='ogeler'){ p.innerHTML='<h3>Öğeler</h3><div class="tdOge">'+[['rect','Dikdörtgen'],['yuvar','Yuvarlatılmış'],['circle','Daire'],['cizgi','Çizgi'],['ince','İnce çizgi'],['dikey','Dikey çizgi'],['ucgen','Üçgen'],['yildiz','Yıldız'],['eskenar','Eşkenar dörtgen'],['frame','Çerçeve'],['qr','QR kod']].map(a=>'<button data-sh="'+a[0]+'"><i class="s-'+a[0]+'"></i><span>'+a[1]+'</span></button>').join('')+'</div>'+
        '<h3 style="margin-top:16px">Bokeh ve ışık</h3><p class="muted small">Tıkla ya da tuvale sürükle. Seçince rengini ve yoğunluğunu üstteki çubuktan değiştir.</p><div class="tdEf">'+BKN.map(d=>'<button draggable="true" data-bk="'+d[0]+'"><canvas data-bkc="'+d[0]+'" width="160" height="120" style="aspect-ratio:4/3"></canvas><span>'+d[1]+'</span></button>').join('')+'</div>'; bokehThumbs(); }
      else if(S.tab==='yazi'&&S.bos){ p.innerHTML='<h3>Yazı</h3>'+HIZLIY+'<p class="muted small" style="margin-top:10px">Boş tuvalde yazıyı tuvale ekleyerek çalışırsın. Eklediğin yazıya dokunup üstteki çubuktan boyut, renk ve yazı tipini değiştir. Bir şablon seçersen firma, başlık ve iletişim alanları da çalışır.</p>'; }
      else if(S.tab==='yazi'){ p.innerHTML='<h3>Yazı</h3>'+HIZLIY+'<label for="tsKonu">Konu</label><select id="tsKonu"><option value="">Serbest metin yazacağım</option>'+days.map((d,k)=>'<option value="'+k+'">'+esc(d.ad)+'</option>').join('')+'</select>'+
        '<label for="tsB">'+(F().kart||F().belge==='cv'?'Ad soyad':'Başlık')+'</label><textarea id="tsB" rows="2" maxlength="140" placeholder="'+(F().kart||F().belge==='cv'?'Örn. Ayşe Yılmaz':'Örn. Yeni sezon başladı')+'">'+esc(f.baslik)+'</textarea><label for="tsA">'+(F().kart||F().belge==='cv'?'Unvan':'Alt yazı')+'</label><input id="tsA" maxlength="160" placeholder="'+(F().kart||F().belge==='cv'?'Örn. Satış müdürü':'Örn. Randevu için bize yazın')+'" value="'+esc(f.alt)+'">'+
        (F().cift?'<label for="tsS">Slogan</label><input id="tsS" maxlength="60" placeholder="Örn. Güvenle yolda" value="'+esc(f.slogan||'')+'">':'')+'<div class="tdIki"><div><label for="tsF">Firma adı</label><input id="tsF" value="'+esc(f.firma)+'"></div><div><label for="tsT">İletişim</label>'+(F().cift||F().belge?'<textarea id="tsT" rows="5" placeholder="Her satıra bir bilgi:\n0555 000 00 00\nad@firma.com\nwww.firma.com\nİstanbul, Türkiye">'+esc(f.iletisim)+'</textarea>':'<input id="tsT" value="'+esc(f.iletisim)+'">')+'</div></div>'+
        '<h3 style="margin-top:16px">Yazı stilleri</h3><div class="tdStil">'+[['b','Başlık ekle'],['a','Alt başlık ekle'],['g','Gölgeli başlık'],['n','Neon yazı'],['e','Etiket (büyük harf)'],['r','Kampanya etiketi'],['m','Metin paragrafı']].map(a=>'<button draggable="true" data-st="'+a[0]+'" class="st-'+a[0]+'">'+a[1]+'</button>').join('')+'</div>'; }
      else if(S.tab==='marka'){ p.innerHTML='<h3>Marka</h3><label>Logo</label><p class="small">'+(S.logo?'Logon yerleşti. Tuvalde sürükleyip yerini ve boyutunu değiştirebilirsin.':'Henüz logon yok. Yükleyince bu cihazda hatırlanır.')+'</p><label class="btn" style="display:inline-block;cursor:pointer">Logo yükle<input type="file" id="tsLogo" accept="image/*" hidden></label><div class="row" style="margin-top:10px"><button class="btn" id="tsLogoEkle">Tuvale logo ekle</button>'+(S.logo?'<button class="btn" id="tsLogoSil">Logoyu kaldır</button>':'')+'</div>'+
        '<label style="margin-top:18px">Marka renklerim</label><p class="muted small">Renge tıkla: seçili yazı ya da şekle uygulanır. Seçili öğe yoksa arka plan olur.</p><div class="tdRenkler">'+S.marka.map((r,k)=>'<button data-mr="'+k+'" title="'+r+'" style="background:'+r+'"></button>').join('')+'</div><div class="row" style="margin-top:10px"><input type="color" id="mrC" value="#2F5BD3" style="width:60px;height:38px;padding:2px"><button class="btn sm" id="mrEkle">Renk ekle</button>'+(S.marka.length?'<button class="btn sm" id="mrTemizle">Temizle</button>':'')+'</div>'; }
      else if(S.tab==='foto'){ p.innerHTML='<h3>Stok fotoğraflar</h3>'+fotoPanel(); }
      else if(S.tab==='yukle'){ p.innerHTML='<h3>Yüklemelerim</h3><label class="btn" style="display:inline-block;cursor:pointer">Fotoğraf yükle<input type="file" id="tsFoto" accept="image/*" multiple hidden></label><div class="tdSeg" style="margin-top:10px"><button data-fm="bg" class="'+(S.fotoMod==='bg'?'on':'')+'">Arka plan yap</button><button data-fm="ekle" class="'+(S.fotoMod==='ekle'?'on':'')+'">Üstüne ekle</button></div><div class="tdFotolar">'+(S.ups.length?S.ups.map((x,k)=>'<button draggable="true" data-uk="'+k+'"><img src="'+esc(x.url)+'" alt=""></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Yüklediğin fotoğraflar burada görünür. Cihazından çıkmaz.</p>')+'</div>'; }
      else if(S.tab==='proje'){ if(S.projeler===null){ p.innerHTML='<h3>Projelerim</h3><p class="muted small">Yükleniyor...</p>'; return; } p.innerHTML='<h3>Projelerim</h3><p class="muted small">Kaydettiğin tasarımlar bu cihazda saklanır. Yedek için indirmeyi unutma.</p>'+(S.projeler.length?'<div class="tdPrj">'+S.projeler.map(r=>'<div class="tdPr"><img src="'+r.thumb+'" alt=""><b>'+esc(r.ad)+'</b><small>'+new Date(r.t).toLocaleDateString("tr-TR")+'</small><span><button class="btn sm" data-pa="'+esc(r.id)+'">Aç</button><button class="btn sm" data-ps="'+esc(r.id)+'">Sil</button></span></div>').join('')+'</div>':'<p class="muted">Henüz kayıtlı tasarım yok. Üstteki Kaydet düğmesini kullan.</p>'); }
      else{ p.innerHTML='<h3>Arka plan</h3><label>Renk takımı</label><div class="tdRenkler">'+THEMES.map((t,k)=>'<button data-th2="'+k+'" title="'+esc(t.ad)+'" class="'+(k===S.th&&!S.bg.renk?'on':'')+'" style="background:linear-gradient(135deg,'+t.bg+' 50%,'+t.ac+' 50%)"></button>').join('')+'</div>'+
        '<label for="bR">Düz renk</label><div class="row"><input type="color" id="bR" value="'+(S.bg.renk||Th().bg)+'" style="width:60px;height:38px;padding:2px"><button class="btn sm" id="bRs">Düz rengi kaldır</button></div>'+
        (S.bg.foto?'<label for="tsDim">Fotoğraf karartma</label><input type="range" id="tsDim" min="0" max="80" value="'+Math.round(S.bg.dim*100)+'"><button class="btn sm" id="tsFotoSil" style="margin-top:8px">Arka plan fotoğrafını kaldır</button>':'')+
        '<button class="btn" id="tsAyna" style="margin-top:14px">Yönü çevir (sol/sağ)</button>'; }
    }


    /* ---- telefonda doğrudan klavye ile yazı düzenleme (Canva gibi) ---- */
    function metinDuz(i){
      if(!cv||!i||i.t!=='text') return; const old=document.getElementById('mbEd'); if(old) old.remove();
      const bb=bbox(i), k=cv.clientWidth/F().w, par=cv.offsetParent||cv.parentNode;
      const ta=document.createElement('textarea'); ta.id='mbEd'; ta.value=i.text||''; ta.setAttribute('aria-label','Yazıyı düzenle'); ta.spellcheck=false;
      const fnt=(i.font?'"'+i.font+'", ':'')+'Montserrat, system-ui, sans-serif';
      ta.style.cssText='position:absolute;z-index:9;margin:0;padding:0;border:1.5px solid #8B3DFF;background:transparent;resize:none;overflow:hidden;outline:none;box-sizing:content-box;line-height:1.15;'+
        'left:'+(cv.offsetLeft+bb.x*k)+'px;top:'+(cv.offsetTop+bb.y*k)+'px;width:'+(bb.w*k)+'px;height:'+Math.max(bb.h*k,i.size*k*1.15)+'px;font:'+(i.weight||500)+' '+(i.size*k)+'px/1.15 '+fnt+';text-align:'+(i.align||'center')+';color:'+(i.color||'#000')+';caret-color:#8B3DFF';
      par.appendChild(ta); S.edId=i.id; ciz();
      const bitir=()=>{ if(!ta.isConnected) return; ta.remove(); S.edId=null; oz(); ciz(); };
      ta.addEventListener('input',()=>{ i.text=ta.value; i.auto=false; if(i.role==='baslik') S.fld.baslik=ta.value; else if(i.role==='alt') S.fld.alt=ta.value; else if(i.role==='firma') S.fld.firma=ta.value; else if(i.role==='slogan') S.fld.slogan=ta.value; const b2=bbox(i); ta.style.height=Math.max(b2.h*k,i.size*k*1.15)+'px'; ta.style.top=(cv.offsetTop+b2.y*k)+'px'; ciz(); });
      ta.addEventListener('blur',bitir); ta.addEventListener('keydown',e=>{ if(e.key==='Escape') ta.blur(); });
      snapshot(); ta.focus(); ta.setSelectionRange(ta.value.length,ta.value.length);
    }
    /* ---- seçili öğe çubuğu ---- */
    function oz(){
      const i=cur(), p=$('#tdOz'); if(!p) return; document.body.classList.toggle('tdSel',innerWidth<=860&&!!(i||S.bgSel)); if(innerWidth<=860&&i!==S._lsel){ S._lsel=i; if(i) document.body.classList.remove('pOpen'); setTimeout(boyutla,0); } if(S.tab==='efekt'&&S._efSig!==efSig()) setTimeout(()=>{ if(S.tab==='efekt') panel(); },0);
      if(!i&&S.bgSel&&S.bg.foto){ p.innerHTML='<span class="ozE">Arka plan fotoğrafı</span><label class="ozL">Yakınlaştır <input type="range" id="bgZ" min="100" max="400" value="'+Math.round((S.bg.z||1)*100)+'"></label><label class="ozL">Karartma <input type="range" id="bgD" min="0" max="80" value="'+Math.round(S.bg.dim*100)+'"></label><span class="ozG"><button data-a2="bgserbest">Serbest fotoğraf yap</button><button data-a2="bgsifir">Ortala</button><button data-a2="bgsil" class="bad">Kaldır</button></span><span class="muted small">Fotoğrafı tuvalde sürükleyerek kaydır, fare tekeriyle yakınlaştır.</span>'; boyutla(); ciz(); return; }
      if(!i){ p.innerHTML=S.bos?'<span class="muted small">Boş tuval hazır. Soldan şablon seç, fotoğraf ekle, yazı ya da şekil yerleştir. Ya da yukarıdan &quot;Bununla tasarla&quot; de, ben önereyim.</span>':'<span class="muted small">Tuvaldeki bir yazıya, logoya, şekle ya da arka plan fotoğrafına dokun. Sürükleyerek taşı, köşedeki mavi noktayla büyüt. Silmek için Delete tuşu.</span>'; boyutla(); ciz(); return; }
      const sg=(k,ad)=>'<button data-g="'+k+'" class="'+(i.shadow===k?'on':'')+'">'+ad+'</button>';
      let h='';
      if(i.t==='text'&&innerWidth<=860){ if(S._mi!==i){ S._mi=i; S.mt=null; } const bk='<button class="mbB mbBk" data-mb="geri" aria-label="Geri">&#8249;</button>';
        if(S.mt==='font') h=bk+FONTLAR.map(f=>'<button class="mbF'+((i.font||'')===f[0]?' on':'')+'" data-mf="'+f[0]+'" style="font-family:\''+(f[0]||'Montserrat')+'\',system-ui,sans-serif">'+f[1]+'</button>').join('');
        else if(S.mt==='stil') h=bk+'<button class="mbF'+(i.weight>=800?' on':'')+'" data-k="b"><b>B</b></button><button class="mbF'+(i.align==='left'?' on':'')+'" data-al="left">Sol</button><button class="mbF'+(i.align==='center'?' on':'')+'" data-al="center">Orta</button><button class="mbF'+(i.align==='right'?' on':'')+'" data-al="right">Sağ</button><label class="mbC">Renk <input type="color" id="oC" value="'+i.color+'" aria-label="Renk"></label>';
        else if(S.mt==='boyut') h=bk+'<button class="mbF" data-s="-8">A&minus;</button><input type="range" id="oS" min="16" max="400" value="'+i.size+'" aria-label="Boyut" style="width:46vw"><button class="mbF" data-s="8">A+</button>';
        else h='<button class="mbB" data-mb="duz"><b>&#9000;</b>Düzenle</button><button class="mbB" data-mb="font"><b style="font-family:Georgia,serif;font-style:italic">Ff</b>Yazı tipi</button><button class="mbB" data-mb="stil"><b>H</b>Metin stilleri</button><button class="mbB" data-mb="boyut"><b>a<span style="font-size:1.25em">A</span></b>Yazı tipi boyutu</button>';
        const ak=document.activeElement&&p.contains(document.activeElement)?document.activeElement.id:null; p.innerHTML=h; if(ak){ const e=p.querySelector('#'+ak); if(e) e.focus(); } boyutla(); ciz(); return; }
      if(i.t==='text'){ h+='<input id="oT" class="ozGen" value="'+esc(i.text)+'" aria-label="Yazı"><span class="ozG"><button data-s="-8" aria-label="Küçült">A−</button><input id="oS" type="number" min="16" max="400" value="'+i.size+'" aria-label="Boyut"><button data-s="8" aria-label="Büyüt">A+</button></span><input type="color" id="oC" value="'+i.color+'" aria-label="Renk"><select id="oF" aria-label="Yazı tipi" class="ozSel">'+FONTLAR.map(f=>'<option value="'+f[0]+'"'+((i.font||'')===f[0]?' selected':'')+'>'+f[1]+'</option>').join('')+'</select><span class="ozG"><button data-k="b" class="'+(i.weight>=800?'on':'')+'"><b>B</b></button><button data-al="left" class="'+(i.align==='left'?'on':'')+'">Sol</button><button data-al="center" class="'+(i.align==='center'?'on':'')+'">Orta</button><button data-al="right" class="'+(i.align==='right'?'on':'')+'">Sağ</button></span>'; }
      else if(i.t==='shape'){ h+='<input type="color" id="oC" value="'+i.color+'" aria-label="Renk"><label class="ozL">Saydamlık <input type="range" id="oA" min="10" max="100" value="'+Math.round((i.alpha==null?1:i.alpha)*100)+'"></label>'+(i.kind==='rect'||i.kind==='grad'||i.kind==='poly'?'<label class="ozL">Uzunluk <input type="range" id="oUz" min="4" max="'+Math.round(Math.max(F().w*1.6,i.w*1.2))+'" value="'+Math.round(i.w)+'"></label><label class="ozL">Kalınlık <input type="range" id="oKl" min="1" max="'+Math.round(Math.max(120,i.h*1.5))+'" value="'+Math.round(i.h)+'"><input type="number" id="oKn" min="1" max="3000" value="'+Math.round(i.h)+'" style="width:64px" aria-label="Kalınlık (px)"></label><span class="ozG"><span class="ozE">İnce çizgi</span><button data-kl="1">1</button><button data-kl="2">2</button><button data-kl="4">4</button><button data-kl="8">8</button></span>':'')+(i.kind==='frame'||i.kind==='ring'?'<label class="ozL">Çizgi kalınlığı <input type="range" id="oLw" min="1" max="60" value="'+Math.round(i.lw||10)+'"></label>':''); }
      else if(i.t==='slot'){ h+='<label class="btn sm" style="cursor:pointer">Fotoğraf yükle<input type="file" id="oSlot" accept="image/*" hidden></label>'+(i.img?'<button class="btn sm" data-a="slotsil">Fotoğrafı kaldır</button>':'')+(i.kind==='round'||i.kind==='rect'?'<label class="ozL">Köşe <input type="range" id="oRd" min="0" max="100" value="'+Math.round((i.radius||0)/Math.min(i.w,i.h)*200)+'"></label>':'')+'<input type="color" id="oC" value="'+i.color+'" aria-label="Boş kutu rengi">'; }
      else if(i.t==='qr'){ h+='<input id="oT" class="ozGen" value="'+esc(i.text)+'" aria-label="QR bağlantısı" placeholder="https://..."><input type="color" id="oC" value="'+i.color+'" aria-label="QR rengi"><label class="ozL">Boyut <input type="range" id="oB" min="80" max="600" value="'+Math.round(i.w)+'"></label>'; }
      else if(i.t==='bokeh'){ const dk=i.kind==='disk'; h+='<span class="ozE">Bokeh</span><input type="color" id="oC" value="'+i.color+'" aria-label="Bokeh rengi"><label class="ozL">Yoğunluk <input type="range" id="oA" min="10" max="100" value="'+Math.round((i.alpha==null?1:i.alpha)*100)+'"></label><label class="ozL">Boyut <input type="range" id="oBk" min="200" max="'+Math.round(F().w*2.2)+'" value="'+Math.round(i.w)+'"></label>'+(i.kind!=='vin'?'<span class="ozG"><button data-bk2="seed">Dağılımı değiştir</button></span>':'<span class="muted small">Kenarlarından tutup seçebilirsin.</span>'); }
      else{ if(i.t==='logo') h+='<label class="btn sm" style="cursor:pointer">'+(S.logo?'Logoyu değiştir':'Logonu yükle')+'<input type="file" id="tsLogo" accept="image/*" hidden></label>'; if(i.t==='logo'&&S.logo){ const tn=(i.tint||'').toUpperCase(); h+='<span class="ozG"><span class="ozE">Logo rengi</span><button data-lr="" class="'+(!i.tint?'on':'')+'">Orijinal</button><button data-lr="#FFFFFF" class="'+(tn==='#FFFFFF'?'on':'')+'">Beyaz</button><button data-lr="#000000" class="'+(tn==='#000000'?'on':'')+'">Siyah</button><input type="color" id="oLc" value="'+(i.tint||'#2F5BD3')+'" aria-label="Logo rengi seç"></span><span class="ozG"><button data-lz="auto" class="'+(!i.plate||i.plate==='auto'?'on':'')+'">Zemin: otomatik</button><button data-lz="var" class="'+(i.plate==='var'?'on':'')+'">Beyaz zemin</button><button data-lz="yok" class="'+(i.plate==='yok'?'on':'')+'">Zemin yok</button></span>'; }
      h+='<label class="ozL">Boyut <input type="range" id="oB" min="60" max="1400" value="'+Math.round(i.w)+'"></label>'+(i.t==='image'?'<label class="ozL">Köşe <input type="range" id="oR" min="0" max="100" value="'+Math.round((i.rad||0)*100)+'"></label>':''); }
      if(i.t!=='bokeh') h+='<span class="ozG"><span class="ozE">Döndür</span><button data-rz="-90" aria-label="Sola 90 derece">&#8634;</button><button data-rz="90" aria-label="Sağa 90 derece">&#8635;</button><button data-rz="h">Yatay</button><button data-rz="v">Dikey</button><input type="range" id="oRt" min="-180" max="180" value="'+Math.round(i.rot||0)+'" aria-label="Açı"><input type="number" id="oRn" min="-180" max="180" value="'+Math.round(i.rot||0)+'" style="width:60px" aria-label="Açı (derece)">&deg;</span>';
      if(i.t!=='bokeh') h+='<span class="ozG"><span class="ozE">Gölge</span>'+sg('yok','Yok')+sg('alt','Alt')+sg('ust','Üst')+sg('cevre','Çevre')+'</span>'+(i.shadow&&i.shadow!=='yok'?'<label class="ozL">Güç <input type="range" id="oG" min="0" max="100" value="'+i.gp+'"></label><input type="color" id="oGc" value="'+(i.sc||'#000000')+'" aria-label="Gölge rengi">':'');
      h+='<span class="ozG"><button data-a="on">En öne</button><button data-a="bir">Bir öne</button><button data-a="geri">Bir arkaya</button><button data-a="arka">En arkaya</button><button data-a="ort">Ortala</button><button data-a="kop">Kopyala</button><button data-a="coz">Çoğalt</button><button data-a="sil" class="bad">Sil</button></span>';
      const aktif=document.activeElement&&p.contains(document.activeElement)?document.activeElement.id:null; p.innerHTML=h; if(aktif){ const e=p.querySelector('#'+aktif); if(e) e.focus(); } boyutla(); ciz();
    }

    /* ---- editör ---- */
    function editor(keep){
      S.started=true; S.th=S.th||0;
      root.innerHTML='<div class="td"><div class="tdTop"><button class="btn sm" id="tdYeni">← '+(ctx.ana?'Panele dön':'Boyutlar')+'</button><select id="tdFmt" aria-label="Boyut">'+KATS.map((kn,ki)=>'<optgroup label="'+kn+'">'+Object.keys(FORMATS).filter(k=>FORMATS[k].kat===ki&&(!FORMATS[k].gizli||k===S.fmt)).map(k=>'<option value="'+k+'"'+(k===S.fmt?' selected':'')+'>'+FORMATS[k].ad+'</option>').join('')+'<option value="ozel"'+(S.fmt==='ozel'&&ki===0?' selected':'')+'>Özel ölçü…</option></optgroup>').join('')+'</select><span id="tdOzM" class="tdOzM" hidden><input id="tdOW" type="number" min="100" max="6000" aria-label="Genişlik (px)"> × <input id="tdOH" type="number" min="100" max="6000" aria-label="Yükseklik (px)"> px</span><input id="tdAd" placeholder="Tasarım adı" maxlength="60" value="'+esc(S.ad)+'" aria-label="Tasarım adı"><span class="tdNo" id="tdNo" hidden></span><b id="tdBoyut" hidden>'+F().ad+'</b><span class="sp"></span><button class="btn sm" id="tsGeri">Geri al</button><button class="btn sm" id="tdKaydet">Kaydet</button><button class="btn sm pri" id="tsInd">İndir</button></div>'+
      '<div class="tdAdim" aria-hidden="true"><span class="ok">1 Şablon</span><i></i><span class="on">2 Düzenle</span><i></i><span>3 İndir</span></div>'+
      '<div class="tdBody"><nav class="tdRail" id="tdRail">'+RAIL.map(r=>'<button data-k="'+r[0]+'" aria-label="'+r[1]+'">'+ic(r[0])+'<span>'+r[1]+'</span></button>').join('')+'<button data-k="daha" class="tdMore" aria-label="Diğer araçlar"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg><span>Daha</span></button></nav><section class="tdPanel" id="tdPanel"></section><section class="tdSahne" id="tdSahne"><div class="tdYol" id="tdYol"><button data-yol="var" class="pri">&#10022; Bununla tasarla</button><button id="tsFark" data-yol="fark">Farklı bir tasarım yap</button><button data-yol="kendin">Kendin tasarla</button></div><div class="tdVar" id="tdVar" hidden></div><div class="tdOz" id="tdOz"></div><div class="tdSeg" id="tdSide" hidden></div><div class="tdTuval"><div class="tdFl" id="tdFl" hidden><button data-a="kop" aria-label="Kopyala"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg></button><button data-a="sil" aria-label="Sil"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></div><canvas id="tdC"></canvas></div><div class="tdNav" id="tdNav"><button type="button" id="tdPrev" aria-label="Önceki tasarım">&#8249;</button><span id="tdNo2"></span><button type="button" id="tdNext" class="pri">Sonraki tasarım &#8250;</button></div><button class="tdDone" id="tdDone" aria-label="Bitti">&#10003;</button></section></div></div>';
      document.body.classList.remove('pOpen','tdSel'); S._lsel=null;
      if(!S._hp){ S._hp=1; try{ history.pushState({ed:1},''); }catch(_){}
        window.addEventListener('popstate',function ph(){ if(!document.querySelector('#tdC')){ window.removeEventListener('popstate',ph); S._hp=0; return; } if(innerWidth>860){ try{ history.pushState({ed:1},''); }catch(_){} return; }
          const cl=document.body.classList; const keep=()=>{ try{ history.pushState({ed:1},''); }catch(_){} };
          if(cl.contains('pOpen')){ cl.remove('pOpen'); keep(); boyutla(); return; }
          if(cur()||S.bgSel){ S.sel=null; S.bgSel=false; keep(); sideUi(); oz(); ciz(); boyutla(); return; }
          if(S.hist&&S.hist.length>(S._ks||0)&&!confirm('Kaydetmediğin değişiklikler kaybolacak. Tasarımdan çıkılsın mı?')){ keep(); return; }
          window.removeEventListener('popstate',ph); S._hp=0; S._ks=0; if(window.APPBACK) window.APPBACK(ctx.ana); else if(ctx.ana) ctx.ana(); }); }
      cv=$('#tdC'); c=cv.getContext('2d'); baglaTuval(); { const tvl=root.querySelector('.tdTuval'); if(tvl) tvl.addEventListener('pointerdown',()=>{ if(innerWidth<=860&&document.body.classList.contains('pOpen')){ document.body.classList.remove('pOpen'); setTimeout(boyutla,0); } }); }
      if(!keep){ S.items=build(S.li,ThE(),F(),S.fld); if(S.flip&&mir(S.li)) mirror(S.items,F().w); if(S.bos){ S.items=[]; const lg=otoLogo(); if(lg&&!F().cift) S.items.push(lg); } } S.sel=null; S.hist=[]; S.tab='sablon'; S.vlist=null;
      boyutla(); panel(); sideUi(); oz(); ciz();
      yenile=()=>{ oz(); ciz(); }; FONTYUK.then(()=>{ if(root.isConnected&&S.started) yenile(); });
    }

    /* ---- olaylar ---- */
    function seffaf(im){ try{ const k=document.createElement('canvas'); k.width=k.height=48; const x=k.getContext('2d'); x.drawImage(im,0,0,48,48); const d=x.getImageData(0,0,48,48).data; let n=0; for(let q=3;q<d.length;q+=4) if(d[q]<200) n++; return n>48*48*.04; }catch(_){ return false; } }
    async function fotoUygula(im,mod){ if(!im) return; snapshot(); const sl=(cur()&&cur().t==='slot')?cur():(mod==='ekle'?S.items.find(x=>x.t==='slot'&&!x.img):null); if(sl){ sl.img=im; S.sel=sl.id; panel(); oz(); ciz(); return; } if(mod==='bg'&&!seffaf(im)){ S.bg.foto=im; S.bg.z=1; S.bg.ox=0; S.bg.oy=0; S.bgSel=false; yaziRengi(); } else{ const n=mk({t:'image',img:im,x:F().w/2,y:F().h/2,w:seffaf(im)?Math.min(F().w*.3,F().h*.12*im.width/im.height):F().w*.6,rad:0}); S.items.push(n); S.sel=n.id; S.bgSel=false; } panel(); oz(); ciz(); }
    function cozAc(i){ menuKapat(); const old=document.querySelector('.tdIndD'); if(old) old.remove(); const d=document.createElement('div'); d.className='mdl tdIndD tdCoz';
      d.innerHTML='<div class="mdlK" role="dialog" aria-modal="true" style="width:min(400px,100%)"><h2>Çoğalt</h2><p class="muted small">Seçili öğenin kaç kopyası olsun, nereye dizilsin?</p><div class="tdCozF"><label>Kaç kopya <input type="number" id="czN" min="1" max="30" value="3"></label><label>Aralık (px) <input type="number" id="czG" min="0" max="800" value="'+Math.round(Math.max(20,Math.min(F().w,F().h)*.04))+'"></label></div><div class="tdSeg" id="czY"><button data-cy="sag" class="on">Sağa</button><button data-cy="asagi">Aşağı</button><button data-cy="capraz">Çapraz</button><button data-cy="sol">Sola</button><button data-cy="yukari">Yukarı</button></div><div class="tdIndB" style="margin-top:12px"><button class="btn pri" id="czOk">Çoğalt</button><button class="btn" id="czIp">Vazgeç</button></div></div>';
      document.body.appendChild(d); let yon='sag';
      d.onclick=ev=>{ if(ev.target===d){ d.remove(); return; } const y=ev.target.closest('[data-cy]'); if(y){ yon=y.dataset.cy; d.querySelectorAll('[data-cy]').forEach(q=>q.classList.toggle('on',q===y)); return; } if(ev.target.id==='czIp'){ d.remove(); return; }
        if(ev.target.id==='czOk'){ const n=Math.max(1,Math.min(30,Math.round(+d.querySelector('#czN').value)||1)), g=Math.max(0,+d.querySelector('#czG').value||0); const b=bbox(i); const vx={sag:1,sol:-1,asagi:0,yukari:0,capraz:1}[yon], vy={sag:0,sol:0,asagi:1,yukari:-1,capraz:1}[yon]; const st=(vx?Math.abs(b.w):0)*Math.abs(vx)+g, sv=(vy?Math.abs(b.h):0)*Math.abs(vy)+g; snapshot(); let last=null; for(let k=1;k<=n;k++){ const c=Object.assign({},i,{id:UID++,x:i.x+vx*st*k,y:i.y+vy*sv*k,role:null}); if(i.t==='qr') c.auto=false; S.items.push(c); last=c; } if(last) S.sel=last.id; d.remove(); panel(); oz(); ciz(); } };
      setTimeout(()=>{ const q=d.querySelector('#czN'); if(q){ q.focus(); q.select(); } },30); }
    function ekle(it){ snapshot(); S.items.push(it); S.sel=it.id; oz(); ciz(); }
    const on=(t,fn)=>{ root._tdL=root._tdL||{}; if(root._tdL[t]) root.removeEventListener(t,root._tdL[t]); root._tdL[t]=fn; root.addEventListener(t,fn); };
    on('dragstart',e=>{ const b=e.target.closest&&e.target.closest('button'); if(!b||!e.dataTransfer) return; if(b.dataset.fk!=null) e.dataTransfer.setData('text/aipro-foto','f'+b.dataset.fk); else if(b.dataset.uk!=null) e.dataTransfer.setData('text/aipro-foto','u'+b.dataset.uk); else if(b.dataset.bk) e.dataTransfer.setData('text/aipro-foto','b'+b.dataset.bk); else if(b.dataset.st) e.dataTransfer.setData('text/aipro-foto','s'+b.dataset.st); else if(b.dataset.tx) e.dataTransfer.setData('text/aipro-foto','x'+b.dataset.tx); else return; e.dataTransfer.effectAllowed='copy'; });
    on('click',async e=>{ const b=e.target.closest('button'); if(!b||!S.started&&!b.dataset.f) return;
      if(b.id==='tdKaydet'){ S._ks=S.hist?S.hist.length:0; if(await kaydet()){ b.textContent='Kaydedildi ✓'; setTimeout(()=>{ b.textContent='Kaydet'; },1500); } return; }
      if(b.dataset.pa){ const r=(S.projeler||[]).find(x=>x.id===b.dataset.pa); if(r) projeAc(r); return; }
      if(b.dataset.ps){ await DB.del(b.dataset.ps); S.projeler=await DB.all(); panel(); return; }
      if(b.dataset.mr!=null){ const col=S.marka[+b.dataset.mr]; snapshot(); const i=cur(); if(i&&i.t==='logo'){ i.tint=col; } else if(i&&i.t!=='image'){ i.color=col; } else S.bg.renk=col; oz(); ciz(); return; }
      if(b.id==='mrEkle'){ const v=$('#mrC').value; if(!S.marka.includes(v)&&S.marka.length<12){ S.marka.push(v); try{ localStorage.setItem('aipro_marka',JSON.stringify(S.marka)); }catch(_){} } panel(); return; }
      if(b.id==='mrTemizle'){ S.marka=[]; try{ localStorage.removeItem('aipro_marka'); }catch(_){} panel(); return; }
      if(b.id==='tdYeni'){ if(S.hist&&S.hist.length>(S._ks||0)&&!confirm('Kaydetmediğin değişiklikler kaybolacak. Tasarımdan çıkılsın mı?')) return; S._ks=0; if(ctx.ana){ ctx.ana(); return; } baslangic(); cv=null; c=null; return; }
      if(b.id==='tdNext'){ gez(1); return; } if(b.id==='tdPrev'){ gez(-1); return; }
      if(b.dataset.mb){ const m=b.dataset.mb; if(m==='duz'){ const q=cur(); if(q) metinDuz(q); return; } S.mt=m==='geri'?null:m; oz(); return; }
      if(b.dataset.mf!=null&&b.classList.contains('mbF')){ const q=cur(); if(q){ snapshot(); q.font=b.dataset.mf||null; oz(); ciz(); } return; }
      if(b.id==='tdDone'){ const ed=document.getElementById('mbEd'); if(ed) ed.blur(); S.mt=null; S.sel=null; S.bgSel=false; sideUi(); oz(); ciz(); boyutla(); return; }
      { const k2=b.closest('[data-k2]'); if(k2){ const rb=root.querySelector('#tdRail [data-k="'+k2.dataset.k2+'"]'); if(rb) rb.click(); return; } }
      if(b.closest('#tdRail')){ if(innerWidth<=860){ const cl=document.body.classList; if(S.tab===b.dataset.k&&cl.contains('pOpen')){ cl.remove('pOpen'); boyutla(); return; } cl.add('pOpen'); } S.tab=b.dataset.k; if(S.tab==='proje'&&S.projeler===null){ panel(); S.projeler=await DB.all(); } panel(); boyutla(); if(S.tab==='foto'&&S.lib===null){ S.lib=[]; try{ S.lib=(ctx.kutuphane?await ctx.kutuphane():[])||[]; }catch(_){ S.lib=[]; } if(S.tab==='foto') panel(); } return; }
      if(b.dataset.sd){ yuz(b.dataset.sd); return; }
      if(b.dataset.bos){ bosYap(); return; }
      if(b.dataset.efk!=null){ const tg=efTarget(); if(tg){ snapshot(); tg.o.efekt=b.dataset.efk||null; tg.o.efU=true; panel(); ciz(); } return; }
      if(b.dataset.sfm){ const fm=b.dataset.sfm, li=+b.dataset.sli; varSifirla(); if(fm!==S.fmt) fmtDegis(fm); uygula(li); return; }
      if(b.dataset.li!=null){ varSifirla(); uygula(+b.dataset.li); return; }
      if(b.dataset.th2!=null){ snapshot(); const eski=Th(); S.th=+b.dataset.th2; S.bg.renk=null; renkGecis(eski,Th()); panel(); ciz(); return; }
      if(b.dataset.fm){ S.fotoMod=b.dataset.fm; panel(); return; }
      if(b.dataset.et){ S.ara=b.dataset.et; panel(); return; }
      if(b.dataset.fk!=null){ const x=fotoKaynak()[+b.dataset.fk]; if(x){ const im=await loadImg(x.url); if(!im) return alert('Fotoğraf açılamadı'); fotoUygula(im,S.fotoMod); } return; }
      if(b.dataset.uk!=null){ fotoUygula(S.ups[+b.dataset.uk].im,S.fotoMod); return; }
      if(b.dataset.bk){ bokehEkle(b.dataset.bk); return; }
      if(b.dataset.bk2==='seed'){ const q=cur(); if(q&&q.t==='bokeh'){ snapshot(); q.seed=1+Math.floor(Math.random()*9999); ciz(); } return; }
      if(b.dataset.sh){ const k=b.dataset.sh, W=F().w,H=F().h, a=Th().ac; let n;
        if(k==='qr') n=mk({t:'qr',text:webOf(S.fld),auto:true,x:W/2,y:H/2,w:Math.round(Math.min(W,H)*.34),h:Math.round(Math.min(W,H)*.34),color:'#111111',bg:'#FFFFFF'}); else if(k==='rect') n=Rc(W*.3,H*.4,W*.4,H*.2,a); else if(k==='yuvar') n=Rc(W*.3,H*.4,W*.4,H*.16,a,{radius:60}); else if(k==='circle') n=Ci(W/2,H/2,W*.4,a); else if(k==='cizgi') n=Rc(W*.2,H*.5,W*.6,10,a); else if(k==='ince') n=Rc(W*.15,H*.5,W*.7,3,a); else if(k==='dikey') n=Rc(W*.5-1.5,H*.25,3,H*.5,a); else if(k==='frame') n=mk({t:'shape',kind:'frame',x:W/2,y:H/2,w:W*.7,h:H*.6,color:a,lw:10});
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
      if(b.id==='tsLogoEkle'){ if(!S.items.some(i=>i.t==='logo')) ekle(mk({t:'logo',x:F().w/2,y:F().h*.12,w:logoW(S.logo)})); return; }
      if(b.id==='tsLogoSil'){ S.logo=null; S.items=S.items.filter(x=>x.t!=='logo'||false); try{ localStorage.removeItem('aipro_logo'); }catch(_){} try{ ctx.logoSil&&ctx.logoSil(); }catch(_){} panel(); oz(); ciz(); return; }
      if(b.id==='tsAyna'){ uygula(S.li,!S.flip); return; }
      if(b.dataset.yol==='var'){ bununla(); return; }
      if(b.id==='bnInd'){ const t=$('#tsInd'); if(t) t.click(); return; }
      if(b.id==='bnFark'){ farkliTasarim(); return; }
      if(b.dataset.yol==='kendin'){ varKapat(); S.tab='ogeler'; panel(); boyutla(); return; }
      if(b.id==='vKapat'){ varKapat(); return; }
      if(b.dataset.vk!=null){ const v=(S.vlist||[])[+b.dataset.vk]; if(v) varUygula(v); return; }
      if(b.dataset.tf){ if(S.sek){ S.sek=''; if(b.dataset.tf===S.fmt){ panel(); return; } } fmtDegis(b.dataset.tf); return; }
      if(b.dataset.tx){ metinEkle(b.dataset.tx); return; }
      if(b.id==='tsFark'){ varKapat(); farkliTasarim(); return; }
      if(b.id==='tsGeri'){ geri(); return; }
      if(b.id==='tsInd'){ if(window.UYE_KAPI&&!UYE_KAPI('Tasarımını indirmek')) return; if(window.KOTA_KAPI&&!KOTA_KAPI(1)) return; if(document.querySelector('.tdIndD')) return; const f=F(); const d=document.createElement('div'); d.className='mdl tdIndD';
        d.innerHTML='<div class="mdlK" role="dialog" aria-modal="true" style="width:min(420px,100%)"><h2>İndirme biçimi</h2><p class="muted small">'+(f.cift?'Ön ve arka yüz birlikte iner. ':'')+'Ekranda ve sosyal medyada PNG ya da JPEG, matbaaya vereceksen PDF kullan.</p><div class="tdIndB"><button class="btn pri" data-fm="png"><b>PNG</b><small>Yüksek kalite, saydamlık korunur</small></button><button class="btn" data-fm="jpeg"><b>JPEG</b><small>Küçük dosya</small></button><button class="btn" data-fm="pdf"><b>PDF</b><small>Baskı için'+((f.kart||f.brosur||f.a4||f.k3||Math.max(f.w,f.h)>=2000)?' · 300 dpi, gerçek ölçü':'')+'</small></button></div>'+(f.bas?'<label>Taşma payı (matbaa kesim payı)</label><select id="tdTas"><option value="5">5 mm (önerilen)</option><option value="3">3 mm</option><option value="0">Taşma payı yok</option></select><p class="muted small">Tasarım her kenara bu kadar uzatılır. Matbaa bitmiş ölçüden keser.</p><label class="mdlHak"><input type="checkbox" id="tdKes" checked><span>Kesim çizgisini kırmızı göster</span></label><p class="muted small">Bitmiş ölçüyü ince kırmızı çizgiyle gösterir. Matbaaya vereceğin dosyada bu kutuyu kapat, yoksa çizgi basılır.</p>':'')+'<div class="row" style="margin-top:12px"><button class="btn" data-fm="">Vazgeç</button></div></div>';
        document.body.appendChild(d); d.onclick=async ev=>{ if(ev.target===d){ d.remove(); return; } const fb=ev.target.closest('[data-fm]'); if(!fb) return; const fm=fb.dataset.fm, ts=d.querySelector('#tdTas'), tas=ts?+ts.value:0, kc=d.querySelector('#tdKes'), kes=!!(kc&&kc.checked); d.remove(); if(!fm) return; await indirYap(fm,tas,kes); }; return; }
      if(b.id==='tsGon'){ const no=sablonNo(); const w=(ctx.wa||'').replace(/\D/g,''); ctx.talepAc&&ctx.talepAc({baslik:'AI Pro\'ya gönder: '+no,aciklama:'Yaptırmak istediğiniz şablonun numarasını yazınız, fotoğraflarınızı ve tekstlerinizi bize iletiniz. Danışmanlarımız en kısa sürede tasarımınızı panelinize yükleyecek.',ipucu:'Tekstlerin ve isteklerin (başlık, telefon, adres, renk, fotoğraf sayısı...)',alanlar:[['Şablon numarası','Örn. ELN-03',sablonKod()||no]],ozet:'Şablon no: '+(sablonKod()||'-')+'\nBoyut: '+F().ad+'\nBaşlık: '+(S.fld.baslik||'-')+'\nAlt yazı: '+(S.fld.alt||'-')+'\nFirma: '+(S.fld.firma||'-')+'\nİletişim: '+(S.fld.iletisim||'-'),wa:w?('https://wa.me/'+w+'?text='+encodeURIComponent('Merhaba, '+no+' şablonunu yaptırmak istiyorum. Fotoğraflarımı gönderiyorum.')):''}); return; }
      if(b.dataset.a2==='bgserbest'){ snapshot(); bgSerbest(); panel(); oz(); ciz(); return; }
      if(b.dataset.a2==='bgsifir'){ snapshot(); S.bg.z=1; S.bg.ox=0; S.bg.oy=0; oz(); ciz(); return; }
      if(b.dataset.a2==='bgsil'){ snapshot(); S.bg.foto=null; S.bgSel=false; yaziRengi(); panel(); oz(); ciz(); return; }
      const i=cur(), a=b.dataset.a;
      if(i&&i.t==='logo'&&b.dataset.lr!=null){ snapshot(); i.tint=b.dataset.lr||null; oz(); ciz(); return; }
      if(i&&i.t==='logo'&&b.dataset.lz){ snapshot(); i.plate=b.dataset.lz==='auto'?null:b.dataset.lz; oz(); ciz(); return; }
      if(a==='coz'&&i){ cozAc(i); return; }
      if(i&&b.dataset.rz!=null){ snapshot(); const z=b.dataset.rz; i.rot=z==='h'?0:z==='v'?90:((((i.rot||0)+ +z+180)%360+360)%360)-180; if(i.rot===-180) i.rot=180; oz(); ciz(); return; }
      if(i&&b.dataset.kl&&i.h!=null){ snapshot(); i.h=+b.dataset.kl; oz(); ciz(); return; }
      if(a&&i){ snapshot(); if(a==='sil'){ S.items=S.items.filter(x=>x.id!==i.id); S.sel=null; } else if(a==='on'){ S.items=S.items.filter(x=>x.id!==i.id).concat(i); } else if(a==='arka'){ S.items=[i].concat(S.items.filter(x=>x.id!==i.id)); } else if(a==='bir'||a==='geri'){ sirala(i,a); } else if(a==='ort'){ i.x=F().w/2; } else if(a==='slotsil'){ i.img=null; } else if(a==='kop'){ const n=Object.assign({},i,{id:UID++,x:i.x+40,y:i.y+40}); if(n.role) n.role=null; S.items.push(n); S.sel=n.id; } oz(); ciz(); return; }
      if(!i) return;
      if(b.dataset.s){ snapshot(); i.size=Math.max(16,Math.min(400,i.size+ +b.dataset.s)); oz(); ciz(); return; }
      if(b.dataset.k==='b'){ snapshot(); i.weight=i.weight>=800?500:800; oz(); ciz(); return; }
      if(b.dataset.al){ i.align=b.dataset.al; oz(); ciz(); return; }
      if(b.dataset.g){ snapshot(); i.shadow=b.dataset.g; oz(); ciz(); return; } });
    on('change',e=>{ const t=e.target; if(t.id==='tdSek'){ S.sek=t.value; panel(); return; } if(t.id==='oSlot'){ const fl0=t.files&&t.files[0], sl=cur(); if(fl0&&sl){ snapshot(); loadImg(URL.createObjectURL(fl0)).then(im=>{ if(im){ sl.img=im; oz(); ciz(); } }); } return; } if(t.id==='tdOW'||t.id==='tdOH'){ const v=Math.max(100,Math.min(6000,Math.round(+t.value)||1080)); t.value=v; if(S.fmt==='ozel'&&FORMATS.ozel[t.id==='tdOW'?'w':'h']!==v){ snapshot(); FORMATS.ozel[t.id==='tdOW'?'w':'h']=v; boyutla(); S.hist.pop(); uygula(S.li); } return; } if(t.id==='tdFmt'){ snapshot(); const was=lays(F()); S.fmt=t.value; if(lays(F())!==was) S.li=0; else S.li=Math.min(S.li,lays(F()).length-1); boyutla(); S.hist.pop(); uygula(S.li); }
      if(t.id==='tsFoto'||t.id==='tsLogo'){ const fs=[...t.files]; fs.forEach(f=>{ if(f.size>12*1024*1024){ alert(f.name+' 12 MB üstünde'); return; } const rd=new FileReader(); rd.onload=async()=>{ const im=await loadImg(rd.result); if(!im) return;
          if(t.id==='tsLogo'){ snapshot(); S.logo=im; try{ localStorage.setItem('aipro_logo',rd.result); }catch(_){} try{ ctx.logoKaydet&&ctx.logoKaydet(f); }catch(_){} if(!S.items.some(x=>x.t==='logo')){ const ln=mk({t:'logo',x:F().w/2,y:F().h*.12,w:logoW(im)}); S.items.push(ln); S.sel=ln.id; S.bgSel=false; } panel(); oz(); ciz(); }
          else{ S.ups.push({im,url:rd.result}); if(fs.length===1) fotoUygula(im,S.fotoMod); panel(); } }; rd.readAsDataURL(f); }); t.value=''; } });
    on('input',e=>{ const t=e.target, i=cur();
      if(t.id==='tdAra'||t.id==='tdAra2') return;
      if(t.id==='tdSek'){ S.sek=t.value.trim(); clearTimeout(S._sq); S._sq=setTimeout(()=>{ const g=$('#tdSekG'); if(!g) return; g.innerHTML=S.sek?sekGrid():''; if(!S.sek){ panel(); const q=$('#tdSek'); if(q) q.focus(); return; } thumbCiz(); },180); return; }
      if(t.id==='tdAd'){ S.ad=t.value; return; }
      if(t.id==='fAra'){ S.ara=t.value; clearTimeout(S._ft); S._ft=setTimeout(()=>{ const g=$('#fG'); if(g){ const L=fotoKaynak(); g.innerHTML=L.length?L.map((x,k)=>'<button draggable="true" data-fk="'+k+'" title="'+esc(x.etiket||x.ad)+'"><img src="'+esc(x.thumb)+'" alt="" loading="lazy"></button>').join(''):'<p class="muted small" style="grid-column:1/-1">Sonuç yok.</p>'; } },150); return; }
      if(t.id==='tsKonu'){ const d=days[+t.value]; if(d){ S.fld.baslik=headline(d); S.ara=d.ad.replace(/ Günü| Bayramı| Haftası/g,'').trim(); $('#tsB').value=S.fld.baslik; alanGuncelle(); ciz(); } return; }
      if(['tsB','tsA','tsF','tsT','tsS'].includes(t.id)){ S.fld[{tsB:'baslik',tsA:'alt',tsF:'firma',tsT:'iletisim',tsS:'slogan'}[t.id]]=t.value; alanGuncelle(); ciz(); return; }
      if(t.id==='tsDim'||t.id==='bgD'){ S.bg.dim=t.value/100; ciz(); return; }
      if(t.id==='bgZ'){ S.bg.z=Math.max(1,Math.min(4,t.value/100)); const g=bgGeo(fxSrc(S.bg.foto,S.bg.efekt),F().w,F().h); S.bg.ox=g.ox; S.bg.oy=g.oy; ciz(); return; }
      if(t.id==='bR'){ S.bg.renk=t.value; ciz(); return; }
      if(!i) return;
      if(t.id==='oT'){ i.text=t.value; i.auto=false; if(i.role==='baslik') S.fld.baslik=t.value; else if(i.role==='alt') S.fld.alt=t.value; else if(i.role==='firma') S.fld.firma=t.value; else if(i.role==='slogan') S.fld.slogan=t.value; ciz(); }
      else if(t.id==='oS'){ const v=+t.value; if(v>=16&&v<=400){ i.size=v; ciz(); } }
      else if(t.id==='oLc'){ i.tint=t.value; ciz(); }
      else if(t.id==='oC'){ i.color=t.value; ciz(); } else if(t.id==='oF'){ i.font=t.value||null; ciz(); }
      else if(t.id==='oA'){ i.alpha=t.value/100; ciz(); }
      else if(t.id==='oUz'){ i.w=Math.max(4,+t.value); ciz(); }
      else if(t.id==='oKl'||t.id==='oKn'){ const v=Math.max(1,+t.value||1); i.h=v; const o=root.querySelector(t.id==='oKl'?'#oKn':'#oKl'); if(o) o.value=v; ciz(); }
      else if(t.id==='oLw'){ i.lw=+t.value; ciz(); }
      else if(t.id==='oRt'||t.id==='oRn'){ let v=Math.max(-180,Math.min(180,Math.round(+t.value||0))); i.rot=v; const o=root.querySelector(t.id==='oRt'?'#oRn':'#oRt'); if(o) o.value=v; ciz(); }
      else if(t.id==='oRd'){ i.radius=+t.value/200*Math.min(i.w,i.h); ciz(); } else if(t.id==='oB'){ const r=i.h?i.h/i.w:0; i.w=+t.value; if(r) i.h=i.w*r; ciz(); }
      else if(t.id==='oR'){ i.rad=t.value/100; ciz(); }
      else if(t.id==='oBk'){ const r=i.h/i.w; i.w=+t.value; i.h=i.w*r; ciz(); }
      else if(t.id==='oG'){ i.gp=+t.value; ciz(); }
      else if(t.id==='oGc'){ i.sc=t.value; ciz(); } });
    const tus=e=>{ if(!document.body.contains(root)||!S.started||!root.querySelector('#tdC')) return; const tag=(e.target.tagName||'').toLowerCase(); const yazi=tag==='input'||tag==='textarea'||tag==='select'||e.target.isContentEditable; const i=cur();
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){ if(yazi&&tag!=='select') return; e.preventDefault(); geri(); return; }
      if(!i&&!yazi&&(e.key==='Delete'||e.key==='Backspace')&&S.bg&&S.bg.foto){ e.preventDefault(); snapshot(); S.bg.foto=null; S.bgSel=false; yaziRengi(); panel(); ciz(); return; }
      if(!i||yazi) return;
      if(e.key==='Delete'||e.key==='Backspace'){ e.preventDefault(); snapshot(); S.items=S.items.filter(x=>x.id!==i.id); S.sel=null; oz(); ciz(); }
      else if(e.key==='Escape'){ S.sel=null; oz(); ciz(); }
      else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'){ e.preventDefault(); snapshot(); const n=Object.assign({},i,{id:UID++,x:i.x+40,y:i.y+40,role:null}); S.items.push(n); S.sel=n.id; oz(); ciz(); }
      else if(e.key.startsWith('Arrow')){ e.preventDefault(); const st=e.shiftKey?20:4; if(!e._k){ snapshot(); } if(e.key==='ArrowLeft') i.x-=st; if(e.key==='ArrowRight') i.x+=st; if(e.key==='ArrowUp') i.y-=st; if(e.key==='ArrowDown') i.y+=st; ciz(); } };
    if(window.__tdTus) document.removeEventListener('keydown',window.__tdTus); window.__tdTus=tus; document.addEventListener('keydown',tus);
    if(window.__tdRs) removeEventListener('resize',window.__tdRs); window.__tdRs=()=>{ if(cv&&document.body.contains(cv)){ boyutla(); ciz(); } }; addEventListener('resize',window.__tdRs);

    /* ---- açılış ---- */
    (async()=>{
      try{ if(ctx.start&&ctx.start.logoData) S.logo=await loadImg(ctx.start.logoData); }catch(_){}
      if(!S.logo){ try{ const u=ctx.logoUrl?await ctx.logoUrl():null; if(u) S.logo=await loadImg(u); }catch(_){} }
      if(!S.logo){ try{ const d=localStorage.getItem('aipro_logo'); if(d) S.logo=await loadImg(d); }catch(_){} }
      try{ if(S.logo&&S.started&&S.bos&&!S.items.length&&!S.hist.length&&!F().cift){ const lg=otoLogo(); if(lg){ S.items.push(lg); oz(); ciz(); } } }catch(_){}
      try{ if(S.logo&&S.started&&ctx.start&&ctx.start.lg&&!F().cift&&!S.items.some(x=>x.t==='logo')){ const lg=otoLogo(); if(lg){ S.items.push(lg); oz(); } } }catch(_){}
      try{ if(S.logo&&S.started&&!S.bos){ ciz(); } }catch(_){}
    })();
    const st=ctx.start;
    if(st&&st.proje){ projeAc(st.proje); }
    else if(st&&FORMATS[st.f]){ varSifirla(); const f0=FORMATS[st.f]; S.fmt=st.f; S.pid=null; S.ad=''; S.bg={foto:null,dim:.35,renk:null}; S.items=[]; S.li=st.i==null?0:st.i; S.flip=false; S.side='on'; KSIDE='on'; S.other=null; S.fld.slogan=''; S.fld.baslik=''; S.fld.alt=''; sosOrnek(S.li);
      S.th=f0.cift?((f0.kart?CARDTH:BROTH)[S.li]||0):((f0.fly||f0.belge)?1:0); S.bos=(st.i==null); if(S.bos) S.bg.renk='#FFFFFF'; editor(); }
    else baslangic();
    if(window.KAMERA_FOTO&&S.started!==false&&st&&FORMATS[st.f]){ setTimeout(()=>{ try{ bununla(); }catch(_){} },450); }
  }};
})();
