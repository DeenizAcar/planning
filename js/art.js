// Bütün çizimler: çiçekler, Pamuk, manzara, dilek ağacı, ikonlar.
const INK = '#4a2545';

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

const ICONS = {
  gun: '<circle cx="12" cy="12" r="5" fill="#ffd24d"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
  hafta: '<path d="M2 5q10 4 20 0"/><path d="M8 7.2l-3.5 2.4 1.6 2.8 1.4-.7V19h9v-7.300l1.4.7 1.6-2.800L16 7.200q-4 2.6-8 0z" fill="#7cc9f2"/>',
  ay: '<rect x="3.5" y="5" width="17" height="15.5" rx="4" fill="#fff"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 18.200q-3.6-2.2-2.6-4.1 1.3-1.5 2.6.3 1.3-1.8 2.6-.3 1 1.9-2.6 4.100z" fill="#ff9cc0" stroke-width="1.2"/>',
  orgu: '<circle cx="11" cy="12" r="7.5" fill="#c4a2f7"/><path d="M5 8.500q6 1 9.5 9.800M8.5 5.300q5.5 3 7.5 11M4 14q4 .5 6.5 5M16.5 17q3 3.5 5 1.5"/>',
  dilek: '<path d="M12 21v-9M12 15l-4-3M12 13.500l4-3" /><path d="M12 3q-7.5 0-7.5 5 0 4 4 4h7q4 0 4-4 0-5-7.5-5z" fill="#8fd488"/><path d="M8.5 10.500v5l1-1 1 1v-5" fill="#ff9cc0"/>',
  bahce: '<path d="M12 21v-9M12 19q-5 .5-5.5-4 5-.5 5.5 4zM12 19q5 .5 5.5-4-5-.5-5.5 4z" fill="#8fd488"/><circle cx="12" cy="4.5" r="2.5" fill="#ff9cc0"/><circle cx="8.9" cy="6.8" r="2.5" fill="#ff9cc0"/><circle cx="15.1" cy="6.8" r="2.5" fill="#ff9cc0"/><circle cx="10" cy="10.3" r="2.5" fill="#ff9cc0"/><circle cx="14" cy="10.3" r="2.5" fill="#ff9cc0"/><circle cx="12" cy="7.6" r="2" fill="#ffd24d" stroke="none"/>',
  sol: '<path d="M14.5 5.500L8 12l6.5 6.5" stroke-width="3"/>',
  sag: '<path d="M9.5 5.500L16 12l-6.5 6.5" stroke-width="3"/>',
  arti: '<path d="M12 5v14M5 12h14" stroke-width="3"/>',
  kalem: '<path d="M5 19l1-4.500L16 4.500l3.5 3.500L9.5 18z" fill="#ffd24d"/><path d="M14 6.500l3.5 3.5"/>',
  sil: '<path d="M6.5 6.500l11 11M17.5 6.500l-11 11" stroke-width="2.6"/>',
  tik: '<path d="M5.5 12.500l4.5 4.5 8.5-9.5" stroke-width="3.4"/>',
  pasta: '<path d="M12 3.500v4" stroke-width="2.4"/><path d="M4 19v-6q0-3 3-3h10q3 0 3 3v6z" fill="#ff9cc0"/><path d="M4 13.500q2 2.5 4 0 2 2.5 4 0 2 2.5 4 0 2 2.5 4 0V12q0-2-3-2H7q-3 0-3 2z" fill="#fff"/><path d="M2.5 19.500h19"/>',
  bag: '<rect x="2.5" y="4" width="13" height="10" rx="2.5" fill="#7cc9f2"/><path d="M6 18h6"/><rect x="14" y="9" width="7.5" height="12" rx="2.2" fill="#ff9cc0"/>',
  sandik: '<rect x="3" y="10" width="18" height="10" rx="2.5" fill="#ffae70"/><path d="M3 11V9q0-4.5 4.5-4.500h9Q21 4.5 21 9v2z" fill="#ffd24d"/><path d="M10.2 10h3.600v3.600h-3.600z" fill="#fff"/>',
  damla: '<path d="M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12z" class="d"/><path d="M9 15.500q.4 2.3 2.4 2.8" stroke="#fff"/>',
};

export function sprite(kinds = FLOWERS, extraIcons = {}, extra = '') {
  const icons = { ...ICONS, ...extraIcons };
  let s = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
  for (const k in kinds) s += `<symbol id="fl-${k}" viewBox="0 0 40 40">${kinds[k]}</symbol>`;
  for (const k in icons) s += `<symbol id="ic-${k}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</g></symbol>`;
  // Bir ilmek: örgüdeki "V"
  s += '<symbol id="ilmek" viewBox="0 0 30 34"><path d="M15 32Q4 25 1.5 9 1.5 2 7 2q5 0 6.5 7Q15 17 15 32z"/><path d="M15 32q11-7 13.5-23Q28.5 2 23 2q-5 0-6.5 7Q15 17 15 32z"/><path d="M6.5 8q1 8 5 14M23.5 8q-1 8-5 14" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></symbol>';
  return `${s}${extra}</defs></svg>`;
}

export const flower = (k, cls = '') => `<svg class="fl ${cls}" aria-hidden="true"><use href="#fl-${k}"/></svg>`;
export const icon = (k, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#ic-${k}"/></svg>`;

/* ---------- Pamuk ---------- */
const WOOL = [[64, 66, 26], [92, 50, 27], [124, 46, 28], [156, 56, 26], [172, 82, 26], [160, 108, 25], [130, 120, 26], [98, 120, 26], [68, 110, 25], [54, 88, 24]];
const PINS = [[128, 40], [160, 62], [100, 58], [138, 82], [172, 92], [118, 108], [150, 114]];

const BEYAZ = { wool: '#fff', shade: '#e9e2f3', curl: '#e2d8ee', kit: ['#ff7f9f', '#ff9cc0'] };
// Miço aynı koyunun mavisidir: yünü, atkısı ve takılanlar dışarıdan gelir (koy-art.js)
export function pamuk({ flowers = 0, season = 'kis', sleep = false } = {}, tone = BEYAZ, pinArt = null) {
  const wool = WOOL.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const shade = WOOL.slice(5, 9).map(([x, y, r]) => `<circle cx="${x}" cy="${y + 3}" r="${r}"/>`).join('');
  const curl = [[112, 72], [146, 92], [96, 98], [140, 58], [122, 92], [164, 78]].map(([x, y]) => `<path d="M${x - 6} ${y}q6-8 12 0"/>`).join('');
  const kinds = ['mutlu', 'harika', 'sakin', 'uzgun'];
  const pins = PINS.slice(0, flowers).map(([x, y], i) => {
    const k = kinds[i % 4];
    return `<svg x="${x - 13}" y="${y - 13}" width="26" height="26" viewBox="0 0 40 40" class="pin">${pinArt ? pinArt[k] : FLOWERS[k].replace(/<path[^>]*>|<circle[^>]*fill="#4a2545"\/>/g, '')}</svg>`;
  }).join('');
  const leg = (x, c) => `<path d="M${x} 126v26" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`;
  const wear = {
    kis: `<path d="M25 53q20-32 53-10l-3 9Q50 38 28 60z" fill="${tone.kit[0]}"/><path d="M29 47Q35 13 60 20q18 5 17 22-24-14-48 5z" fill="${tone.kit[1]}"/><circle cx="59" cy="16" r="9" fill="#fff"/><path d="M34 116q24 16 46-1l4 11q-27 18-53 1z" fill="${tone.kit[0]}"/><path d="M70 122l16-3 5 30-15 3z" fill="${tone.kit[1]}"/><path d="M73 133l15-3M75 142l14-3" stroke="#fff" stroke-width="3"/>`,
    bahar: [[30, 50], [43, 40], [58, 38], [72, 44]].map(([x, y], i) => `<svg x="${x - 10}" y="${y - 10}" width="20" height="20" viewBox="0 0 40 40">${petals(5, 7, 8, 9.5, ['#ff9cc0', '#ffd24d', '#c4a2f7', '#ff9cc0'][i])}<circle cx="20" cy="20" r="6" fill="#fff6c9"/></svg>`).join(''),
    yaz: '<path d="M10 50q40-26 78-4 5 7-4 8Q48 40 17 60q-9-1-7-10z" fill="#ffdc7a"/><path d="M27 46q4-26 25-25 20 1 22 20-24-9-47 5z" fill="#ffe7a0"/><path d="M27 46q23-14 47-5l-1-8q-22-8-45 5z" fill="#ff8a7a"/>',
    parti: '<path d="M29 42L55-14l19 52q-22 14-45 4z" fill="#ffd24d"/><path d="M36 27l31-8M43 12l18-5M31 38l40-9" stroke="#ff7fa6" stroke-width="5" stroke-linecap="round"/><circle cx="55" cy="-14" r="9" fill="#7cc9f2"/><path d="M36 116q22 14 42-1" fill="none" stroke="#b48cf5" stroke-width="8" stroke-linecap="round"/><path d="M57 122l-15-9v19zM57 122l15-9v19z" fill="#b48cf5"/><circle cx="57" cy="122" r="5" fill="#ffd24d"/>',
    guz: '<path d="M50 40q-10-18 6-30 16 10 8 30-6 4-14 0z" fill="#f28a45"/><path d="M57 42V18M57 30l6-6M57 34l-6-6" stroke="#b85a22" stroke-width="2.2" stroke-linecap="round" fill="none"/>',
  }[season];
  const eyes = sleep
    ? `<path d="M31 80q5 5 10 0M57 80q5 5 10 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
    : `<g class="eyes"><circle cx="36" cy="78" r="6.5" fill="#fff"/><circle cx="62" cy="78" r="6.5" fill="#fff"/><circle cx="36" cy="79" r="4.4" fill="#2c1429"/><circle cx="62" cy="79" r="4.4" fill="#2c1429"/><circle cx="37.8" cy="77" r="1.6" fill="#fff"/><circle cx="63.8" cy="77" r="1.6" fill="#fff"/></g>`;
  return `<svg viewBox="0 0 205 162" aria-hidden="true">
    <ellipse cx="112" cy="156" rx="76" ry="6" fill="#4a2545" opacity=".13"/>
    ${leg(88, '#5b3554')}${leg(146, '#5b3554')}${leg(104, INK)}${leg(162, INK)}
    <g class="tail"><circle cx="193" cy="84" r="11" fill="${tone.wool}"/></g>
    <g fill="${tone.shade}">${shade}</g><g fill="${tone.wool}">${wool}<ellipse cx="114" cy="84" rx="58" ry="42"/></g>
    <g fill="none" stroke="${tone.curl}" stroke-width="3.5" stroke-linecap="round">${curl}</g>
    ${pins}
    <g class="head">
      <path d="M22 66Q2 58 1 74q3 13 22 6z" fill="#6b4263"/><path d="M76 66q20-8 21 8-3 13-22 6z" fill="#6b4263"/>
      <path d="M20 72Q20 42 49 42t29 30q0 38-29 38T20 72z" fill="${INK}"/>
      <g fill="${tone.wool}"><circle cx="35" cy="48" r="12"/><circle cx="50" cy="42" r="14"/><circle cx="66" cy="49" r="11"/></g>
      ${eyes}
      <circle cx="28" cy="91" r="5.5" fill="#ff8fb3" opacity=".85"/><circle cx="70" cy="91" r="5.5" fill="#ff8fb3" opacity=".85"/>
      <path d="M45.5 89.500h7q0 4.5-3.5 4.500t-3.5-4.500z" fill="#ffb7cd"/><path d="M42 97q3.5 4 7 0 3.5 4 7 0" fill="none" stroke="#ffb7cd" stroke-width="2.4" stroke-linecap="round"/>
      ${wear}
    </g></svg>`;
}

/* ---------- Manzara ---------- */
const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-34" stroke="#9a6a55" stroke-width="8" stroke-linecap="round"/><circle cx="-14" cy="-42" r="18" fill="${c}"/><circle cx="14" cy="-44" r="19" fill="${c}"/><circle cx="0" cy="-62" r="20" fill="${c}"/><path d="M-8-62q5-7 11 0M6-44q5-6 10 0" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/></g>`;

export function hillsBack(m) {
  const leaf = ['#f4f9ff', '#ff9fbe', '#ffc4da', '#ffb3d3', '#6fbf72', '#5bb866', '#4fae6a', '#8db84e', '#e0a33f', '#e8743a', '#b8614e', '#f4f9ff'][m];
  const snow = m === 0 || m === 11;
  const roof = snow ? '#ffffff' : '#ff8f8f';
  return `<svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 130Q220 10 470 96T930 70q270-90 510 60v130H0z" fill="var(--h1)"/>
    ${tree(1090, 58, .75, leaf)}${tree(1145, 62, 1, leaf)}${tree(600, 100, .8, leaf)}${tree(300, 72, .9, leaf)}${tree(815, 92, .7, leaf)}
    <g transform="translate(985 22)"><path d="M52-6q8-10 2-18t4-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><rect x="44" y="-6" width="13" height="24" fill="#d98a7a"/><rect x="0" y="22" width="70" height="44" rx="5" fill="#fff6e0"/><path d="M-9 26L35-9l44 35q-4 6-10 4H1q-7 1-10-4z" fill="${roof}"/><rect x="28" y="38" width="17" height="28" rx="8" fill="#b97b9e"/><rect x="8" y="34" width="13" height="13" rx="3" fill="#ffd24d"/><rect x="51" y="34" width="13" height="13" rx="3" fill="#ffd24d"/></g>
    <path d="M0 190Q300 90 640 160t800-26v126H0z" fill="var(--h2)"/>
    ${tree(130, 158, 1.1, leaf)}${tree(1330, 144, 1.2, leaf)}
  </svg>`;
}

export const hillsFront = () => `<svg viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62Q260-14 620 34t820-14v150H0z" fill="var(--ground)"/></svg>`;

export const sun = `<svg viewBox="0 0 120 120" aria-hidden="true"><g class="rays" stroke="#ffd24d" stroke-width="8" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M60 ${i % 2 ? 9 : 5}v9" transform="rotate(${i * 30} 60 60)"/>`).join('')}</g><circle cx="60" cy="60" r="36" fill="#ffdc66"/><path d="M45 58q4-6 8 0M67 58q4-6 8 0M52 68q8 9 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="67" r="4.5" fill="#ff9c8a"/><circle cx="77" cy="67" r="4.5" fill="#ff9c8a"/></svg>`;
export const moon = `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M74 18a44 44 0 1 0 28 62A38 38 0 0 1 74 18z" fill="#fff0b0"/><path d="M36 66q4 5 9 0M54 76q4 5 9 0M42 80q5 4 8 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`;
export const cloud = `<svg viewBox="0 0 160 80" aria-hidden="true"><g fill="#fff"><circle cx="45" cy="50" r="24"/><circle cx="78" cy="36" r="30"/><circle cx="114" cy="50" r="23"/><rect x="34" y="46" width="92" height="28" rx="14"/></g></svg>`;

/* ---------- Doğum günü ---------- */
export const bunting = `<svg viewBox="0 0 1440 90" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => {
  const x = i * 60 + 30;
  const y = 10 + Math.sin(((x % 480) / 480) * Math.PI) * 34;
  return `<path d="M${x - 21} ${y}h42l-21 36z" fill="${['#ff8fb3', '#ffd24d', '#7cc9f2', '#b99af2', '#8fd488'][i % 5]}"/>`;
}).join('')}<path d="M0 8Q240 80 480 8Q720 80 960 8Q1200 80 1440 8" fill="none" stroke="#fff" stroke-width="5"/></svg>`;

export const balloon = (c) => `<svg viewBox="0 0 60 130" aria-hidden="true"><path d="M30 70q-10 20 0 32t-2 28" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M30 2q27 0 27 30 0 26-27 38Q3 58 3 32 3 2 30 2z" fill="${c}"/><path d="M24 74l6-6 6 6z" fill="${c}"/><path d="M13 28q1-13 11-17" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/></svg>`;

export function cake(out, letters = 'GÜZİN') {
  const cols = ['#ff8fb3', '#ffc93a', '#63bdf0', '#8fd488', '#b48cf5'];
  const drip = (x0, x1, y, c) => { let d = `M${x0} ${y}`; for (let x = x0, i = 0; x < x1; x += 34, i++) d += `v14q17 20 34 0v-14`; return `<path d="${d}z" fill="${c}"/>`; };
  const candles = [...letters].map((l, i) => {
    const x = 132 + i * 49;
    const lit = !out.has(i);
    return `<g data-act="candle" data-n="${i}" class="hit" role="button" tabindex="0" aria-label="${i + 1}. mum, ${lit ? 'yanıyor' : 'söndü'}"><rect x="${x - 23}" y="0" width="46" height="112" fill="transparent"/><rect x="${x - 15}" y="48" width="30" height="66" rx="9" fill="${cols[i]}"/><text x="${x}" y="91" text-anchor="middle" class="cl">${l}</text><path d="M${x} 48v-9" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${lit ? `<g class="flame" style="transform-origin:${x}px 40px;animation-delay:${-i * .23}s"><path d="M${x} 4q15 18 11 28-3 9-11 9t-11-9q-4-10 11-28z" fill="#ffb23e"/><path d="M${x} 20q7 9 5 14-2 5-5 5t-5-5q-2-5 5-14z" fill="#fff3b0"/></g>` : `<path class="smoke" d="M${x} 32q-7-8 0-15t0-14" fill="none" stroke="#a58fa8" stroke-width="4" stroke-linecap="round"/>`}</g>`;
  }).join('');
  return `<svg viewBox="0 0 460 330" class="cake"><ellipse cx="230" cy="312" rx="218" ry="14" fill="#fff"/><path d="M190 312h80l18 16H172z" fill="#fff"/>
    ${candles}<rect x="92" y="108" width="276" height="100" rx="22" fill="#ffd9e8"/>${drip(94, 366, 116, '#ff9cc0')}<rect x="92" y="106" width="276" height="22" rx="11" fill="#ff9cc0"/>
    <rect x="44" y="202" width="374" height="108" rx="24" fill="#fff3cf"/>${drip(44, 418, 210, '#c4a2f7')}<rect x="44" y="200" width="374" height="22" rx="11" fill="#c4a2f7"/>
    ${[84, 157, 230, 303, 376].map((x, i) => `<svg x="${x - 19}" y="262" width="38" height="38" viewBox="0 0 40 40">${FLOWERS[['mutlu', 'harika', 'sakin', 'mutlu', 'harika'][i]]}</svg>`).join('')}</svg>`;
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
  return `<svg viewBox="70 0 610 440" aria-hidden="true">
    <ellipse cx="375" cy="424" rx="190" ry="13" fill="${INK}" opacity=".1"/>
    <path d="M330 424q26-50 16-124-30-40-92-68M420 424q-26-50-14-124 26-44 96-74M376 420V170" fill="none" stroke="#a87460" stroke-width="26" stroke-linecap="round"/>
    <path d="M334 424q28-60 8-132 34-46 68 0-18 72 12 132-44-14-88 0z" fill="#a87460"/>
    <path d="M364 400q8-40 2-80M388 392q-8-30-4-66" stroke="#8d5c4b" stroke-width="4" stroke-linecap="round" fill="none"/>
    <g fill="${base}">${blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round">${blobs.slice(0, 7).map(([x, y]) => `<path d="M${x - 16} ${y - 26}q12-14 26-2"/>`).join('')}</g>
    ${rib}</svg>`;
}
