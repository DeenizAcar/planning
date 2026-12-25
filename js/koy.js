// Deniz'in koyu: data.js'teki çayır verilerinin deniz kıyısı karşılıkları.
import { SPECIAL as ORTAK } from './data.js';

export const BDAY = null; // bilinince '2027-AA-GG'
export const BDAY_LETTERS = 'DENİZ';
export const SPECIAL = ORTAK;

export const MOOD_REPLY = {
  harika: 'Denizyıldızı. Bugün beş kolun beşi de çalışıyor, değerlendir.',
  mutlu: 'Balık gibisin. Akıntıya karşı bile keyfin yerinde.',
  sakin: 'Denizanası modu. Akıntı seni taşısın, arada bak kıyıya vurma.',
  yorgun: 'Kabuğuna çekil. Yarım yamalak üç iş yerine bir uyku.',
  uzgun: 'Gel, yünüme yaslan. Konuşmak zorunda değiliz.',
};

export const THEMES = [
  ['#9fb9e8', '#e8f0fb', '#7fa9d8', '#9cc3e6', '#d8e9f7', '#93c6f7', 'snow'],
  ['#b9b4ee', '#fbe6f0', '#809fdc', '#a3bfea', '#dde5fa', '#ff9fb8', 'kopuk'],
  ['#9fdcf0', '#f3f8de', '#58b6c9', '#85d0d6', '#ceeeea', '#ffd65c', 'kopuk'],
  ['#b7c4f7', '#fdeaf3', '#5fb3d9', '#8dcde6', '#d0ecf4', '#cdaeff', 'petal'],
  ['#8fdcf4', '#fef4ea', '#3fb8cf', '#74d2da', '#c7f1eb', '#ffa3a0', 'kopuk'],
  ['#6fd0f2', '#eafaf0', '#2fb0cf', '#62cfd8', '#bff0e7', '#ffb864', 'kopuk'],
  ['#4fc3ec', '#fff3c4', '#1fa5cc', '#4fc8d6', '#ffefc6', '#ff9d84', 'kopuk'],
  ['#62bdf0', '#ffe9bc', '#2a9fcb', '#5cc4d3', '#ffebbd', '#ffc04a', 'kopuk'],
  ['#8fc5e6', '#ffe3cb', '#3f96bb', '#74b9c9', '#f8e5c2', '#ffb27c', 'leaf'],
  ['#ff9f7e', '#ffe7ca', '#4f83b0', '#7fa9c6', '#f5ddbf', '#ffa869', 'leaf'],
  ['#9d9bd3', '#f3dfe3', '#4c6f9f', '#7896bb', '#d2dcea', '#f0a3ae', 'kopuk'],
  ['#6f93d3', '#dde9f8', '#4e84b5', '#82b0d3', '#d1e4f2', '#ff9a94', 'snow'],
];
export const BDAY_THEME = ['#8fa8fb', '#ffe9d8', '#4fa9dc', '#7cc6e8', '#d6effa', '#ffb45e', 'confetti'];

export const SAYINGS = [
  'Listen uzunsa üçünü seç. Gerisi yan görev.',
  'Boss tek vuruşta kesilmez. Can barını böl.',
  'Beş dakika başla. Devam etmek istemezsen bırakırsın. İstersin.',
  'Yarım kalan işin adı "arada" değil, "yarım".',
  'Su iç. Buzlu latte su sayılmıyor.',
  "Saat 15.00'ten sonra kahve yok. Kuralı sen koydun.",
  'Yeni proje fikri mi? Yaz, kapat, elindekine dön.',
  'Ben günde sekiz saat uyuyorum. Sen altıyı bul, konuşuruz.',
  'Kaydettin mi? Hayır, oyunu değil. Git commit.',
  'Bugün tek bir şey bitecekse hangisi? Onu ilk sıraya koy.',
  'Kolay moda almak ayıp değil. Pes etmekten iyidir.',
  "Güzin'e yazdın mı? Patika iki yönlü.",
  'Çok düşündün. Bir hamle oyna, tahta açılır.',
  'Zar kötü geldiyse kötü geldi. Tur sende hâlâ.',
  'Molan bitti sanıyordum. Bitmemiş. Peki.',
  'Test etmeden "oldu" deme. Ben gördüm, olmamıştı.',
  'Dik otur. Koyun bile senden dik duruyor.',
  'Bugün haritanın karanlık kalan yerine bir adım at.',
  'Mola ver. Ekran kaçmıyor, ben denedim.',
  'Planın güzel. Şimdi yap.',
  'Bir şeyi silmek de ilerlemektir.',
  'Kötü bir ilk sürüm, kafandaki kusursuz sürümden iyidir.',
  'Dünkü sen bunu bugünkü sana bıraktı. Yarınkine yapma.',
  'Fotoğraf modunu aç, bir dakika manzaraya bak.',
  'Akşam verimlisin, biliyoruz. Öğleni de bir dene.',
  'Yağmur yağıyorsa içeride kal. Yağmıyorsa da kalabilirsin, yünüm kabarıyor zaten.',
  'Üç kere öldüysen strateji değiştir, inat değil.',
  'Yemek yedin mi? Ben yedim. İki kere.',
  'Checkpoint: buraya kadar geldin, bu sayılır.',
  'Kimse bakmıyor, biraz dinlen.',
  'Son görev: bilgisayarı kapat, koyunları say. Bir tane var, kolay.',
];
export const POKES = [
  'Mee.', 'Yünüm mavi. Evet, doğal.', 'Tamam, yeter. Yok, devam et.', 'Beni sayarsan uyursun. Dikkat.',
  'Mee. Çevirisi: çalış.', 'Bir daha dokunursan ücretli.', 'Ot mu getirdin? Hayır mı. Peki.', 'Hop.',
];
export const BDAY_POKES = ['İyi ki doğdun. Bir kere söylüyorum.', 'Pastada ot yok. Yine de yedim.', 'Bugün sana çalış demeyeceğim. Hediyem bu.'];

export const S = {
  mascot: 'Miço', sleep: 'Kendimi sayıyorum. Bir… bir…',
  tabs: { orgu: 'Dalgalar', dilek: 'Şişeler', bahce: 'Resif' },
  wait1: 'Yarın 2027. Kayıt dosyası hazır, yeni oyuna basman kaldı.',
  wait: (n) => `2027'ye ${n} gün. Koyu şimdiden hazırla.`,
  bday: 'İyi ki doğdun Deniz. Pastan aşağıda.', bday1: 'Yarın önemli bir gün. Ben bir şey demedim.', bdayN: (n) => `${n} gün sonra bir şey var. Sorma, koyun sır tutar.`,
  empty: 'Liste boş. Miço şüpheyle bakıyor.',
  moodQ: 'Bugün hangi deniz canlısısın?', waterQ: "Miço'yla su iç", water8: 'Sekiz bardak. Koyun seviyesi düştü ama olsun.',
  allDone: 'Platin kupa! Hepsi bitti. Şimdi kalk, biraz yürü.', someDone: '',
  habitSub: 'Her gün bir dalga, ay sonunda deniz olur', habitBlank: 'Deniz çarşaf gibi. Her gün yapacağın küçük bir şey seç, ilk dalga gelsin.', habitAdd: 'Yeni dalga başlat', habitNew: 'Yeni dalga', habitEdit: 'Dalgayı düzenle', habitUnit: 'dalga', habitDel: (n) => ` Bütün yılın ${n} dalgası da silinecek.`, habitEx: '20 dakika yürümek',
  wishHead: 'Şişedeki dilekler', wishCount: (n, d) => `${n} şişe denizde, ${d} tanesi kıyıya ulaştı`, wishBlank: '2027 için bir dilek yaz, şişeye koy, denize bırak', wishAdd: 'Şişe bırak', wishNew: 'Şişeye bir dilek koy', wishUndo: 'Yeniden denize bırak', wishDone: 'Bu dilek kıyıya ulaştı!', wishToast: 'Bir şişe kıyıya ulaştı!', wishEx: 'Bir oyunu yayınla',
  gardenHead: '365 günlük resif', gardenCount: (n) => `Bu yıl resife ${n} canlı yerleşti`, gardenBlank: 'Her gün canlını seç, resif kendiliğinden dolsun',
  bdayWish: 'Dileğimi şişeye koy', bdayText: 'Her muma bir dokun. Miço uzaktan izliyor, yünü değerli.', bdayAfter: 'Mumlar söndü. İstersen dileğini şişeye koy, denize bırak.',
  exit: 'Miço burada bekler, yazdıkların kayıtlı.', letterBtn: "Miço'nun mektubunu oku", ready: 'Koyun hazır. Telefonunda da bilgisayarında da aynı.', later: 'İnternet gelince koyun eşitlenecek.', words: ['canlı', 'dalga', 'şişe'],
  linked: 'Telefonun ve bilgisayarın aynı koyu görüyor.', unlinked: 'Yazdıkların şu an yalnızca bu tarayıcıda duruyor. Sana özel linki açarsan bütün cihazlarında aynı koyu görürsün.',
  dayNote: 'Bugün için sana bir not bırakılmış. Aşağıda.', news: "Güzin'den bir şey geldi. Patikaya bak.",
  yol: ['Patika açıldı', "Koyun hemen yanında Güzin'in çayırı var, araya bir patika açıldı. Mesaj, not ve hediye iki yöne de gider. Şişelerini ve dalgalarını Güzin görebiliyor, sen de onunkileri görüyorsun.", 'Günlük işlerin, notların ve ruh hâlin paylaşılmaz. Bir dileği ya da dalgayı düzenlerken “Güzin görmesin” diyebilirsin.'],
  bdayHello: ['İyi ki doğdun Deniz!', 'Fener bütün gece yandı, balıklar bayrakları astı, pastaya da kimse toynak sokmadı. Neredeyse.', 'Yeni yaşında kayıt noktaların bol, boss’ların adil olsun. Bugün listende tek görev var: kutlanmak.'],
  letter: (link) => `<h2>Selam Deniz.</h2>
    <p>Ben Miço. Adın Deniz olunca çayır olmazdı, sana koy düştü. Pamuk'un mavi olanıyım, komşu çayırdan geldim.</p>
    <p>İş bitirdikçe yünüme bir şey takılır, hepsini bitirirsen platin. Alışkanlıkların dalga olur, dileklerini şişeyle denize bırakırsın. Her gün bir canlı seçersen yıl sonunda resifin olur.</p>
    <p>Övgü benden çıkmaz, baştan söyleyeyim. Gün de burada gece yarısı değil, sen uyuyunca biter: saat 05.00'e kadar hâlâ bugün.</p>
    <p class="tiny">${link ? 'Özel linkini telefonunda da bilgisayarında da aç, ikisinde de aynı koyu görürsün. Bu linki bilen yazdıklarını görebilir, kimseyle paylaşma. Şişelerini ve dalgalarını Güzin de görür, gizlediklerin hariç.' : "Arada bir Sandık'tan yedek al."}</p>`,
};
