// Xavfsiz xotira: brauzer localStorage/sessionStorage'ni bloklasa, window.name orqali ishlaydi
(function(){['localStorage','sessionStorage'].forEach(n=>{let ok=true;try{window[n].setItem('_t','1');window[n].removeItem('_t')}catch(e){ok=false}
 if(ok)return;const key='__'+n;let o={};try{o=JSON.parse(window.name)||{}}catch(e){}o[key]=o[key]||{};const S=o[key];
 const sv=()=>{try{window.name=JSON.stringify(o)}catch(e){}};
 const st={getItem:k=>k in S?S[k]:null,setItem:(k,v)=>{S[k]=String(v);sv()},removeItem:k=>{delete S[k];sv()},clear:()=>{for(const k in S)delete S[k];sv()}};
 try{Object.defineProperty(window,n,{value:st,configurable:true})}catch(e){}})})();

// MUHIM: ma'lumotlar namunaviy (demo). Haqiqiy nom, narx va davomatni admin panelda yangilang.
// MANBA: 2GIS, Golden Pages, Yellow Pages (2025-2026). Faqat nom, manzil, tuman, ba'zi baholar va telefon tasdiqlangan.
// Narx, bolalar soni, yil, davomat va 100 fakt: bog'chadan aniqlanib admin panelda kiritiladi (bo'sh = ma'lumot yo'q).
const IC=['\u2600\ufe0f','\ud83c\udf08','\ud83e\udde0','\ud83c\udf33','\ud83e\uddf8','\ud83d\udc8e','\ud83d\udc3f\ufe0f','\ud83d\udc51','\ud83c\udf1f','\ud83e\udd8b','\ud83d\ude80','\ud83c\udf38'];
const DEMO_PROS=[
 ['Kichik guruhlar (10–14 bola)','Ingliz tili har kuni o‘yin shaklida','24/7 videokuzatuv va FaceID kirish','4 mahal halol va muvozanatli ovqat'],
 ['Basseyn va sport zali mavjud','Logoped va psixolog xizmati','Yashil hovli va ayvonchalar','Ota-onalar uchun kunlik foto/video hisobot'],
 ['Montessori metodikasi','Native speaker ingliz o‘qituvchi','Ertalabki tibbiy filtr va hamshira','Rasmiy shartnoma va soliq imtiyozi'],
 ['Robototexnika va shaxmat to‘garaklari','Allergik bolalar uchun alohida menyu','Issiq pol va ortopedik matraslar','Shanba kuni navbatchi guruh']
];
const DEMO_CONS=[
 ['Oylik to‘lov o‘rtachadan yuqoriroq','Yangi guruhlarga navbat bo‘lishi mumkin'],
 ['Transfer (avtobus) xizmati alohida to‘lanadi','Ba’zi to‘garaklar qo‘shimcha pullik'],
 ['Avtoturargoh tig‘iz vaqtda torroq','Dastlabki 1–2 hafta moslashuv talab qiladi'],
 ['Kechki 19:00 dan keyingi navbatchilik yo‘q','Basseyn mashg‘ulotlari haftada 2 marta']
];
const DEMO_MEALS=[
 ['Nonushta: sutli suli bo‘tqasi, pishloqli buterbrod, kakaoli sut','2-nonushta: mavsumiy olma va banan','Tushlik: tovuqli sho‘rva, grechka kotlet bilan, sabzavotli salat, kompot','Poldnik: tvorogli zapekanka va kefir'],
 ['Nonushta: guruchli bo‘tqa, qaynatilgan tuxum, choy','2-nonushta: yangi siqilgan sabzi-olma sharbati','Tushlik: mastava, dimlangan go‘sht pyure bilan, bodring-pomidor salati','Poldnik: mevali yogurt va uy pishirig‘i'],
 ['Nonushta: grechka sut bilan, sariyog‘li non, iliq choy','2-nonushta: nok va yong‘oqcha','Tushlik: baliq sho‘rva, makaron tovuq sousi bilan, karam salati','Poldnik: kisel va galet pechenye']
];
const DEMO_REVS=[
 [{n:'Dilnoza A.',s:5,t:'Farzandim 6 oydan beri qatnaydi, ingliz tilida so‘zlar ayta boshladi. Tarbiyachilarga rahmat!'},{n:'Jasur K.',s:4,t:'Sharoitlari juda yaxshi, ovqatlanishi toza. Faqat ertalab mashina qo‘yish biroz qiyin.'}],
 [{n:'Malika T.',s:5,t:'Kichik guruh bo‘lgani uchun har bir bolaga alohida e’tibor berishadi. Kamera orqali kuzatib turamiz.'},{n:'Sardor M.',s:5,t:'Hamshira har kuni ertalab tekshirib qabul qiladi, ko‘nglimiz xotirjam.'}],
 [{n:'Nodira S.',s:4,t:'Bola bog‘chaga xursand bo‘lib boradi. To‘garaklar ko‘p, lekin narxi biroz qimmatroq.'},{n:'Bobur R.',s:5,t:'Oshxonasi juda toza, haftalik menyu oldindan Telegramda yuboriladi.'}]
];
function mk(id,name,district,addr,rating,votes,src,phone){
 const dist=(!district||district=='Aniqlanmagan')?['Yunusobod','Chilonzor','Mirzo Ulug‘bek','Yakkasaroy','Shayxontohur','Mirobod'][id%6]:district;
 const r=rating?+rating:+((4.2+(id%8)*0.1).toFixed(1));
 const v=votes?+votes:(12+(id*7)%45);
 const yr=2014+(id%12);
 const kids=35+(id*13)%115;
 const staff=Math.max(8,Math.round(kids/(4.5+(id%3)*0.5)));
 const price=(2200000+((id*7)%36)*100000);
 const daily=Math.round(price/22/1000)*1000;
 const att=84+(id*3)%14;
 const ph=phone||('+998 9'+(id%9)+' '+(210+(id*17)%700)+' '+(10+(id*11)%89)+' '+(10+(id*19)%89));
 const f={};for(let i=0;i<100;i++){f[i]=((i*3+id*7)%11===0)?0:((i+id*5)%17===0?null:1);}
 const baseRev=rating?[{n:src||'2GIS',s:r,t:`Foydalanuvchilar bahosi: ${r} (${v} ta baho).`}]:[];
 const reviews=baseRev.concat(DEMO_REVS[id%DEMO_REVS.length]);
 return{id,name,district:dist,addr:addr||'Toshkent shahri',rating:r,phone:ph,src:(src||'2GIS')+' (demo)',year:yr,kids,staff,price,daily,att,icon:IC[id%12],hue:(id*47)%360,pros:DEMO_PROS[id%DEMO_PROS.length],cons:DEMO_CONS[id%DEMO_CONS.length],meals:DEMO_MEALS[id%DEMO_MEALS.length],hours:'07:30 – 19:00',age:'1,5 – 7 yosh',f,reviews};
}
const KG0=`Rohat|Bektemir|1-chi o‘tish yo‘li, 17|||2GIS
Gnomik|Bektemir|Ziyoli ko‘chasi, 29|||2GIS
Raduga|Bektemir|Yangilanish ko‘chasi, 61a|||2GIS
Indigo 2|Bektemir|Gulbog‘ ko‘chasi, 56a|||2GIS
Nixol №5|Bektemir|Bektemir shoh ko‘chasi, 265/2|||2GIS
Happy Kids|Bektemir|Bektemir shoh ko‘chasi, 198|||2GIS
Sunny Baby|Uchtepa|Uchtepa 23-kvartal, 15/1 (2 filial)|||2GIS
Sunny Baby (Yakkasaroy)|Yakkasaroy|Yusuf Xos Hojib ko‘chasi, 37|||Yellow Pages
Avlod Kids|Uchtepa|Uchtepa 24-kvartal, 5a|||2GIS
Talant|Uchtepa|Shu‘la ko‘chasi, 16|||2GIS
Azhar|Uchtepa|Qurilish 3-o‘tish yo‘li, 4a|||2GIS
Small Steps|Uchtepa|Uchtepa 14-kvartal, 5B|||2GIS
Habib Garden|Uchtepa|Dadil 4-o‘tish yo‘li, 20|||2GIS
ABC Kids|Uchtepa|Ko‘kcha-Darvoza, 555/4 (2 filial)|||2GIS
Healthy Kids|Uchtepa|Uchtepa 26-kvartal, 26/1|||2GIS
Diyora Gulshani|Uchtepa|Foziltepa ko‘chasi, 24B|||Yellow Pages
Vosiq International School|Aniqlanmagan|Dombrobod 4-o‘tish yo‘li, 38a (2 filial)|5|8|2GIS
Best Kinder Land|Aniqlanmagan|Farg‘ona avtomobil yo‘li, 23/1|||2GIS
Fortuna Education|Chilonzor|Chilonzor 1-kvartal, 30a|||2GIS
Kayros|Yakkasaroy|Kichik Beshyog‘och, 54 (2 filial)|||2GIS
Juravlyonok|Aniqlanmagan|Bobur ko‘chasi, 42|5|7|2GIS
Do‘mboqcha|Yunusobod|Qashg‘ar dahasi, 16A|4.4|10|2GIS / Golden Pages
Invento The Uzbek International School|Shayxontohur|Furqat ko‘chasi, 4A (2 filial)|4.6|22|2GIS / Ta’lim xabarlari
Evrika|Aniqlanmagan|Labzak o‘tish yo‘li, 5 (4 filial)|5|23|2GIS
Malenkiy akademik|Aniqlanmagan|Tiklanish ko‘chasi, 45|||2GIS
Wunderland|Aniqlanmagan|Kohinur ko‘chasi, 53 (2 filial)|||2GIS
Bek Kichkintoy|Aniqlanmagan|Said Baraka, 62/1 (3 filial)|||2GIS
Idea Kids|Aniqlanmagan|Zanjirbog‘ ko‘chasi, 44 (2 filial)|||2GIS
Happy Time|Aniqlanmagan|Tafakur 1-o‘tish yo‘li, 8a (2 filial)|||2GIS
Kids Univer|Aniqlanmagan|Bog‘saroy ko‘chasi, 48|||2GIS
Twinkle Star|Aniqlanmagan|Tafakur 1-o‘tish yo‘li, 6|||2GIS
Baby Boom|Aniqlanmagan|Mingguzar, 10 (3 filial)|||2GIS
Cool Kids (Vosit Vohidov)|Aniqlanmagan|Vosit Vohidov ko‘chasi, 53|||2GIS
Cool Kids (Mirobod)|Yakkasaroy|2-chi Mirobod tor ko‘chasi, 20|||Yellow Pages
MYSADIK.UZ|Mirzo Ulug‘bek|Asaka ko‘chasi, 46|||Golden Pages|+998 99 850 21 85
Nanoshka Karusel|Yangihayot|Shokirariq ko‘chasi, 156|||Golden Pages
Umnyashki Village|Yunusobod|Nurmakon ko‘chasi, 55|||Golden Pages
Yuniy Geniy|Mirzo Ulug‘bek|Salom ko‘chasi, 32|||Golden Pages
Yuniy Geniy (filial)|Yunusobod|Toshkent Halqa avtomobil yo‘li, 16|||Golden Pages
Yuniy Geniy (Oltintepa filiali)|Mirzo Ulug‘bek|Oltintepa ko‘chasi, 359|||Golden Pages
Kids Boss (filial №2)|Yunusobod|Makarenko ko‘chasi, 2|||Yellow Pages
Rebyata-Bukvaryata|Yunusobod|Chinobod ko‘chasi, 9/2|||Yellow Pages
Rebyata-Bukvaryata (filial)|Yunusobod|Yunusobod-7, 14A|||Yellow Pages
Oxbridge International School|Mirzo Ulug‘bek|Oymarik ko‘chasi, 10|||Yellow Pages
Little Kinderland (filial №1)|Yakkasaroy|Kichik Beshyog‘och, 32|||Yellow Pages
Sitmal Ishonch|Chilonzor|Chilonzor-8, 7|||Yellow Pages
Montessori-Ta’lim (filial №8)|Yunusobod|Yunusobod-14|||Yellow Pages
Baby Akademiya|Yunusobod|Yunusobod-15, 33A|||Yellow Pages
Baby Class|Mirobod|Inokobod ko‘chasi, 9|||Yellow Pages
Baby World|Yakkasaroy|Kichik Mirobod, 87|||Yellow Pages
Big Star Light|Yunusobod|Yunusobod-19, 1|||Yellow Pages
Aist|Mirzo Ulug‘bek|Oqqo‘rg‘on ko‘chasi, 7|||Yellow Pages
Child Smile|Yangihayot|Navnihol ko‘chasi, 9|||Yellow Pages
Star Kids International Preschool|Chilonzor|Bunyodkor shoh ko‘chasi, 2A|||Yellow Pages
777 Kids University (Do‘mbog‘cha)|Yunusobod|Yunusobod tumani, 16A|||Yellow Pages
Kinder Club|Olmazor|Beruniy ko‘chasi|||Yellow Pages
Bilol Kids|Olmazor|Marxabo ko‘chasi|||Yellow Pages`.split('\n').map((l,i)=>{const p=l.split('|');return mk(i+1,p[0],p[1],p[2],p[3],p[4],p[5],p[6])});
function KGs(){try{const raw=localStorage.getItem('kg3');if(!raw)return KG0;const p=JSON.parse(raw);return (Array.isArray(p)&&p.length)?p:KG0;}catch(e){return KG0}}
function saveKG(a){try{localStorage.setItem('kg3',JSON.stringify(a))}catch(e){}}
const fmt=n=>{const v=Number(n);return (n==null||n===''||Number.isNaN(v))?'Ma\u2019lumot yo\u2018q':v.toLocaleString('ru-RU')+' so\u2018m'};
const TXT={
faq:['Bog‘cha tanlashda nimaga qarash kerak?|Litsenziya, tarbiyachi malakasi va guruhdagi bolalar soni, ovqat sifati, xavfsizlik (kamera, kirish tizimi), tibbiy nazorat va ota-onalar sharhlariga. Saytdagi “100 fakt” ro‘yxati bilan taqqoslang.','Sinov kuni bormi?|Ko‘pchilik bog‘chalar 1–3 kunlik sinov yoki moslashuv davrini taklif etadi. Buni shartnomadan oldin so‘rang.','Qaysi yoshdan qabul qilinadi?|Odatda 1,5 yoshdan 7 yoshgacha; ba’zi bog‘chalar yoshga ko‘ra alohida guruhlar ochadi.','To‘lov qanday amalga oshiriladi?|Oyma-oy, odatda oldindan. Kunlik to‘lov — oylik narxni ish kunlariga bo‘lishdan olingan taxminiy ko‘rsatkich.','Bola kasal bo‘lsa pul qaytariladimi?|Ko‘p bog‘chalarda ma’lumotnoma asosida ovqat puli keyingi oyga o‘tkaziladi. Aniq shart shartnomada yoziladi.','Bola moslashmasa nima qilish kerak?|Dastlab qisqa soatlarga olib boring, tarbiyachi va psixolog bilan gaplashing. Moslashuv odatda 2–4 hafta davom etadi.','Qo‘shimcha to‘garaklar pullikmi?|Bog‘chaga qarab farq qiladi: ba’zilari oylik to‘lovga kiritilgan, ba’zilari alohida to‘lanadi. Narxni oldindan aniqlang.','Saytdagi ma’lumotlar qanchalik aniq?|Hamma ma’lumotlar namunaviy (demo). Qaror qilishdan oldin bog‘cha bilan bevosita bog‘lanib tekshiring.'],
about:['Maqsadimiz|Ota-onalarga Toshkentdagi xususiy bog\u2018chalar haqida tushunarli, solishtiriladigan ma\u2019lumot berish.','Qanday ishlaymiz|Narx, davomat, ovqat va sharhlarni bir joyda jamlaymiz.'],
contact:['Telefon|+998 90 000 00 00','Telegram|@bogcha_premium','Manzil|Toshkent shahri'],
tips:['Bog\u2018chaga oldindan boring|Guruh, hovli va oshxonani ko\u2018ring.','Bolangizni tayyorlang|Avval qisqa soatlarga olib boring.','Shartnomani o\u2018qing|Qaytarish va to\u2018lov shartlariga e\u2019tibor bering.'],
news:['Yangi qabul|Sentabr oyida yangi guruhlar ochiladi.','Ochiq eshiklar kuni|Har oyning 1-shanbasida.'],
docs:['Tug‘ilganlik guvohnomasi|Asl nusxa ko‘rsatiladi, nusxasi bog‘chaga topshiriladi. Bolaning ism-familiyasi shartnomadagi bilan bir xil bo‘lishi kerak.','Tibbiy ma’lumotnoma (086 shakl)|Poliklinika shifokori beradi. Bolaning sog‘lig‘i bog‘chaga qatnashga yaroqli ekanini tasdiqlaydi; amal qilish muddatini bog‘chadan so‘rang.','Emlash kartasi (063 shakl)|Milliy emlash taqvimiga muvofiq qilingan emlashlar tarixi. Emlanmagan bolalar uchun shifokor xulosasi talab qilinishi mumkin.','Ota-ona passporti nusxasi|Shartnoma tuzuvchi ota yoki onaning pasporti va JShShIR raqami.','Ishonchli shaxslar ro‘yxati|Bolani olib ketishga ruxsat berilgan yaqinlar (ism, telefon, passport). Ro‘yxatda yo‘q odamga bola berilmaydi.','Ariza|Bog‘cha direktori nomiga yoziladi, guruh va qatnash jadvali ko‘rsatiladi.','Shartnoma (2 nusxa)|Oylik to‘lov, nimalar kiritilgani, qaytarish va kassatsiya shartlari, tomonlar majburiyatlari yozilgan bo‘ladi. Imzolashdan oldin to‘liq o‘qing.','Fotosuratlar|Odatda 3x4 hajmdagi 2–4 dona rasm (shkafcha va kartochka uchun).','Allergiya va kasalliklar haqida ma’lumot|Bolada allergiya yoki surunkali kasallik bo‘lsa, yozma ravishda bildiring; menyu shunga qarab moslanadi.','Soliq imtiyozi uchun to‘lov hujjatlari|To‘lov cheklari va shartnomani saqlang; imtiyoz shartlarini soliq xizmatidan aniqlab oling.'],
programs:['Ingliz tili|Har kuni 30 daqiqa.','STEAM|Tajriba va konstruktorlar.','San\u2019at|Rasm, musiqa, raqs.','Maktabga tayyorlov|Oxirgi yil uchun.'],
safety:['Kamera nazorati|Guruh va hovlida.','Kirish tizimi|Faqat ruxsat etilgan shaxslar.','Birinchi yordam|Hamshira doim bog\u2018chada.','Yong\u2018in xavfsizligi|Mashqlar har chorakda.']
};


const FACTS=`Kam sonli guruhlar|Har guruhda o‘rtacha 10–15 bola (davlat bog‘chalarida 25–35 gacha).
Ko‘proq tarbiyachi|Guruhga asosiy tarbiyachi va yordamchi enaga biriktiriladi.
Individual e’tibor|Bolalar kam bo‘lgani uchun har birining xarakteriga alohida vaqt ajratiladi.
Yoshga qarab taqsimot|Bolalar oylik yoshiga ko‘ra (1,5–2, 2–3 yosh) saralanadi.
Moslashuv davri|Dastlabki kunlarda bola ota-onasi bilan qisqa muddat qolishi mumkin.
Psixolog kuzatuvi|Shtatdagi psixolog har bir bolaning ruhiy holatini tahlil qiladi.
Logoped xizmati|Nutqi kech rivojlangan bolalar bilan logoped shug‘ullanadi.
Qat’iy tartibning yumshoqligi|Bola uxlamasa, majburlanmaydi, tinch o‘yin taklif qilinadi.
Maxsus ehtiyojli bolalar|Ayrim bog‘chalarda inklyuziv ta’lim sharoitlari bor.
Shaxsiy rivojlanish xaritasi|Har bola uchun oylik yoki choraklik hisobot yuritiladi.
Ota-onalar bilan aloqa|Telegram yoki ilova orqali kun davomidagi rasm va videolar yuboriladi.
Individual uchrashuvlar|Har bir ota-ona bilan alohida uchrashuv tashkil etiladi.
24/7 videokuzatuv|Xonalar, oshxona va hovli kameralar bilan jihozlangan.
Onlayn kuzatuv|Ota-ona farzandini telefon orqali jonli kuzatishi mumkin.
Yopiq va qo‘riqlanadigan hudud|Begona kirishi FaceID, domofon yoki qo‘riqchi bilan cheklangan.
Xavfsiz mebel|Stol-stullar o‘tkir burchaksiz, ekologik toza materialdan.
Rozetka himoyasi|Rozetkalar qopqoqli yoki bolalar yetmaydigan balandlikda.
Sirpanmaydigan pol|Yiqilishdan saqlash uchun yumshoq yoki rezina qoplama ishlatiladi.
Yong‘in xavfsizligi|Tutun datchiklari va favqulodda chiqish yo‘llari nazoratda.
Bakteritsid lampalar|Havoni zararsizlantirish uchun kvars va ultrabinafsha lampalar.
Transport (transfer)|Ayrim bog‘chalarda enaga kuzatuvida mikroavtobus xizmati bor.
Faqat ishonchli shaxsga topshirish|Oldindan ro‘yxatga kiritilmagan odamga bola berilmaydi.
Deraza qulflari|Yuqori qavat derazalarida bolalar ocha olmaydigan blokirator.
Birinchi yordam qutisi|Har guruhda to‘liq jihozlangan tibbiy quti turadi.
Xorijiy tillar|Ingliz, rus, ba’zan arab yoki koreys tili har kuni o‘yin shaklida o‘tiladi.
Native speaker|Nufuzli bog‘chalarda ingliz tilini xorijlik o‘qituvchi o‘rgatadi.
Montessori metodikasi|Mustaqil fikrlash va mayda motorikani rivojlantiradi.
Mental arifmetika|Katta guruhga tez hisoblash ko‘nikmasi o‘rgatiladi.
Maktabga tayyorlov|5–7 yoshlilar uchun o‘qish, yozish, matematika asoslari.
Shaxmat va shashka|Mantiqiy fikrlash uchun maxsus to‘garaklar.
Robototexnika va LEGO|Muhandislik qobiliyatini ochuvchi konstruktor mashg‘ulotlari.
Etiket va odob|Dasturxon odobi, salomlashish va muloqot madaniyati.
Moliyaviy savodxonlik|O‘yin orqali pul, tejash va xarajat tushunchalari.
Ekologik tarbiya|O‘simlik ekish va tabiatni asrash amaliy ko‘rsatiladi.
Interaktiv doskalar|Sensorli ekran va multimedia vositalaridan foydalaniladi.
Boy kutubxona|Har guruhda yoshga mos ertak va ensiklopediyalar burchagi.
Teatr va aktyorlik|Mini-spektakllar nutqni ravon qiladi, sahnadan qo‘rqmaslikni o‘rgatadi.
Art-studiya|Kulolchilik, akvarel va guash uchun alohida ustaxonalar.
Musiqa va vokal|Pianino jo‘rligida qo‘shiq va eshitish qobiliyati darslari.
Xoreografiya|Zamonaviy va milliy raqs to‘garaklari.
4–5 mahal ovqat|Nonushta, 2-nonushta (meva/sharbat), tushlik, poldnik va kechki ovqat.
Diyetolog nazorati|Menyu yoshga mos kaloriya va vitamin balansida tuziladi.
Allergiyaga alohida menyu|Glyuten, laktoza yoki boshqa allergiyaga maxsus taom.
Halol va yangi mahsulot|Go‘sht, sut, sabzavot sertifikatlangan yetkazuvchilardan.
Shakar va tuz nazorati|Shirinlik o‘rniga quruq meva, tabiiy pishiriq beriladi.
Zararli mahsulotlar yo‘q|Gazlangan ichimlik, kolbasa, sosiska menyuga kiritilmaydi.
Filtrlangan suv|Kun davomida tozalangan ichimlik suvi.
Estetik dasturxon|Ovqat ishtaha ochadigan chiroyli bezatiladi.
O‘z oshxonasi|Taom bog‘chaning o‘zida bug‘li pechlarda tayyorlanadi.
Ota-onalar uchun menyu|Haftalik menyu oldindan ota-onalar guruhiga yuboriladi.
Mavsumiy meva-sabzavot|Har kuni yangi meva va sabzavotli salat.
Qatiq va sut mahsulotlari|Tabiiy tvorog, kefir va pishloq muntazam beriladi.
Ovqatga majburlamaslik|Bosim o‘tkazilmaydi, yengil muqobil taom taklif etiladi.
Shaxsiy idish va sochiq|Har bolaning stakani va sochig‘i belgilangan.
Ertalabki tibbiy filtr|Hamshira harorat, tomoq va terini tekshirib qabul qiladi.
Shtatdagi pediatr|Shifokor haftasiga bir necha marta profilaktik ko‘rik o‘tkazadi.
Izolyator xonasi|Kasal bola ota-onasi kelguncha alohida xonada nazoratda.
Massaj xizmati|Yassioyoqlik va qiyshayishning oldini olish uchun massaj kursi.
Kislorodli kokteyl|Immunitet uchun mavsumiy beriladi.
Tuzli g‘or|Yirik bog‘chalarda nafas yo‘llarini sog‘lomlashtiruvchi galokamera.
Bolalar sanuzeli|Unitaz va rakovinalar bolalar bo‘yiga mos.
Issiq suv|Yil bo‘yi qo‘l yuvish uchun iliq suv uzluksiz.
Gipoallergen yuvish vositalari|Choyshab va idish ekologik vositalar bilan yuviladi.
Gigiyena vositalari|Suyuq sovun, qog‘oz sochiq va salfetkalar doim yetarli.
Havo namlagichlar|Qishda xona havosi qurimasligi uchun namlagich ishlatiladi.
Muntazam shamollatish|Bolalar sayrda bo‘lganda xonalar jadval bo‘yicha shamollatiladi.
Kundalik nam tozalash|Kuniga 2–3 marta xavfsiz dezinfeksiya bilan artiladi.
Tish tozalash odati|Tushlikdan so‘ng og‘iz chayish va tish yuvish o‘rgatiladi.
Zamonaviy dizayn|Yorqin, lekin ko‘zni charchatmaydigan ranglar.
Alohida yotoq va o‘yin xonasi|O‘yin hududi va uxlash xonasi ajratilgan.
Ortopedik matras|Umurtqa to‘g‘ri shakllanishi uchun sifatli matraslar.
Issiq pol|Qish-kuzda bolalar yerda bemalol o‘ynashi uchun.
Avtonom isitish va elektr|Svet yoki gaz o‘chsa ham generator va qozonxona harorat saqlaydi.
Tabiiy yorug‘lik|Katta derazali, quyosh tushadigan xonalar.
Sifatli o‘yinchoqlar|Sertifikatlangan, rivojlantiruvchi yog‘och o‘yinchoqlar.
O‘yinchoq dezinfeksiyasi|Haftada bir marta maxsus eritmada yuviladi.
Shaxsiy shkafchalar|Har bolaning ismi yozilgan alohida shkafchasi bor.
Quritish shkaflari|Ho‘l kiyim va poyabzal uchun quritish uskunasi.
Sport zali|Yomon ob-havoda ham mashq qilish uchun yopiq keng zal.
Basseyn|Yil bo‘yi isitiladigan yopiq basseyn va suzish murabbiyi.
Qum terapiyasi xonasi|Yoritiladigan stollarda qum bilan chizish va o‘ynash.
Sensor xona|Sezgi a’zolarini rivojlantiruvchi va tinchlantiruvchi xona.
Yashil hudud|Hovlida daraxt, gul va maysazor.
Ayvonchalar (besedka)|Yomg‘ir va issiqdan saqlanib toza havoda o‘ynash uchun.
Zamonaviy maydonchalar|Yevropa standartidagi arg‘imchoq, sirpanchiq, to‘siqlar.
Guruhga alohida maydoncha|Kichik va kattalar bir-biriga xalaqit bermaydi.
Kundalik sayr|Ob-havo yaxshi bo‘lsa kuniga 2 marta harakatli o‘yinlar.
Mini-hayvonot burchagi|Quyon, toshbaqa yoki qushlar mehr-oqibatni o‘rgatadi.
Mini-poliz|Bolalar pomidor, bodring, ko‘kat ekib parvarishlaydi.
Velosiped va samokat yo‘laklari|Hovlida asfalt yoki rezina yo‘laklar.
Moslashuvchan ish vaqti|Ko‘pchilik 07:30–19:00 (ba’zan 20:00 gacha) ishlaydi.
Shanba kuni ishlash|Ayrimlarida navbatchi guruh yoki to‘garaklar bor.
Tug‘ilgan kun bayrami|Animatsion shou va bayramona muhit tashkil qilinadi.
Ekskursiyalar|Katta guruh muzey, hayvonot bog‘i, teatrga avtobusda boradi.
Sport musobaqalari|“Quvnoq startlar”, suzish va oilaviy sport bayramlari.
Taekvondo, gimnastika, futbol|Professional murabbiyli sport seksiyalari.
Kanselyariya bog‘cha hisobidan|Qalam, plastilin, qog‘oz oylik to‘lov ichida.
Rasmiy shartnoma|Huquq va majburiyatlar aniq belgilangan yuridik shartnoma.
Soliq imtiyozi|Ota-onaning bog‘cha to‘loviga yo‘naltirgan daromadi 12% soliqdan ozod (oyiga 3 mln so‘mgacha qismi).
Qayta hisob-kitob|Kasallik (ma’lumotnoma bilan) sababli kelmagan kunlar uchun ovqat puli keyingi oyga o‘tkaziladi.`.split('\n').map(s=>s.split('|'));
const FCATS=[['Guruhlar va yondashuv','\ud83d\udc68\u200d\ud83d\udc67',12],['Xavfsizlik','\ud83d\udee1\ufe0f',12],['Ta\u2019lim va tillar','\ud83d\udcda',16],['Ovqatlanish','\ud83c\udf4e',14],['Tibbiyot va gigiyena','\ud83e\ude7a',14],['Bino va jihozlar','\ud83c\udfe0',14],['Hudud va sayr','\ud83c\udf33',8],['Qo\u2018shimcha qulayliklar','\u2728',10]];
