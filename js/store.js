// Kayıt: her şey yalnızca bu tarayıcıda (localStorage) durur.
import { YEAR, COLORS, MOODS } from './data.js';
import { KEY } from './kim.js';

export const uid = () => Math.random().toString(36).slice(2, 10);
const DATE = new RegExp(`^${YEAR}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$`);
const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
const list = (v) => (Array.isArray(v) ? v : []);
const color = (v) => (Object.hasOwn(COLORS, v) ? v : 'pembe');
const id = (v) => (typeof v === 'string' && /^[a-z0-9]{1,16}$/.test(v) ? v : uid());

// Eski sürümün kaydında bu alan hiç yoktur; yokluğu “gizli değil” ile karıştırma
const gizli = (v) => (typeof v.gizli === 'boolean' ? { gizli: v.gizli } : {});

export const isDate = (k) => DATE.test(k) && new Date(k + 'T12:00').getDate() === +k.slice(8);

// Dışarıdan gelen (yedek ya da bozuk) veriyi bilinen biçime indirger.
export function clean(raw) {
  const out = { v: 1, met: !!raw?.met, yol: !!raw?.yol, days: {}, habits: [], wishes: [] };
  if (/^[A-HJ-NP-Z2-9]{16}$/.test(raw?.patika)) out.patika = raw.patika;
  if (isDate(raw?.bday)) out.bday = raw.bday;
  for (const [k, d] of Object.entries(raw?.days ?? {})) {
    if (!isDate(k) || !d || typeof d !== 'object') continue;
    const day = {
      items: list(d.items).filter((i) => i && str(i.text, 200).trim()).map((i) => ({
        id: id(i.id), text: str(i.text, 200), time: /^([01]\d|2[0-3]):[0-5]\d$/.test(i.time) ? i.time : '', color: color(i.color), done: !!i.done,
      })),
      mood: Object.hasOwn(MOODS, d.mood) ? d.mood : '',
      water: Math.min(8, Math.max(0, Math.trunc(+d.water) || 0)),
      note: str(d.note, 5000),
    };
    if (day.items.length || day.mood || day.water || day.note) out.days[k] = day;
  }
  out.habits = list(raw?.habits).filter((h) => h && str(h.name, 60).trim()).map((h) => ({
    id: id(h.id), name: str(h.name, 60), color: color(h.color), ...gizli(h),
    days: Object.fromEntries(Object.keys(h.days ?? {}).filter((k) => isDate(k) && h.days[k]).map((k) => [k, 1])),
  }));
  out.wishes = list(raw?.wishes).filter((w) => w && str(w.title, 120).trim()).map((w) => ({
    id: id(w.id), title: str(w.title, 120), color: color(w.color), done: !!w.done, ...gizli(w),
    steps: list(w.steps).filter((s) => s && str(s.text, 160).trim()).map((s) => ({ id: id(s.id), text: str(s.text, 160), done: !!s.done })),
  }));
  return out;
}

export function load() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return clean({});
  try {
    return clean(JSON.parse(raw));
  } catch {
    localStorage.setItem(KEY + '-bozuk', raw); // üzerine yazmadan önce sakla
    return clean({});
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export const onOtherTab = (fn) => addEventListener('storage', (e) => { if (e.key === KEY) fn(); });

export const counts = (s) => {
  const days = Object.values(s.days);
  return {
    items: days.reduce((n, d) => n + d.items.length, 0),
    moods: days.filter((d) => d.mood).length,
    notes: days.filter((d) => d.note).length,
    habits: s.habits.length,
    wishes: s.wishes.length,
  };
};
