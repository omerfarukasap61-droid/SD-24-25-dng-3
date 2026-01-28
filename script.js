// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum ve Dolaşım 3. Döngü 24-25)
// NOT: Kaynak PDF'te "Tüm sorular standart ve doğru cevabı A seçeneğinde olacak şekilde sıralanmıştır" 
// ifadesi yer aldığı için, A şıkkı her zaman doğru cevap olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "24 yaş kadın hastanın 2 yıldır tozla artan burun akıntısı, hapşırık, burun kaşıntısı şikayetleri haftanın her günü oluyor. Şikayetleri uykusunu engellemiyor, günlük aktivitelerini ve okulunu engellemiyormuş ve VAS skoru 4 puan olarak tanımlıyor. Buna göre hastanın rinit sınıflaması aşağıdakilerden hangisi ile en doğru şekilde tanımlanabilir?",
    "options": [
      "Hafif persistan alerjik rinit",
      "Intermittan hafif alerjik rinit",
      "Intermittan orta-ağır alerjik rinit",
      "Orta-ağır persistan alerjik rinit",
      "Hiçbiri"
    ],
    "correctAnswer": "Hafif persistan alerjik rinit"
  },
  {
    "qNumber": "2",
    "question": "45 yaş erkek hasta boynundan bal arısı soktuktan 5 dakika sonra nefes darlığı, yutkunamama ve tüm vucudunda kaşıntılı kızarıklık olması üzerine acile başvuruyor. Tansiyon 65/42 mmHg, nabız: 100/dk oskültasyonda ronküs var, ss: 22/dk saptanıyor. Hastaya intravenoz serum fizyolojik, oksijen ve 10 ar dakika aralarla 3 kez adrenalin 0.3 mg intramuskuler uygulandıktan sonra şikayetleri azalıyor ancak tansiyon 80/55 mmHg ölçülüyor. Bu hastaya öncelikle hangi tedavi uygulanır?",
    "options": [
      "Adrenalin intravenöz infüzyonu",
      "Adrenalin 0.3 mg, intramuskuler",
      "Dopamin intravenöz infüzyonu",
      "Glukagon 1 mg, intravenöz",
      "H1 antihistaminik 1 ampul, intravenöz"
    ],
    "correctAnswer": "Adrenalin intravenöz infüzyonu"
  },
  {
    "qNumber": "3",
    "question": "Astım hastaları ile ilgili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Solunum fonksiyon testinde, reversibilitesi yüksek (>%15) olanların astım atak riskleri azalır",
      "Ayda 1 kutu SABA kullanan hastanın astım atak riski artar",
      "Viral solunum yolu enfeksiyonları, astım alevlenmesinin en yaygın tetikleyicileridir",
      "Aspirin kullanmak, astım atağına yol açabilir",
      "Düzenli oral kortikosteroid kullanan hastaların astım atağına bağlı ölüm riskleri artar"
    ],
    "correctAnswer": "Solunum fonksiyon testinde, reversibilitesi yüksek (>%15) olanların astım atak riskleri azalır"
  },
  {
    "qNumber": "4",
    "question": "34 yaşında erkek hastanın astımı mevcut ve en iyi PEF değeri 625 L/dk dır. Bu hasta astım atak ile başvurduğunda aşağıdakilerden hangileri olursa hafif-orta astım atağıdır?\nI. Kalp hızı 122 atim/dk\nII. PEF değeri 250 L/dk\nIII. Oksijen saturasyonu %92\nIV. Kısa cümlelerle konuşur\nV. Solunum sayısı 28/dk",
    "options": [
      "III, IV, V",
      "II, III, IV, V",
      "I, II, III, IV, V",
      "I, III",
      "I, II"
    ],
    "correctAnswer": "III, IV, V"
  },
  {
    "qNumber": "5",
    "question": "Astım nedeni ile tedavi alan hastanızın tetkiklerine baktığınızda hipopotasemi saptarsanız, aşağıdaki ilaç gruplarından hangisinin buna yol açma riski en yüksektir?",
    "options": [
      "Inhale uzun etkili beta2 agonistler",
      "Inhale kortikosteroidler",
      "Sistemik steroidler",
      "Inhale antikolinerjikler",
      "Antilökotrienler"
    ],
    "correctAnswer": "Inhale uzun etkili beta2 agonistler"
  },
  {
    "qNumber": "6",
    "question": "28 yaş kadın hastanın 2 yıldır astımı mevcut, astım tedavisi almıyor, astım tanısı kanıtlı, haftada 2-3 kez nefes darlığı, hırıltı şikayeti olurmuş. Ancak 3-4 gündür artan nefes darlığı, hırıltı, öksürük nedeniyle atak ile size başvuruyor. Solunum fonksiyon testinde öncesine göre düşüş mevcut, hafif obstruksiyonu var. Hastaya düzenli astım tedavisi için aşağıdaki tedavilerden hangisi ile başlanması en uygundur?",
    "options": [
      "Orta doz IKS- Formoterol",
      "Gereğinde düşuk doz IKS- Formoterol",
      "Düşük doz IKS-LABA",
      "Düşük doz IKS-Formoterol",
      "Yüksek doz IKS- Formoterol"
    ],
    "correctAnswer": "Orta doz IKS- Formoterol"
  },
  {
    "qNumber": "7",
    "question": "Kronik öksürük ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Öksürük hipersensitivite sendromunda inhale kortikosteroid tedavisi en etkindir",
      "ACE inhibitörüne bağlı öksürükte iyileşme, ACE inhibitorü kesildikten sonra 4 hafta sürebilir",
      "Kronik öksürüğe bağlı üriner inkontinans gelişebilir",
      "Nonastmatik eozinofilik bronşitte değişken hava yolu obstruksiyonu yoktur",
      "Nedeni tanımlanamayan kronik öksürük hastasına ilk basamakta antihistamin veya dekonjestan tedavisi verilir"
    ],
    "correctAnswer": "Öksürük hipersensitivite sendromunda inhale kortikosteroid tedavisi en etkindir"
  },
  {
    "qNumber": "8",
    "question": "Astım hastasında hava yolu obstruksiyonunun postbronkodilatör yanıtlı (reversibl) olduğunun gösterilmesi için kullanılan parametrelerden hangisi doğrudur, hangisi reversibl obstruksiyonu gösterir?",
    "options": [
      "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında >%12 ve >200 ml'lik artış olması",
      "4 haftalık inhale steroid sonrası FEV1 değerinde bazale göre >%12 veya >200 ml artış olması",
      "İki hafta boyunca günde iki kez yapılan PEF tetkikinde; ortalama günlük PEF değişkenliği<%10 olması",
      "Egzersiz provokasyon testinde FEV1'de bazale göre >%10 ve 100 ml düşüş olması",
      "Metakolin ile yapılan bronş provokasyon testinde FEV1'de %12 düşüş olması"
    ],
    "correctAnswer": "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında >%12 ve >200 ml'lik artış olması"
  },
  {
    "qNumber": "9",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 44 yaşında erkek hasta başvuruyor. Daha önce 5 kez bırakma girişimi olmuş ve en uzun 1gün içmemiş. Hastanın son 10 yıldır günde 10 adet sigara içiyormuş. İlk sigarasını sabah uyandıktan 1 saat sonra içiyormuş. Son 1yıldır HT (Beta blokör kullanıyor ve tam diş protezi varmış. Özgeçmişinde ve laboratuvarında patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Sigarayı birden bıraktıktan sonra Nikotin bandı 14mg başlardım",
      "Bupropion başlar sigara sayısını kademeli azaltırdım",
      "Psikiyatri bölümunden konsültasyon ister kademeli azaltırdım",
      "Vareniklin başlar sigara sayısını kademeli azaltırdım",
      "Nikotin sakızı 2mg başlar sigara sayısını kademeli azaltırdım"
    ],
    "correctAnswer": "Sigarayı birden bıraktıktan sonra Nikotin bandı 14mg başlardım"
  },
  {
    "qNumber": "10",
    "question": "Aşağıdakilerden hangisi intratoroasik akciğer kanseri yayılımıdır?",
    "options": [
      "Frenik sinir paralizisi",
      "Supraklavicular LAP tutulumu",
      "Interstinal LAP",
      "Atalektazi",
      "Pnömoni"
    ],
    "correctAnswer": "Frenik sinir paralizisi"
  },
  {
    "qNumber": "11",
    "question": "Aşağıdaki evrelerden hangisinde Cerrahi tedavi düşünülür?",
    "options": [
      "Evre 1-Küçük hücreli",
      "Evre IIIB-Küçük hücreli",
      "Evre IV- Skuamöz",
      "Evre IIIB- Büyük hücreli",
      "Evre IIIC- Küçük hücreli"
    ],
    "correctAnswer": "Evre 1-Küçük hücreli"
  },
  {
    "qNumber": "12",
    "question": "Aşağıdakilerden hangisi Küçük Hücreli Akciğer kanseri tedavisinde kullanılır?",
    "options": [
      "Irinotekan",
      "Dosataksel",
      "Paklitaksel",
      "Vinorelbine",
      "Gemsitabin"
    ],
    "correctAnswer": "Irinotekan"
  },
  {
    "qNumber": "13",
    "question": "Pnömotoraks ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Tansiyon pnömotoraks olguları müdahalesiz takip edilebilir.",
      "Plevral aralıkta hava bulunması durumudur.",
      "Klinikte, ani başlayan nefes darlığı ve göğüs ağrısı görülür.",
      "Spontan, travmatik ve iatrojenik olarak sınıflandırılır.",
      "İğne ile aspirasyon ilk ve acil tedavi yöntemidir."
    ],
    "correctAnswer": "Tansiyon pnömotoraks olguları müdahalesiz takip edilebilir."
  },
  {
    "qNumber": "14",
    "question": "Bronşektazi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Antibiyotik tedavisi önerilmez.",
      "Silendirik, variköz ve sakkuler bronşektazi olarak sınıflandırılır.",
      "Öksürük ve yoğun balgam sık görülen semptomlardır.",
      "En sık etiyolojik neden enfeksiyonlardır.",
      "Bronş duvar harabiyeti sonucu gelişen anormal dilatasyonlardır."
    ],
    "correctAnswer": "Antibiyotik tedavisi önerilmez."
  },
  {
    "qNumber": "15",
    "question": "Altı aydır tekstil fabrikasında çalışmakta olan 28 yaşında erkek hasta; son zamanlarda artış gösteren öksürük, nefes darlığı, hırıltılı solunum şikayetleri ile göğüs hastalıkları polikliniğine başvurdu. Anamnezinde şikayetlerinin özellikle mesai günlerinde arttığını, izin günlerinde ise daha rahat olduğunu ifade etmekte. Hastaya verilen PEFmetre takibinde; özellikle mesai günlerinde PEF değerinde belirgin düşüş olduğu, tatil günlerinde ise PEF değerlerinin daha yüksek ölçüldüğü görüldü. Bu hastada en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Mesleki Astım",
      "Reaktif Havayolu Disfonksiyon Sendromu (RADS)",
      "KOAH",
      "Silikozis",
      "Toksik gaz inhalasyonu"
    ],
    "correctAnswer": "Mesleki Astım"
  },
  {
    "qNumber": "16",
    "question": "Nefes darlığı ile başvuran, muayenesi ve akciğer radyografisi normal bulunan bir olguda, aşağıda verilen kan gazı parametrelerinden hangisi emboliyi düşündürür?",
    "options": [
      "pCO2=28 mmHg",
      "SaO2=%96 mmHg",
      "HCO3=19 mEq/L",
      "pO2=96 mmHg",
      "pH=7.33"
    ],
    "correctAnswer": "pCO2=28 mmHg"
  },
  {
    "qNumber": "17",
    "question": "Pulmoner tromboemboli tanısı konulan 76 yaşındaki kadın hastanın tansiyonu normal, yatak başı EKO (elektrokardiyografisi) normal bulundu. Serum troponin ve pro-BNP normal sınırlarda ölçülen bu olguda tromboemboli klinik sınıfı hangisidir?",
    "options": [
      "Düşük riskli emboli",
      "Submasif emboli",
      "Yüksek riskli emboli",
      "Orta düşük riskli emboli",
      "Orta yüksek riskli emboli"
    ],
    "correctAnswer": "Düşük riskli emboli"
  },
  {
    "qNumber": "18",
    "question": "Toplumda gelişen pnomonilerle ilgili yanlışı işaretleyiniz?",
    "options": [
      "CRP ikinci günde %50 düşer",
      "Radyografik bulguların düzelmesi ortalama bir ayı bulur",
      "Yatırılarak tedavi edilenlerde mortalite daha yüksektir",
      "Atipik pnömonilerde tedaviye makrolid grubu bir antibiyotik ilavesi uygun olur.",
      "Lökosit sayısı 4. güne kadar normale döner"
    ],
    "correctAnswer": "CRP ikinci günde %50 düşer"
  },
  {
    "qNumber": "19",
    "question": "Soguk algınlığı semptomları ile polikliniğe başvuran hastanın ateşi: 37.6 derece ölçüldü ve muayenede iki taraflı tek tük raller saptandı. Radyografide bilateral dağınık infiltrasyonlar izlenen bu olguda, lökosit sayısı 7300, CRP: 32 olarak ölçüldü. Bu olguda en muhtemel etken patojen hangisidir?",
    "options": [
      "Rhinovirüs",
      "Streptococcus pneumonia",
      "Moraxella catarrhalis",
      "Haemophilus influenzae",
      "Staphylococcus aureus"
    ],
    "correctAnswer": "Rhinovirüs"
  },
  {
    "qNumber": "20",
    "question": "Yüksek ateş, öksürük ve pürülan balgam şikayetleri ile başvuran 70 yaşındaki erkek hastanın akciğer grafisinde sağ bazalde lober konsolidasyon saptandı. Genel durumu iyi, şuuru açık ancak takipnesi (solunum sayısı: 32/dk) olan bu olguda, mevcut veriler ışığında CURB-65 puanı ve tedavi yeri hangi şıkta doğru olarak verilmiştir?",
    "options": [
      "2 puan / Yatarak teadvi",
      "1 puan / Yatarak tedavi",
      "0 puan / Ayaktan tedavi",
      "3 puan / Yatarak tedavi",
      "2 puan/ Ayaktan tedavi"
    ],
    "correctAnswer": "2 puan / Yatarak teadvi"
  },
  {
    "qNumber": "21",
    "question": "Kan tükürme şikaytei ile başvuran 60 yaşındaki erkek hastanın akciğer radyografisi normal bulundu. Bu olguda kalp arkasında muhtemel bir kitleyi görüntülemek için en uygun görüntüleme yöntemi hangisidir?",
    "options": [
      "Lateral grafi",
      "Postero-anteriyor (PA) akciğer grafisi",
      "Lateral dekübitüs grafi",
      "Apikolordotik grafi",
      "Oblik grafi"
    ],
    "correctAnswer": "Lateral grafi"
  },
  {
    "qNumber": "22",
    "question": "Akciğer radyografisi ile ilgili yanlış olan şıkkı işaretleyiniz?",
    "options": [
      "Postero-anteriyor (PA) grafide görülemeyen klavikula arkasında gizlenmiş apikal lezyonları görüntülemede en uygun teknik lateral dekübit grafidir.",
      "Postero-anteriyor (PA) grafide ışın tüpü ile film arası mesafe 1.8 metredir",
      "Sağ diyafram, sola göre daha yüksekte yer alır.",
      "Sol hilus, sağa göre daha yüksek konumludur.",
      "Antero-posterior (AP) grafide kalp olduğundan büyük görünür."
    ],
    "correctAnswer": "Postero-anteriyor (PA) grafide görülemeyen klavikula arkasında gizlenmiş apikal lezyonları görüntülemede en uygun teknik lateral dekübit grafidir."
  },
  {
    "qNumber": "23",
    "question": "Mesleki akciğer hastalıkları ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Maruziyetin süre ve miktarının hastalık gelişimine etkisi yoktur.",
      "İşyeri ortamında bulunan faktörlerin etkisi ile meydana gelen hastalıklardır.",
      "Mesleki astım önemli bir mesleki havayolu hastalığıdır.",
      "Organik ve inorganik tozların inhalasyonu mesleki solunum hastalıklarına yol açabilir.",
      "Önlenebilir hastalıklardır."
    ],
    "correctAnswer": "Maruziyetin süre ve miktarının hastalık gelişimine etkisi yoktur."
  },
  {
    "qNumber": "24",
    "question": "Viral solunum yolu enfeksiyonları ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Akciğer röntgeni tanı ve takipte yardımcı değildir.",
      "Ateş, halsizlik, kas ağrıları beklenen semptomlardandır.",
      "Pnömoni, en sık hastaneye yatış ve ölüm nedenidir.",
      "Oseltamivir, influenza tedavisinde kullanılan bir antivraldir.",
      "Yıllık grip aşısı büyük oranda koruyucudur."
    ],
    "correctAnswer": "Akciğer röntgeni tanı ve takipte yardımcı değildir."
  },
  {
    "qNumber": "25",
    "question": "Toplum kökenli viral pnömonilerde en sık izole edilen etken aşağıdakilerden hangisidir?",
    "options": [
      "Influenza Virus",
      "Rhinovirus",
      "Respiratuar Sinsityal Virus",
      "Koronavirus",
      "Adenovirus"
    ],
    "correctAnswer": "Influenza Virus"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Plevral sıvı/plazma protein oranı 0.5'in üzerinde ise eksuda olarak adlandırılır.",
      "Plevral sıvı LDH düzeyi 200U/L üzerinde olması transuda olarak değerlendirilir.",
      "Kalp yetmezliği, siroz, nefrotik sendrom sık görülen eksuda nedenlerindendir.",
      "Plevral aralıkta püy karakterinde sıvı bulnması şilotoraks olarak adlandırılır.",
      "Torasentez işlemi esnasında pnömotoraks gelişmesi beklenen bir komplikasyon değildir."
    ],
    "correctAnswer": "Plevral sıvı/plazma protein oranı 0.5'in üzerinde ise eksuda olarak adlandırılır."
  },
  {
    "qNumber": "27",
    "question": "Plevral efüzyonla alakalı aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Sağlıklı bir kişide plevral aralıkta yaklaşık 150-200cc sıvı bulunur.",
      "Normalde plevral sıvı hipoonkotiktir.",
      "Nefes darlığı, öksürük, yan ağrısı plevral efüzyonda görülen semptomlardır.",
      "Plevral efuzyonda PA akciğer grafide ilgili tarafta radyoopasite artışı görülür.",
      "Torasentez, nedeni bilinmeyen tüm plevral efüzyonlarda endikedir."
    ],
    "correctAnswer": "Sağlıklı bir kişide plevral aralıkta yaklaşık 150-200cc sıvı bulunur."
  },
  {
    "qNumber": "28",
    "question": "Nefes darlığı ile acile başvuran 62 yaşındaki kadın hastanın muayenesi ve akciğer radyografisi normal bulundu. Muhtemel tromboemboli açısından sorgulanan olguda wells skoru 7 ve serum D-Dimer düzeyi 1560 ng/ml (düşük) bulundu. Buolguda ilk adım hangisi olmalıdır?",
    "options": [
      "Antikogülan başlanır",
      "V/P sintigrafisi",
      "Alt ekstremite doppler",
      "Ekokardiyografi",
      "CT Pulmoner Anjiyo"
    ],
    "correctAnswer": "Antikogülan başlanır"
  },
  {
    "qNumber": "29",
    "question": "Aşağıdakilerden hangisi SR'nin müdahalesi değildir?",
    "options": [
      "Önderlik etme",
      "Engeller",
      "Yararlar",
      "Riskler",
      "İlişkilendirme"
    ],
    "correctAnswer": "Önderlik etme"
  },
  {
    "qNumber": "30",
    "question": "Aşağıdakilerden hangisi ülkemizde koruyucu tedavi (LTBE tedavisi) önerilen durumlardan değildir?",
    "options": [
      "Gebeler",
      "Bağışıklığı baskılanmış TDT pozitif kişiler",
      "TB tedavisi ya da LTBE tedavisi almamış ve akciğer filminde TB sekeli ile uyumlu lezyonu olanlar",
      "TB hastası anneden doğan bebekler",
      "Aktif tüberküloz hastası ile yakın temaslı 35 yaş altı kişiler"
    ],
    "correctAnswer": "Gebeler"
  },
  {
    "qNumber": "31",
    "question": "Aşağıdakilerden hangisi KOAH'a özgü muayene bulguları arasında sayılamaz?",
    "options": [
      "Bilateral göğüs ekspansiyonunda artma",
      "Ekspiryum süresinde uzama",
      "Siyanoz",
      "Oskültasyonda ronkūs duyulması",
      "Solunum seslerinde azalma"
    ],
    "correctAnswer": "Bilateral göğüs ekspansiyonunda artma"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdakilerden hangisi çomak parmak nedenleri arasında gösterilemez?",
    "options": [
      "Pulmoner emboli",
      "Akciğer karsinomu",
      "Siyanotik kongenital kap hastalıkları",
      "Bronşiektazi",
      "Hepatik siroz"
    ],
    "correctAnswer": "Pulmoner emboli"
  },
  {
    "qNumber": "33",
    "question": "Aşağıdakilerden hangisi KOAH'da steroid tedavisi endikasyonlarından değildir?",
    "options": [
      "Tekrarlayan pnomoni geçirme öyküsü olması",
      "Alevlenme dönemi",
      "Yılda 2 veya daha fazla en az orta şiddette alevlenme öyküsü",
      "Kan eozinofil düzeyinin 300x10^3/µL'nin üzerinde olması",
      "Eşlik eden astımın bulunması"
    ],
    "correctAnswer": "Tekrarlayan pnomoni geçirme öyküsü olması"
  },
  {
    "qNumber": "34",
    "question": "Solunum Fonksiyon Testleri (SFT) ile ilgili aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Difüzyon kapasitesi (DLCO) amfizemli hastalarda artmış olarak saptanır",
      "Restriktif hastalıklarda FEV1/FVC değişmez ya da artar",
      "Obstrüktif akciğer hastalıklarında ekspiryum süresi uzamıştır",
      "Obtrüktif hastalıklarda FEV1/FVC oranı azalır",
      "Restriktif akciğer hastalıklarında akciğer volümleri azalır"
    ],
    "correctAnswer": "Difüzyon kapasitesi (DLCO) amfizemli hastalarda artmış olarak saptanır"
  },
  {
    "qNumber": "35",
    "question": "Yayma negatif tüberküloz tanısı için gerekli koşullardan hangisi yanlıştır?",
    "options": [
      "Tüberküloz kültürü negatif olmalı",
      "Radyolojik olarak TB ile uyumlu lezyonları olmalı",
      "En az 3 balgamda (açlık mide suyu, indüklenmiş balgam, bronkoskopik lavaj) ARB negatif olmalı",
      "En az 1 hafta kinolon dışı antibioterapiye yanıt alınamamış olmalı",
      "Ayırıcı tanı olanakları olan bir hastanede, ayırıcı tanısı yapılmış olmalı"
    ],
    "correctAnswer": "Tüberküloz kültürü negatif olmalı"
  },
  {
    "qNumber": "36",
    "question": "Aşağıdakilerden hangisi tüberküloz tedavisinde kullanılan ilk seçenek ilaçlardan değildir?",
    "options": [
      "Etionamid",
      "Etambutol",
      "Rifampisin",
      "İzoniazid",
      "Pirazinamid"
    ],
    "correctAnswer": "Etionamid"
  },
  {
    "qNumber": "37",
    "question": "Aşağıda verilen Solunm Fonksiyon Testi değişikliklerinden hangisi KOAH'da gözlenmez?",
    "options": [
      "DLCO (Karbonmonoksit Difüzyon Kapasitesi) artar",
      "FEV1/FVC %70'in altına iner",
      "RV/TLC oranı artar",
      "FEF25-75 azalır",
      "Total akciğer kapasitesi artar"
    ],
    "correctAnswer": "DLCO (Karbonmonoksit Difüzyon Kapasitesi) artar"
  },
  {
    "qNumber": "38",
    "question": "Göğüs muayenesi ile ilgili aşağıda verilen seslerden hangisi patolojik ses değildir?",
    "options": [
      "Veziküler ses",
      "Frotman",
      "Ral",
      "Ronküs",
      "Weezing"
    ],
    "correctAnswer": "Veziküler ses"
  },
  {
    "qNumber": "39",
    "question": "Tüberküloz tedavisinde kullanılan ilaçlarla ilgili verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "En güçlü sterilizan ilaç isoniaziddir",
      "Makrofajların içinde bulunan ve yavaş çoğalan basillere en etkili ilaç pirazinamiddir",
      "Hızlı çoğalan bakterilere en etkili ilaç isoniaziddir",
      "Aralıklı çoğalan basillere en etkili ilaç rifampisindir",
      "Etambutol bakteriostatik etkilidir"
    ],
    "correctAnswer": "En güçlü sterilizan ilaç isoniaziddir"
  },
  {
    "qNumber": "40",
    "question": "Aşağıdakilerden hangisi tip-1 solunum yetmezliği nedenlerinden değildir?",
    "options": [
      "KOAH",
      "Pulmoner Ödem",
      "Pnomoni",
      "Travma",
      "Interstisyel akciğer hastalığı"
    ],
    "correctAnswer": "KOAH"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdakilerden hangisi solunum yetmezliğinin tanımıdır?",
    "options": [
      "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2'nin <60mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2'nin <60mmHg ve/veya PaCO2 nin >50 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması"
    ],
    "correctAnswer": "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <55mmHg ve/veya PaCO2 nin >45 mmHg olması"
  },
  {
    "qNumber": "42",
    "question": "Non-Invaziv mekanik ventilasyon (NIMV) ile İnvaziv mekanik ventilasyonu (IMV) karşılaştıran açıklamalardan hangisi veya hangileri doğrudur?\nI- NIMV yoğun bakımlarda kullanılmaz IMV kullanılır.\nII- NIMV de, IMV de maske ile uygulanır.\nIII- NIMV solunum yetmezliğinde kullanılmaz iken IMV solunum yetmezliğinde kullanılır.",
    "options": [
      "Hiç biri",
      "Hepsi",
      "II-III",
      "I-III",
      "Yalnız III"
    ],
    "correctAnswer": "Hiç biri"
  },
  {
    "qNumber": "43",
    "question": "65 yaşında, erkek hasta acil servise başvurdu. Hastanın hikayesinde, birkaç gündür süren artmış öksürük, nefes darlığı ve sarı-yeşil renkli balgam çıkarma şikayetleri bulunuyor. Ateşi 38.5°C'ye kadar çıkmış ve genel halsizlik mevcut. Hasta yakın zamanda geçirdiği inme nedeniyle yutma güçlüğü yaşıyor ve beslenme sırasında birkaç kez öksürdüğünü belirtiyor. Akciğer oskültasyonunda sağ alt lobda kaba raller duyuluyor. Göğüs röntgeni (X-ray) bulguları: Sağ alt lobda konsolidasyon alanları mevcut. Alveolar infiltratlar belirgin. Diafragmanın sağ kubbesi altında minimal pleural effüzyon izleniyor.",
    "options": [
      "Aspirasyon pnömonisi",
      "Bakteriyel pnömoni",
      "Akut bronşit",
      "Viral pnömoni",
      "Kronik obstrüktif akciğer hastalığı (KOAH) alevlenmesi"
    ],
    "correctAnswer": "Aspirasyon pnömonisi"
  },
  {
    "qNumber": "44",
    "question": "Aşağıdaki arter kan gazı bulgularına göre hastada hangi asit-baz bozukluğu vardır ve kompansasyon durumu nasıldır?\npH: 7.48, PaCO2: 52 mmHg, HCO3-: 35 mEq/L, PaO2: 90 mmHg, SaO2: %96",
    "options": [
      "Metabolik alkaloz, de-kompanse solunum asidozu",
      "Kompanse metabolik alkaloz",
      "Akut solunum alkalozu",
      "Solunum asidozu, tam kompanse",
      "Solunum asidozu, dekompanse"
    ],
    "correctAnswer": "Metabolik alkaloz, de-kompanse solunum asidozu"
  },
  {
    "qNumber": "45",
    "question": "Oksijen destek sistemlerinden hangisiyle en düşük oksijen desteği sağlanır?",
    "options": [
      "Nazal Kanül",
      "Ventüri Maske",
      "Oro-nazal maske",
      "Rezervuar maske",
      "Yüksek akış oksijen destek sistemi"
    ],
    "correctAnswer": "Nazal Kanül"
  },
  {
    "qNumber": "46",
    "question": "Oksihemoglobin Disosiasyon Eğrisi'ni sağa kaydıran (affiniteyi azaltan) etkiler hangi şıkta doğru verilmiştir?\nI- Duşük pH II- Yüksek pH III-Yüksek ısı IV-Yüksek CO2 seviyesi",
    "options": [
      "I-III-IV",
      "I-IV",
      "II-III",
      "I-III",
      "II-II-IV"
    ],
    "correctAnswer": "I-III-IV"
  },
  {
    "qNumber": "47",
    "question": "20 y, Erkek. Banyoya girdikten yarım saat sonra bilinçsiz bir şekilde bulunuyor. Kendi imkanları ile acil servisimize getiriliyor (1.5 s'lik mesafe), yolda şuurunda hafif bir iyileşme görülüyor. Acil servisimize getirildiğinde; Genel Durum: kötü, GKS: 11, Tansiyon: 90/60 mmHg, Diğer lab. ve sistem muayenelerinde özellik yok. Vakadaki en olası ön tanınız nedir?",
    "options": [
      "Karbonmonoksit Intoksikasyonu",
      "Pulmoner Emboli",
      "Astım atağı",
      "Pnömoni",
      "Pnömotoraks"
    ],
    "correctAnswer": "Karbonmonoksit Intoksikasyonu"
  },
  {
    "qNumber": "48",
    "question": "Kısa kan gazı analizinde hastada olası patolojiler nelerdir?\npH: 7.01, pCO2: 188, HCO3: 47\nI- Hiperkarbi II- Hipoksemi III- Asidoz IV- Alkaloz",
    "options": [
      "I-III",
      "II-III",
      "I-II-III",
      "Yalnızca I",
      "II-III"
    ],
    "correctAnswer": "I-III"
  },
  {
    "qNumber": "49",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 64 yaşında erkek hasta başvuruyor. Daha önce bırakma girişimi olmamış. Son 10 yıldır günde 10 adet sigara içiyormuş. İlk sigarasını sabah uyandıktan 1 saat sonra içiyormuş. Son 1yıldır HT (Beta blokör kullanıyor), Psöriyasiz 20 yıldır varmış. Hastanın tam diş protezi varmış. Tetkiklerinde patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Nikotin sakızı 2mg başlardım",
      "Nikotin sakızı 4mg başlardım",
      "Nikotin bandı 30TTS başlardım",
      "Nikotin bandı 20TTS başlardım",
      "Nikotin bandı 10TTS başlardım"
    ],
    "correctAnswer": "Nikotin sakızı 2mg başlardım"
  },
  {
    "qNumber": "50",
    "question": "Seksen sekiz yaşındaki erkek hasta akut anteriyor miyokard infarktusu nedeniyle yatırılıyor. Reperfüzyon tedavisi kriterlerine uygun olmadığından tıbbi tedaviyle takip edilirken 4. gün hastanın genel durumu aniden bozuluyor. Kalp yetmezliği ve şok tablosu gelişiyor. Muayenesinde mezokardiyak odakta daha önce duyulmayan pansistolik üfürüm duyuluyor ve palpasyonla tril alınıyor. Bu hastada miyokard infarktüsü sonrası gelişen en olası komplikasyon aşağıdakilerden hangisidir?",
    "options": [
      "Ventriküler septum rüptürü",
      "Akut pulmoner emboli",
      "Ventriküler anevrizma",
      "Akut perikardit",
      "Serbest duvar rüptürü"
    ],
    "correctAnswer": "Ventriküler septum rüptürü"
  },
  {
    "qNumber": "51",
    "question": "Akut anteriyor miyokard infarktüsü tanısı ile yatırılan, AV tam blok ve hipotansiyon gelişen bir hastada aşağıdaki tedavi yöntemlerinden hangisi uygundur?",
    "options": [
      "Pacemaker takılması",
      "Defibrilasyon",
      "IV lidokain",
      "Kardiyoversiyon",
      "IV dobutamin"
    ],
    "correctAnswer": "Pacemaker takılması"
  },
  {
    "qNumber": "52",
    "question": "Akut ST elevasyonlu miyokard infarktüsü geçiren bir hastanın, taburcu olduktan sonra 4, haftada çekilen EKG'sinde V 1-3' te 3 mm'lik ST elevasyonu izleniyor. Bu hastada en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Anteroseptal anevrizma",
      "Serebral emboli",
      "Dressler sendromu",
      "Papiller kas rüptürü",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Anteroseptal anevrizma"
  },
  {
    "qNumber": "53",
    "question": "Koroner stent öyküsü ve hipertansiyon tanısı olan bir kadın hastada tedavide hedeflenen LDL-kolesterol değeri kaç olmalıdır?",
    "options": [
      "LDL-K<55 mg/dL",
      "LDL-K<70 mg/dL",
      "LDL-K<100 mg/dL",
      "LDL-K<116 mg/dL",
      "LDL-K<130 mg/dL"
    ],
    "correctAnswer": "LDL-K<55 mg/dL"
  },
  {
    "qNumber": "54",
    "question": "Kan basıncı 240/120 mmhg'ya çıktığı için acile getirilen bir hastada EKG'de hızlı ventrikül cevaplı AF (kalp hızı 150/dak) ve iskemik değişiklikler izleniyor. Hastanın troponin düzeyleri yüksek tespit ediliyor. Hastada hangi tip miyokard infarktüsü (MI) mevcuttur ?",
    "options": [
      "Tip 2 MI",
      "Tip 1 MI",
      "Tip 3 MI",
      "Tip 4 Mİ",
      "Tip 5 MI"
    ],
    "correctAnswer": "Tip 2 MI"
  },
  {
    "qNumber": "55",
    "question": "Acil serviste akut koroner sendrom tanısı alan hastalara uygulanan tedavi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Rutin oksijen tedavisi",
      "Sublingual nitrogliserin",
      "Nitrata cevapsız hastalarda morfin veya türevleri",
      "Aspirin ve tiyenopiridinler (P2Y 12 inh)",
      "Antikoagülan tedavi"
    ],
    "correctAnswer": "Rutin oksijen tedavisi"
  },
  {
    "qNumber": "56",
    "question": "Aşağıdakilerden hangisi aort kapak hastalıkları için yanlıştır?",
    "options": [
      "Aort darlığında egzantrik hipertrofi olur.",
      "Aort yetmezliğinde periferik nabız bulguları oluşur.",
      "Aort darlığında ikinci kalp sesi paradoks olarak çift duyulur.",
      "Aort yetmezliğinde corigan (sıçrayıcı) nabız oluşur.",
      "Aort darlığında nabız basıncı daralır."
    ],
    "correctAnswer": "Aort darlığında egzantrik hipertrofi olur."
  },
  {
    "qNumber": "57",
    "question": "Aşağıdaki kapak hastalıklarının hangi ikisinde diyastolik üfürüm duyulur?",
    "options": [
      "Aort Yetmezliği - Mitral Darlığı",
      "Aort yetmezliği - Aort Darlığı",
      "Aort Darlığı - Mitral Yetmezliği",
      "Aort Darlığı - Mitral Darlığı",
      "Aort Yetmezliği - Mitral Yetmezliği"
    ],
    "correctAnswer": "Aort Yetmezliği - Mitral Darlığı"
  },
  {
    "qNumber": "58",
    "question": "Nefes darlığı olan 25 yaşında bir kadın hastanın yapılan transtorasik ekokardiyografiside mitral kapak alanı 1,2 cm2 ve mitral kapak üzerindeki ortalama basınç farkı 15 mmHg tespit edilmiştir. Sol atriyumunda trombüs olmayan ve mitral yetmezliği bulunmayan bu hastada en uygun tedavi aşağıdakilerden hangisidir?",
    "options": [
      "Perkütan mitral balon valvuloplasti",
      "Medikal tedavi ile takip",
      "Cerrahi tamir",
      "Cerrahi kapak replasmanı",
      "Perkūtan mitral kapak replasmanı"
    ],
    "correctAnswer": "Perkütan mitral balon valvuloplasti"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdakilerden hangisi Brugada sendromu için doğrusur?",
    "options": [
      "Sekonder koruma amacıyla mutlaka ICD implantasyonu yapılmalıdır.",
      "EKG de tipik bulgu QT uzaması ve eşlik eden epsilon dalgası varlığıdır.",
      "Ani ölüm riski ileri yaş ve ağır eforla ilişkilidir.",
      "Medikal tedavide klas 1 C grubu antiaritmik ilaçlar etkilidir.",
      "Kalıtımsal geçiş olmadığından aile taraması gerekmez."
    ],
    "correctAnswer": "Sekonder koruma amacıyla mutlaka ICD implantasyonu yapılmalıdır."
  },
  {
    "qNumber": "60",
    "question": "Aşağıdaki ifadelerden hangisi kalp yetersizliğinde ARNI tedavileri için yanlıştır?",
    "options": [
      "Yalnızca düşük EF'li kalp yetersizliğinde kullanılmalıdır.",
      "Kandaki natriüretik peptit düzeylerini artırırlar.",
      "Kan basıncını düşürürler.",
      "İçeriğinde etken madde olarak ARB de bulunur.",
      "ACEİ ile birlikte kullanımları kontrendikedir."
    ],
    "correctAnswer": "Yalnızca düşük EF'li kalp yetersizliğinde kullanılmalıdır."
  },
  {
    "qNumber": "61",
    "question": "Preload ve afterload kavramları ile ilgili olarak hangisi yanlıştır?",
    "options": [
      "Arteriyel vazodilatasyon preloadu, venoz vazodilatasyon afterloadu azaltır.",
      "İleri aort darlığında afterload artar.",
      "İleri derecede aort kapak yetersizlik preload artışına neden olur.",
      "Afterloadun çok yüksek olması kalp yetersizliğini kötüleştirir.",
      "Arteryel hipertansiyon afterload artışının en önemli nedenidir."
    ],
    "correctAnswer": "Arteriyel vazodilatasyon preloadu, venoz vazodilatasyon afterloadu azaltır."
  },
  {
    "qNumber": "62",
    "question": "Aşağıdaki göğüs ağrısı özelliklerinden hangisi unstabil anjina karakterindedir?",
    "options": [
      "İstirahatle de olması",
      "Üç aydır aynı şiddette olması",
      "Nitratla rahatlaması",
      "10 dakikadan kısa sürmesi",
      "İğnelenme ve batma tarzında olması"
    ],
    "correctAnswer": "İstirahatle de olması"
  },
  {
    "qNumber": "63",
    "question": "EKG üzerinde işaretlenmiş yerlere denk gelen kalp sesleri hangi şıkta doğru olarak verilmiştir?",
    "options": [
      "4 numara S1",
      "1 numara S2",
      "2-4 arasında duyulan üfürüm sistolik üfürümdür.",
      "2 numara S3",
      "3 numara S4"
    ],
    "correctAnswer": "4 numara S1"
  },
  {
    "qNumber": "64",
    "question": "Kardiyoloji polikliniğe zaman zaman çarpıntıları olduğu için başvuran 24 yaşındaki erkek hastanın EKG'si aşağıdakı gibidir. Olası tanınız nedir?",
    "options": [
      "Wolf Parkinson White Sendromu",
      "Yaygın anterior MI",
      "Sağ Dal Bloğu",
      "Sol Dal Bloğu",
      "Inferior MI"
    ],
    "correctAnswer": "Wolf Parkinson White Sendromu"
  },
  {
    "qNumber": "65",
    "question": "Acil servise 30 dk dır devam eden anginal vasıflı göğüs ağrısı ile başvuran 72 y erkek hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Yaygın anterior Mİ",
      "Akut perikardit",
      "Inferoposterolateral MI",
      "Yüksek lateral MI",
      "Inferior MI+Sağ ventrikül Ml"
    ],
    "correctAnswer": "Yaygın anterior Mİ"
  },
  {
    "qNumber": "66",
    "question": "Çarpıntı ve baygınlık şikayeti ile acil servise başvuran hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Atriyoventriküler nodal reentran taşikardi",
      "Hızlı ventrikül cevaplı atrial fibrilasyon",
      "Atriyoventriküler reentran taşikardi",
      "Multifokal atrial taşikardi",
      "Ventriküler taşikardi"
    ],
    "correctAnswer": "Atriyoventriküler nodal reentran taşikardi"
  },
  {
    "qNumber": "67",
    "question": "Mitral darlık tanısı ile izlenen, zaman zaman çarpıntısı olan 42 yaşındaki kadın hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Atrial flutter",
      "Multifokal atrial taşikardisi",
      "Sinüs taşikardisi",
      "Wandering atrial pacemaker",
      "AVNRT"
    ],
    "correctAnswer": "Atrial flutter"
  },
  {
    "qNumber": "68",
    "question": "Yeni tespit edilmiş hipertansif bir vakaya aşağıdaki ilaçlar gruplarından hangisi ilk seçeneklerden biri olarak verilmez?",
    "options": [
      "Alfa blokerleri.",
      "Anjiotensin reseptör blokerleri",
      "ACE inhibitorleri",
      "Nondihidropiridin grubu kalsiyum kanal blokerleri.",
      "Dihidropridin grubu kalsiyum kanal blokerleri."
    ],
    "correctAnswer": "Alfa blokerleri."
  },
  {
    "qNumber": "69",
    "question": "Infektif endokardit ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir",
      "Endokardit tanısında görüntüleme yöntemi olarak transtorasik ekokardiyografi çoğunlukla yeterli olmaktadır",
      "Kan kültüründe herhangi bir mikrabiyal ajanın üremesi major kriter olarak kabul edilir",
      "Kesin endokardit tanısı koyulan hastalarda kültür sonucu beklenmeden antibiyotik tedavisi başlanmamalıdır",
      "Yüksek riskli tüm hastalara her türlü diş tedavisinden önce mutlaka antibiyotik profilaksisi önerilmelidir."
    ],
    "correctAnswer": "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir"
  },
  {
    "qNumber": "70",
    "question": "Aşağıdakilerden hangisi akut perikardit düşünülen hastada öncelikle istenmesi gereken tetkiklerden değildir?",
    "options": [
      "Transözofageal ekokardiyografi",
      "Elektrokardiyografi",
      "Transtorasik ekokardiyografi",
      "Akciğer grafisi",
      "İnflamasyon belirteçleri (Sedim, CRP) ve kardiyak belirteçler (troponin)"
    ],
    "correctAnswer": "Transözofageal ekokardiyografi"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdakilerden hangisi Takotsubo cardiomyopathy'nin özelliklerinden değildir?",
    "options": [
      "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi.",
      "Bölgesel sistolik disfonksiyon",
      "Koroner arterlerin normal olması",
      "Myokard infarktüsünü taklit etmesi (troponin yüksekliği)",
      "Aşırı katekolamin salınımının myokard üzerine etkileri sonucu oluşması"
    ],
    "correctAnswer": "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi."
  },
  {
    "qNumber": "72",
    "question": "Hipertansiyon için hangisi yanlıştır?",
    "options": [
      "Klinikte 140/90 mm Hg üzeri tek ölçüm sonrası hipertansiyonu tanısı koyar ve tedavi başlarız",
      "Sekonder hipertansiyon grubunda hipertansiyonun saptanabilir bir nedeni vardır",
      "Hastaların %5-10 luk kısmı sekonder hipertansiyondur",
      "Primer hipertansiyon genetik faktörlere bir çok çevresel faktörün eklenmesiyle ortaya çıkar",
      "Fizyopatolojisinde tuz kullanımının önemli rolü vardır"
    ],
    "correctAnswer": "Klinikte 140/90 mm Hg üzeri tek ölçüm sonrası hipertansiyonu tanısı koyar ve tedavi başlarız"
  },
  {
    "qNumber": "73",
    "question": "Acil servise ani başlangıçlı çarpıntı atağıyla sık sık başvuran 27 yaşında bayan hastada EKG 'de görülen dar qrs'li bir taşikardi tespit edilmiştir. İ.V. verapamil sonrası hasta taburcu edilmiş ve hastaya rekürrenslerden koruma amaçlı verapamil verilmiştir. Fakat hasta kontrollerinde yan etki nedeniyle ilacı kullanamamıştır. Bu hastaya tedavi olarak ne önerirsiniz?",
    "options": [
      "Elektrofizyolojik çalışma ve ablasyo önerilebilir",
      "Hastaya vagal manevralar öğretilip ataklar sırasında bu manevralan yapması söylenebilir",
      "PO digoksin verilebilir",
      "Class Ic antiaritmik ve ca kanal blokeri kombineedilebilir?",
      "PO beta bloker verilebilir"
    ],
    "correctAnswer": "Elektrofizyolojik çalışma ve ablasyo önerilebilir"
  },
  {
    "qNumber": "74",
    "question": "Acil servise AV tam blokla gelen yaşlı bir hastada yatak başında hangi muayene bulgularına rastlarsınız?",
    "options": [
      "Hepsi",
      "Nabızda bradikardi",
      "Boyunda venöz muayenede cannon a tipinde dev dalgalar",
      "S1'in şiddetinde vurudan vuruya değişiklik",
      "Tansiyonda genellikle hipertansif yönde değişiklik"
    ],
    "correctAnswer": "Hepsi"
  },
  {
    "qNumber": "75",
    "question": "Atriyal fibrilasyonu olan bir hastada fizik muayene sırasında bulunabilecek nabız türü nedir?",
    "options": [
      "Pulse defisit",
      "Pulsus paradoksus",
      "Pulsus alternans",
      "Pulsus parvus et tardus",
      "Dikrotik nabız"
    ],
    "correctAnswer": "Pulse defisit"
  },
  {
    "qNumber": "76",
    "question": "QT mesafesi uzamış olan bir hastada gelişen aritmi hangisidir?",
    "options": [
      "Torsades pointes VT",
      "Atriyal taşikardi",
      "1. derece av blok",
      "Atriyal fibrilasyon",
      "AVNRT"
    ],
    "correctAnswer": "Torsades pointes VT"
  },
  {
    "qNumber": "77",
    "question": "Atrial fibrilasyon sınflamasında stage 4 de ne bulunur?",
    "options": [
      "Permanent Af",
      "Paroksismal Af",
      "Long standing persistan Af",
      "Persistan Af",
      "Pre Af dönemi"
    ],
    "correctAnswer": "Permanent Af"
  },
  {
    "qNumber": "78",
    "question": "İş kazasına bağlı dirsek üstünde düzgün kenarlı 10 cm uzunluğunda transvers cam kesisi olan 25 yaşında erkek hastanın parmaklarında siyanoz var, distal nabızları alınmıyor, el hareketleri azalmış. Yaradaki tamponu alınca aktif kanaması var, başka bir yaralanması yok, vital bulguları stabil. Bu hastanın yönetiminde mutlaka yapmanıza gerek olmayan nedir?",
    "options": [
      "BT anjiyografi",
      "CBC, kan grubu tayini",
      "Damar yolu",
      "Turnike",
      "Ameliyathaneye haber vermek"
    ],
    "correctAnswer": "BT anjiyografi"
  },
  {
    "qNumber": "79",
    "question": "Alt ekstremitesinde derin ven trombozu olan bir hastada aşağıdaki belirti ve bulgulardan hangisi olmaz?",
    "options": [
      "Depended rubor",
      "Siyanotik renk değişikliği",
      "Çap artışı",
      "Ödem",
      "Dorsifleksiyonda baldır ağrısı"
    ],
    "correctAnswer": "Depended rubor"
  },
  {
    "qNumber": "80",
    "question": "On yedi yaşındaki erkek hastada sağ kolunda doğduğundan beri şekildeki lezyonların olduğu söyleniyor, görüntü dışında şikayeti yok. Lezyonun üzerine basmakla sünger gibi küçülüyor, direkt grafide 3-5mm lik flebolitler görülüyor. Olası tanınız aşağıdaki seçeneklerden hangisidir?",
    "options": [
      "Venöz malformasyon",
      "Klippel-Treunay Sendronu",
      "Arteriyo-venöz malformasyon",
      "Kapiller malformasyon",
      "Hemanjioma"
    ],
    "correctAnswer": "Venöz malformasyon"
  },
  {
    "qNumber": "81",
    "question": "Aşağıdaki seçeneklerden hangisi alt ekstremitede iskemik ülser olabilir?",
    "options": [
      "İkinci parmakta görülen ağrılı, parmak ucunda siyahlaşma olan ülser",
      "İç malleol üzerinde görülen 3-4 cm çaplı, krater şeklinde sulantılı, akıntılı ülser",
      "Tibia on yüzünde görülen kötü kokulu, akıntılı, 1-2 cm fistülize ülser",
      "Parmak arasında görülen kaşıntılı, masere ülser",
      "Diz lateralinde görülen 2-3 cm kabuklu, ağrılı deriden kabarık ülser"
    ],
    "correctAnswer": "İkinci parmakta görülen ağrılı, parmak ucunda siyahlaşma olan ülser"
  },
  {
    "qNumber": "82",
    "question": "Sol alt ekstremite baldır bölgesinde 15-20 adımda başlayan ağrı, ayağında üşüme ve soğukluk yakınması olan 73 yaşındaki diyabetik erkek hastada popliteal ve distal nabızlar palpe edilemiyor. Tanı amacıyla yapılması gereken ilk tetkik aşağıdaki seçeneklerden hangisidir?",
    "options": [
      "Bacak/kol indeksinin ölçülmesi",
      "MR anjiyografi",
      "Konvansiyonel anjiyografi",
      "Doppler USG",
      "BT anjiyografi"
    ],
    "correctAnswer": "Bacak/kol indeksinin ölçülmesi"
  },
  {
    "qNumber": "83",
    "question": "Akut arteriyel oklüzyon en sık (1) ... rterde görülür, en yaygın sebebi (2)... dir. Boşlukları doldurun.",
    "options": [
      "(1) femoral (2) trombüs",
      "(1) popliteal (2) anevrizma",
      "(1) brakial (2) hava",
      "(1) femoral (2) tümör",
      "(1) iliyak (2) disseksiyon"
    ],
    "correctAnswer": "(1) femoral (2) trombüs"
  },
  {
    "qNumber": "84",
    "question": "Aşağıdakilerden hangisi Aort anevrizması etyolojik nedenlerinden biri değildir?",
    "options": [
      "Aort yetmezliği",
      "Enfeksiyon",
      "Hipertansiyon",
      "Biküspid aort darlığı",
      "Ateroskleroz"
    ],
    "correctAnswer": "Aort yetmezliği"
  },
  {
    "qNumber": "85",
    "question": "Semptomatik Koroner arter hastalığı olan ve eşlik eden düşük ejeksiyon fraksiyonu, çoklu damar hastaları, diyabetes mellitus gibi durumlarda en uygun tedavi seçeneği hangisidir?",
    "options": [
      "Koroner bypass cerrahisi",
      "Perkütan koroner girişim",
      "Medikal tedavi",
      "Perkūtan girişim+ Medikal tedavi",
      "ECMO"
    ],
    "correctAnswer": "Koroner bypass cerrahisi"
  },
  {
    "qNumber": "86",
    "question": "Kanama riski düşük hastalarda kalp kapağı replasmanı yapılırken seçilmesi daha uygun olan kapak türü hangisidir?",
    "options": [
      "Mekanik kalp kapakları",
      "Biyolojik kalp kapakları",
      "Xenogreftler",
      "Otogreftler",
      "Aile bireylerinden alınan kalp kapakları"
    ],
    "correctAnswer": "Mekanik kalp kapakları"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdakı ifadelerden hangisi yanlıştır?",
    "options": [
      "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır.",
      "Grade 1-2 varislere cerrahi müdahaleye gerek yoktur.",
      "Lenfödem erken evrelerinde hastada semptom görülmeyebilir.",
      "Perikardiyal tamponatta şok benzeri tablo gelişebilir.",
      "Venöz yetmezlik grade 5 de cerrahi işlem yapmak gerekir"
    ],
    "correctAnswer": "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır."
  },
  {
    "qNumber": "88",
    "question": "Aşağıdakilerden hagsisi beta- 2 bronkodilatatörler için doğrudur?",
    "options": [
      "Tablet formu propranol ile kullanılmaz",
      "MAO inb-trisiklik antdepresanlar ile rahatlıkla kullanılır",
      "Oral sempatomimetikler ile kombine edilir",
      "Hipoglisemi tedavisinde de kullanılır",
      "Hiperpotesemi etkisi yakın takip edilmelidir"
    ],
    "correctAnswer": "Tablet formu propranol ile kullanılmaz"
  },
  {
    "qNumber": "89",
    "question": "Çok uzun etkili antikolinerjiklerin rutin uygulama saatleri nedir?",
    "options": [
      "24 saatte bir",
      "12 saatte bir",
      "18 saatte bir",
      "36 saatte bir",
      "48 saatte bir"
    ],
    "correctAnswer": "24 saatte bir"
  },
  {
    "qNumber": "90",
    "question": "Dispne ve akciğer ödemi ile başvuran bir hastada hangisi hasta yönetimini zorlaştıran durumlardan değildir?",
    "options": [
      "Hipertansiyon",
      "Ciddi hipoksi",
      "Anüri",
      "Dirençli aritmi",
      "İskemi varlığı"
    ],
    "correctAnswer": "Hipertansiyon"
  },
  {
    "qNumber": "91",
    "question": "Aşağıdakilerden hangisi Medical Research Council (MRC) sınıf 3'ü tanımlar?",
    "options": [
      "Duz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var",
      "Düz yolda yaşıtlarından daha yavaş yürüme ya da kendi hızında yürürken durup soluklanma gereği var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne var",
      "Evden dışarı çıkamayacak kadar soluksuz; giyinme ve soyunma sırasında soluk darlığı var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne yok"
    ],
    "correctAnswer": "Duz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var"
  },
  {
    "qNumber": "92",
    "question": "Aşağıdaki akut dispne nedenlerinden hangisi saatler günler içinde semptom verir?",
    "options": [
      "Bronşektazi",
      "Astım atağı",
      "Koah atağı",
      "Pulmoner Emboli",
      "Akciğer Ödemi"
    ],
    "correctAnswer": "Bronşektazi"
  },
  {
    "qNumber": "93",
    "question": "En sık kavitasyon yapan akciğer kanseri hangisidir?",
    "options": [
      "Yassı epitel hücreli karsinom",
      "Adenokarsino",
      "Karsinoid",
      "Karsinosarkom",
      "Büyük hücreli karsinom"
    ],
    "correctAnswer": "Yassı epitel hücreli karsinom"
  },
  {
    "qNumber": "94",
    "question": "Kist hidatiğin medikal tedavisinde kullanılan ilaç hangisidir?",
    "options": [
      "Albendazol",
      "Nitrofurantoin",
      "Fusidik asit",
      "Tetrasiklin",
      "Ampisilin"
    ],
    "correctAnswer": "Albendazol"
  },
  {
    "qNumber": "95",
    "question": "Akciğer kanseri için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Histopatolojik tanı için balgam sitolojisi, bronkoskopi, transtorasik biyopsi, plevral biyopsi veya daha ileri cerrahi teknikler kullanılabilir.",
      "Evre I ve Evre II' de evreleme amaçlı beyin MR çekilmesi gerekli değildir.",
      "Yeni tespit edilen akciğer kanserlerinin %40-45 kadarı erken evrededir.",
      "Minimal invaziv akciğer kanser cerrahisinde olgularda tespit edilen uzun dönem sağkalım oranları daha azdır.",
      "Cerrahi yapılan tüm akciğer kanseri olgularında adjuvan kemoterapi verilmelidir."
    ],
    "correctAnswer": "Histopatolojik tanı için balgam sitolojisi, bronkoskopi, transtorasik biyopsi, plevral biyopsi veya daha ileri cerrahi teknikler kullanılabilir."
  },
  {
    "qNumber": "96",
    "question": "Aşağıdakilerden hangisi plevral efüzyon için yanlıştır?",
    "options": [
      "Basit komplike efüzyonda dekortikasyon yeterli tedavi için gereklidir.",
      "Parapnömonik efuzyonda dekubitis grafisinde 10 mm. üstü sıvı saptanır ve antibiyotik ve/veya torasentez tedavide yeterlidir.",
      "Kompleks komplike efüzyonda toraks içerisinde multipl lokülasyonlar oluşmaktadır ve antibiyotik, tüp torakostomi ve fibrinolitik uygulanması tedavinin temelini oluşturmaktadır.",
      "Basit ampiyemde plevral aralıkta bulunan pürülan mayi serbest veya tek lokulus halinde olabilir,",
      "Komplike ampiyemde plevral aralıkta bulunan pürülan mayi multipl lokülasyonlar yapmıştır."
    ],
    "correctAnswer": "Basit komplike efüzyonda dekortikasyon yeterli tedavi için gereklidir."
  },
  {
    "qNumber": "97",
    "question": "Akciğer kanserlerini radyolojik bulguları ile ilgili yanlış olanı bulunuz.",
    "options": [
      "Solid nodüller en yüksek malinite ihtimali olan nodüllerdir",
      "Nodül boyutu 3 cm nin altındadır",
      "Kalsifiye nodüller çoğunlukla benigndir",
      "Solid komponent yoksa buzlu cam nodüludür",
      "Malign nodüller yüksek oranda kontrast madde tutar"
    ],
    "correctAnswer": "Solid nodüller en yüksek malinite ihtimali olan nodüllerdir"
  },
  {
    "qNumber": "98",
    "question": "Çok az miktardaki hava ya da sıvıyı tespit etmek için en hassas akciğer grafisi hangisidir.",
    "options": [
      "Lateral dekubitis grafisi",
      "PA akciğer grafisi",
      "Lateral grafi",
      "Apikolordotik grafi",
      "Oblik grafi"
    ],
    "correctAnswer": "Lateral dekubitis grafisi"
  },
  {
    "qNumber": "99",
    "question": "PA akciğer grafisinin teknik olarak yeterli olması için hangisi geçerli değildir?",
    "options": [
      "Kalbin arkasındaki disk aralıkları görülmelidir.",
      "Üst dorsal kesimdeki disk aralıkları görülmelidir.",
      "Klaviküla uçları vertebral spinozlara eşit uzaklıkta olmalıdır",
      "Diyafragma 5. ve 6. önkostalar düzeyinde olmalıdır.",
      "Diyafragma 10. ve 11, kostalar düzeyinde olmalıdır."
    ],
    "correctAnswer": "Kalbin arkasındaki disk aralıkları görülmelidir."
  },
  {
    "qNumber": "100",
    "question": "Toraks BT için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz.",
      "Direkt grafiden sonra en sık kullanılan toraks görüntüleme yöntemidir.",
      "Hızlı ve ince kesitli göruntülemeye olanak sağlar.",
      "Nodül, kitle ve konsolidasyon değerlendirilmesinde kullanılır.",
      "Mediastinal ana vasküler yapıların değerlendirilmesinde kullanılır."
    ],
    "correctAnswer": "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz."
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
