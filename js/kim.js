// Aynı kod iki siteyi de çalıştırır; hangisi olduğunu <html data-kim> söyler.
export const ME = document.documentElement.dataset.kim === 'deniz' ? 'deniz' : 'guzin';
export const YOU = ME === 'deniz' ? 'guzin' : 'deniz';
export const NAMES = {
  guzin: { ad: 'Güzin', in: "Güzin'in", e: "Güzin'e", den: "Güzin'den", yer: "Güzin'in çayırı", dilek: 'Dilekleri', orgu: 'Örgüleri', dost: 'Pamuk', dostu: "Pamuk'u" },
  deniz: { ad: 'Deniz', in: "Deniz'in", e: "Deniz'e", den: "Deniz'den", yer: "Deniz'in koyu", dilek: 'Şişeleri', orgu: 'Dalgaları', dost: 'Miço', dostu: "Miço'yu" },
};
export const YOUN = NAMES[YOU];
export const KEY = `${ME}-2027`;
// Deniz'in günü gece yarısı değil uyuyunca biter: 05.00'e kadar hâlâ dün
export const DAY_STARTS_AT = ME === 'deniz' ? 5 : 0;
