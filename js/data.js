// Sabit veriler: aylar, özel günler, Pamuk'un sözleri, ay temaları.
export const YEAR = 2027;
export const BDAY = '2027-01-15';

export const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
export const DAYS_SHORT = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

// off: resmî tatil
export const SPECIAL = {
  '2027-01-01': { t: 'Yılbaşı', off: true },
  '2027-01-04': { t: 'Miraç Kandili' },
  '2027-01-15': { t: "Güzin'in doğum günü", bday: true },
  '2027-01-22': { t: 'Berat Kandili' },
  '2027-02-06': { t: 'Koyun Yılı başlıyor' },
  '2027-02-08': { t: 'Ramazan başlangıcı' },
  '2027-02-14': { t: 'Sevgililer Günü' },
  '2027-03-05': { t: 'Kadir Gecesi' },
  '2027-03-08': { t: 'Arife · Dünya Kadınlar Günü' },
  '2027-03-09': { t: 'Ramazan Bayramı 1. gün', off: true },
  '2027-03-10': { t: 'Ramazan Bayramı 2. gün', off: true },
  '2027-03-11': { t: 'Ramazan Bayramı 3. gün', off: true },
  '2027-04-23': { t: 'Ulusal Egemenlik ve Çocuk Bayramı', off: true },
  '2027-05-01': { t: 'Emek ve Dayanışma Günü', off: true },
  '2027-05-05': { t: 'Hıdırellez gecesi' },
  '2027-05-09': { t: 'Anneler Günü' },
  '2027-05-15': { t: 'Arife' },
  '2027-05-16': { t: 'Kurban Bayramı 1. gün', off: true },
  '2027-05-17': { t: 'Kurban Bayramı 2. gün', off: true },
  '2027-05-18': { t: 'Kurban Bayramı 3. gün', off: true },
  '2027-05-19': { t: 'Gençlik ve Spor Bayramı · Kurban Bayramı 4. gün', off: true },
  '2027-06-20': { t: 'Babalar Günü' },
  '2027-07-15': { t: 'Demokrasi ve Millî Birlik Günü', off: true },
  '2027-08-13': { t: 'Mevlid Kandili' },
  '2027-08-30': { t: 'Zafer Bayramı', off: true },
  '2027-10-28': { t: 'Cumhuriyet Bayramı arifesi' },
  '2027-10-29': { t: 'Cumhuriyet Bayramı', off: true },
  '2027-11-10': { t: "Atatürk'ü Anma Günü" },
  '2027-11-24': { t: 'Öğretmenler Günü' },
  '2027-12-02': { t: 'Regaip Kandili' },
  '2027-12-24': { t: 'Miraç Kandili' },
  '2027-12-31': { t: 'Yılın son günü' },
};

export const COLORS = {
  pembe: ['Pembe', '#ff9cc0'],
  sari: ['Sarı', '#ffd24d'],
  mavi: ['Mavi', '#7cc9f2'],
  yesil: ['Yeşil', '#8fd488'],
  mor: ['Mor', '#c4a2f7'],
  turuncu: ['Turuncu', '#ffae70'],
};

export const MOODS = {
  harika: 'Harika',
  mutlu: 'Mutlu',
  sakin: 'Sakin',
  yorgun: 'Yorgun',
  uzgun: 'Üzgün',
};

// Çiçeği seçince Pamuk'un söylediği
export const MOOD_REPLY = {
  harika: 'Günebakan günü! Yüzün güneşe dönük Güzin.',
  mutlu: 'Pembe pembe açtın bugün. Çok yakıştı.',
  sakin: 'Sakin günler de çayırın en güzel köşesi.',
  yorgun: 'Bugün az iş, çok battaniye. Ben yanındayım.',
  uzgun: 'Gel, yünüme yaslan. Yağmurdan sonra her şey daha yeşil olur.',
};

// [gökyüzü üst, gökyüzü alt, arka tepe, orta tepe, zemin, vurgu, uçuşan şey]
export const THEMES = [
  ['#a9cff5', '#e9f3fd', '#bcd3f0', '#d0e1f8', '#dfebfb', '#9ccbf9', 'snow'],
  ['#ffb3cb', '#ffe9ee', '#f2b3ca', '#f8c9d9', '#fbdbe4', '#ff9cbb', 'heart'],
  ['#aadff1', '#f6f8d8', '#b0d892', '#c4e5a0', '#d9f0ba', '#ffd65c', 'petal'],
  ['#c8b8f4', '#f8e8fb', '#a3d69b', '#badfa7', '#d2f0c0', '#cdaeff', 'petal'],
  ['#97d9f4', '#fdeff5', '#8bcd82', '#a6dc8a', '#c6eeac', '#ffa6c6', 'petal'],
  ['#7bd1ef', '#e8faee', '#82cd76', '#9fdf80', '#c2f0a0', '#ffa08f', 'seed'],
  ['#5cc9e7', '#fff4c8', '#78c787', '#95d78b', '#bbeaa2', '#ffd450', 'seed'],
  ['#74c5f0', '#ffeaba', '#a5ca68', '#bfda78', '#d9ed9a', '#ffc04a', 'seed'],
  ['#9ccfe0', '#ffe4c8', '#bfb75e', '#d5ca74', '#e9df9c', '#ffb074', 'leaf'],
  ['#ffb588', '#ffebd3', '#d58850', '#e5a467', '#f5cc96', '#ffa869', 'leaf'],
  ['#b4b0db', '#f5e2e2', '#a68a80', '#c1a497', '#e0cabd', '#f0a3ae', 'leaf'],
  ['#7fa6d9', '#e0eef8', '#8abdab', '#b1d6c8', '#d2e9df', '#ff9a94', 'snow'],
];

export const BDAY_THEME = ['#c9a8fb', '#ffe3ef', '#ffbcd8', '#ffcfe3', '#ffe2ee', '#ffa3ca', 'confetti'];

export const SAYINGS = [
  'Bugün de çok güzelsin Güzin. Bilgin olsun.',
  'Bir şey yetişmezse kaçmaz, yarın da buradayız.',
  'Önce çay, sonra dünya.',
  'Küçük bir adım da adımdır. Benim bacaklarım kısa, bilirim.',
  'Kendine söylediklerine dikkat et, seni duyuyorsun.',
  'Bugün bir şeyi yarım bırakma hakkın var. Kullanabilirsin.',
  'Omuzlarını indir. Evet, tam şimdi. Oh.',
  'Sevdiğin şarkıyı aç, ben kulaklarımı sallarım.',
  'Mükemmel olması gerekmiyor, senin olması yeter.',
  'Pencereyi aç, biraz gökyüzü al.',
  'Bir arkadaşına "aklıma geldin" yaz bugün.',
  'Sen uyurken çiçekler büyüyor. Dinlenmek de iştir.',
  'Bugünün en zor işini söyle, ona beraber meleyelim.',
  'Gülünce çayırın bu tarafı aydınlanıyor.',
  'Liste uzunsa üçünü seç. Gerisini ben yerim.',
  'Su içtin mi? Soruyorum çünkü ben içtim.',
  'Dün geçti, bugün taptaze yün gibi.',
  'Hayır demek de bir plan.',
  'Tatlı yenecekse bugün yenir.',
  'Ne kadar yol geldiğine dönüp bir bak. Vay canına.',
  'Acele etme. En güzel otlar yavaş yürüyene denk gelir.',
  'Bugün kendine çiçek al. Ya da burada bir tane açtır.',
  'Kafan karışıksa yaz. Kâğıt taşır, sen taşıma.',
  'Beş dakika hiçbir şey yapma. Bu çok önemli bir görev.',
  'Senin gibi biri varken bu yıl güzel geçmek zorunda.',
  'Yavaş sabahlar yasaldır.',
  'Cesaretin sesi bazen "bir daha denerim" diye fısıldar.',
  'Saçın bugün çok güzel duruyor. Görmedim ama eminim.',
  'Bitirdiğin her iş için yünüme bir çiçek takıyorum.',
  'Bugün bir şeyi ilk kez dene, minicik olsa da.',
  'Telefonu bırak, ağaca bak. Sonra bana geri dön.',
];

export const BDAY_POKES = [
  'İyi ki doğdun Güzin!', 'Pastadan bana da kaldı mı?', 'Meee ki doğdun!', 'Bugün bütün çayır senin için süslendi.',
  'Bu şapkayı sabahtan beri takıyorum.', 'Dünya bugün biraz daha güzelleşmişti.',
];

export const POKES = [
  'Meee!', 'Hihi, gıdıklandım.', 'Bir daha sev, bir daha!', 'Yünüm yeni yıkandı, dikkat.',
  'Meee dedim, yani seni seviyorum.', 'Çiçeklerim düşmesin!', 'Burası benim en sevdiğim çayır.', 'Hop!',
];

export const BDAY_LETTERS = 'GÜZİN';

// Çayırın bütün sözleri. Koyunkiler koy.js'te aynı adlarla durur.
export const S = {
  mascot: 'Pamuk', sleep: 'Mmm… beş dakika daha…',
  tabs: { orgu: 'Örgüler', dilek: 'Dilekler', bahce: 'Bahçe' },
  wait1: "2027'ye bir gün kaldı! Bu gece heyecandan uyuyamam.",
  wait: (n) => `2027'ye ${n} gün kaldı. Çayırı şimdiden hazırlayalım mı?`,
  bday: 'İyi ki doğdun Güzin! Pastan aşağıda, mumları sen üfle.', bday1: 'Yarın çok önemli bir gün. Ben hiçbir şey bilmiyorum.', bdayN: (n) => `${n} gün sonra bir şey var ama söyleyemem. Ağzım yün dolu.`,
  empty: 'Sayfa tertemiz. Pamuk ilk işini bekliyor.',
  moodQ: 'Bugün hangi çiçeksin?', waterQ: "Pamuk'la su iç", water8: 'Sekiz bardak! Çayır da sen de sulandınız.',
  allDone: 'Hepsi bitti! Şimdi ayaklarını uzat.',
  habitSub: 'Her gün bir ilmek at, ay sonunda atkın hazır', habitBlank: 'Henüz şişte ilmek yok. Her gün yapmak istediğin küçük bir şey seç: su içmek, on sayfa okumak, erken yatmak.', habitAdd: 'Yeni örgü başlat', habitNew: 'Yeni örgü', habitEdit: 'Örgüyü düzenle', habitUnit: 'ilmek', habitDel: (n) => ` Bütün yıl attığın ${n} ilmek de sökülecek.`, habitEx: 'On sayfa okumak',
  wishHead: 'Dilek ağacı', wishCount: (n, d) => `${n} dilek bağlı, ${d} tanesi çiçek açtı`, wishBlank: '2027 için bir dilek tut, dala kurdele bağla', wishAdd: 'Kurdele bağla', wishNew: 'Bir dilek tut', wishUndo: 'Yeniden kurdeleye çevir', wishDone: 'Bu dilek gerçekleşti!', wishToast: 'Bir dilek çiçek açtı!', wishEx: 'Deniz kenarında bir hafta',
  gardenHead: '365 günlük bahçe', gardenCount: (n) => `Bu yıl ${n} çiçek açtı`, gardenBlank: 'Her gün çiçeğini seç, bahçe kendiliğinden dolsun',
  bdayWish: 'Dileğimi ağaca bağla', bdayText: 'Her muma bir dokun. Acele yok, pasta kaçmıyor. Pamuk ucundan azıcık yemiş olabilir.', bdayAfter: 'Sönen her mum için çayırda bir çiçek açtı. İstersen dileğini ağaca bağla, yıl boyu orada sallansın.',
  exit: 'Pamuk burada bekler, yazdıkların kayıtlı.', letterBtn: "Pamuk'un mektubunu oku", ready: 'Çayırın hazır. Telefonunda da bilgisayarında da aynı.', later: 'İnternet gelince çayırın eşitlenecek.', words: ['çiçek', 'örgü', 'dilek'],
  linked: 'Telefonun ve bilgisayarın aynı çayırı görüyor.', unlinked: 'Yazdıkların şu an yalnızca bu tarayıcıda duruyor. Sana özel linki açarsan bütün cihazlarında aynı çayırı görürsün.',
  dayNote: 'Bugün için sana bir not bırakılmış! Aşağıda duruyor.', news: "Deniz'den bir şey geldi! Patikaya bakalım mı?",
  yol: ['Komşumuz var!', 'Deniz çayırın hemen yanındaki koya taşındı, araya da bir patika açıldı. Birbirinize mesaj yazabilir, not bırakabilir, hediye gönderebilirsiniz. Dilek ağacını ve örgülerini artık Deniz de görebiliyor, sen de onunkileri görüyorsun.', 'Günlük işlerin, notların ve çiçeklerin paylaşılmaz. Deniz’in görmesini istemediğin bir dilek ya da örgü varsa kalemine dokunup “Deniz görmesin”i işaretle.'],
  bdayHello: ['İyi ki doğdun Güzin!', 'Bugün çayırda herkes erken kalktı. Balonları şişirdik, bayrakları astık, pastayı da çiçeklerle süsledik.', 'Yeni yaşın yün gibi yumuşak, çayır gibi geniş olsun. Bugün listende tek iş var: kutlanmak.'],
  letter: (link) => `<h2>Merhaba Güzin!</h2>
    <p>Ben Pamuk. 2027 koyun yılıymış, o yüzden bu yıl bana emanet. Beni sana Deniz gönderdi.</p>
    <p>Burası senin çayırın. Bir iş bitirdiğinde yünüme çiçek takılır. Her gün bir çiçek seçersen yıl sonunda 365 çiçeklik bir bahçen olur. Alışkanlıklarını örer, dileklerini ağaca bağlarız.</p>
    <p>Adının anlamı “seçkin” demekmiş. Bence de.</p>
    <p class="tiny">${link ? 'Sana gelen linki telefonunda da bilgisayarında da aç, ikisinde de aynı çayırı görürsün. Yazdıklarını yalnızca bu linki bilen görebilir, o yüzden kimseyle paylaşma. Dileklerini ve örgülerini Deniz de görür, gizlediklerin hariç.' : "Arada bir Sandık'tan yedek almayı unutma."}</p>`,
};
