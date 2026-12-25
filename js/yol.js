// Patika: iki sitenin ortak defteri. Düz bir anahtar → değer haritasıdır, böylece birleştirmesi kolaydır.
//   m/ID mesaj ya da hediye   n/ID bir dileğin/örgünün altındaki not   l/KİM/TÜR/ID beğeni   o/ID açılmış hediye
//   w/KİM/ID, h/KİM/ID paylaşılan dilek ve örgüler   s/KİM son bakış   v/KİM ziyaret   b/KİM doğum günü
import { KEY, ME } from './kim.js';
import { COLORS } from './data.js';
import { GIFTS } from './hediye.js';
import { isDate } from './store.js';

const WHO = '(guzin|deniz)', ID = '[a-z0-9]{1,16}';
const RX = new RegExp(`^(?:[mno]/${ID}|l/${WHO}/[mwh]/${ID}|[wh]/${WHO}/${ID}|[svb]/${WHO})$`);
const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
const who = (v) => (v === 'guzin' || v === 'deniz' ? v : null);
const time = (v) => (Number.isFinite(+v) && +v > 0 ? Math.trunc(+v) : 0);
const col = (v) => (Object.hasOwn(COLORS, v) ? v : 'pembe');
const list = (v) => (Array.isArray(v) ? v : []);

const SHAPE = {
  m: (v) => {
    const g = Object.hasOwn(GIFTS, v.g ?? '') ? v.g : '';
    const t = str(v.t, 1000);
    return who(v.f) && (t.trim() || g) ? { f: v.f, t, a: time(v.a), ...(g && { g }), ...(isDate(v.d) && { d: v.d }) } : null;
  },
  n: (v) => (who(v.f) && /^[wh]$/.test(v.k) && /^[a-z0-9]{1,16}$/.test(v.i) && str(v.t, 500).trim() ? { f: v.f, k: v.k, i: v.i, t: str(v.t, 500), a: time(v.a) } : null),
  w: (v) => (str(v.t, 120).trim() ? { t: str(v.t, 120), c: col(v.c), d: v.d ? 1 : 0, s: list(v.s).map((x) => [str(x?.[0], 160), x?.[1] ? 1 : 0]), o: time(v.o) } : null),
  h: (v) => (str(v.t, 60).trim() ? { t: str(v.t, 60), c: col(v.c), k: list(v.k).filter((k) => isDate(k)).sort(), o: time(v.o) } : null),
  l: time, o: time, s: time, v: time,
  b: (v) => (isDate(v) ? v : null),
};

const LIMIT = 430000; // sunucudaki paket sınırının altında kalmak için
export function cleanYol(raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw ?? {})) {
    if (!RX.test(k) || v == null) continue;
    const x = SHAPE[k[0]](v);
    if (x) out[k] = x;
  }
  // Defter dolarsa en eski düz mesajlar düşer; hediyeler, notlar ve beğeniler kalır
  let size = JSON.stringify(out).length;
  if (size > LIMIT) {
    for (const k of Object.keys(out).filter((x) => x[0] === 'm' && !out[x].g).sort((a, b) => out[a].a - out[b].a)) {
      if (size <= LIMIT) break;
      size -= JSON.stringify(out[k]).length + k.length + 4;
      delete out[k];
    }
  }
  return out;
}

const j = JSON.stringify;
export function mergeYol(base, local, remote) {
  const out = {};
  for (const k of new Set([...Object.keys(remote), ...Object.keys(local)])) {
    const [b, l, r] = [j(base[k]), j(local[k]), j(remote[k])];
    let v;
    if (k[0] === 's') v = Math.max(local[k] ?? 0, remote[k] ?? 0);
    else if (l === r || r === b) v = local[k];
    else if (l === b) v = remote[k];
    else v = local[k] ?? remote[k];
    if (v !== undefined) out[k] = v;
  }
  return cleanYol(out);
}
export const sameYol = (a, b) => { const [x, y] = [Object.keys(a), Object.keys(b)]; return x.length === y.length && x.every((k) => j(a[k]) === j(b[k])); };

const STORE = `${KEY}-yol`;
export const loadYol = () => { try { return cleanYol(JSON.parse(localStorage.getItem(STORE))); } catch { return {}; } };
export const saveYol = (y) => { try { localStorage.setItem(STORE, j(y)); return true; } catch { return false; } };
export const onYolTab = (fn) => addEventListener('storage', (e) => { if (e.key === STORE) fn(); });

// Benim paylaştıklarım: gizli olmayan dilekler ve örgüler. Günler, notlar ve ruh hâli buraya hiç girmez.
export function publish(yol, state) {
  const mine = {};
  state.wishes.forEach((w, o) => { if (!w.gizli) mine[`w/${ME}/${w.id}`] = { t: w.title, c: w.color, d: w.done, s: w.steps.map((s) => [s.text, s.done]), o }; });
  state.habits.forEach((h, o) => { if (!h.gizli) mine[`h/${ME}/${h.id}`] = { t: h.name, c: h.color, k: Object.keys(h.days), o }; });
  if (state.bday) mine[`b/${ME}`] = state.bday;
  const rest = Object.fromEntries(Object.entries(yol).filter(([k]) => !new RegExp(`^[whb]/${ME}(/|$)`).test(k)));
  return cleanYol({ ...rest, ...mine });
}
