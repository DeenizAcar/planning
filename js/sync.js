// Cihazlar arası süreklilik. Kayıt cihazda şifrelenir (AES-GCM); sunucu yalnızca okunamayan paketi görür.
// Özel linkin # sonrasındaki kod hem odanın adresini hem anahtarı üretir ve sunucuya hiç gönderilmez.
import { clean, save } from './store.js';

const API = 'https://myjvnskroxcqbfignxqv.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_TMr1Up7te-w66QZrh-vEjA_urU2UWmu'; // herkese açık olması normal: kod olmadan işe yaramaz
const META = 'guzin-2027-bag';
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const readCode = (s) => {
  const c = String(s).split('bag=').pop().trim().toUpperCase();
  return c.length === 16 && [...c].every((x) => ABC.includes(x)) ? c : null;
};

export const meta = () => { try { return JSON.parse(localStorage.getItem(META)); } catch { return null; } };
const setMeta = (m) => localStorage.setItem(META, JSON.stringify(m));
export const unlink = () => localStorage.removeItem(META);

/* ---------- Şifre ---------- */
const cache = {};
function secrets(code) {
  return (cache[code] ??= (async () => {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('guzin-2027-cayir'), iterations: 200000 }, base, 512));
    return {
      id: [...bits.slice(32)].map((b) => b.toString(16).padStart(2, '0')).join(''),
      key: await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']),
    };
  })());
}
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function seal(key, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(obj))));
  return `${b64(iv)}.${b64(ct)}`;
}
async function open(key, text) {
  const [iv, ct] = text.split('.').map(unb64);
  return clean(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct))));
}

async function rpc(name, body) {
  const r = await fetch(API + name, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`sunucu ${r.status}`);
  return r.json();
}

/* ---------- Birleştirme ---------- */
// Durumu tek tek alanlara ayırır; iki cihazda farklı şeyler değişmişse ikisi de korunur.
function flat(s) {
  const m = new Map();
  const put = (path, v) => m.set(JSON.stringify(path), JSON.stringify(v));
  if (s.met) put(['met'], 1);
  for (const [k, d] of Object.entries(s.days)) {
    for (const f of ['mood', 'water', 'note']) if (d[f]) put(['d', k, f], d[f]);
    for (const { id, ...i } of d.items) put(['i', id], { day: k, ...i });
  }
  for (const h of s.habits) {
    put(['h', h.id], { name: h.name, color: h.color });
    for (const k of Object.keys(h.days)) put(['hd', h.id, k], 1);
  }
  for (const w of s.wishes) {
    put(['w', w.id], { title: w.title, color: w.color, done: w.done });
    for (const { id, ...x } of w.steps) put(['ws', w.id, id], x);
  }
  return m;
}
function build(m) {
  const s = { v: 1, met: false, days: {}, habits: [], wishes: [] };
  const day = (k) => (s.days[k] ??= { items: [], mood: '', water: 0, note: '' });
  const later = [];
  for (const [p, raw] of m) {
    const [t, a, b] = JSON.parse(p);
    const v = JSON.parse(raw);
    if (t === 'met') s.met = true;
    else if (t === 'd') day(a)[b] = v;
    else if (t === 'i') { const { day: k, ...i } = v; day(k).items.push({ id: a, ...i }); }
    else if (t === 'h') s.habits.push({ id: a, ...v, days: {} });
    else if (t === 'w') s.wishes.push({ id: a, ...v, steps: [] });
    else later.push([t, a, b, v]);
  }
  for (const [t, a, b, v] of later) {
    if (t === 'hd') { const h = s.habits.find((x) => x.id === a); if (h) h.days[b] = 1; }
    else { const w = s.wishes.find((x) => x.id === a); if (w) w.steps.push({ id: b, ...v }); }
  }
  return clean(s);
}
export function merge(baseS, localS, remoteS) {
  const [base, local, remote] = [flat(baseS), flat(localS), flat(remoteS)];
  const out = new Map();
  for (const p of new Set([...remote.keys(), ...local.keys()])) {
    const b = base.get(p), l = local.get(p), r = remote.get(p);
    let v;
    if (l === r || r === b) v = l;
    else if (l === b) v = r;
    else if (l === undefined || r === undefined) v = l ?? r; // biri sildi, öbürü değiştirdi: kaybetme
    else if (JSON.parse(p)[2] === 'note' && JSON.parse(p)[0] === 'd') {
      const [x, y] = [JSON.parse(r), JSON.parse(l)];
      v = JSON.stringify(x.includes(y) ? x : y.includes(x) ? y : `${x}\n${y}`);
    } else v = l;
    if (v !== undefined) out.set(p, v);
  }
  return build(out);
}
const same = (a, b) => { const [x, y] = [flat(a), flat(b)]; return x.size === y.size && [...x].every(([k, v]) => y.get(k) === v); };

/* ---------- Bağlanma ve eşitleme ---------- */
const EMPTY = () => clean({});
export async function exists(code) {
  const { id } = await secrets(code);
  return (await rpc('room_get', { p_id: id })).length > 0;
}
export const link = (code) => setMeta({ code, rev: 0, base: EMPTY(), at: 0 });

const locked = (fn) => (navigator.locks ? navigator.locks.request('guzin-2027-sync', fn) : fn());

// io.get(): güncel durum, io.set(s): başka cihazdan gelenle birleşmiş durum
export const sync = (io) => locked(async () => {
  for (let tries = 0; tries < 5; tries++) {
    let m = meta();
    if (!m) return false;
    const { id, key } = await secrets(m.code);
    const [row] = await rpc('room_get', { p_id: id, p_rev: m.rev });
    if (row?.data) {
      const remote = await open(key, row.data);
      if (meta()?.code !== m.code) return false;
      const merged = merge(m.base, io.get(), remote);
      if (!same(merged, io.get())) { io.set(merged); save(merged); }
      m = { ...m, rev: row.rev, base: remote };
      setMeta(m);
    } else if (!row) m = { ...m, rev: 0 };
    const now = structuredClone(io.get());
    if (row && same(now, m.base)) { setMeta({ ...m, at: Date.now() }); return true; }
    const rev = await rpc('room_put', { p_id: id, p_rev: m.rev, p_data: await seal(key, now) });
    if (meta()?.code !== m.code) return false;
    if (rev) { setMeta({ ...m, rev, base: clean(now), at: Date.now() }); return true; }
  }
  throw new Error('çok yoğun');
});

