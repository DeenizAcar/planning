// Bütün çizimler: çiçekler, Pamuk, manzara, dilek ağacı, ikonlar.
import { mix } from './isik.js';
const INK = '#4a2545';

// Düz renkleri ışıklı geçişlere çevirir: her renk için bir geçiş üretilip sprite'ın içindeki #tonlar'a konur
const TONES = new Map();
function tint(hex) {
  const id = `t${hex.slice(1)}`;
  if (!TONES.has(id)) {
    const g = `<linearGradient id="${id}" x1=".25" y1="0" x2=".6" y2="1"><stop stop-color="${mix(hex, '#ffffff', .38)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${mix(hex, '#6a2a78', .2)}"/></linearGradient>`;
    TONES.set(id, g);
    document.getElementById('tonlar')?.insertAdjacentHTML('beforeend', g);
  }
  return `url(#${id})`;
}
export const shade = (svg) => svg.replace(/fill="(#[0-9a-f]{6})"/g, (x, h) => (h === INK || h === '#2c1429' ? x : `fill="${tint(h)}"`));

function petals(n, rx, ry, dist, fill, turn = 0) {
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<ellipse cx="20" cy="${20 - dist}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${(360 / n) * i + turn} 20 20)"/>`;
  }
  return s;
}

export function face(kind, y = 20) {
  const eyes = {
    open: `<circle cx="17.4" cy="${y - .6}" r=".95" fill="${INK}"/><circle cx="22.6" cy="${y - .6}" r=".95" fill="${INK}"/>`,
    happy: `<path d="M16.2 ${y}q1.2-1.8 2.4 0M21.4 ${y}q1.2-1.8 2.4 0" class="ln"/>`,
    calm: `<path d="M16.2 ${y - .8}q1.2 1.4 2.4 0M21.4 ${y - .8}q1.2 1.4 2.4 0" class="ln"/>`,
    tired: `<path d="M16.2 ${y - .4}h2.4M21.4 ${y - .4}h2.4" class="ln"/>`,
  };
  const mouth = {
    big: `<path d="M17.8 ${y + 1.6}h4.4q-.4 2.6-2.2 2.6t-2.2-2.6z" fill="${INK}"/>`,
    smile: `<path d="M18.2 ${y + 1.7}q1.8 1.8 3.6 0" class="ln"/>`,
    flat: `<path d="M18.9 ${y + 2.4}h2.2" class="ln"/>`,
    sad: `<path d="M18.3 ${y + 3}q1.7-1.7 3.4 0" class="ln"/>`,
  };
  const set = { harika: ['happy', 'big'], mutlu: ['open', 'smile'], sakin: ['calm', 'smile'], yorgun: ['tired', 'flat'], uzgun: ['open', 'sad'] }[kind];
  return eyes[set[0]] + mouth[set[1]];
}

const FLOWERS = {
  harika: petals(12, 3.1, 6.5, 11.5, '#ffc72e') + petals(12, 2.5, 5, 9.6, '#ffdc66', 15) + '<circle cx="20" cy="20" r="7.6" fill="#e89a4f"/>' + face('harika', 19.4),
  mutlu: petals(5, 7.4, 8, 9.6, '#ff9cc0') + petals(5, 2, 4, 8.5, '#ffc3d9') + '<circle cx="20" cy="20" r="7" fill="#fff0a8"/>' + face('mutlu', 19.6),
  sakin: petals(8, 4.6, 7.4, 10.6, '#b99af2') + petals(8, 1.4, 4, 9, '#d9c6ff') + '<circle cx="20" cy="20" r="7" fill="#fbe9ff"/>' + face('sakin', 19.8),
  yorgun: `<g stroke="#cdbfe0" stroke-width="1.1">${petals(10, 3.4, 6.6, 11, '#ffffff')}</g>` + petals(10, 1, 3, 9.6, '#e6e2f2') + '<circle cx="20" cy="20" r="7" fill="#ffd978"/>' + face('yorgun', 19.6),
  uzgun: petals(6, 6, 7.6, 10, '#74bdf0') + petals(6, 1.8, 4, 8.6, '#a9dafa') + '<circle cx="20" cy="20" r="7" fill="#eaf7ff"/>' + face('uzgun', 19.4) + '<path d="M24.2 21.4q1.5 2.2 0 2.9-1.5-.7 0-2.9z" fill="#4aa3e0"/>',
};

for (const k in FLOWERS) FLOWERS[k] = shade(FLOWERS[k]);

const ICONS = {
  gun: '<circle cx="12" cy="12" r="5" fill="#ffd24d"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
  hafta: '<path d="M2 5q10 4 20 0"/><path d="M8 7.2l-3.5 2.4 1.6 2.8 1.4-.7V19h9v-7.3l1.4.7 1.6-2.8L16 7.2q-4 2.6-8 0z" fill="#7cc9f2"/>',
  ay: '<rect x="3.5" y="5" width="17" height="15.5" rx="4" fill="#fff"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 18.2q-3.6-2.2-2.6-4.1 1.3-1.5 2.6.3 1.3-1.8 2.6-.3 1 1.9-2.6 4.1z" fill="#ff9cc0" stroke-width="1.2"/>',
  orgu: '<circle cx="11" cy="12" r="7.5" fill="#c4a2f7"/><path d="M5 8.5q6 1 9.5 9.8M8.5 5.3q5.5 3 7.5 11M4 14q4 .5 6.5 5M16.5 17q3 3.5 5 1.5"/>',
  dilek: '<path d="M12 21v-9M12 15l-4-3M12 13.5l4-3" /><path d="M12 3q-7.5 0-7.5 5 0 4 4 4h7q4 0 4-4 0-5-7.5-5z" fill="#8fd488"/><path d="M8.5 10.5v5l1-1 1 1v-5" fill="#ff9cc0"/>',
  bahce: '<path d="M12 21v-9M12 19q-5 .5-5.5-4 5-.5 5.5 4zM12 19q5 .5 5.5-4-5-.5-5.5 4z" fill="#8fd488"/><circle cx="12" cy="4.5" r="2.5" fill="#ff9cc0"/><circle cx="8.9" cy="6.8" r="2.5" fill="#ff9cc0"/><circle cx="15.1" cy="6.8" r="2.5" fill="#ff9cc0"/><circle cx="10" cy="10.3" r="2.5" fill="#ff9cc0"/><circle cx="14" cy="10.3" r="2.5" fill="#ff9cc0"/><circle cx="12" cy="7.6" r="2" fill="#ffd24d" stroke="none"/>',
  sol: '<path d="M14.5 5.5L8 12l6.5 6.5" stroke-width="3"/>',
  sag: '<path d="M9.5 5.5L16 12l-6.5 6.5" stroke-width="3"/>',
  arti: '<path d="M12 5v14M5 12h14" stroke-width="3"/>',
  kalem: '<path d="M5 19l1-4.5L16 4.5l3.5 3.5L9.5 18z" fill="#ffd24d"/><path d="M14 6.5l3.5 3.5"/>',
  sil: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke-width="2.6"/>',
  tik: '<path d="M5.5 12.5l4.5 4.5 8.5-9.5" stroke-width="3.4"/>',
  pasta: '<path d="M12 3.5v4" stroke-width="2.4"/><path d="M4 19v-6q0-3 3-3h10q3 0 3 3v6z" fill="#ff9cc0"/><path d="M4 13.5q2 2.5 4 0 2 2.5 4 0 2 2.5 4 0 2 2.5 4 0V12q0-2-3-2H7q-3 0-3 2z" fill="#fff"/><path d="M2.5 19.5h19"/>',
  bag: '<rect x="2.5" y="4" width="13" height="10" rx="2.5" fill="#7cc9f2"/><path d="M6 18h6"/><rect x="14" y="9" width="7.5" height="12" rx="2.2" fill="#ff9cc0"/>',
  sandik: '<rect x="3" y="10" width="18" height="10" rx="2.5" fill="#ffae70"/><path d="M3 11V9q0-4.5 4.5-4.5h9Q21 4.5 21 9v2z" fill="#ffd24d"/><path d="M10.2 10h3.6v3.6h-3.6z" fill="#fff"/>',
  damla: '<path d="M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12z" class="d"/><path d="M9 15.5q.4 2.3 2.4 2.8" stroke="#fff"/>',
};

export function sprite(kinds = FLOWERS, extraIcons = {}, extra = '') {
  const icons = { ...ICONS, ...extraIcons };
  let s = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
  for (const k in kinds) s += `<symbol id="fl-${k}" viewBox="0 0 40 40">${kinds[k]}</symbol>`;
  for (const k in icons) s += `<symbol id="ic-${k}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</g></symbol>`;
  // Bir ilmek: örgüdeki "V"
  s += '<symbol id="ilmek" viewBox="0 0 30 34"><path d="M15 32Q4 25 1.5 9 1.5 2 7 2q5 0 6.5 7Q15 17 15 32z"/><path d="M15 32q11-7 13.5-23Q28.5 2 23 2q-5 0-6.5 7Q15 17 15 32z"/><path d="M6.5 8q1 8 5 14M23.5 8q-1 8-5 14" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></symbol>';
  s = shade(s + extra);
  return `${s}<g id="tonlar">${[...TONES.values()].join('')}</g></defs></svg>`;
}

export const flower = (k, cls = '') => `<svg class="fl ${cls}" aria-hidden="true"><use href="#fl-${k}"/></svg>`;
export const icon = (k, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#ic-${k}"/></svg>`;

/* ---------- Pamuk ---------- */
const WOOL = [[62, 68, 25], [86, 48, 25], [112, 40, 26], [140, 44, 26], [165, 60, 25], [178, 84, 24], [168, 108, 24], [144, 122, 24], [116, 125, 24], [88, 121, 24], [64, 106, 24], [52, 88, 22]];
const PINS = [[128, 40], [160, 62], [100, 58], [138, 82], [172, 92], [118, 108], [150, 114]];
const curlAt = (x, y, s = 1) => `<path d="M${x - 8 * s} ${y + 3}q${1 * s}-${11 * s} ${9 * s}-${9 * s} ${8 * s} ${2 * s} ${5 * s} ${8 * s}-${4 * s} ${4 * s}-${7 * s}-${1 * s}"/>`;

const BEYAZ = { id: 'yun1', curl: '#d5c6e6', kit: ['#ff7f9f', '#ff9cc0'] };
// Miço aynı koyunun mavisidir: yünü, atkısı ve takılanlar dışarıdan gelir (koy-art.js)
export function pamuk({ flowers = 0, season = 'kis', sleep = false } = {}, tone = BEYAZ, pinArt = null) {
  const wool = `url(#${tone.id})`;
  const body = WOOL.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const puffs = WOOL.map(([x, y, r], i) => `<ellipse cx="${x - 4}" cy="${y - r * .42}" rx="${r * .5}" ry="${r * .27}" transform="rotate(${-24 + i * 5} ${x - 4} ${y - r * .42})"/>`).slice(1, 6).join('');
  const curl = [[112, 74], [146, 94], [92, 100], [140, 60], [120, 98], [166, 78], [96, 74], [152, 116], [126, 118]].map(([x, y], i) => curlAt(x, y, .85 + (i % 3) * .14)).join('');
  const kinds = ['mutlu', 'harika', 'sakin', 'uzgun'];
  const pins = PINS.slice(0, flowers).map(([x, y], i) => {
    const k = kinds[i % 4];
    return `<svg x="${x - 14}" y="${y - 14}" width="28" height="28" viewBox="0 0 40 40" class="pin">${pinArt ? pinArt[k] : FLOWERS[k].replace(/<path[^>]*>|<circle[^>]*fill="#4a2545"\/>/g, '')}</svg>`;
  }).join('');
  const leg = (x, c, h) => `<path d="M${x} 126v20" stroke="${c}" stroke-width="14" stroke-linecap="round"/><path d="M${x - 8} 155q-1-10 8-10t8 10q-8 3-16 0z" fill="${h}"/>`;
  const wear = {
    kis: `<path d="M25 53q20-32 53-10l-3 9Q50 38 28 60z" fill="${tone.kit[0]}"/><path d="M29 47Q35 13 60 20q18 5 17 22-24-14-48 5z" fill="${tone.kit[1]}"/><path d="M40 27l3 12M51 21l1 14M62 22l-1 13" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><g fill="url(#kartop)"><circle cx="55" cy="14" r="6"/><circle cx="63" cy="14" r="6"/><circle cx="59" cy="19" r="6"/><circle cx="59" cy="11" r="6"/></g><path d="M34 116q24 16 46-1l4 11q-27 18-53 1z" fill="${tone.kit[0]}"/><path d="M70 122l16-3 5 30-15 3z" fill="${tone.kit[1]}"/><path d="M73 133l15-3M75 142l14-3" stroke="#fff" stroke-width="3"/><path d="M77 151l1 6M82 150l1 6M88 149l1 6" stroke="${tone.kit[1]}" stroke-width="2.5" stroke-linecap="round"/>`,
    bahar: `<path d="M26 56q8-20 28-18t24 12" fill="none" stroke="#7cc27a" stroke-width="5" stroke-linecap="round"/>${[[24, 56], [32, 45], [45, 37], [59, 37], [72, 45]].map(([x, y], i) => `<svg x="${x - 11}" y="${y - 11}" width="22" height="22" viewBox="0 0 40 40">${petals(5, 7, 8, 9.5, ['#c4a2f7', '#ff9cc0', '#ffd24d', '#8ccdf7', '#ff9cc0'][i])}<circle cx="20" cy="20" r="6" fill="#fff6c9"/></svg>`).join('')}`,
    yaz: '<path d="M10 50q40-26 78-4 5 7-4 8Q48 40 17 60q-9-1-7-10z" fill="#ffdc7a"/><path d="M27 46q4-26 25-25 20 1 22 20-24-9-47 5z" fill="#ffe7a0"/><path d="M34 34q8-7 17-7M31 42q18-10 38-7M20 53q30-17 60-6" fill="none" stroke="#e3b64f" stroke-width="1.5" stroke-linecap="round"/><path d="M27 46q23-14 47-5l-1-8q-22-8-45 5z" fill="#ff8a7a"/><circle cx="70" cy="36" r="6" fill="#ffffff"/><circle cx="70" cy="36" r="2.5" fill="#ffc93f"/>',
    parti: '<path d="M29 42L55-14l19 52q-22 14-45 4z" fill="#ffd24d"/><path d="M36 27l31-8M43 12l18-5M31 38l40-9" stroke="#ff7fa6" stroke-width="5" stroke-linecap="round"/><circle cx="55" cy="-14" r="9" fill="#7cc9f2"/><path d="M36 116q22 14 42-1" fill="none" stroke="#b48cf5" stroke-width="8" stroke-linecap="round"/><path d="M57 122l-15-9v19zM57 122l15-9v19z" fill="#b48cf5"/><circle cx="57" cy="122" r="5" fill="#ffd24d"/>',
    guz: '<path d="M50 40q-10-18 6-30 16 10 8 30-6 4-14 0z" fill="#f28a45"/><path d="M44 42q-16-2-18-16 16-2 22 10z" fill="#ffc94d"/><path d="M66 41q14-4 14-17-14 0-18 12z" fill="#dd6450"/><path d="M57 42V18M57 30l6-6M57 34l-6-6M46 40L33 30M66 39l9-11" stroke="#9c4a1e" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
  }[season];
  const eye = (x) => `<circle cx="${x}" cy="78" r="8" fill="#fff"/><circle cx="${x}" cy="79" r="6" fill="#2c1429"/><path d="M${x - 4.5} 81a4.7 4.7 0 0 0 9 0q-4.5-3-9 0z" fill="#8a5a9c"/><circle cx="${x + 2.2}" cy="76" r="2.4" fill="#fff"/><circle cx="${x - 2.4}" cy="81" r="1.2" fill="#fff"/>`;
  const eyes = sleep
    ? `<path d="M29 79q6 6 12 0M57 79q6 6 12 0M31 83l-3 3M67 83l3 3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
    : `<g class="eyes">${eye(35)}${eye(63)}<path d="M27 73l-4-3M29 70l-3-4M71 73l4-3M69 70l3-4" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`;
  return shade(`<svg viewBox="0 0 205 162" aria-hidden="true">
    <ellipse cx="112" cy="155" rx="84" ry="7" fill="url(#golge)"/>
    ${leg(88, '#5b3554', '#3a1c36')}${leg(148, '#5b3554', '#3a1c36')}${leg(104, INK, '#2c1429')}${leg(164, INK, '#2c1429')}
    <g class="tail" fill="${wool}"><circle cx="194" cy="82" r="10"/><circle cx="201" cy="77" r="7"/><circle cx="200" cy="87" r="6"/></g>
    <g class="breath"><g fill="${wool}">${body}<ellipse cx="114" cy="84" rx="62" ry="44"/></g>
    <g fill="#fff" opacity="${tone.id === 'yun1' ? .9 : .4}">${puffs}</g>
    <g fill="none" stroke="${tone.curl}" stroke-width="3" stroke-linecap="round" opacity=".85">${curl}</g>
    ${pins}</g>
    <g class="head">
      <path d="M24 66Q0 54-3 74q3 15 27 6z" fill="#6b4263"/><path d="M17 70Q6 65 4 74q4 6 14 2z" fill="#ff9cc0" opacity=".6"/><path d="M74 66q24-12 27 8-3 15-27 6z" fill="#6b4263"/><path d="M81 70q11-5 13 4-4 6-14 2z" fill="#ff9cc0" opacity=".6"/>
      <path d="M20 72Q20 42 49 42t29 30q0 39-29 39T20 72z" fill="url(#yuz)"/>
      <g fill="${wool}"><circle cx="31" cy="51" r="10"/><circle cx="41" cy="43" r="12"/><circle cx="55" cy="41" r="13"/><circle cx="68" cy="49" r="10"/><circle cx="48" cy="50" r="9"/></g>
      <g fill="#fff" opacity=".6"><ellipse cx="39" cy="37" rx="6" ry="3"/><ellipse cx="54" cy="34" rx="7" ry="3"/></g>
      ${eyes}
      <circle cx="27" cy="92" r="7" fill="url(#allik)"/><circle cx="71" cy="92" r="7" fill="url(#allik)"/>
      <path d="M44.5 89q4.5-2.5 9 0 0 6-4.5 6t-4.5-6z" fill="#ffb7cd"/><ellipse cx="47.5" cy="90" rx="1.5" ry=".8" fill="#fff"/><path d="M42 98q3.5 4 7 0 3.5 4 7 0" fill="none" stroke="#ffb7cd" stroke-width="2.4" stroke-linecap="round"/>
      ${wear}
    </g></svg>`);
}

/* ---------- Güneş ve ay ---------- */
export const sun = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="118" fill="url(#gunhale)"/><g class="rays">${Array.from({ length: 12 }, (_, i) => `<path d="M54 17q6-${i % 2 ? 11 : 17} 12 0-6 5-12 0z" fill="${i % 2 ? '#ffe48a' : '#ffc93f'}" stroke="${i % 2 ? '#ffe48a' : '#ffc93f'}" stroke-width="3" stroke-linejoin="round" transform="rotate(${i * 30} 60 60)"/>`).join('')}</g><circle cx="60" cy="60" r="36" fill="url(#gunyuz)"/><ellipse cx="47" cy="40" rx="13" ry="7" fill="#fff" opacity=".55" transform="rotate(-28 47 40)"/><path d="M45 58q4-6 8 0M67 58q4-6 8 0M52 68q8 9 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="67" r="5" fill="#ff8d7a" opacity=".75"/><circle cx="77" cy="67" r="5" fill="#ff8d7a" opacity=".75"/></svg>`;
export const moon = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="58" cy="62" r="112" fill="url(#ayhale)"/><path d="M74 18a44 44 0 1 0 28 62A38 38 0 0 1 74 18z" fill="url(#ayyuz)"/><g fill="#e9cf86" opacity=".55"><circle cx="30" cy="50" r="5"/><circle cx="66" cy="92" r="6"/><circle cx="47" cy="37" r="3.5"/><circle cx="82" cy="88" r="3"/></g><path d="M36 66q4 5 9 0M54 76q4 5 9 0M42 80q5 4 8 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="33" cy="74" r="4" fill="#ff9c8a" opacity=".7"/><circle cx="62" cy="85" r="4" fill="#ff9c8a" opacity=".7"/></svg>`;

/* ---------- Doğum günü ---------- */
export const bunting = `<svg viewBox="0 0 1440 90" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => {
  const x = i * 60 + 30;
  const y = 10 + Math.sin(((x % 480) / 480) * Math.PI) * 34;
  return `<path d="M${x - 21} ${y}h42l-21 36z" fill="${['#ff8fb3', '#ffd24d', '#7cc9f2', '#b99af2', '#8fd488'][i % 5]}"/>`;
}).join('')}<path d="M0 8Q240 80 480 8Q720 80 960 8Q1200 80 1440 8" fill="none" stroke="#fff" stroke-width="5"/></svg>`;

export const balloon = (c) => shade(`<svg viewBox="0 0 60 130" aria-hidden="true"><path d="M30 70q-10 20 0 32t-2 28" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M30 2q27 0 27 30 0 26-27 38Q3 58 3 32 3 2 30 2z" fill="${c}"/><path d="M24 74l6-6 6 6z" fill="${c}"/><path d="M13 28q1-13 11-17" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/></svg>`);

export function cake(out, letters = 'GÜZİN') {
  const cols = ['#ff8fb3', '#ffc93a', '#63bdf0', '#8fd488', '#b48cf5'];
  const drip = (x0, x1, y, c) => { let d = `M${x0} ${y}`; for (let x = x0, i = 0; x < x1; x += 34, i++) d += `v14q17 20 34 0v-14`; return `<path d="${d}z" fill="${c}"/>`; };
  const candles = [...letters].map((l, i) => {
    const x = 132 + i * 49;
    const lit = !out.has(i);
    return `<g data-act="candle" data-n="${i}" class="hit" role="button" tabindex="0" aria-label="${i + 1}. mum, ${lit ? 'yanıyor' : 'söndü'}"><rect x="${x - 23}" y="0" width="46" height="112" fill="transparent"/><rect x="${x - 15}" y="48" width="30" height="66" rx="9" fill="${cols[i]}"/><text x="${x}" y="91" text-anchor="middle" class="cl">${l}</text><path d="M${x} 48v-9" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${lit ? `<g class="flame" style="transform-origin:${x}px 40px;animation-delay:${-i * .23}s"><path d="M${x} 4q15 18 11 28-3 9-11 9t-11-9q-4-10 11-28z" fill="#ffb23e"/><path d="M${x} 20q7 9 5 14-2 5-5 5t-5-5q-2-5 5-14z" fill="#fff3b0"/></g>` : `<path class="smoke" d="M${x} 32q-7-8 0-15t0-14" fill="none" stroke="#a58fa8" stroke-width="4" stroke-linecap="round"/>`}</g>`;
  }).join('');
  return shade(`<svg viewBox="0 0 460 330" class="cake"><ellipse cx="230" cy="312" rx="218" ry="14" fill="#fff"/><path d="M190 312h80l18 16H172z" fill="#fff"/>
    ${candles}<rect x="92" y="108" width="276" height="100" rx="22" fill="#ffd9e8"/>${drip(94, 366, 116, '#ff9cc0')}<rect x="92" y="106" width="276" height="22" rx="11" fill="#ff9cc0"/>
    <rect x="44" y="202" width="374" height="108" rx="24" fill="#fff3cf"/>${drip(44, 418, 210, '#c4a2f7')}<rect x="44" y="200" width="374" height="22" rx="11" fill="#c4a2f7"/>
    ${[84, 157, 230, 303, 376].map((x, i) => `<svg x="${x - 19}" y="262" width="38" height="38" viewBox="0 0 40 40">${FLOWERS[['mutlu', 'harika', 'sakin', 'mutlu', 'harika'][i]]}</svg>`).join('')}</svg>`);
}

/* ---------- Dilek ağacı ---------- */
export const WISH_SPOTS = [[150, 212], [226, 170], [300, 218], [378, 160], [456, 214], [530, 172], [600, 220], [190, 118], [264, 84], [340, 108], [416, 76], [492, 112], [560, 104], [112, 160], [640, 158], [300, 150], [452, 146], [376, 226]];

export function wishTree(wishes, colors, m) {
  const base = ['#d8e7fa', '#ffbdd2', '#ffc9de', '#ffd0e6', '#93d58a', '#84cf7c', '#76c67a', '#a7cd68', '#e8c565', '#f0a05e', '#d9a08f', '#a9d3c4'][m];
  const blobs = [[375, 95, 88], [260, 110, 78], [490, 110, 80], [160, 160, 68], [595, 158, 70], [310, 175, 76], [440, 175, 78], [210, 205, 52], [545, 205, 54]];
  const rib = wishes.slice(0, WISH_SPOTS.length).map((w, i) => {
    const [x, y] = WISH_SPOTS[i];
    const c = colors[w.color][1];
    const body = w.done
      ? `<svg x="${x - 24}" y="${y - 24}" width="48" height="48" viewBox="0 0 40 40">${FLOWERS.harika}</svg>`
      : `<g class="ribbon" style="animation-delay:${-i * .7}s;transform-origin:${x}px ${y}px"><path d="M${x - 2} ${y}q-12 26-7 58l7-7 8 6q-1-30-3-57z" fill="${c}"/><path d="M${x} ${y}q14 22 13 46l-6-5-7 7q1-26-4-48z" fill="${c}" opacity=".8"/><circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="#fff" stroke-width="3"/></g>`;
    return `<g data-act="wish-edit" data-id="${w.id}" class="hit"><rect x="${x - 24}" y="${y - 20}" width="48" height="82" fill="transparent"/>${body}</g>`;
  }).join('');
  const hi = mix(base, '#ffffff', .5), lo = mix(base, '#3b5a7a', .22);
  const bits = Array.from({ length: 46 }, (_, i) => { const b = blobs[i % 9], t = i * 2.4, r = b[2] * (.3 + (i % 5) * .13); return [b[0] + Math.cos(t) * r, b[1] + Math.sin(t) * r * .9, i]; });
  return shade(`<svg viewBox="70 0 610 440" aria-hidden="true">
    <ellipse cx="375" cy="420" rx="250" ry="20" fill="url(#golge)"/>
    <path d="M330 424q26-50 16-124-30-40-92-68M420 424q-26-50-14-124 26-44 96-74M376 420V170" fill="none" stroke="#a87460" stroke-width="26" stroke-linecap="round"/>
    <path d="M322 426q38-60 20-134 34-46 68 0-20 74 22 134-20-12-34-4-20-10-34 2-22-10-42 2z" fill="#a87460"/>
    <path d="M364 404q8-44 2-90M388 398q-8-34-4-74M350 412q14-30 12-60M404 410q-8-20-8-44" stroke="#8d5c4b" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M362 352q14-16 28 0 0 18-14 18t-14-18z" fill="#6d4236"/><circle cx="371" cy="358" r="2" fill="#fff"/><circle cx="382" cy="358" r="2" fill="#fff"/>
    <g fill="${lo}">${blobs.map(([x, y, r]) => `<circle cx="${x + 3}" cy="${y + 13}" r="${r}"/>`).join('')}</g>
    <g>${blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${base}"/>`).join('')}</g>
    <g fill="${hi}" opacity=".34">${blobs.slice(0, 7).map(([x, y, r]) => `<ellipse cx="${x - r * .25}" cy="${y - r * .5}" rx="${r * .48}" ry="${r * .24}" transform="rotate(-14 ${x} ${y})"/>`).join('')}</g>
    <g>${bits.map(([x, y, i]) => (m > 0 && m < 5 ? `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${.8 + (i % 3) * .2})" fill="#fff" opacity=".9">${[0, 72, 144, 216, 288].map((r) => `<circle cy="-4.5" r="3.4" transform="rotate(${r})"/>`).join('')}<circle r="2" fill="#ffc93f"/></g>` : `<path d="M${x.toFixed(0)} ${y.toFixed(0)}q7-9 15-3-5 9-15 3z" fill="${i % 2 ? hi : lo}" opacity=".75"/>`)).join('')}</g>
    <g>${Array.from({ length: 9 }, (_, i) => `<path d="M${226 + i * 36} 428q-6-14-10-18 10 4 13 14 0-14 5-22 3 12 1 24z" fill="#79c877"/>`).join('')}</g>
    ${rib}</svg>`);
}
