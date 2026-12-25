import { YEAR, MONTHS, DAYS, DAYS_SHORT, SPECIAL, COLORS, MOODS, MOOD_REPLY, THEMES, SAYINGS, POKES } from './data.js';
import { sprite, flower, icon, pamuk, hillsBack, hillsFront, sun, moon, cloud, wishTree } from './art.js';
import { load, save, clean, counts, uid, isDate, onOtherTab } from './store.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
document.body.insertAdjacentHTML('afterbegin', sprite());

/* ---------- Tarih ---------- */
const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const toDate = (k) => new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8));
const shift = (k, n) => { const d = toDate(k); d.setDate(d.getDate() + n); return keyOf(d); };
const FIRST = `${YEAR}-01-01`;
const LAST = `${YEAR}-12-31`;
const clamp = (k) => (k < FIRST ? FIRST : k > LAST ? LAST : k);
const inYear = (k) => k >= FIRST && k <= LAST;
const today = () => keyOf(new Date());
const dow = (k) => (toDate(k).getDay() + 6) % 7;
const monthOf = (k) => +k.slice(5, 7) - 1;
const longDate = (k) => `${+k.slice(8)} ${MONTHS[monthOf(k)]} ${DAYS[dow(k)]}`;
const monthDays = (m) => Array.from({ length: new Date(YEAR, m + 1, 0).getDate() }, (_, i) => `${YEAR}-${String(m + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`);
const dayDiff = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);

/* ---------- Durum ---------- */
let state = load();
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
  if (left > 0) return left === 1 ? "2027'ye bir gün kaldı! Bu gece heyecandan uyuyamam." : `2027'ye ${left} gün kaldı. Çayırı şimdiden hazırlayalım mı?`;
  return SAYINGS[dayDiff(FIRST, sel) % SAYINGS.length];
}

/* ---------- Manzara ---------- */
const isNight = () => { const h = new Date().getHours(); return h >= 20 || h < 6; };
const seasonOf = (m) => (m === 11 || m < 2 ? 'kis' : m < 5 ? 'bahar' : m < 8 ? 'yaz' : 'guz');
let sceneKey = '';
let pamukKey = '';

function drawScene() {
  const m = monthOf(sel);
  const night = isNight();
  document.body.dataset.view = view;
  if (sceneKey !== `${m}${night}`) {
    sceneKey = `${m}${night}`;
    const [s1, s2, h1, h2, ground, pop, drift] = THEMES[m];
    const st = document.documentElement.style;
    Object.entries({ '--sky1': s1, '--sky2': s2, '--h1': h1, '--h2': h2, '--ground': ground, '--pop': pop }).forEach(([k, v]) => st.setProperty(k, v));
    document.body.classList.toggle('night', night);
    $('meta[name=theme-color]').content = night ? '#37315f' : s1;
    const bits = Array.from({ length: 16 }, (_, i) => `<i class="${drift}" style="left:${(i * 6.3 + 2) % 100}%;animation-delay:${-i * 1.7}s;animation-duration:${11 + (i % 5) * 2}s"></i>`).join('');
    const stars = night ? Array.from({ length: 26 }, (_, i) => `<b style="left:${(i * 37) % 100}%;top:${(i * 23) % 62}%;animation-delay:${-i * .4}s"></b>`).join('') : '';
    $('#sky').innerHTML = `<div class="orb">${night ? moon : sun}</div>${stars}<div class="cloud c1">${cloud}</div><div class="cloud c2">${cloud}</div><div class="cloud c3">${cloud}</div><div class="drift">${bits}</div>`;
    $('#hillsBack').innerHTML = hillsBack(m);
    $('#hillsFront').innerHTML = hillsFront();
  }
  const flowers = Math.min(7, peek(sel).items.filter((i) => i.done).length);
  const pk = `${flowers}${seasonOf(m)}${night}`;
  if (pk !== pamukKey) {
    pamukKey = pk;
    $('#pamuk').innerHTML = pamuk({ flowers, season: seasonOf(m), sleep: night }) + (night ? '<span class="zzz">z z z</span>' : '');
  }
}

/* ---------- Bölümler ---------- */
const TABS = { gun: 'Gün', hafta: 'Hafta', ay: 'Ay', orgu: 'Örgüler', dilek: 'Dilekler', bahce: 'Bahçe' };

const stepper = (what, label, prev, next, sub = '') => `<div class="stepper">
  <button class="round" data-act="step" data-to="${prev}" ${inYear(prev) ? '' : 'disabled'} aria-label="Önceki ${what}">${icon('sol')}</button>
  <h2>${label}${sub ? `<small>${sub}</small>` : ''}</h2>
  <button class="round" data-act="step" data-to="${next}" ${inYear(next) ? '' : 'disabled'} aria-label="Sonraki ${what}">${icon('sag')}</button></div>`;

const special = (k) => (SPECIAL[k] ? `<p class="special ${SPECIAL[k].off ? 'off' : ''}">${esc(SPECIAL[k].t)}${SPECIAL[k].off ? ' <b>tatil</b>' : ''}</p>` : '');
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
    return `<div class="day">
      <section class="sheet">
        <div class="datehead">
          <button class="round" data-act="step" data-to="${prev}" ${inYear(prev) ? '' : 'disabled'} aria-label="Önceki gün">${icon('sol')}</button>
          <h2><span class="num">${+sel.slice(8)}</span><span class="rest">${MONTHS[monthOf(sel)]}<small>${DAYS[dow(sel)]}${isToday ? ', bugün' : ''}</small></span></h2>
          <button class="round" data-act="step" data-to="${shift(sel, 1)}" ${sel < LAST ? '' : 'disabled'} aria-label="Sonraki gün">${icon('sag')}</button>
        </div>
        ${special(sel)}
        ${!isToday && inYear(today()) ? '<button class="link" data-act="step" data-to="today">Bugüne dön</button>' : ''}
        ${late ? `<button class="link" data-act="carry">Dünden kalan ${late} işi bugüne taşı</button>` : ''}
        <ul class="items">${items || '<li class="empty">Sayfa tertemiz. Pamuk ilk işini bekliyor.</li>'}</ul>
        <form class="quick" data-form="quick"><input name="text" maxlength="200" autocomplete="off" placeholder="Ne yapalım?" aria-label="Yeni iş"><button class="btn">Ekle</button></form>
        <div class="under"><button class="link" data-act="item-new" data-day="${sel}">Saatli ya da renkli ekle</button>
        ${d.items.length ? `<span>${done === d.items.length ? 'Hepsi bitti!' : `${done}/${d.items.length} bitti`}</span>` : ''}</div>
      </section>
      <div class="side">
        <section class="moods"><h3>Bugün hangi çiçeksin?</h3><div class="moodrow" role="group" aria-label="Ruh hâli">
          ${Object.entries(MOODS).map(([k, n]) => `<button data-act="mood" data-id="${k}" aria-pressed="${d.mood === k}">${flower(k)}<span>${n}</span></button>`).join('')}</div></section>
        <section class="water"><h3>Pamuk'la su iç <small>${d.water}/8 bardak</small></h3><div class="drops">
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
        const d = peek(k), s = SPECIAL[k];
        const label = [longDate(k), s?.t, d.items.length ? `${d.items.length} iş` : '', MOODS[d.mood]].filter(Boolean).join(', ');
        return `<button class="cell ${s?.off ? 'off' : ''} ${k === today() ? 'now' : ''} ${k === sel ? 'sel' : ''}" data-act="open-day" data-day="${k}" aria-label="${esc(label)}">
          <b>${+k.slice(8)}</b>${d.mood ? flower(d.mood) : ''}${s ? `<em>${esc(s.t)}</em>` : ''}
          <span class="mini-items">${sorted(d.items).slice(0, 3).map((i) => `<i class="${i.done ? 'done' : ''}" style="--c:${COLORS[i.color][1]}"><span>${esc(i.text)}</span></i>`).join('')}${d.items.length > 3 ? `<u>+${d.items.length - 3}</u>` : ''}</span></button>`;
      }).join('')}</div></div>`;
  },

  orgu() {
    const m = monthOf(sel);
    const days = monthDays(m);
    return `${monthStepper(m, 'Her gün bir ilmek at, ay sonunda atkın hazır')}
      <div class="scarves">${state.habits.map((h) => {
        const n = days.filter((k) => h.days[k]).length;
        const s = streak(h);
        return `<section class="scarf" style="--c:${COLORS[h.color][1]}">
          <div class="scarfhead"><h3>${esc(h.name)}</h3><span>${n} ilmek${s > 1 ? `, ${s} gündür kesintisiz` : ''}</span>
            <button class="mini" data-act="habit-edit" data-id="${h.id}" aria-label="Düzenle: ${esc(h.name)}">${icon('kalem')}</button>
            <button class="mini" data-act="habit-del" data-id="${h.id}" aria-label="Sil: ${esc(h.name)}">${icon('sil')}</button></div>
          <div class="knit" style="--n:${days.length}">${days.map((k) => `<button data-act="stitch" data-id="${h.id}" data-day="${k}" aria-pressed="${!!h.days[k]}" class="${h.days[k] ? 'on' : ''} ${k === today() ? 'now' : ''}" aria-label="${longDate(k)}"><svg aria-hidden="true"><use href="#ilmek"/></svg><small>${+k.slice(8)}</small></button>`).join('')}</div>
        </section>`;
      }).join('') || '<p class="blank">Henüz şişte ilmek yok. Her gün yapmak istediğin küçük bir şey seç: su içmek, on sayfa okumak, erken yatmak.</p>'}</div>
      <p class="center"><button class="btn" data-act="habit-new">Yeni örgü başlat</button></p>`;
  },

  dilek() {
    const done = state.wishes.filter((w) => w.done).length;
    return `<div class="wishes"><div class="treewrap">${wishTree(state.wishes, COLORS, monthOf(sel))}</div>
      <div class="wishside"><h2>Dilek ağacı<small>${state.wishes.length ? `${state.wishes.length} dilek bağlı, ${done} tanesi çiçek açtı` : '2027 için bir dilek tut, dala kurdele bağla'}</small></h2>
      <button class="btn" data-act="wish-new">Kurdele bağla</button>
      <ul class="wishlist">${state.wishes.map((w) => {
        const n = w.steps.filter((s) => s.done).length;
        return `<li class="wish ${w.done ? 'done' : ''}" style="--c:${COLORS[w.color][1]}">
          <div class="wishhead"><h3>${esc(w.title)}</h3><button class="mini" data-act="wish-edit" data-id="${w.id}" aria-label="Düzenle: ${esc(w.title)}">${icon('kalem')}</button><button class="mini" data-act="wish-del" data-id="${w.id}" aria-label="Sil: ${esc(w.title)}">${icon('sil')}</button></div>
          ${w.steps.length ? `<div class="bar" role="img" aria-label="${n}/${w.steps.length} adım"><i style="width:${(n / w.steps.length) * 100}%"></i></div><ul class="items">${w.steps.map((s) => `<li class="${s.done ? 'done' : ''}"><button class="tick ${s.done ? 'on' : ''}" role="checkbox" aria-checked="${s.done}" aria-label="${esc(s.text)}" data-act="wish-step" data-id="${w.id}" data-step="${s.id}">${icon('tik')}</button><span class="text">${esc(s.text)}</span></li>`).join('')}</ul>` : ''}
          <button class="link" data-act="wish-done" data-id="${w.id}">${w.done ? 'Yeniden kurdeleye çevir' : 'Bu dilek gerçekleşti!'}</button></li>`;
      }).join('')}</ul></div></div>`;
  },

  bahce() {
    const moods = Object.values(state.days).map((d) => d.mood).filter(Boolean);
    return `<div class="gardenhead"><h2>365 günlük bahçe<small>${moods.length ? `Bu yıl ${moods.length} çiçek açtı` : 'Her gün çiçeğini seç, bahçe kendiliğinden dolsun'}</small></h2>
      <ul class="legend">${Object.entries(MOODS).map(([k, n]) => `<li>${flower(k)}<span>${n}</span> <b>${moods.filter((x) => x === k).length}</b></li>`).join('')}</ul></div>
      <div class="garden">${MONTHS.map((name, m) => {
        const days = monthDays(m);
        return `<section class="bed" style="--b:${THEMES[m][5]}"><h3><button data-act="open-month" data-day="${days[0]}">${name}</button></h3><div class="plot">${'<span></span>'.repeat(dow(days[0]))}${days.map((k) => {
          const d = peek(k);
          return `<button data-act="open-day" data-day="${k}" class="${k === today() ? 'now' : ''} ${d.items.length || d.note ? 'busy' : ''}" aria-label="${longDate(k)}${d.mood ? `, ${MOODS[d.mood]}` : ''}" title="${longDate(k)}">${d.mood ? flower(d.mood) : '<i></i>'}</button>`;
        }).join('')}</div></section>`;
      }).join('')}</div>`;
  },
};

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

function render() {
  drawScene();
  $('#nav').innerHTML = Object.entries(TABS).map(([k, n]) => `<button data-act="tab" data-id="${k}" ${k === view ? 'aria-current="page"' : ''}>${icon(k)}<span>${n}</span></button>`).join('');
  // Yeniden çizerken odağı ve yazılmakta olan işi koru
  const a = document.activeElement;
  const q = $('.quick input');
  const draft = q && q.dataset.day === sel ? q.value : '';
  const mark = a?.closest?.('#main, #nav') ? { ...a.dataset, name: a.name } : null;
  $('#main').innerHTML = VIEWS[view]();
  const q2 = $('.quick input');
  if (q2) { q2.dataset.day = sel; q2.value = draft; }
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
    view = v;
    sel = clamp(k);
    render();
    if (newMsg) say(dailyLine(), false);
  };
  if (moved && quick?.value.trim()) {
    ask({ title: 'Yazdığın iş eklenmedi', text: `“${quick.value.trim()}” henüz listede değil. Kaydetmeden çıkılsın mı?`, yes: 'Kaydetmeden çık', no: 'Burada kal' }).then((ok) => {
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
  openForm(h ? 'Örgüyü düzenle' : 'Yeni örgü', `<label>Her gün ne yapmak istiyorsun?<input name="name" required maxlength="60" autocomplete="off" placeholder="On sayfa okumak" value="${esc(h?.name ?? '')}" autofocus></label>${colorField(h?.color ?? 'mor')}`, (f) => {
    if (!need(f.name)) return false;
    if (h) Object.assign(h, { name: f.name.trim(), color: f.color });
    else state.habits.push({ id: uid(), name: f.name.trim(), color: f.color, days: {} });
  });
}

function wishForm(w) {
  openForm(w ? 'Dileği düzenle' : 'Bir dilek tut', `<label>Dileğin<input name="title" required maxlength="120" autocomplete="off" placeholder="Deniz kenarında bir hafta" value="${esc(w?.title ?? '')}" autofocus></label>
    <label>Adımlar (her satıra bir tane, istersen)<textarea name="steps" rows="4" placeholder="Para biriktir&#10;Yer seç&#10;Bavulu hazırla">${esc(w?.steps.map((s) => s.text).join('\n') ?? '')}</textarea></label>${colorField(w?.color ?? 'pembe')}`, (f) => {
    if (!need(f.title)) return false;
    const old = [...(w?.steps ?? [])];
    const steps = f.steps.split('\n').map((t) => t.trim().slice(0, 160)).filter(Boolean).map((text) => {
      const i = old.findIndex((s) => s.text === text);
      return i >= 0 ? old.splice(i, 1)[0] : { id: uid(), text, done: false };
    });
    if (w) Object.assign(w, { title: f.title.trim(), color: f.color, steps });
    else state.wishes.push({ id: uid(), title: f.title.trim(), color: f.color, steps, done: false });
  });
}

function letter() {
  form = null;
  dlg.innerHTML = `<div class="hello"><div class="hello-pamuk">${pamuk({ flowers: 5, season: 'bahar' })}</div>
    <h2>Merhaba Güzin!</h2>
    <p>Ben Pamuk. 2027 koyun yılıymış, o yüzden bu yıl bana emanet. Beni sana Deniz gönderdi.</p>
    <p>Burası senin çayırın. Bir iş bitirdiğinde yünüme çiçek takılır. Her gün bir çiçek seçersen yıl sonunda 365 çiçeklik bir bahçen olur. Alışkanlıklarını örer, dileklerini ağaca bağlarız.</p>
    <p>Adının anlamı “seçkin” demekmiş. Bence de.</p>
    <p class="tiny">Yazdıkların yalnızca bu cihazda, bu tarayıcıda durur. Kimse göremez. Arada bir Sandık'tan yedek almayı unutma.</p>
    <div class="actions"><button class="btn" data-act="hello-ok">Hadi başlayalım</button></div></div>`;
  dlg.showModal();
}

function chest() {
  form = null;
  dlg.innerHTML = `<h2>Sandık</h2><p>Yazdıkların yalnızca bu tarayıcıda durur. Telefon değiştirirken ya da içini rahatlatmak için yedek al.</p>
    <div class="stack"><button class="btn" data-act="export">Yedeği indir</button><button class="btn soft" data-act="import">Yedekten geri yükle</button><button class="btn soft" data-act="hello">Pamuk'un mektubunu oku</button><button class="link" data-act="close">Sandığı kapat</button></div>`;
  dlg.showModal();
}

function exportFile() {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'guzin-2027', ...state }, null, 1)], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `guzin-2027-yedek-${today()}.json` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  toast('Yedek indiriliyor.');
}

function importFile() {
  const inp = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
  inp.onchange = async () => {
    let raw;
    try { raw = JSON.parse(await inp.files[0].text()); } catch { /* aşağıda bildirilir */ }
    if (raw?.app !== 'guzin-2027') return toast('Bu dosya bir çayır yedeği değil. guzin-2027-yedek ile başlayan dosyayı seç.');
    const next = clean(raw);
    const say4 = (c) => `${c.items} iş, ${c.moods} çiçek, ${c.notes} not, ${c.habits} örgü, ${c.wishes} dilek`;
    if (await ask({ title: 'Yedek geri yüklensin mi?', text: `Yedekte: ${say4(counts(next))}. Şu an burada: ${say4(counts(state))}. Buradakilerin hepsi silinip yerine yedek konacak, bu geri alınamaz.`, yes: 'Üzerine yaz' })) {
      state = { ...next, met: true };
      commit();
      dlg.close();
      render();
      toast('Yedek geri yüklendi.');
    }
  };
  inp.click();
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
      say('Hepsi bitti! Şimdi ayaklarını uzat.');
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
    if (x.water === 8) say('Sekiz bardak! Çayır da sen de sulandınız.');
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
    if (!(await askDelete(h.name, ` Bütün yıl attığın ${Object.keys(h.days).length} ilmek de sökülecek.`))) return;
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
    if (w.done) { burst($('.treewrap'), 24); toast('Bir dilek çiçek açtı!'); }
  },
  poke: () => {
    const p = $('#pamuk');
    p.classList.remove('hop');
    void p.offsetWidth;
    p.classList.add('hop');
    burst(p, 6);
    say(isNight() ? 'Mmm… beş dakika daha…' : POKES[Math.floor(Math.random() * POKES.length)]);
  },
  chest,
  close: closeDlg,
  export: exportFile,
  import: importFile,
  hello: () => { dlg.close(); letter(); },
  'hello-ok': () => { state.met = true; commit(); dlg.close(); burst($('#pamuk'), 14); },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && !el.disabled) ACT[el.dataset.act](el.dataset);
});
$('#main').addEventListener('submit', (e) => {
  e.preventDefault();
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
  if (await ask({ title: 'Programdan çıkmak istiyor musunuz?', text: 'Pamuk burada bekler, yazdıkların kayıtlı.', yes: 'Çık', no: 'Kal' })) {
    leaving = true;
    history.go(-2);
    setTimeout(() => { leaving = false; toast('Sekmeyi kapatabilirsin. Görüşürüz!'); }, 800);
  }
});

onOtherTab(() => { state = load(); if (!dlg.open && document.activeElement?.id !== 'note') render(); });
// Gece yarısı ya da akşam olunca sayfayı tazele
function refresh() {
  const t = today();
  if (t !== lastToday) {
    if (sel === clamp(lastToday) && !$('.quick input')?.value && document.activeElement?.id !== 'note') sel = clamp(t);
    lastToday = t;
    if (!dlg.open && document.activeElement?.id !== 'note') { render(); say(dailyLine(), false); }
  } else drawScene();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
setInterval(refresh, 60000);

render();
say(dailyLine(), false);
if (!state.met) letter();
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js');
