// Cihazlar arası süreklilik. Kayıt cihazda şifrelenir (AES-GCM); sunucu yalnızca okunamayan paketi görür.
// Özel linkin # sonrasındaki kod hem odanın adresini hem anahtarı üretir ve sunucuya hiç gönderilmez.
import { clean, save } from './store.js';
import { KEY as SITE, ME } from './kim.js';
import { cleanYol, mergeYol, sameYol, saveYol } from './yol.js';

const API = 'https://myjvnskroxcqbfignxqv.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_TMr1Up7te-w66QZrh-vEjA_urU2UWmu'; // herkese açık olması normal: kod olmadan işe yaramaz
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const readCode = (s) => {
  const c = String(s).split('bag=').pop().trim().toUpperCase();
  return c.length === 16 && [...c].every((x) => ABC.includes(x)) ? c : null;
};

/* ---------- Şifre ---------- */
const cache = {};
// Koddan anahtar türetmek bilerek yavaştır; sonucu sakla ki her açılışta beklenmesin (kod zaten bu cihazda duruyor)
const DERIVED = `${SITE}-anahtar`;
const derived = () => { try { return JSON.parse(localStorage.getItem(DERIVED)) ?? {}; } catch { return {}; } };
async function derive(code, salt, n) {
  const k = `${salt}:${code}`;
  const old = derived()[k];
  if (old) return unb64(old);
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 200000 }, base, n));
  try { localStorage.setItem(DERIVED, JSON.stringify({ ...derived(), [k]: b64(bits) })); } catch { /* yer yoksa her seferinde türetilir */ }
  return bits;
}
function secrets(code, salt) {
  return (cache[salt + code] ??= (async () => {
    const bits = await derive(code, salt, 512);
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
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct)));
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
  if (s.yol) put(['yol'], 1);
  if (s.patika) put(['patika'], s.patika);
  if (s.bday) put(['bday'], s.bday);
  for (const [k, d] of Object.entries(s.days)) {
    for (const f of ['mood', 'water', 'note']) if (d[f]) put(['d', k, f], d[f]);
    for (const { id, ...i } of d.items) put(['i', id], { day: k, ...i });
  }
  for (const h of s.habits) {
    put(['h', h.id], { name: h.name, color: h.color, gizli: h.gizli });
    for (const k of Object.keys(h.days)) put(['hd', h.id, k], 1);
  }
  for (const w of s.wishes) {
    put(['w', w.id], { title: w.title, color: w.color, done: w.done, gizli: w.gizli });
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
    if (t === 'met' || t === 'yol') s[t] = true;
    else if (t === 'patika' || t === 'bday') s[t] = v;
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
    const b = base.get(p), l = local.get(p);
    let r = remote.get(p);
    const kind = JSON.parse(p)[0];
    // Eski sürümden gelen kayıtta “gizli” alanı yoktur; buradaki işareti koru
    if (l && r && (kind === 'w' || kind === 'h')) { const [x, y] = [JSON.parse(l), JSON.parse(r)]; if ('gizli' in x && !('gizli' in y)) r = JSON.stringify({ ...y, gizli: x.gizli }); }
    let v;
    if (['met', 'yol', 'patika'].includes(kind)) v = l ?? r;
    else if (l === r || r === b) v = l;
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
// Bir oda: kendi kodu, kendi tuzu, kendi birleştirme kuralı olan şifreli paket.
function room(name, salt, { clean, merge, same, save }) {
  const META = `${SITE}-${name}`;
  const meta = () => { try { return JSON.parse(localStorage.getItem(META)); } catch { return null; } };
  const setMeta = (m) => localStorage.setItem(META, JSON.stringify(m));
  const locked = (fn) => (navigator.locks ? navigator.locks.request(`${META}-sync`, fn) : fn());
  return {
    meta,
    link: (code) => setMeta({ code, rev: 0, base: clean({}), at: 0 }),
    unlink: () => { localStorage.removeItem(META); localStorage.removeItem(DERIVED); },
    exists: async (code) => (await rpc('room_get', { p_id: (await secrets(code, salt)).id })).length > 0,
    // io.get(): güncel durum, io.set(s): başka cihazdan gelenle birleşmiş durum
    sync: (io) => locked(async () => {
      for (let tries = 0; tries < 5; tries++) {
        let m = meta();
        if (!m) return false;
        const { id, key } = await secrets(m.code, salt);
        const [row] = await rpc('room_get', { p_id: id, p_rev: m.rev });
        if (row?.data) {
          const remote = clean(await open(key, row.data));
          if (meta()?.code !== m.code) return false;
          const merged = merge(clean(m.base), io.get(), remote);
          if (!same(merged, io.get())) { io.set(merged); save(merged); }
          m = { ...m, rev: row.rev, base: remote };
          setMeta(m);
        } else if (!row) m = { ...m, rev: 0 };
        const now = structuredClone(io.get());
        if (row && same(now, clean(m.base))) { setMeta({ ...m, at: Date.now() }); return true; }
        const rev = await rpc('room_put', { p_id: id, p_rev: m.rev, p_data: await seal(key, now) });
        if (meta()?.code !== m.code) return false;
        if (rev) { setMeta({ ...m, rev, base: clean(now), at: Date.now() }); return true; }
      }
      throw new Error('çok yoğun');
    }),
  };
}
// Tuzlar farklı: birinin linki öbürünün sitesinde açılırsa kayıtlar karışmaz, “bulunamadı” der.
export const kendi = room('bag', ME === 'deniz' ? 'deniz-2027-koy' : 'guzin-2027-cayir', { clean, merge, same, save });
export const patika = room('patika', 'patika-2027', { clean: cleanYol, merge: mergeYol, same: sameYol, save: saveYol });

// Patikanın kodu Güzin'in kodundan tek yönlü türer (geriye doğru bulunamaz); Deniz'inki kendi şifreli kaydında durur.
export const patikaFrom = async (code) => [...await derive(code, 'guzin-2027-patika', 128)].map((b) => ABC[b % 32]).join('');
