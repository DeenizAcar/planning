import { YEAR, MONTHS, DAYS, DAYS_SHORT, COLORS, MOODS } from './data.js';
import { ME, YOU, YOUN, NAMES, KEY, DAY_STARTS_AT } from './kim.js';
import { BDAY, BDAY_LETTERS, BDAY_THEME, BDAY_POKES, SPECIAL, MOOD_REPLY, THEMES, SAYINGS, POKES, S, STITCH, mascot, mascots, trees, wishTree, spriteSvg } from './dunya.js';
import { flower, icon, shade, sun, moon, bunting, balloon, cake } from './art.js';
import { light, mix } from './isik.js';
import { land, cloud, bottomScene, air, parallax, rest } from './sahne.js';
import { GIFTS, gift, parcel } from './hediye.js';
import { kendi as cloudSync, patika, patikaFrom, readCode } from './sync.js';
import { loadYol, saveYol, onYolTab, publish, sameYol } from './yol.js';
import { load, save, clean, counts, uid, isDate, onOtherTab } from './store.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
document.body.insertAdjacentHTML('afterbegin', spriteSvg());

/* ---------- Tarih ---------- */
const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const toDate = (k) => new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8));
const shift = (k, n) => { const d = toDate(k); d.setDate(d.getDate() + n); return keyOf(d); };
const FIRST = `${YEAR}-01-01`;
const LAST = `${YEAR}-12-31`;
const clamp = (k) => (k < FIRST ? FIRST : k > LAST ? LAST : k);
const inYear = (k) => k >= FIRST && k <= LAST;
const today = () => keyOf(new Date(Date.now() - DAY_STARTS_AT * 36e5));
const dow = (k) => (toDate(k).getDay() + 6) % 7;
const monthOf = (k) => +k.slice(5, 7) - 1;
const longDate = (k) => `${+k.slice(8)} ${MONTHS[monthOf(k)]} ${DAYS[dow(k)]}`;
const monthDays = (m) => Array.from({ length: new Date(YEAR, m + 1, 0).getDate() }, (_, i) => `${YEAR}-${String(m + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`);
const dayDiff = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);

/* ---------- Durum ---------- */
let state = load();
let yol = loadYol();
const bday = () => BDAY ?? state.bday;
const friendBday = () => (YOU === 'guzin' ? '2027-01-15' : yol['b/deniz']);
let view = 'gun';
let sel = clamp(today());
let lastToday = today();
let bubbleTimer;

const EMPTY = Object.freeze({ items: [], mood: '', water: 0, note: '' });
const peek = (k) => state.days[k] ?? EMPTY;
const day = (k) => (state.days[k] ??= { items: [], mood: '', water: 0, note: '' });
const sorted = (items) => [...items].sort((a, b) => (a.time || '99').localeCompare(b.time || '99'));
function commit() {
  if (!save(state)) toast('Kaydedilemedi. Tarayıcının depolama alanı dolu ya da kapalı.');
  syncSoon();
}

/* ---------- Küçük yardımcılar ---------- */
function toast(t) {
  const el = $('#toast');
  el.textContent = t;
  el.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('on'), 3600);
}

function burst(el, n = 10) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !el) return;
  const r = el.getBoundingClientRect();
  const kinds = Object.keys(MOODS);
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span');
    p.className = 'pop';
    p.innerHTML = flower(kinds[i % kinds.length]);
    const a = (Math.PI * 2 * i) / n + Math.random();
    const dist = 60 + Math.random() * 80;
    p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--x:${Math.cos(a) * dist}px;--y:${Math.sin(a) * dist - 40}px`;
    document.body.append(p);
    p.addEventListener('animationend', () => p.remove());
  }
}

// Yalnızca dokunulan şey zıplar, bütün sıra değil
function bounce(el) {
  if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1.25)', offset: .6 }, { transform: 'scale(1)' }], 380);
}

function say(text, back = true) {
  const b = $('#bubble');
  b.textContent = text;
  b.classList.remove('in');
  void b.offsetWidth;
  b.classList.add('in');
  clearTimeout(bubbleTimer);
  if (back) bubbleTimer = setTimeout(() => say(dailyLine(), false), 6000);
}

function dailyLine() {
  const left = dayDiff(today(), FIRST);
  if (left > 0 && sel === FIRST) return left === 1 ? S.wait1 : S.wait(left);
  if (sel === bday()) return S.bday;
  if (sel === today() && fromFriend(sel).length) return S.dayNote;
  if (sel === friendBday()) return `Bugün ${YOUN.in} doğum günü. Patikadan bir hediye yollasak mı?`;
  const party = bday() ? dayDiff(sel, bday()) : 0;
  if (party > 0 && party < 6) return party === 1 ? S.bday1 : S.bdayN(party);
  return SAYINGS[dayDiff(FIRST, sel) % SAYINGS.length];
}

/* ---------- Manzara ---------- */
const seasonOf = (m) => (m === 11 || m < 2 ? 'kis' : m < 5 ? 'bahar' : m < 8 ? 'yaz' : 'guz');
let sceneKey = '';
let pamukKey = '';
let wind = null;

function drawScene() {
  const m = monthOf(sel);
  const party = sel === bday();
  const theme = party ? BDAY_THEME : THEMES[m];
  const [s1, s2, h1, h2, , pop, drift] = theme;
  const L = light(m, [s1, s2]);
  const night = L.night > .5;
  document.body.dataset.view = view;
  if (sceneKey !== `${m}|${L.key}|${party}`) {
    const newTitle = sceneKey.split('|')[2] !== `${party}`;
    sceneKey = `${m}|${L.key}|${party}`;
    // Gece olunca sayfanın zemini de hafifçe loşlaşır
    L.ground = ME === 'deniz' ? mix(theme[4], '#8a7ddb', L.night * .48) : mix(theme[4], '#7d80c6', L.night * .38);
    const st = document.documentElement.style;
    Object.entries({ '--sky1': s1, '--sky2': s2, '--h1': h1, '--h2': h2, '--ground': L.ground, '--pop': pop, '--g1': L.sky[0], '--g2': L.sky[1], '--g3': L.sky[2], '--cl': mix(L.sky[1], '#ffffff', .25), '--ox': `${L.x}%`, '--oy': `${L.y}%` }).forEach(([k, v]) => st.setProperty(k, v));
    document.body.classList.toggle('night', night);
    document.body.classList.toggle('party', party);
    if (newTitle) {
      const [name, big] = party ? ['İyi ki doğdun', NAMES[ME].ad] : [NAMES[ME].in, String(YEAR)];
      $('#scene h1').innerHTML = `<span class="name">${name}</span> <span class="digits" aria-label="${big}">${[...big].map((c) => `<i aria-hidden="true" data-c="${c}">${c}</i>`).join('')}</span>`;
    }
    $('meta[name=theme-color]').content = L.sky[0];
    $('#sky').innerHTML = `<div class="orb">${L.up ? sun : moon}</div>${[0, 1, 2, 1, 0].map((k, i) => `<div class="cloud c${i + 1}">${cloud(k)}</div>`).join('')}${party ? `<div class="bunting">${bunting}</div>${['#ff8fb3', '#ffd24d', '#7cc9f2', '#b99af2', '#8fd488', '#ffae70'].map((c, i) => `<div class="balloon" style="left:${[3, 38, 52, 63, 78, 94][i]}%;animation-delay:${-i * 3.1}s;animation-duration:${15 + (i % 3) * 3}s">${balloon(c)}</div>`).join('')}` : ''}`;
    const [back, front] = shade(land(m, theme, L)).split('<!--on-->');
    $('#hillsBack').innerHTML = back;
    $('#hillsFront').innerHTML = front;
    $('#dip').innerHTML = shade(bottomScene(m, theme, L));
    wind ??= air($('#stars'), $('#air'));
    wind.set(drift, L.night);
  }
  const flowers = Math.min(7, peek(sel).items.filter((i) => i.done).length);
  const season = party ? 'parti' : seasonOf(m);
  const pk = `${flowers}${season}${night}`;
  if (pk !== pamukKey) {
    pamukKey = pk;
    $('#pamuk').innerHTML = mascot({ flowers, season, sleep: night && !party }) + (night && !party ? '<span class="zzz">z z z</span>' : '');
  }
  drawVisitors();
}

/* ---------- Bölümler ---------- */
const TABS = { gun: 'Gün', hafta: 'Hafta', ay: 'Ay', ...S.tabs, patika: 'Patika' };

const stepper = (what, label, prev, next, sub = '') => `<div class="stepper">
  <button class="round" data-act="step" data-to="${prev}" ${inYear(prev) ? '' : 'disabled'} aria-label="Önceki ${what}">${icon('sol')}</button>
  <h2>${label}${sub ? `<small>${sub}</small>` : ''}</h2>
  <button class="round" data-act="step" data-to="${next}" ${inYear(next) ? '' : 'disabled'} aria-label="Sonraki ${what}">${icon('sag')}</button></div>`;

// Resmî günler + iki arkadaşın doğum günü
function dayInfo(k) {
  const s = SPECIAL[k];
  const who = k === state.bday && !BDAY ? ME : YOU === 'deniz' && k === yol['b/deniz'] ? YOU : null;
  return who ? { t: [s?.t, `${NAMES[who].in} doğum günü`].filter(Boolean).join(', '), off: s?.off, bday: true } : s;
}
const special = (k) => { const s = dayInfo(k); return s ? `<p class="special ${s.off || s.bday ? 'off' : ''}">${esc(s.t)}${s.off ? ' <b>tatil</b>' : ''}</p>` : ''; };
const tick = (i, k) => `<button class="tick ${i.done ? 'on' : ''}" style="--c:${COLORS[i.color][1]}" role="checkbox" aria-checked="${i.done}" aria-label="${esc(i.text)}" data-act="toggle" data-day="${k}" data-id="${i.id}">${icon('tik')}</button>`;

const VIEWS = {
  gun() {
    const d = peek(sel);
    const isToday = sel === today();
    const prev = shift(sel, -1);
    const late = isToday && inYear(prev) ? peek(prev).items.filter((i) => !i.done).length : 0;
    const done = d.items.filter((i) => i.done).length;
    const items = sorted(d.items).map((i) => `<li class="${i.done ? 'done' : ''}">${tick(i, sel)}
      <button class="text" data-act="item-edit" data-day="${sel}" data-id="${i.id}" title="Düzenle">${i.time ? `<time>${i.time}</time>` : ''}<span>${esc(i.text)}</span></button>
      <button class="mini" data-act="item-del" data-day="${sel}" data-id="${i.id}" aria-label="Sil: ${esc(i.text)}">${icon('sil')}</button></li>`).join('');
    return `${sel === bday() ? bdayCard() : ''}<div class="day">
      <section class="sheet">
        <div class="datehead">
          <button class="round" data-act="step" data-to="${prev}" ${inYear(prev) ? '' : 'disabled'} aria-label="Önceki gün">${icon('sol')}</button>
          <h2><span class="num">${+sel.slice(8)}</span><span class="rest">${MONTHS[monthOf(sel)]}<small>${DAYS[dow(sel)]}${isToday ? ', bugün' : ''}</small></span></h2>
          <button class="round" data-act="step" data-to="${shift(sel, 1)}" ${sel < LAST ? '' : 'disabled'} aria-label="Sonraki gün">${icon('sag')}</button>
        </div>
        ${special(sel)}
        ${!isToday && inYear(today()) ? '<button class="link" data-act="step" data-to="today">Bugüne dön</button>' : ''}
        ${late ? `<button class="link" data-act="carry">Dünden kalan ${late} işi bugüne taşı</button>` : ''}
        <ul class="items">${items || `<li class="empty">${S.empty}</li>`}</ul>
        <form class="quick" data-form="quick"><input name="text" maxlength="200" autocomplete="off" placeholder="Ne yapalım?" aria-label="Yeni iş"><button class="btn">Ekle</button></form>
        <div class="under"><button class="link" data-act="item-new" data-day="${sel}">Saatli ya da renkli ekle</button>
        ${d.items.length ? `<span>${done === d.items.length ? 'Hepsi bitti!' : `${done}/${d.items.length} bitti`}</span>` : ''}</div>
      </section>
      <div class="side">${dayNotes()}
        <section class="moods"><h3>${S.moodQ}</h3><div class="moodrow" role="group" aria-label="Ruh hâli">
          ${Object.entries(MOODS).map(([k, n]) => `<button data-act="mood" data-id="${k}" aria-pressed="${d.mood === k}">${flower(k)}<span>${n}</span></button>`).join('')}</div></section>
        <section class="water"><h3>${S.waterQ} <small>${d.water}/8 bardak</small></h3><div class="drops">
          ${Array.from({ length: 8 }, (_, i) => `<button data-act="water" data-n="${i + 1}" class="${i < d.water ? 'on' : ''}" aria-label="${i + 1} bardak" aria-pressed="${i < d.water}">${icon('damla')}</button>`).join('')}</div></section>
        <section class="letter"><label for="note"><h3>Günün güzel şeyi</h3></label>
          <textarea id="note" data-input="note" maxlength="5000" rows="5" placeholder="Bir koku, bir şarkı, birinin söylediği bir şey…">${esc(d.note)}</textarea></section>
      </div></div>`;
  },

  hafta() {
    const mon = shift(sel, -dow(sel));
    const days = Array.from({ length: 7 }, (_, i) => shift(mon, i));
    const a = days[0], b = days[6];
    const label = monthOf(a) === monthOf(b) ? `${+a.slice(8)}–${+b.slice(8)} ${MONTHS[monthOf(b)]}` : `${+a.slice(8)} ${MONTHS[monthOf(a)]} – ${+b.slice(8)} ${MONTHS[monthOf(b)]}`;
    // Yılın ilk/son haftası 2027 dışına taşsa da oklar 2027 içindeki güne gider
    const prev = a <= FIRST ? shift(a, -1) : clamp(shift(a, -7));
    const next = b >= LAST ? shift(b, 1) : clamp(shift(a, 7));
    return `${stepper('hafta', label, prev, next)}
      <div class="line">${days.map((k, i) => {
        if (!inYear(k)) return `<section class="wash out"><h3>${DAYS_SHORT[i]}<b>${+k.slice(8)}</b></h3><p>2027 değil</p></section>`;
        const d = peek(k);
        return `<section class="wash ${k === today() ? 'now' : ''}" style="--c:${Object.values(COLORS)[i % 6][1]};--r:${[-1.6, 1.2, -.8, 1.8, -1.3, .9, -1.8][i]}deg">
          <button class="head" data-act="open-day" data-day="${k}" aria-label="${longDate(k)}, günü aç"><h3>${DAYS_SHORT[i]}<b>${+k.slice(8)}</b></h3>${d.mood ? flower(d.mood) : ''}</button>
          ${special(k)}
          <ul>${sorted(d.items).map((t) => `<li class="${t.done ? 'done' : ''}">${tick(t, k)}<button class="text" data-act="item-edit" data-day="${k}" data-id="${t.id}">${t.time ? `<time>${t.time}</time>` : ''}<span>${esc(t.text)}</span></button></li>`).join('')}</ul>
          <button class="add" data-act="item-new" data-day="${k}" aria-label="${longDate(k)} gününe ekle">${icon('arti')}</button></section>`;
      }).join('')}</div>`;
  },

  ay() {
    const m = monthOf(sel);
    const days = monthDays(m);
    return `${monthStepper(m)}
      <div class="month"><div class="dows">${DAYS_SHORT.map((d) => `<span>${d}</span>`).join('')}</div>
      <div class="cells">${'<span></span>'.repeat(dow(days[0]))}${days.map((k) => {
        const d = peek(k), s = dayInfo(k);
        const label = [longDate(k), s?.t, d.items.length ? `${d.items.length} iş` : '', MOODS[d.mood]].filter(Boolean).join(', ');
        return `<button class="cell ${s?.off || s?.bday ? 'off' : ''} ${k === today() ? 'now' : ''} ${k === sel ? 'sel' : ''}" data-act="open-day" data-day="${k}" aria-label="${esc(label)}">
          <b>${+k.slice(8)}</b>${d.mood ? flower(d.mood) : s?.bday ? icon('pasta', 'bd') : ''}${s ? `<em>${esc(s.t)}</em>` : ''}
          <span class="mini-items">${sorted(d.items).slice(0, 3).map((i) => `<i class="${i.done ? 'done' : ''}" style="--c:${COLORS[i.color][1]}"><span>${esc(i.text)}</span></i>`).join('')}${d.items.length > 3 ? `<u>+${d.items.length - 3}</u>` : ''}</span></button>`;
      }).join('')}</div></div>`;
  },

  orgu() {
    const m = monthOf(sel);
    const days = monthDays(m);
    return `${monthStepper(m, S.habitSub)}
      <div class="scarves">${state.habits.map((h) => {
        const n = days.filter((k) => h.days[k]).length;
        const s = streak(h);
        return `<section class="scarf" style="--c:${COLORS[h.color][1]}">
          <div class="scarfhead"><h3>${esc(h.name)}${hiddenTag(h)}</h3><span>${n} ${S.habitUnit}${s > 1 ? `, ${s} gündür kesintisiz` : ''}</span>
            <button class="mini" data-act="habit-edit" data-id="${h.id}" aria-label="Düzenle: ${esc(h.name)}">${icon('kalem')}</button>
            <button class="mini" data-act="habit-del" data-id="${h.id}" aria-label="Sil: ${esc(h.name)}">${icon('sil')}</button></div>
          <div class="knit" style="--n:${days.length}">${days.map((k) => `<button data-act="stitch" data-id="${h.id}" data-day="${k}" aria-pressed="${!!h.days[k]}" class="${h.days[k] ? 'on' : ''} ${k === today() ? 'now' : ''}" aria-label="${longDate(k)}"><svg aria-hidden="true"><use href="#${STITCH[ME]}"/></svg><small>${+k.slice(8)}</small></button>`).join('')}</div>${social('h', h.id, true)}
        </section>`;
      }).join('') || `<p class="blank">${S.habitBlank}</p>`}</div>
      <p class="center"><button class="btn" data-act="habit-new">${S.habitAdd}</button></p>`;
  },

  dilek() {
    const done = state.wishes.filter((w) => w.done).length;
    return `<div class="wishes"><div class="treewrap">${wishTree(state.wishes, COLORS, monthOf(sel))}</div>
      <div class="wishside"><h2>${S.wishHead}<small>${state.wishes.length ? S.wishCount(state.wishes.length, done) : S.wishBlank}</small></h2>
      <button class="btn" data-act="wish-new">${S.wishAdd}</button>
      <ul class="wishlist">${state.wishes.map((w) => {
        const n = w.steps.filter((s) => s.done).length;
        return `<li class="wish ${w.done ? 'done' : ''}" style="--c:${COLORS[w.color][1]}">
          <div class="wishhead"><h3>${esc(w.title)}${hiddenTag(w)}</h3><button class="mini" data-act="wish-edit" data-id="${w.id}" aria-label="Düzenle: ${esc(w.title)}">${icon('kalem')}</button><button class="mini" data-act="wish-del" data-id="${w.id}" aria-label="Sil: ${esc(w.title)}">${icon('sil')}</button></div>
          ${w.steps.length ? `<div class="bar" role="img" aria-label="${n}/${w.steps.length} adım"><i style="width:${(n / w.steps.length) * 100}%"></i></div><ul class="items">${w.steps.map((s) => `<li class="${s.done ? 'done' : ''}"><button class="tick ${s.done ? 'on' : ''}" role="checkbox" aria-checked="${s.done}" aria-label="${esc(s.text)}" data-act="wish-step" data-id="${w.id}" data-step="${s.id}">${icon('tik')}</button><span class="text">${esc(s.text)}</span></li>`).join('')}</ul>` : ''}
          <button class="link" data-act="wish-done" data-id="${w.id}">${w.done ? S.wishUndo : S.wishDone}</button>${social('w', w.id, true)}</li>`;
      }).join('')}</ul></div></div>`;
  },

  bahce() {
    const moods = Object.values(state.days).map((d) => d.mood).filter(Boolean);
    return `<div class="gardenhead"><h2>${S.gardenHead}<small>${moods.length ? S.gardenCount(moods.length) : S.gardenBlank}</small></h2>
      <ul class="legend">${Object.entries(MOODS).map(([k, n]) => `<li>${flower(k)}<span>${n}</span> <b>${moods.filter((x) => x === k).length}</b></li>`).join('')}</ul></div>
      <div class="garden">${MONTHS.map((name, m) => {
        const days = monthDays(m);
        return `<section class="bed" style="--b:${THEMES[m][5]}"><h3><button data-act="open-month" data-day="${days[0]}">${name}</button></h3><div class="plot">${'<span></span>'.repeat(dow(days[0]))}${days.map((k) => {
          const d = peek(k);
          return `<button data-act="open-day" data-day="${k}" class="${k === today() ? 'now' : ''} ${d.items.length || d.note ? 'busy' : ''}" aria-label="${longDate(k)}${d.mood ? `, ${MOODS[d.mood]}` : ''}" title="${longDate(k)}">${d.mood ? flower(d.mood) : k === bday() ? icon('pasta', 'bd') : '<i></i>'}</button>`;
        }).join('')}</div></section>`;
      }).join('')}</div>`;
  },

  patika: patikaView,
};

/* ---------- Doğum günü ---------- */
const blown = new Set();
function bdayCard() {
  const all = blown.size === 5;
  return `<section class="bday"><div>${cake(blown, BDAY_LETTERS)}</div><div><h2>${all ? 'Dileğin rüzgâra karıştı' : 'Bir dilek tut, mumları üfle'}</h2>
    <p>${all ? S.bdayAfter : S.bdayText}</p>
    ${all ? `<button class="btn" data-act="wish-new">${S.bdayWish}</button> <button class="link" data-act="relight">Mumları yeniden yak</button>` : ''}</div></section>`;
}
function bdayHello() {
  form = null;
  dlg.innerHTML = `<div class="hello"><div class="hello-pamuk">${mascot({ flowers: 7, season: 'parti' })}</div><h2>${S.bdayHello[0]}</h2>
    <p>${S.bdayHello[1]}</p><p>${S.bdayHello[2]}</p>
    <div class="actions"><button class="btn" data-act="bday-ok">Pastama götür</button></div></div>`;
  dlg.showModal();
}
function maybeBday() {
  if (today() !== bday() || localStorage.getItem(`${KEY}-kutlama`) || dlg.open || askDlg.open) return;
  sel = bday();
  view = 'gun';
  render();
  bdayHello();
}

function monthStepper(m, sub) {
  const first = (x) => (x < 0 ? shift(FIRST, -1) : x > 11 ? shift(LAST, 1) : `${YEAR}-${String(x + 1).padStart(2, '0')}-01`);
  return stepper('ay', MONTHS[m], first(m - 1), first(m + 1), sub);
}

function streak(h) {
  let k = clamp(today());
  if (!h.days[k]) k = shift(k, -1);
  let n = 0;
  while (h.days[k]) { n++; k = shift(k, -1); }
  return n;
}

const TITLE = document.title;
function render() {
  if (view === 'patika') markSeen();
  const news = unread();
  drawScene();
  $('#nav').innerHTML = Object.entries(TABS).map(([k, n]) => `<button data-act="tab" data-id="${k}" ${k === view ? 'aria-current="page"' : ''}>${icon(k)}<span>${n}</span>${k === 'patika' && news ? `<b class="badge" aria-label="${news} yeni">${news > 9 ? '9+' : news}</b>` : ''}</button>`).join('');
  document.title = (news ? `(${news}) ` : '') + TITLE;
  // Yeniden çizerken odağı ve yazılmakta olan işi koru
  const a = document.activeElement;
  const q = $('.quick input');
  const place = view === 'patika' ? 'patika' : sel;
  const draft = q && q.dataset.day === place ? q.value : '';
  const mark = a?.closest?.('#main, #nav') ? { ...a.dataset, name: a.name } : null;
  $('#main').innerHTML = VIEWS[view]();
  const q2 = $('.quick input');
  if (q2) { q2.dataset.day = place; q2.value = draft; }
  if (mark?.name === 'text') q2?.focus();
  else if (mark?.act) {
    const { name, to, ...d } = mark;
    $$('[data-act]').find((el) => Object.entries(d).every(([k, v]) => el.dataset[k] === v) && (!to || el.ariaLabel === a.ariaLabel))?.focus({ preventScroll: true });
  }
}

function go(v, k = sel) {
  const quick = $('.quick input');
  const moved = v !== view || k !== sel;
  const run = () => {
    const newMsg = k !== sel;
    const turned = v !== view;
    view = v;
    sel = clamp(k);
    render();
    if (turned) { const c = $('#main').classList; c.remove('enter'); void $('#main').offsetWidth; c.add('enter'); }
    if (newMsg) say(dailyLine(), false);
  };
  if (moved && quick?.value.trim()) {
    ask({ title: view === 'patika' ? 'Mesajın gönderilmedi' : 'Yazdığın iş eklenmedi', text: `“${quick.value.trim()}” henüz ${view === 'patika' ? 'yola çıkmadı' : 'listede değil'}. Kaydetmeden çıkılsın mı?`, yes: 'Kaydetmeden çık', no: 'Burada kal' }).then((ok) => {
      if (ok) { quick.value = ''; run(); }
    });
  } else run();
}

/* ---------- Pencereler ---------- */
const dlg = $('#dlg');
const askDlg = $('#ask');
let form = null; // { save, start }

function ask({ title, text, yes, no = 'Vazgeç' }) {
  askDlg.innerHTML = `<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="actions"><button class="btn soft" value="no">${esc(no)}</button><button class="btn" value="yes">${esc(yes)}</button></div>`;
  askDlg.showModal();
  return new Promise((res) => {
    askDlg.onclick = (e) => { const b = e.target.closest('button'); if (b) askDlg.close(b.value); };
    askDlg.onclose = () => { const v = askDlg.returnValue; askDlg.returnValue = ''; res(v === 'yes'); };
  });
}
const askDelete = (what, extra = '') => ask({ title: 'Silinsin mi?', text: `“${what}” silinecek.${extra} Bu geri alınamaz.`, yes: 'Sil' });

const snap = () => JSON.stringify([...new FormData($('form', dlg))]);
const dirty = () => form && dlg.open && snap() !== form.start;

function openForm(title, fields, onSave) {
  dlg.innerHTML = `<form><h2>${esc(title)}</h2>${fields}<div class="actions"><button type="button" class="btn soft" data-act="close">İptal</button><button class="btn">Kaydet</button></div></form>`;
  dlg.showModal();
  form = { save: onSave, start: snap() };
}
async function closeDlg() {
  if (dirty() && !(await ask({ title: 'Kaydetmeden çıkılsın mı?', text: 'Yazdıkların kaybolacak.', yes: 'Kaydetmeden çık', no: 'Yazmaya dön' }))) return;
  form = null;
  dlg.close();
}
dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeDlg(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && dlg.open && !askDlg.open) { e.preventDefault(); closeDlg(); }
});
dlg.addEventListener('close', () => { if (document.activeElement?.id !== 'note') render(); }); // pencere açıkken gelenleri de göster
dlg.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form) return;
  const data = Object.fromEntries(new FormData(e.target));
  if (form.save(data) === false) return;
  form = null;
  dlg.close();
  commit();
  render();
});

const colorField = (cur) => `<fieldset class="colors"><legend>Renk</legend>${Object.entries(COLORS).map(([k, [n, c]]) => `<label style="--c:${c}" title="${n}"><input type="radio" name="color" value="${k}" ${k === cur ? 'checked' : ''} aria-label="${n}"><i></i></label>`).join('')}</fieldset>`;
const hideField = (x) => `<label class="check"><input type="checkbox" name="gizli" ${x?.gizli ? 'checked' : ''}><span>${YOUN.ad} görmesin</span></label>`;
const hiddenTag = (x) => (x.gizli ? ' <em class="tag">gizli</em>' : '');
const need = (v) => { if (v.trim()) return true; toast('Bir şeyler yazman gerekiyor.'); return false; };

function itemForm(k, item) {
  openForm(item ? 'İşi düzenle' : 'Yeni iş', `<label>Ne yapılacak?<input name="text" required maxlength="200" autocomplete="off" value="${esc(item?.text ?? '')}" autofocus></label>
    <div class="two"><label>Gün<input type="date" name="date" required min="${FIRST}" max="${LAST}" value="${k}"></label><label>Saat (istersen)<input type="time" name="time" value="${item?.time ?? ''}"></label></div>${colorField(item?.color ?? 'pembe')}`, (f) => {
    if (!need(f.text)) return false;
    if (!isDate(f.date)) { toast("Gün 2027'nin içinde olmalı."); return false; }
    const next = { id: item?.id ?? uid(), done: item?.done ?? false, text: f.text.trim(), time: f.time, color: f.color };
    if (item) {
      const src = day(k);
      const at = src.items.findIndex((i) => i.id === item.id);
      if (f.date === k && at >= 0) { src.items[at] = next; return; }
      if (at >= 0) src.items.splice(at, 1);
    }
    day(f.date).items.push(next);
    if (f.date !== k) toast(`${longDate(f.date)} gününe kaydedildi.`);
  });
}

function habitForm(h) {
  const id = h?.id;
  openForm(h ? S.habitEdit : S.habitNew, `<label>Her gün ne yapmak istiyorsun?<input name="name" required maxlength="60" autocomplete="off" placeholder="${S.habitEx}" value="${esc(h?.name ?? '')}" autofocus></label>${colorField(h?.color ?? 'mor')}${hideField(h)}`, (f) => {
    if (!need(f.name)) return false;
    h = byId(state.habits, id); // pencere açıkken başka cihazdan veri gelmiş olabilir
    if (h) Object.assign(h, { name: f.name.trim(), color: f.color, gizli: !!f.gizli });
    else state.habits.push({ id: uid(), name: f.name.trim(), color: f.color, gizli: !!f.gizli, days: {} });
  });
}

function wishForm(w) {
  const id = w?.id;
  openForm(w ? 'Dileği düzenle' : S.wishNew, `<label>Dileğin<input name="title" required maxlength="120" autocomplete="off" placeholder="${S.wishEx}" value="${esc(w?.title ?? '')}" autofocus></label>
    <label>Adımlar (her satıra bir tane, istersen)<textarea name="steps" rows="4" placeholder="Para biriktir&#10;Yer seç&#10;Bavulu hazırla">${esc(w?.steps.map((s) => s.text).join('\n') ?? '')}</textarea></label>${colorField(w?.color ?? 'pembe')}${hideField(w)}`, (f) => {
    if (!need(f.title)) return false;
    w = byId(state.wishes, id);
    const old = [...(w?.steps ?? [])];
    const steps = f.steps.split('\n').map((t) => t.trim().slice(0, 160)).filter(Boolean).map((text) => {
      const i = old.findIndex((s) => s.text === text);
      return i >= 0 ? old.splice(i, 1)[0] : { id: uid(), text, done: false };
    });
    if (w) Object.assign(w, { title: f.title.trim(), color: f.color, steps, gizli: !!f.gizli });
    else state.wishes.push({ id: uid(), title: f.title.trim(), color: f.color, steps, done: false, gizli: !!f.gizli });
  });
}

function letter() {
  form = null;
  dlg.innerHTML = `<div class="hello"><div class="hello-pamuk">${mascot({ flowers: 5, season: 'bahar' })}</div>
    ${S.letter(!!cloudSync.meta())}
    <div class="actions"><button class="btn" data-act="hello-ok">Hadi başlayalım</button></div></div>`;
  dlg.showModal();
}

function chest() {
  form = null;
  const m = cloudSync.meta();
  dlg.innerHTML = `<h2>Sandık</h2><p>${m ? (m.at ? `${S.linked} Son eşitleme: ${new Date(m.at).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.` : 'İlk eşitleme bekleniyor.') : S.unlinked}</p>${m && syncErr ? '<p class="special">Şu an eşitlenemiyor. Yazdıkların burada güvende, bağlantı gelince kendiliğinden gönderilecek.</p>' : ''}
    <div class="stack">${m ? '<button class="btn" data-act="link-copy">Özel linkimi kopyala</button>' : ''}<button class="btn soft" data-act="export">Yedeği indir</button><button class="btn soft" data-act="import">Yedekten geri yükle</button><button class="btn soft" data-act="hello">${S.letterBtn}</button>${BDAY ? '' : `<button class="btn soft" data-act="bday-set">${state.bday ? 'Doğum günümü değiştir' : 'Doğum günümü ekle'}</button>`}${m ? '<button class="link" data-act="unpair">Bu cihazın bağını çöz</button>' : ''}<button class="link" data-act="close">Sandığı kapat</button></div>${m ? '' : '<form class="codeform"><label>Özel linkin varsa buraya yapıştır<input name="code" autocomplete="off" spellcheck="false"></label><div class="actions"><button class="btn">Bağlan</button></div></form>'}`;
  dlg.showModal();
  if (!m) form = { save: (f) => { join(f.code); return false; }, start: snap() };
}

function exportFile() {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ app: KEY, ...state }, null, 1)], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${KEY}-yedek-${today()}.json` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  toast('Yedek indiriliyor.');
}

function importFile() {
  const inp = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
  inp.onchange = async () => {
    let raw;
    try { raw = JSON.parse(await inp.files[0].text()); } catch { /* aşağıda bildirilir */ }
    if (raw?.app !== KEY) return toast(`Bu dosya bu sitenin yedeği değil. ${KEY}-yedek ile başlayan dosyayı seç.`);
    const next = clean(raw);
    const say4 = (c) => `${c.items} iş, ${c.moods} ${S.words[0]}, ${c.notes} not, ${c.habits} ${S.words[1]}, ${c.wishes} ${S.words[2]}`;
    if (await ask({ title: 'Yedek geri yüklensin mi?', text: `Yedekte: ${say4(counts(next))}. Şu an burada: ${say4(counts(state))}. Buradakilerin hepsi silinip yerine yedek konacak${cloudSync.meta() ? ', bağlı cihazlarda da değişecek' : ''}, bu geri alınamaz.`, yes: 'Üzerine yaz' })) {
      state = { ...next, met: true, yol: state.yol, ...(state.patika && { patika: state.patika }) };
      commit();
      dlg.close();
      render();
      toast('Yedek geri yüklendi.');
    }
  };
  inp.click();
}

/* ---------- Cihazları bağlama ---------- */
let syncErr = false;
let syncTimer;
const io = {
  get: () => state,
  set: (s) => {
    state = s;
    // Yazarken sayfayı yeniden çizme; yalnızca notu güncelle
    const note = $('#note');
    if (document.activeElement === note && note) {
      const v = peek(sel).note;
      if (note.value !== v) { const at = note.selectionStart; note.value = v; note.setSelectionRange(at, at); }
    } else render();
  },
};
function syncSoon(ms = 1200) {
  if (!cloudSync.meta()) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncNow, ms);
}
async function syncNow() {
  clearTimeout(syncTimer);
  if (!cloudSync.meta()) return badge();
  try {
    await cloudSync.sync(io);
    await syncYol();
    syncErr = false;
    maybeYol();
  } catch {
    syncErr = true;
  }
  badge();
  return !syncErr;
}
function badge() {
  const el = $('.chest');
  const on = !!cloudSync.meta();
  el.dataset.sync = !on ? '' : syncErr ? 'wait' : 'ok';
  el.title = !on ? '' : syncErr ? 'Eşitleme bekliyor' : 'Cihazların eşit';
}

// Güzin'in özel linki (#bag=…) hangi cihazda açılırsa o cihaz kendiliğinden bağlanır.
const myLink = () => `${location.origin}${location.pathname}#bag=${cloudSync.meta().code}`;
async function join(text) {
  const code = readCode(text);
  if (!code) { keepLink(); return toast('Bu link eksik görünüyor. Sana gelen linkin tamamını aç.'); }
  const old = cloudSync.meta();
  if (old?.code !== code) {
    if (old && !(await ask({ title: 'Başka bir linke geçilsin mi?', text: 'Bu cihaz şu an başka bir linke bağlı. Geçersen buradaki kayıtlar yeni linktekilerle birleşir.', yes: 'Geç' }))) return keepLink();
    try {
      if (!(await cloudSync.exists(code))) { keepLink(); return toast('Bu link burada bulunamadı. Doğru linkin tamamını açtığından emin ol.'); }
    } catch { /* internet yok: bağ kurulur, bağlantı gelince eşitlenir */ }
    cloudSync.link(code);
    if (dlg.open && form) { form = null; dlg.close(); } // linkin yapıştırıldığı Sandık
  }
  keepLink();
  const ok = await syncNow();
  if (old?.code !== code) toast(ok ? S.ready : S.later);
}
// Link adres çubuğunda kalır: yer imi ya da ana ekran kısayolu da aynı çayırı açsın
function keepLink() {
  const m = cloudSync.meta();
  history.replaceState(history.state, '', location.pathname + location.search + (m ? `#bag=${m.code}` : ''));
}

/* ---------- Patika ---------- */
const yolIo = {
  get: () => yol,
  set: (y) => {
    const before = unread();
    yol = y;
    drawYol();
    if (unread() > before) { say(S.news); burst($('#pamuk'), 8); }
  },
};
async function syncYol() {
  const mine = cloudSync.meta()?.code;
  const code = !mine ? null : ME === 'deniz' ? state.patika : await patikaFrom(mine);
  if (!code) return;
  const old = patika.meta();
  if (old?.code !== code) {
    if (old) yol = {};
    patika.link(code);
    setTimeout(() => { if (view === 'patika') render(); });
  }
  if (state.yol) {
    const next = publish(yol, state);
    if (!sameYol(next, yol)) { yol = next; saveYol(yol); }
  }
  await patika.sync(yolIo);
}
function commitYol() {
  if (!saveYol(yol)) toast('Kaydedilemedi. Tarayıcının depolama alanı dolu ya da kapalı.');
  drawYol();
  syncSoon(150);
}
// Mesaj yazarken yazı kutusuna dokunmadan yalnızca akışı tazele
function drawYol() {
  if (dlg.open || document.activeElement?.id === 'note') return drawVisitors();
  if (view === 'patika' && document.activeElement?.matches('.quick input') && $('#stream')) {
    markSeen();
    $('#stream').innerHTML = stream();
    $('#far').innerHTML = far();
    drawVisitors();
  } else render();
}

const all = (t) => Object.entries(yol).filter(([k]) => k.startsWith(`${t}/`)).map(([k, v]) => ({ id: k.slice(2), ...v }));
const opensAt = (m) => (m.d ? Math.max(m.a, toDate(m.d).getTime() + DAY_STARTS_AT * 36e5) : m.a);
const arrived = (m) => !m.d || m.d <= today();
const fromFriend = (k) => all('m').filter((m) => m.f === YOU && m.d === k && arrived(m));
const waitingGifts = () => all('m').filter((m) => m.f === YOU && m.g && arrived(m) && !yol[`o/${m.id}`]).sort((a, b) => opensAt(a) - opensAt(b));
// Notun ya da beğeninin neyle ilgili olduğu; silinen ya da gizlenen şeyin izi akışta görünmez
function subject(k, i) {
  const own = byId(k === 'w' ? state.wishes : state.habits, i);
  return own ? { mine: true, t: own.title ?? own.name } : yol[`${k}/${YOU}/${i}`] ? { mine: false, t: yol[`${k}/${YOU}/${i}`].t } : null;
}
function events() {
  const out = all('m').filter((m) => m.f === ME || arrived(m)).map((m) => ({ type: 'm', at: opensAt(m), ...m }));
  for (const n of all('n')) { const s = n.f === YOU && subject(n.k, n.i); if (s) out.push({ type: 'n', at: n.a, s, ...n }); }
  for (const [k, a] of Object.entries(yol)) {
    const [t, f, kind, i] = k.split('/');
    if (t !== 'l' || f !== YOU || kind === 'm') continue;
    const s = subject(kind, i);
    if (s) out.push({ type: 'l', at: a, f: YOU, s, k: kind, id: i });
  }
  return out.sort((a, b) => b.at - a.at);
}
const unread = () => events().filter((e) => e.f === YOU && e.at > (yol[`s/${ME}`] ?? 0)).length;
function markSeen() {
  if (document.hidden || !unread()) return;
  yol[`s/${ME}`] = Math.max(Date.now(), ...events().filter((e) => e.f === YOU).map((e) => e.at));
  saveYol(yol);
  syncSoon();
}

const when = (t) => new Date(t).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const heart = (on, act, attrs, label) => `<button class="heart ${on ? 'on' : ''}" data-act="${act}" ${attrs} aria-pressed="${on}" aria-label="${esc(label)}">${icon('kalp')}</button>`;

function social(k, i, mine) {
  if (!patika.meta()) return '';
  const notes = all('n').filter((n) => n.k === k && n.i === i).sort((a, b) => a.a - b.a);
  const liked = !!yol[`l/${mine ? YOU : ME}/${k}/${i}`];
  return `<div class="social">${mine ? (liked ? `<span class="liked">${icon('kalp')} ${YOUN.ad} beğendi</span>` : '') : `${heart(liked, 'like', `data-kind="${k}" data-id="${i}"`, 'Beğen')}`}
    ${mine && !notes.length ? '' : `<button class="link" data-act="note-new" data-kind="${k}" data-id="${i}">${mine ? 'Cevap yaz' : 'Not bırak'}</button>`}
    ${notes.length ? `<ul>${notes.map((n) => `<li class="${n.f === ME ? 'me' : ''}"><b>${NAMES[n.f].ad}</b><span>${esc(n.t)}</span>${n.f === ME ? `<button class="mini" data-act="note-del" data-id="${n.id}" aria-label="Notu sil">${icon('sil')}</button>` : ''}</li>`).join('')}</ul>` : ''}</div>`;
}

function stream() {
  const list = events();
  if (!list.length) return `<li class="empty">Patika sessiz. İlk mesajı sen yolla.</li>`;
  return list.map((e) => {
    if (e.type !== 'm') {
      const thing = `“${esc(e.s.t)}”`;
      const go = e.s.mine ? `<button class="link" data-act="tab" data-id="${e.k === 'w' ? 'dilek' : 'orgu'}">Bak</button>` : '';
      return `<li class="event">${e.type === 'l' ? icon('kalp') : icon('kalem')}<span>${e.type === 'l' ? `${YOUN.ad} ${thing} için kalp bıraktı.` : `${YOUN.ad} ${thing} altına yazdı: ${esc(e.t)}`}<small>${when(e.at)}</small></span>${go}</li>`;
    }
    const me = e.f === ME;
    const shut = !me && e.g && !yol[`o/${e.id}`];
    const wait = me && !arrived(e);
    const liked = !!yol[`l/${me ? YOU : ME}/m/${e.id}`];
    return `<li class="msg ${me ? 'me' : ''}"><div class="paper">
      ${shut ? `<button class="shut" data-act="gift-open" data-id="${e.id}">${parcel}<span>${YOUN.den} bir paket. Aç!</span></button>` : `${e.g ? `<div class="got">${gift(e.g)}<b>${GIFTS[e.g][0]}</b></div>` : ''}${e.t ? `<p>${esc(e.t)}</p>` : ''}`}
      <small>${wait ? `${longDate(e.d)} günü açılacak` : when(e.at)}${me && e.g && yol[`o/${e.id}`] ? ', açıldı' : ''}</small></div>
      ${me ? `${liked ? `<span class="liked" title="${YOUN.ad} beğendi">${icon('kalp')}</span>` : ''}<button class="mini" data-act="msg-del" data-id="${e.id}" aria-label="Mesajı sil">${icon('sil')}</button>` : shut ? '' : heart(liked, 'like', `data-kind="m" data-id="${e.id}"`, 'Mesajı beğen')}</li>`;
  }).join('');
}

function far() {
  const pick = (t) => Object.entries(yol).filter(([k]) => k.startsWith(`${t}/${YOU}/`)).map(([k, v]) => ({ id: k.split('/')[2], ...v })).sort((a, b) => a.o - b.o);
  const wishes = pick('w'), habits = pick('h');
  const m = monthOf(clamp(today()));
  const days = monthDays(m);
  return `<h2>${YOUN.yer}</h2>
    <div class="fartree">${trees[YOU](wishes.map((w) => ({ id: w.id, color: w.c, done: !!w.d })), COLORS, m).replaceAll('data-act="wish-edit"', 'data-act="far-wish"')}</div>
    <h3>${YOUN.dilek}</h3>${wishes.length ? `<ul class="wishlist">${wishes.map((w) => {
      const n = w.s.filter((s) => s[1]).length;
      return `<li class="wish ${w.d ? 'done' : ''}" id="far-${w.id}" style="--c:${COLORS[w.c][1]}"><h3>${esc(w.t)}${w.d ? ' <em class="tag">gerçekleşti</em>' : ''}</h3>
        ${w.s.length ? `<div class="bar" role="img" aria-label="${n}/${w.s.length} adım"><i style="width:${(n / w.s.length) * 100}%"></i></div><p class="steps">${w.s.map((s) => (s[1] ? `<s>${esc(s[0])}</s>` : esc(s[0]))).join(', ')}</p>` : ''}${social('w', w.id, false)}</li>`;
    }).join('')}</ul>` : '<p class="empty">Burada henüz bir şey yok.</p>'}
    <h3>${YOUN.orgu} <small>${MONTHS[m]}</small></h3>${habits.length ? `<div class="scarves">${habits.map((h) => {
      const on = new Set(h.k);
      return `<section class="scarf" style="--c:${COLORS[h.c][1]}"><div class="scarfhead"><h3>${esc(h.t)}</h3><span>${days.filter((k) => on.has(k)).length}/${days.length} gün</span></div>
        <div class="knit far" aria-hidden="true">${days.map((k) => `<span class="${on.has(k) ? 'on' : ''}"><svg><use href="#${STITCH[YOU]}"/></svg></span>`).join('')}</div>${social('h', h.id, false)}</section>`;
    }).join('')}</div>` : '<p class="empty">Burada henüz bir şey yok.</p>'}`;
}

function patikaView() {
  if (!patika.meta()) return `<p class="blank">Patika, sana özel linkle açılır. Linkini bu cihazda bir kez açman yeterli; Sandık'a da yapıştırabilirsin.</p>`;
  const mine = NAMES[ME];
  const visiting = isHere(ME);
  return `<div class="pathhead"><div>${mascots[ME]({ season: seasonOf(monthOf(clamp(today()))) })}</div><h2>Patika<small>${YOUN.yer} hemen şurada</small></h2><div class="flip">${mascots[YOU]({ season: seasonOf(monthOf(clamp(today()))) })}</div></div>
    <div class="patika"><section>
      <form class="quick" data-form="msg"><input name="text" maxlength="1000" autocomplete="off" placeholder="${YOUN.e} yaz" aria-label="${YOUN.e} mesaj"><button class="btn">Yolla</button></form>
      <div class="under"><button class="btn soft" data-act="gift-new">Hediye ya da sürpriz yolla</button><button class="btn soft" data-act="visit" ${visiting ? 'disabled' : ''}>${visiting ? `${mine.dost} şu an ${YOUN.ad} ile` : `${mine.dostu} ziyarete yolla`}</button></div>
      <ul id="stream">${stream()}</ul></section>
    <section id="far">${far()}</section></div>`;
}

const isHere = (who) => Date.now() - (yol[`v/${who}`] ?? 0) < 12 * 36e5;
$('#sky').insertAdjacentHTML('beforebegin', '<canvas id="stars" aria-hidden="true"></canvas>');
$('#hillsFront').insertAdjacentHTML('afterend', '<canvas id="air" aria-hidden="true"></canvas>');
parallax($('#scene'));
$('#main').insertAdjacentHTML('afterend', '<div id="dip" aria-hidden="true"></div>');
rest($('#scene'), $('#dip'));
$('#scene').insertAdjacentHTML('beforeend', '<button class="visitor" id="visitor" data-act="tab" data-id="patika" hidden></button><button class="parcel" id="parcel" data-act="gift-open" hidden></button>');
function drawVisitors() {
  const v = $('#visitor'), p = $('#parcel');
  const here = isHere(YOU);
  if (here && !v.innerHTML) { v.innerHTML = mascots[YOU]({ flowers: 2, season: seasonOf(monthOf(clamp(today()))) }); v.ariaLabel = `${YOUN.dost} ziyarete geldi, patikaya git`; }
  v.hidden = !here;
  document.body.classList.toggle('visit', here);
  const [g] = waitingGifts();
  if (g && !p.innerHTML) { p.innerHTML = parcel; p.ariaLabel = `${YOUN.den} gelen paketi aç`; }
  p.hidden = !g;
}
// Bugün için bırakılmış notlar günün sayfasında da durur
function dayNotes() {
  const got = fromFriend(sel).filter((m) => !m.g || yol[`o/${m.id}`]);
  const shut = fromFriend(sel).filter((m) => m.g && !yol[`o/${m.id}`]);
  return got.map((m) => `<section class="fromfriend"><h3>${YOUN.den} bugüne</h3>${m.g ? gift(m.g) : ''}<p>${esc(m.t || GIFTS[m.g][0])}</p></section>`).join('') + shut.map((m) => `<button class="shut" data-act="gift-open" data-id="${m.id}">${parcel}<span>${YOUN.den} bugün için bir paket. Aç!</span></button>`).join('');
}

function maybeYol() {
  if (!patika.meta() || state.yol || !state.met || dlg.open || askDlg.open) return;
  form = null;
  const [title, text, small] = S.yol;
  dlg.innerHTML = `<div class="hello"><div class="duo"><div>${mascots[ME]({ flowers: 3, season: 'bahar' })}</div><div class="flip">${mascots[YOU]({ flowers: 3, season: 'bahar' })}</div></div><h2>${title}</h2><p>${text}</p><p class="tiny">${small}</p>
    <div class="actions"><button class="btn" data-act="yol-ok">Tamam</button></div></div>`;
  dlg.showModal();
}

function sendMsg(inp) {
  const t = inp.value.trim();
  if (!t) return inp.focus();
  yol[`m/${uid()}`] = { f: ME, t, a: Date.now() };
  inp.value = '';
  commitYol();
  $('.quick input')?.focus();
}
function giftForm() {
  openForm(`${YOUN.e} yolla`, `<fieldset class="gifts"><legend>Hediye</legend>${Object.entries(GIFTS).map(([k, [n]]) => `<label title="${n}"><input type="radio" name="g" value="${k}" aria-label="${n}"><i>${gift(k)}</i></label>`).join('')}<label title="Yalnızca not"><input type="radio" name="g" value="" checked aria-label="Yalnızca not"><i>${icon('kalem')}</i></label></fieldset>
    <label>Notun<textarea name="t" rows="3" maxlength="1000"></textarea></label>
    <label>Belli bir gün açılsın mı? (istersen)<input type="date" name="d" min="${clamp(today())}" max="${LAST}"></label>`, (f) => {
    if (!f.g && !need(f.t)) return false;
    if (f.d && (!isDate(f.d) || f.d < today())) { toast("Gün 2027'nin içinde ve ileride olmalı."); return false; }
    yol[`m/${uid()}`] = { f: ME, t: f.t.trim(), a: Date.now(), ...(f.g && { g: f.g }), ...(f.d && { d: f.d }) };
    saveYol(yol);
    toast(f.d ? `${longDate(f.d)} günü açılacak.` : 'Yola çıktı!');
  });
  $('.actions .btn:last-child', dlg).textContent = 'Yolla';
}

const YOL_ACT = {
  'yol-ok': () => { state.yol = true; commit(); dlg.close(); render(); },
  'gift-new': giftForm,
  'gift-open': (d) => {
    const m = d.id ? byId(all('m'), d.id) : waitingGifts()[0];
    if (!m) return;
    yol[`o/${m.id}`] = Date.now();
    form = null;
    dlg.innerHTML = `<div class="hello opened">${gift(m.g)}<h2>${GIFTS[m.g][0]}</h2><p>${m.t ? esc(m.t) : `${YOUN.den} sana.`}</p><div class="actions"><button class="btn soft" data-act="close">Kapat</button><button class="btn" data-act="thanks" data-id="${m.id}">Kalp yolla</button></div></div>`;
    dlg.showModal();
    commitYol();
    burst($('.opened .gift'), 18);
  },
  thanks: (d) => { yol[`l/${ME}/m/${d.id}`] = Date.now(); dlg.close(); commitYol(); toast('Kalbin yola çıktı.'); },
  visit: () => { yol[`v/${ME}`] = Date.now(); commitYol(); toast(`${NAMES[ME].dost} yola çıktı, 12 saat ${YOUN.ad} ile kalacak.`); },
  like: (d) => {
    const k = `l/${ME}/${d.kind}/${d.id}`;
    if (yol[k]) delete yol[k]; else yol[k] = Date.now();
    commitYol();
    if (yol[k]) burst($(`[data-act=like][data-kind="${d.kind}"][data-id="${d.id}"]`), 6);
  },
  'note-new': (d) => {
    const s = subject(d.kind, d.id);
    openForm(s.t, `<label>Notun<textarea name="t" rows="3" required maxlength="500" autofocus></textarea></label>`, (f) => {
      if (!need(f.t)) return false;
      yol[`n/${uid()}`] = { f: ME, k: d.kind, i: d.id, t: f.t.trim(), a: Date.now() };
      saveYol(yol);
    });
  },
  'note-del': async (d) => { if (await askDelete(yol[`n/${d.id}`].t)) { delete yol[`n/${d.id}`]; commitYol(); } },
  'msg-del': async (d) => {
    const m = yol[`m/${d.id}`];
    if (await askDelete(m.t || GIFTS[m.g][0], ` ${YOUN.ad} da artık göremez.`)) { delete yol[`m/${d.id}`]; commitYol(); }
  },
  'far-wish': (d) => $(`#far-${d.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
  'bday-set': () => {
    dlg.close();
    openForm('Doğum günün', `<label>2027'de hangi gün?<input type="date" name="d" min="${FIRST}" max="${LAST}" required value="${state.bday ?? ''}"></label>`, (f) => {
      if (!isDate(f.d)) { toast("Gün 2027'nin içinde olmalı."); return false; }
      state.bday = f.d;
    });
  },
};

/* ---------- Kısayol ---------- */
// Tarayıcı kurulum için start_url ister. iPhone'da kısayolun ayrı hafızası olduğundan özel link adreste kalmalı, o yüzden orada verilmez.
if (!/iPhone|iPad|Macintosh/.test(navigator.userAgent)) $('link[rel=manifest]').href = 'kur.webmanifest';
let installer = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (!standalone && !localStorage.getItem(`${KEY}-kisayol`)) $('#main').insertAdjacentHTML('afterend', '<p class="foot"><button data-act="shortcut">Kısayol oluştur</button></p>');
function dropShortcut() { localStorage.setItem(`${KEY}-kisayol`, '1'); $('.foot')?.remove(); }
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installer = e; });
addEventListener('appinstalled', dropShortcut);
async function shortcut() {
  if (installer) {
    const it = installer;
    installer = null;
    try {
      await it.prompt();
      if ((await it.userChoice).outcome === 'accepted') dropShortcut();
      return;
    } catch { /* tarayıcı pencereyi açmadı: aşağıdaki tarif */ }
  }
  const ua = navigator.userAgent;
  const how = /iPhone|iPad/.test(ua) ? 'Paylaş simgesine dokun, listeden “Ana Ekrana Ekle”yi seç.'
    : /Android/.test(ua) ? 'Tarayıcının menüsünü aç, “Ana ekrana ekle”yi seç.'
      : 'Adres çubuğunun solundaki simgeyi tutup masaüstüne sürükle. Bu pencere tam ekransa önce küçült.';
  form = null;
  dlg.innerHTML = `<h2>Kısayol oluştur</h2><p>${how}</p><div class="actions"><button class="btn soft" data-act="close">Sonra</button><button class="btn" data-act="shortcut-ok">Ekledim</button></div>`;
  dlg.showModal();
}

/* ---------- Eylemler ---------- */
const byId = (arr, id) => arr.find((x) => x.id === id);
const ACT = {
  tab: (d) => { go(d.id); if (scrollY > $('#scene').offsetHeight) scrollTo({ top: $('#main').offsetTop - 90 }); },
  step: (d) => go(view, d.to === 'today' ? clamp(today()) : d.to),
  'open-day': (d) => { go('gun', d.day); scrollTo({ top: 0, behavior: 'smooth' }); },
  'open-month': (d) => { go('ay', d.day); scrollTo({ top: 0, behavior: 'smooth' }); },
  toggle: (d) => {
    const items = day(d.day).items;
    const i = byId(items, d.id);
    i.done = !i.done;
    commit();
    render();
    if (!i.done) return;
    if (items.every((x) => x.done)) {
      burst($('#pamuk'), 18);
      burst($(`[data-act=toggle][data-id="${d.id}"]`), 10);
      say(S.allDone);
    } else burst($(`[data-act=toggle][data-id="${d.id}"]`), 6);
  },
  'item-new': (d) => itemForm(d.day),
  'item-edit': (d) => itemForm(d.day, byId(peek(d.day).items, d.id)),
  'item-del': async (d) => {
    const t = byId(peek(d.day).items, d.id);
    if (!(await askDelete(t.text))) return;
    day(d.day).items = day(d.day).items.filter((i) => i.id !== d.id);
    commit();
    render();
  },
  carry: () => {
    const p = day(shift(sel, -1));
    day(sel).items.push(...p.items.filter((i) => !i.done));
    p.items = p.items.filter((i) => i.done);
    commit();
    render();
  },
  mood: (d) => {
    const x = day(sel);
    x.mood = x.mood === d.id ? '' : d.id;
    commit();
    render();
    if (x.mood) { say(MOOD_REPLY[x.mood]); burst($(`[data-act=mood][data-id=${d.id}]`), 7); }
  },
  water: (d) => {
    const x = day(sel);
    x.water = x.water === +d.n ? +d.n - 1 : +d.n;
    commit();
    render();
    bounce($(`[data-act=water][data-n="${d.n}"] svg`));
    if (x.water === 8) say(S.water8);
  },
  stitch: (d) => {
    const h = byId(state.habits, d.id);
    if (h.days[d.day]) delete h.days[d.day]; else h.days[d.day] = 1;
    commit();
    render();
    bounce($(`[data-act=stitch][data-id="${d.id}"][data-day="${d.day}"] svg`));
  },
  'habit-new': () => habitForm(),
  'habit-edit': (d) => habitForm(byId(state.habits, d.id)),
  'habit-del': async (d) => {
    const h = byId(state.habits, d.id);
    if (!(await askDelete(h.name, S.habitDel(Object.keys(h.days).length)))) return;
    state.habits = state.habits.filter((x) => x.id !== d.id);
    commit();
    render();
  },
  'wish-new': () => wishForm(),
  'wish-edit': (d) => wishForm(byId(state.wishes, d.id)),
  'wish-del': async (d) => {
    const w = byId(state.wishes, d.id);
    if (!(await askDelete(w.title, w.steps.length ? ` ${w.steps.length} adımı da gidecek.` : ''))) return;
    state.wishes = state.wishes.filter((x) => x.id !== d.id);
    commit();
    render();
  },
  'wish-step': (d) => {
    const s = byId(byId(state.wishes, d.id).steps, d.step);
    s.done = !s.done;
    commit();
    render();
  },
  'wish-done': (d) => {
    const w = byId(state.wishes, d.id);
    w.done = !w.done;
    commit();
    render();
    if (w.done) { burst($('.treewrap'), 24); toast(S.wishToast); }
  },
  poke: () => {
    const p = $('#pamuk');
    p.classList.remove('hop');
    void p.offsetWidth;
    p.classList.add('hop');
    burst(p, 6);
    if (sel === bday()) return say(BDAY_POKES[Math.floor(Math.random() * BDAY_POKES.length)]);
    say(document.body.classList.contains('night') ? S.sleep : POKES[Math.floor(Math.random() * POKES.length)]);
  },
  chest,
  'link-copy': async () => {
    try {
      await navigator.clipboard.writeText(myLink());
      toast('Özel linkin kopyalandı. Yalnızca kendi cihazlarında aç.');
    } catch { toast('Kopyalanamadı. Adres çubuğundaki linki kullanabilirsin.'); }
  },
  unpair: async () => {
    if (!(await ask({ title: 'Bağ çözülsün mü?', text: 'Bu cihazdaki kayıtlar silinmez ama artık öbür cihazlarla eşitlenmez. Özel linkini yeniden açarsan tekrar bağlanır.', yes: 'Bağı çöz' }))) return;
    cloudSync.unlink();
    patika.unlink();
    yol = {};
    saveYol(yol);
    render();
    keepLink();
    syncErr = false;
    badge();
    dlg.close();
    toast('Bağ çözüldü.');
  },
  candle: (d) => {
    if (blown.has(+d.n)) return;
    burst($(`[data-act=candle][data-n="${d.n}"]`), 5);
    blown.add(+d.n);
    render();
    if (blown.size < 5) return;
    say('Hepsi söndü! Dileğini kimseye söyleme. Bana söyleyebilirsin.');
    burst($('.cake'), 26);
    setTimeout(() => burst($('#pamuk'), 20), 350);
    setTimeout(() => burst($('.bday h2'), 20), 700);
  },
  relight: () => { blown.clear(); render(); },
  'bday-ok': () => {
    localStorage.setItem(`${KEY}-kutlama`, '1');
    dlg.close();
    burst($('#pamuk'), 20);
    $('.bday')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    maybeYol();
  },
  ...YOL_ACT,
  shortcut,
  'shortcut-ok': () => { dropShortcut(); dlg.close(); },
  close: closeDlg,
  export: exportFile,
  import: importFile,
  hello: () => { dlg.close(); letter(); },
  'hello-ok': () => { state.met = true; commit(); dlg.close(); burst($('#pamuk'), 14); maybeBday(); maybeYol(); },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && !el.disabled) ACT[el.dataset.act](el.dataset);
});
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('g[data-act]')) { e.preventDefault(); ACT[e.target.dataset.act](e.target.dataset); }
});
$('#main').addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.dataset.form === 'msg') return sendMsg(e.target.elements.text);
  const inp = e.target.elements.text;
  const text = inp.value.trim();
  if (!text) return inp.focus();
  const c = Object.keys(COLORS);
  day(sel).items.push({ id: uid(), text, time: '', color: c[peek(sel).items.length % c.length], done: false });
  inp.value = '';
  commit();
  render();
  $('.quick input').focus();
});
$('#main').addEventListener('input', (e) => {
  if (e.target.dataset.input === 'note') { day(sel).note = e.target.value; commit(); }
});

/* ---------- Çıkış ve geri tuşu ---------- */
let leaving = false;
addEventListener('beforeunload', (e) => { if (!leaving) e.preventDefault(); });
history.replaceState({ root: true }, '');
history.pushState({ app: true }, '');
addEventListener('popstate', async (e) => {
  if (!e.state?.root || leaving) return;
  history.pushState({ app: true }, '');
  if (askDlg.open) return askDlg.close('no');
  if (dlg.open) return closeDlg();
  if (view !== 'gun') return go('gun');
  if (await ask({ title: 'Programdan çıkmak istiyor musunuz?', text: S.exit, yes: 'Çık', no: 'Kal' })) {
    leaving = true;
    history.go(-2);
    setTimeout(() => { leaving = false; toast('Sekmeyi kapatabilirsin. Görüşürüz!'); }, 800);
  }
});

onOtherTab(() => { state = load(); if (!dlg.open && document.activeElement?.id !== 'note') render(); });
onYolTab(() => { yol = loadYol(); drawYol(); });
// Gece yarısı ya da akşam olunca sayfayı tazele
function refresh() {
  const t = today();
  if (t !== lastToday) {
    if (sel === clamp(lastToday) && !$('.quick input')?.value && document.activeElement?.id !== 'note') sel = clamp(t);
    lastToday = t;
    if (!dlg.open && document.activeElement?.id !== 'note') { render(); say(dailyLine(), false); maybeBday(); }
  } else drawScene();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); if (cloudSync.meta()) syncNow(); });
addEventListener('online', () => syncSoon(0));
setInterval(refresh, 60000);
setInterval(() => { if (!document.hidden) syncSoon(0); }, 20000);
setInterval(() => { if (!document.hidden && view === 'patika') syncSoon(0); }, 6000); // patikadayken mesajlar çabuk gelsin

async function start() {
  const first = location.hash.startsWith('#bag=') ? join(location.hash) : cloudSync.meta() ? (keepLink(), syncNow()) : null;
  // Karşılama ağı sonsuza dek beklemesin; eşitleme arkada sürer
  await Promise.race([first, new Promise((r) => { setTimeout(r, 5000); })]);
  if (dlg.open || askDlg.open) return;
  if (!state.met) letter();
  else { maybeBday(); maybeYol(); }
  if (!dlg.open && unread()) say(S.news, false);
}
addEventListener('hashchange', () => { if (location.hash.startsWith('#bag=')) join(location.hash); });

render();
say(dailyLine(), false);
badge();
start();
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {}); // olmazsa site yine çalışır, yalnızca internetsiz açılmaz
