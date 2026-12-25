// Canlı manzara: her tepe bir eğri fonksiyonudur; ağaç, ev, fener o eğrinin üstüne oturur, böylece her ekranda yerine denk gelir.
import { ME } from './kim.js';
import { mix } from './isik.js';

const sea = ME === 'deniz';
const INK = '#4a2545';
const f1 = (n) => n.toFixed(1);

function hill(fn, id, top, bottom, cls = '') {
  const pts = Array.from({ length: 55 }, (_, i) => { const x = -4 + i * 2; return `${x} ${f1(100 - fn(x))}`; });
  return `<svg class="hill ${cls}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><path d="M-4 101L${pts.join('L')}L104 101z" fill="url(#${id})"/></svg>`;
}
// w birimi sahnenin ölçeğidir (--u); sink: toprağa ne kadar gömülsün
const put = (x, y, w, svg, cls = '', style = '') => `<div class="ob ${cls}" style="left:${x}%;bottom:${f1(y)}%;--w:${w};${style}">${svg}</div>`;
const on = (fn, x, w, svg, cls = '', sink = 2, style = '') => put(x, fn(x) - sink, w, svg, cls, style);
const layer = (name, depth, html) => `<div class="lay l-${name}" style="--d:${depth}">${html}</div>`;

/* ---------- Nesneler ---------- */
const LEAF = ['#f4f9ff', '#ffa9c6', '#ffbdd6', '#ffaed0', '#74c878', '#5cba69', '#4fb070', '#90bd50', '#e8ab42', '#ec7c3c', '#b9624f', '#f4f9ff'];
function tree(m, T, kind = 0) {
  const c = T(LEAF[m]), hi = T(mix(LEAF[m], '#ffffff', .45)), lo = T(mix(LEAF[m], m === 0 || m === 11 ? '#8fa9dc' : '#2f5a6a', .28)), bark = T('#9a6a55'), bark2 = T('#7d5045');
  if (kind) { // çam
    const tier = (y, w) => `<path d="M50 ${y}Q${50 - w * .4} ${y + 22} ${50 - w} ${y + 34}q${w * .5} 9 ${w} 5 ${w * .5} 4 ${w}-5Q${50 + w * .4} ${y + 22} 50 ${y}z" fill="${T('#4d9a7f')}"/><path d="M50 ${y}Q${50 - w * .4} ${y + 22} ${50 - w} ${y + 34}q${w * .3} 4 ${w * .5} 5Q${50 - w * .1} ${y + 20} 50 ${y}z" fill="${T('#6fbb98')}"/>${m === 0 || m === 11 || m === 1 ? `<path d="M50 ${y}Q${50 - w * .3} ${y + 14} ${50 - w * .55} ${y + 21}q${w * .25} 5 ${w * .5} 0 ${w * .3} 5 ${w * .55} 0Q${50 + w * .25} ${y + 12} 50 ${y}z" fill="${T('#ffffff')}"/>` : ''}`;
    return `<svg viewBox="0 0 100 140"><rect x="44" y="112" width="12" height="28" rx="4" fill="${bark2}"/>${tier(68, 38)}${tier(40, 31)}${tier(10, 23)}</svg>`;
  }
  const puffs = [[30, 62, 22], [72, 62, 22], [50, 70, 24], [22, 46, 18], [80, 44, 18], [50, 34, 26], [36, 40, 20], [66, 40, 20]];
  const extra = m > 0 && m < 4 ? [[28, 50], [44, 30], [62, 58], [76, 44], [50, 66], [38, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${T('#fff')}"/>`).join('') : m === 8 || m === 7 ? [[30, 58], [58, 40], [72, 62], [46, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${T('#ef5d5d')}"/>`).join('') : '';
  return `<svg viewBox="0 0 100 140"><path d="M44 140q4-30 0-62h12q-3 32 1 62z" fill="${bark}"/><path d="M52 140q1-30 0-60h4q-3 32 1 60z" fill="${bark2}"/><g class="sway"><g fill="${lo}">${puffs.map(([x, y, r]) => `<circle cx="${x + 1}" cy="${y + 5}" r="${r}"/>`).join('')}</g><g fill="${c}">${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="${hi}" opacity=".75">${puffs.slice(3).map(([x, y, r]) => `<ellipse cx="${x - r * .25}" cy="${y - r * .4}" rx="${r * .55}" ry="${r * .34}"/>`).join('')}</g>${extra}</g></svg>`;
}
function house(T, snow, lit) {
  const win = lit ? '#ffe27a' : T('#bfe6ff');
  const w = (x, y) => `${lit ? `<circle cx="${x + 10}" cy="${y + 11}" r="26" fill="#ffd76a" opacity=".22"/>` : ''}<rect x="${x}" y="${y}" width="20" height="22" rx="9" fill="${win}" stroke="${T('#fff')}" stroke-width="3"/><path d="M${x + 10} ${y}v22M${x} ${y + 12}h20" stroke="${T('#fff')}" stroke-width="2"/><path d="M${x - 3} ${y + 25}h26" stroke="${T('#c98a5b')}" stroke-width="5" stroke-linecap="round"/><g>${[0, 8, 16].map((i) => `<circle cx="${x + 2 + i}" cy="${y + 21}" r="3.6" fill="${T(['#ff7fa6', '#ffd24d', '#ff9cc0'][i / 8])}"/>`).join('')}</g>`;
  const roof = snow ? '#ffffff' : '#f7808a', roof2 = snow ? '#cfdff5' : '#d95f74';
  return `<svg viewBox="0 0 150 150"><g fill="${T('#ffffff')}" class="smokes"><circle cx="112" cy="24" r="8"/><circle cx="112" cy="24" r="8"/><circle cx="112" cy="24" r="8"/></g><rect x="103" y="30" width="17" height="34" rx="3" fill="${T('#c97a6d')}"/><rect x="100" y="27" width="23" height="8" rx="4" fill="${T(snow ? '#ffffff' : '#e39a88')}"/><rect x="22" y="72" width="106" height="74" rx="8" fill="${T('#fff3dc')}"/><rect x="92" y="72" width="36" height="74" rx="8" fill="${T('#f2dcc0')}"/><path d="M8 82L70 22q5-5 10 0l62 60q5 8-6 9H14q-11-1-6-9z" fill="${T(roof)}"/><path d="M75 19q3 0 5 3l62 60q5 8-6 9H98q-8-40-23-72z" fill="${T(roof2)}" opacity=".6"/><g fill="none" stroke="${T(roof2)}" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M52 50q6 6 12 0 6 6 12 0M38 66q6 6 12 0 6 6 12 0 6 6 12 0"/></g><path d="M75 146V120q0-13 12-13t12 13v26z" fill="${T('#b56f96')}" transform="translate(-24 0)"/><circle cx="68" cy="128" r="2.5" fill="${T('#ffd24d')}"/>${w(30, 100)}${w(94, 100)}<circle cx="75" cy="58" r="8" fill="${win}" stroke="${T('#fff')}" stroke-width="3"/></svg>`;
}
const windmill = (T, lit) => `<svg viewBox="0 0 140 190"><path d="M50 186l9-96h26l9 96z" fill="${T('#fffaf0')}"/><path d="M74 90h11l9 96H76z" fill="${T('#e6d7d9')}"/><path d="M54 92q18-34 36 0z" fill="${T('#7cb8ee')}"/><rect x="62" y="158" width="18" height="28" rx="9" fill="${T('#b56f96')}"/><circle cx="71" cy="124" r="7" fill="${lit ? '#ffe27a' : T('#bfe6ff')}" stroke="${T('#e6d7d9')}" stroke-width="3"/><g class="blades">${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a} 72 84)"><path d="M72 84V24" stroke="${T('#a87460')}" stroke-width="4" stroke-linecap="round"/><path d="M74 72V26h17q2 0 2 3v36q0 7-6 7z" fill="${T(a % 180 ? '#ffc3d9' : '#ffffff')}"/><path d="M74 38h18M74 50h18M74 61h18M83 26v46" stroke="${T('#e39ab8')}" stroke-width="1.5"/></g>`).join('')}<circle cx="72" cy="84" r="7" fill="${T('#ffd24d')}"/></g></svg>`;
const fence = (T) => `<svg viewBox="0 0 160 44"><path d="M0 18h160M0 32h160" stroke="${T('#fff')}" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${6 + i * 20} 44V10l6-7 6 7v34z" fill="${T('#fff')}"/><path d="M${13 + i * 20} 44V5l5 5v34z" fill="${T('#e4dcef')}"/>`).join('')}</svg>`;
const lamb = (T, c = '#ffffff') => `<svg viewBox="0 0 60 44"><path d="M20 34v9M40 34v9" stroke="${T(INK)}" stroke-width="4" stroke-linecap="round"/><g fill="${T(c)}"><circle cx="20" cy="22" r="12"/><circle cx="32" cy="17" r="13"/><circle cx="44" cy="24" r="12"/><circle cx="32" cy="28" r="12"/></g><ellipse cx="11" cy="20" rx="8" ry="9" fill="${T(INK)}"/><circle cx="12" cy="11" r="5" fill="${T(c)}"/><circle cx="8.5" cy="19" r="1.5" fill="#fff"/></svg>`;
const snowman = (T) => `<svg viewBox="0 0 90 120"><ellipse cx="45" cy="114" rx="36" ry="6" fill="${INK}" opacity=".12"/><circle cx="45" cy="86" r="29" fill="url(#kartop)"/><circle cx="45" cy="44" r="21" fill="url(#kartop)"/><path d="M18 78Q6 70 2 56M8 66l-7 1M72 78q12-8 16-22M82 66l7 1" stroke="${T('#8d5c4b')}" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M26 56q19 12 38 0l2 8q-21 12-42 0z" fill="${sea ? '#4c94da' : '#ff7f9f'}"/><path d="M54 62l10-1 3 20-10 2z" fill="${sea ? '#4c94da' : '#ff7f9f'}"/><path d="M28 30h34l-3-20q-14-6-28 0z" fill="${INK}"/><rect x="20" y="27" width="50" height="6" rx="3" fill="${INK}"/><path d="M29 24h32" stroke="${sea ? '#7cc9f2' : '#ff9cc0'}" stroke-width="5"/><circle cx="38" cy="42" r="2.6" fill="${INK}"/><circle cx="53" cy="42" r="2.6" fill="${INK}"/><path d="M45 47l-15 5 15 2z" fill="#ff9a4d"/><circle cx="45" cy="80" r="2.6" fill="${INK}"/><circle cx="45" cy="92" r="2.6" fill="${INK}"/></svg>`;
const mushrooms = (T) => `<svg viewBox="0 0 100 90"><path d="M30 86q4-20 0-36h18q-4 16 0 36z" fill="${T('#fff3dc')}"/><path d="M6 54Q8 16 39 16t33 38q-33 10-66 0z" fill="${T('#ef6464')}"/><path d="M6 54q33 10 66 0l-1-7q-32 9-64 0z" fill="${T('#c9474f')}"/><g fill="${T('#fff')}"><circle cx="26" cy="34" r="6"/><circle cx="46" cy="28" r="5"/><circle cx="56" cy="43" r="6"/><circle cx="36" cy="47" r="4"/></g><path d="M72 86q3-12 0-22h12q-3 10 0 22z" fill="${T('#fff3dc')}"/><path d="M58 67q2-22 20-22t20 22q-20 6-40 0z" fill="${T('#f59a4c')}"/><circle cx="72" cy="56" r="3" fill="${T('#fff')}"/><circle cx="84" cy="58" r="3.5" fill="${T('#fff')}"/></svg>`;
const umbrella = (T) => `<svg viewBox="0 0 150 170"><path d="M80 24l-14 142" stroke="${T('#fff')}" stroke-width="6" stroke-linecap="round"/><path d="M12 66Q22 10 84 14t62 66q-14-10-26-2-14-14-30-5-14-13-30-6-16-10-26 1-10-6-22-2z" fill="${T('#ff8f7d')}"/><path d="M84 14q-28 20-24 53 16-7 30 6 16-9 30 5 0-44-36-64z" fill="${T('#fff')}"/><path d="M84 14q-4 28 6 59 16-9 30 5 0-44-36-64z" fill="${T('#ffd24d')}"/><circle cx="84" cy="13" r="5" fill="${T('#fff')}"/><path d="M84 154q26-10 52-2l6 12q-34 8-66 2z" fill="${T('#7cc9f2')}"/><path d="M96 152l-4 14M112 150l0 16M126 151l6 14" stroke="${T('#fff')}" stroke-width="4"/></svg>`;
const castle = (T) => { const c = T('#eec27c'), d = T('#d6a35d'); return `<svg viewBox="0 0 130 100"><path d="M4 98q8-14 20-14h82q14 0 20 14z" fill="${d}"/><path d="M20 90V46h9v7h8v-7h9v44zM84 90V46h9v7h8v-7h9v44zM46 90V34h9v8h8v-8h9v8h8v-8h5v56z" fill="${c}"/><path d="M74 42h6v-8h5v56H74zM101 53v-7h9v44h-9z" fill="${d}"/><path d="M58 90V74q0-8 7-8t7 8v16z" fill="${T('#9a6a45')}"/><path d="M65 34V8" stroke="${T('#8d5c4b')}" stroke-width="3" stroke-linecap="round"/><path d="M66 8q12 0 20 6-10 4-20 6z" fill="${T('#ff7f8f')}"/><circle cx="33" cy="66" r="4" fill="${d}"/><circle cx="97" cy="66" r="4" fill="${d}"/></svg>`; };
const lighthouse = (T, lit) => `<svg viewBox="0 0 170 220">${lit ? '<g class="beams"><path d="M85 44L-260-24V120z" fill="url(#huzme)"/><path d="M85 44L430-24V120z" fill="url(#huzme2)"/></g>' : ''}<path d="M6 214q14-38 50-34 18-22 44-6 40-10 62 40z" fill="${T('#8f84a8')}"/><path d="M96 170q44-6 66 44H104q8-24-8-44z" fill="${T('#6e6388')}"/><path d="M26 200q8-10 18-8M60 188q8-8 18-4" stroke="${T('#b9aecb')}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M62 180L70 60h30l8 120z" fill="${T('#fffdf8')}"/><path d="M88 60h12l8 120H92z" fill="${T('#dfd9ea')}"/><path d="M68.5 84h33l1.7 24H66.9zM65.2 132h39.6l1.6 24H63.6z" fill="${T('#ff7272')}"/><path d="M89 84h12.5l1.7 24H90zM91 132h13.8l1.6 24H92z" fill="${T('#d9525f')}"/><rect x="60" y="54" width="50" height="9" rx="4" fill="${T(INK)}"/><rect x="70" y="30" width="30" height="25" rx="4" fill="${lit ? '#fff0a0' : T('#cfeeff')}"/><path d="M80 30v25M90 30v25" stroke="${T(INK)}" stroke-width="2"/><path d="M64 32L85 10l21 22z" fill="${T('#ff7272')}" stroke="${T('#ff7272')}" stroke-width="4" stroke-linejoin="round"/><circle cx="85" cy="7" r="4" fill="${T('#ffd24d')}"/>${lit ? '<circle cx="85" cy="43" r="34" fill="url(#hale)"/>' : ''}<path d="M80 180v-14q0-6 5-6t5 6v14z" fill="${T(INK)}"/></svg>`;
const boat = (T) => `<svg viewBox="0 0 130 130"><path d="M62 98V8" stroke="${T('#a87460')}" stroke-width="5" stroke-linecap="round"/><path d="M68 14q46 34 44 76H68z" fill="${T('#fff')}"/><path d="M68 14q30 34 26 76H68z" fill="${T('#fff')}"/><path d="M68 56q24 6 41 14l3 20H68z" fill="${T('#ffb0b8')}"/><path d="M56 26Q24 56 22 90h34z" fill="${T('#ffd24d')}"/><path d="M62 8q14-2 20 6-10 4-20 2z" fill="${T('#ff7f8f')}"/><path d="M8 98h114q-6 26-24 28H34Q14 124 8 98z" fill="${T('#e8685f')}"/><path d="M8 98h114l-3 9H11z" fill="${T('#fff')}"/><circle cx="48" cy="115" r="4" fill="${T('#ffd9a8')}"/><circle cx="66" cy="115" r="4" fill="${T('#ffd9a8')}"/><circle cx="84" cy="115" r="4" fill="${T('#ffd9a8')}"/></svg>`;
const whale = (T) => `<svg viewBox="0 0 170 110"><g class="spout" stroke="${T('#e9f8ff')}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M60 34Q58 14 44 10M60 34q2-20 16-24M60 32V6"/></g><path d="M136 62q26 2 30-26-14-4-20 10-8-14-24-10 2 18 14 26z" fill="${T('#3f8fce')}"/><path d="M6 78Q8 36 60 36q44 0 82 34 0 34-70 34Q8 104 6 78z" fill="${T('#5fb0ea')}"/><path d="M8 86q40 18 96 2-10 16-44 16-42 0-52-18z" fill="${T('#dff3ff')}"/><circle cx="38" cy="72" r="4" fill="${T(INK)}"/><circle cx="39.5" cy="70.5" r="1.4" fill="#fff"/><path d="M24 80q6 5 12 1" stroke="${T(INK)}" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="50" cy="82" r="5" fill="${T('#ff9cc0')}" opacity=".7"/><path d="M70 88q14 20 30 14-4-16-16-18z" fill="${T('#3f8fce')}"/></svg>`;
const palm = (T) => `<svg viewBox="0 0 170 260"><path d="M92 258Q70 150 92 70l12 3q-16 86 10 185z" fill="${T('#b98459')}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${84 - (i > 4 ? 0 : 1) + Math.abs(i - 4) * 1.2} ${236 - i * 19}q9 6 20 1" stroke="${T('#93623f')}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}<g class="sway">${[[-1, 0, 1], [-1, 28, .9], [-1, -30, .85], [1, 0, 1], [1, 28, .9], [1, -34, .8]].map(([s, a, k], i) => `<path d="M0 0Q34-34 82-6 50-14 34-4 60 6 66 24 40 2 0 0z" transform="translate(98 70) scale(${s * k} ${k}) rotate(${a})" fill="${T(i % 2 ? '#3fa06f' : '#5dbd7e')}"/>`).join('')}</g><g fill="${T('#8d5c4b')}"><circle cx="92" cy="80" r="7"/><circle cx="106" cy="82" r="7"/></g></svg>`;

// Ön planda sallanan otlar ve çiçekler
const FL = ['#ff8fb3', '#ffd24d', '#ffffff', '#b99af2', '#ff9c7d', '#7cc9f2'];
function tuft(T, i, m) {
  const g = T(mix(['#bcd0ee', '#9ccf95', '#7ccb74', '#74c86b', '#68c25f', '#5cba58', '#5ab864', '#8cc45c', '#b9b850', '#c99a4c', '#a58e78', '#bcd0ee'][m], '#ffffff', .05)), g2 = T(mix(g, '#2f6a55', .3));
  const c = T(FL[i % 6]);
  const bloom = m > 0 && m < 10 && i % 3 !== 2 ? `<path d="M30 60Q${26 + (i % 5) * 2} 40 ${26 + (i % 4) * 3} 24" stroke="${g2}" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(${26 + (i % 4) * 3} 20)">${i % 2 ? `${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-7" r="5.5" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="${T('#fff3b0')}"/>` : `<path d="M-9 6Q-11-9-9-11l5 5 4-7 4 7 5-5q2 2 0 17-9 6-18 0z" fill="${c}"/>`}</g>` : '';
  return `<svg viewBox="0 0 60 62"><g class="sway"><path d="M12 60Q14 40 6 28 20 38 19 60zM22 60q-1-26-7-38 14 14 14 38zM33 60q1-22 9-34-2 14 0 34zM42 60q2-14 12-24-5 12-5 24z" fill="${g}"/><path d="M27 60q0-18 3-28 5 12 3 28z" fill="${g2}"/>${bloom}</g></svg>`;
}
const shell = (T, i) => (i % 3 === 0 ? `<svg viewBox="0 0 40 40"><path d="M20 4l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="${T('#ff9a6b')}" stroke="${T('#ff9a6b')}" stroke-width="5" stroke-linejoin="round"/><g fill="${T('#ffd0ae')}"><circle cx="20" cy="12" r="1.6"/><circle cx="20" cy="20" r="2"/><circle cx="13" cy="19" r="1.6"/><circle cx="27" cy="19" r="1.6"/></g></svg>` : i % 3 === 1 ? `<svg viewBox="0 0 40 40"><path d="M20 36Q4 27 4 16 6 5 20 5t16 11q0 11-16 20z" fill="${T('#ffd0de')}"/><path d="M20 35V8M20 35L11 10M20 35l9-25M20 35L6 19M20 35l14-16" stroke="${T('#f59ab6')}" stroke-width="2" stroke-linecap="round"/></svg>` : `<svg viewBox="0 0 40 40"><ellipse cx="14" cy="30" rx="11" ry="7" fill="${T('#c9bfd6')}"/><ellipse cx="29" cy="32" rx="8" ry="5" fill="${T('#a99db9')}"/><path d="M8 27q5-4 9-2" stroke="${T('#fff')}" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`);

/* ---------- Çayır ve koy ---------- */
const far = (x) => 58 + 17 * Math.sin(x * .13 + 1) + 9 * Math.sin(x * .31 + 2) + 5 * Math.sin(x * .7);
const far2 = (x) => 46 + 14 * Math.sin(x * .1 + 4) + 7 * Math.sin(x * .27);
const back = (x) => 74 + 15 * Math.sin(x * .062 - 3.7) + 4 * Math.sin(x * .2);
const mid = (x) => 72 + 15 * Math.sin(x * .05 + 1.9) + 3 * Math.sin(x * .16);
const front = (x) => 81 + 13 * Math.sin(x * .055 + .2);
const TUFTS = [[2, 62], [7, 38], [13, 14], [20, 44], [27, 20], [34, 50], [41, 26], [48, 8], [53, 46], [59, 22], [95, 40], [99, 14], [68, 6], [83, 4]];

function meadow(m, [, , h1, h2], L) {
  const T = L.tone, snow = m === 0 || m === 11, lit = L.night > .3;
  const haze = (c, t) => mix(T(c), L.sky[2], t);
  const special = snow || m === 1 ? on(front, 96.5, 84, snowman(T), 'pc', 26) : m > 7 ? on(front, 96.5, 84, mushrooms(T), 'pc', 24) : m > 4 ? on(front, 96.5, 128, umbrella(T), 'pc', 26) : '';
  return layer('far', .15, hill(far, 'y1', haze(h1, .72), haze(h1, .9)) + hill(far2, 'y2', haze(h1, .5), haze(h1, .78)))
    + layer('back', .35, hill(back, 'y3', T(mix(h1, '#ffffff', .22)), T(mix(h1, '#3b7a72', snow ? .08 : .2)))
      + on(back, 91, 128, windmill(T, lit)) + on(back, 78.5, 118, house(T, snow, lit)) + [[69.5, 74, 0], [84.5, 58, 1], [72.5, 60, 1], [97.5, 84, 0], [3, 78, 1], [7.5, 92, 0], [34, 70, 0], [56, 66, 1], [60, 84, 0]].map(([x, w, k]) => on(back, x, w, tree(m, T, k))).join(''))
    + layer('mid', .6, hill(mid, 'y4', T(mix(h2, '#ffffff', .3)), T(mix(h2, '#3b7a72', snow ? .06 : .16)))
      + on(mid, 66, 150, fence(T), '', 5) + on(mid, 97, 150, fence(T), '', 5) + on(mid, 71, 40, lamb(T), 'graze', 12) + on(mid, 64, 32, lamb(T), 'graze', 22) + on(mid, 2, 108, tree(m, T)) + on(mid, 99, 122, tree(m, T)))
    + '<!--on-->' + layer('front', 1, hill(front, 'y5', mix(L.ground, '#ffffff', .55), L.ground)
      + TUFTS.map(([x, y], i) => put(x, y, 40 + (i % 4) * 7, tuft(T2(L), i, m), 'tuft', `animation-delay:${-i * .6}s`)).join('') + special);
}
// Ön plan gece de sayfanın zeminiyle aynı aydınlıkta kalır
const T2 = (L) => (c) => mix(c, '#4b4d92', L.night * .28);

const wave = (y, a, n) => { let d = `M0 ${y}`; for (let i = 0; i < n; i++) d += `q${50 / n} ${-a} ${100 / n} 0`; return d; };
function water(id, cls, top, bottom, a, n, foam) {
  return `<div class="water ${cls}"><svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><path d="${wave(8, a, n)}${wave(8, a, n).replace('M0 8', '')}V100H0z" fill="url(#${id})"/><path d="${wave(8, a, n)}${wave(8, a, n).replace('M0 8', '')}" fill="none" stroke="#fff" stroke-opacity="${foam}" stroke-width="3" vector-effect="non-scaling-stroke"/></svg></div>`;
}
const isle = (x) => Math.max(0, 30 * Math.exp(-(((x - 63) / 7) ** 2)) + 20 * Math.exp(-(((x - 54) / 6) ** 2)) + 34 * Math.exp(-(((x - 4) / 9) ** 2)) + 24 * Math.exp(-(((x - 96) / 8) ** 2))) + 50;
const sand = (x) => 80 + 11 * Math.sin(x * .06 + .4) + 2 * Math.sin(x * .21);
function cove(m, [, , h1, h2], L) {
  const T = L.tone, snow = m === 0 || m === 11, lit = L.night > .3;
  const haze = (c, t) => mix(T(c), L.sky[2], t);
  const g = T(LEAF[m] === '#f4f9ff' ? '#dfeafa' : mix(LEAF[m], '#4a9a72', .45));
  const things = snow || m === 1 ? on(sand, 96.5, 84, snowman(T2(L)), 'pc', 26) : m > 3 && m < 9 ? on(sand, 97, 130, umbrella(T2(L)), 'pc', 26) + put(57.5, 6, 82, castle(T2(L)), 'pc') : put(57.5, 6, 82, castle(T2(L)), 'pc');
  return layer('far', .12, hill((x) => far(x) - 6, 'k1', haze('#7f9fd0', .62), haze('#7f9fd0', .86)))
    + layer('back', .3, hill(isle, 'k2', mix(g, L.sky[2], .2), mix(g, L.sky[2], .3)) + on(isle, 63, 34, tree(m, T), '', 2) + on(isle, 60.5, 26, tree(m, T, 1), '', 2) + on(isle, 5, 40, tree(m, T), '', 2) + on(isle, 99, 38, tree(m, T, 1), '', 2) + on(isle, 94.5, 50, windmill(T, lit), '', 2))
    + layer('sea', .4, water('s1', 'w1', mix(T(h1), L.sky[2], .3), T(h1), 3, 9, .35) + `<div class="glitter" style="left:${f1(L.x)}%;--gc:${L.up ? (L.warm > .4 ? '#ffd9a0' : '#fffbe0') : '#dfe8ff'}"></div>`
      + put(80, 70, 176, lighthouse(T, lit), 'light') + put(3.5, 62, 92, boat(T), 'boat') + put(69, 58, 52, boat(T), 'boat b2')
      + water('s2', 'w2', T(mix(h1, h2, .5)), T(mix(h1, h2, .8)), 5, 6, .5) + put(66, 37, 84, whale(T), 'whale') + water('s3', 'w3', T(mix(h2, '#ffffff', .12)), T(mix(h2, '#ffffff', .4)), 7, 4, .75))
    + '<!--on-->' + layer('front', 1, `<div class="surf">${hill((x) => sand(x) + 11, 'k3', '#ffffff', 'rgba(255,255,255,.4)')}</div>${hill((x) => sand(x) + 4, 'k4', mix(L.ground, T(h2), .45), mix(L.ground, T(h2), .2))}${hill(sand, 'k5', mix(L.ground, '#ffffff', .5), L.ground)}`
      + (m > 2 && m < 10 ? on(sand, 1, 176, palm(T2(L)), 'pc', 34) : '') + things
      + [[8, 30], [16, 12], [24, 40], [33, 18], [44, 36], [51, 10], [64, 8], [92, 12], [99, 44]].map(([x, y], i) => put(x, y, 22 + (i % 3) * 7, shell(T2(L), i), '', `rotate:${(i * 47) % 60 - 30}deg`)).join(''));
}
export const land = sea ? cove : meadow;

/* ---------- Bulutlar ---------- */
export const cloud = (k = 0) => {
  const p = [[[52, 58, 26], [84, 42, 34], [120, 50, 28], [148, 62, 20], [30, 66, 16]], [[40, 60, 20], [66, 46, 28], [100, 38, 32], [136, 56, 24], [160, 66, 14]], [[60, 56, 24], [92, 46, 28], [120, 60, 20]]][k % 3];
  const body = p.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  return `<svg viewBox="0 0 180 90" aria-hidden="true"><clipPath id="bk${k}"><rect width="180" height="78" rx="12"/></clipPath><g clip-path="url(#bk${k})"><g fill="url(#bulut)">${body}<rect x="${p[0][0] - 20}" y="56" width="${p.at(-1)[0] - p[0][0] + 34}" height="22" rx="11"/></g><g fill="#fff" opacity=".75">${p.map(([x, y, r]) => `<ellipse cx="${x - r * .2}" cy="${y - r * .38}" rx="${r * .58}" ry="${r * .4}"/>`).join('')}</g></g></svg>`;
};

/* ---------- Sayfanın sonu ---------- */
export function bottomScene(m, theme, L) {
  const T = T2(L), h2 = theme[3];
  if (!sea) {
    const g = (t) => T(mix(theme[4], h2, t));
    const a = (x) => 62 + 20 * Math.sin(x * .07 + 1), b = (x) => 48 + 14 * Math.sin(x * .09 + 3.5), c = (x) => 36 + 9 * Math.sin(x * .06);
    return hill(a, 'z1', g(.45), g(.6)) + on(a, 14, 90, tree(m, T)) + on(a, 21, 70, tree(m, T, 1)) + on(a, 84, 96, tree(m, T)) + on(a, 50, 150, fence(T), '', 4) + on(a, 38, 150, fence(T), 'pc', 4)
      + hill(b, 'z2', g(.75), g(.9)) + on(b, 30, 70, lamb(T), 'graze', 3) + on(b, 38, 46, lamb(T, '#a5d3fa'), 'graze', 3) + on(b, 70, 60, lamb(T), 'graze', 3)
      + hill(c, 'z3', T(h2), T(mix(h2, '#3b7a72', .25))) + Array.from({ length: 16 }, (_, i) => put(3 + i * 6.3, 2 + (i * 37) % 24, 46 + (i % 4) * 9, tuft(T, i, m), `tuft${i % 2 ? ' pc' : ''}`)).join('');
  }
  const coral = (x, w, c, k) => put(x, -1, w, k ? `<svg viewBox="0 0 80 100"><g class="sway"><path d="M36 100Q38 70 22 56 12 46 14 30M37 84Q40 50 40 14M40 74q22-14 22-44M26 60Q34 46 30 28M58 50q12-6 14-22" fill="none" stroke="${T(c)}" stroke-width="10" stroke-linecap="round"/></g></svg>` : `<svg viewBox="0 0 60 130"><g class="sway"><path d="M20 130Q6 104 20 82T18 40Q14 22 24 6q8 20 2 36t2 40q4 24-2 48zM40 130q14-22 2-42t4-44q-14 18-10 42t-4 44z" fill="${T(c)}"/></g></svg>`);
  const fish = (c, c2) => `<svg viewBox="0 0 60 36"><path d="M42 18q12-13 16-11-4 11 0 22-4 2-16-11z" fill="${T(c2)}"/><ellipse cx="25" cy="18" rx="22" ry="14" fill="${T(c)}"/><path d="M22 5q-7 13 0 26M32 6q-6 12 0 24" stroke="${T('#fff')}" stroke-width="4" fill="none"/><circle cx="11" cy="15" r="2.6" fill="${INK}"/><circle cx="10.2" cy="14.2" r=".9" fill="#fff"/></svg>`;
  return `<div class="deep" style="--da:${T(mix(theme[4], h2, .55))};--db:${T(theme[2])}"></div><div class="lights"></div>${hill((x) => 93 + 3 * Math.sin(x * .5), 'd0', '#ffffff', 'rgba(255,255,255,0)', 'foam')}
    ${put(20, 58, 54, fish('#ff9a4d', '#ff7a3d'), 'fish')}${put(60, 42, 40, fish('#ffd24d', '#f5b52e'), 'fish f2')}${put(80, 66, 34, fish('#ff9cc0', '#ff7fa6'), 'fish f3')}
    ${hill((x) => 20 + 6 * Math.sin(x * .09 + 1), 'd1', T('#f2d7a0'), T('#d9b377'))}${coral(6, 90, '#ff7f8f', 1)}${coral(13, 50, '#4fbf9a', 0)}${coral(27, 62, '#b99af2', 1)}${coral(34, 44, '#3fae86', 0)}${coral(66, 48, '#4fbf9a', 0)}${coral(74, 84, '#ffae70', 1)}${coral(90, 96, '#ff9cc0', 1)}${coral(96, 58, '#3fae86', 0)}
    ${put(50, 6, 96, `<svg viewBox="0 0 110 84"><path d="M10 40Q10 10 55 10t45 30z" fill="${T('#b9764f')}"/><path d="M20 40q0-14 35-14t35 14z" fill="${T('#ffe27a')}"/><g fill="${T('#ffd24d')}"><circle cx="38" cy="38" r="7"/><circle cx="54" cy="34" r="8"/><circle cx="70" cy="38" r="7"/></g><rect x="8" y="40" width="94" height="40" rx="7" fill="${T('#a4633f')}"/><path d="M22 40v40M88 40v40" stroke="${T('#ffd24d')}" stroke-width="6"/><rect x="47" y="44" width="16" height="17" rx="4" fill="${T('#ffd24d')}"/><circle cx="55" cy="51" r="2.5" fill="${INK}"/></svg>`)}
    <div class="rising">${Array.from({ length: 12 }, (_, i) => `<i style="left:${(i * 8.7 + 4) % 100}%;--s:${6 + (i % 4) * 4}px;animation-delay:${-i * 1.3}s"></i>`).join('')}</div>`;
}

/* ---------- Ortak ışık geçişleri (görünmez sprite'ın içinde durur) ---------- */
export const DEFS = `<radialGradient id="yun1" gradientUnits="userSpaceOnUse" cx="92" cy="34" r="150"><stop stop-color="#fff"/><stop offset=".45" stop-color="#fdfaff"/><stop offset=".72" stop-color="#e3d8f0"/><stop offset="1" stop-color="#c3b2dc"/></radialGradient>
<radialGradient id="yun2" gradientUnits="userSpaceOnUse" cx="92" cy="34" r="150"><stop stop-color="#d6edff"/><stop offset=".4" stop-color="#a9d6fb"/><stop offset=".72" stop-color="#7fb6ec"/><stop offset="1" stop-color="#5b90d2"/></radialGradient>
<radialGradient id="yuz" cx=".4" cy=".35" r=".75"><stop stop-color="#6d3d66"/><stop offset=".6" stop-color="#4a2545"/><stop offset="1" stop-color="#331530"/></radialGradient>
<radialGradient id="allik"><stop stop-color="#ff7fa6" stop-opacity=".95"/><stop offset="1" stop-color="#ff7fa6" stop-opacity="0"/></radialGradient>
<radialGradient id="golge"><stop stop-color="#2f1b4a" stop-opacity=".34"/><stop offset="1" stop-color="#2f1b4a" stop-opacity="0"/></radialGradient>
<radialGradient id="gunhale"><stop stop-color="#fff2b0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe9a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
<radialGradient id="gunyuz" cx=".38" cy=".32" r=".8"><stop stop-color="#fff6b8"/><stop offset=".5" stop-color="#ffdc5e"/><stop offset="1" stop-color="#ffb13d"/></radialGradient>
<radialGradient id="ayhale"><stop stop-color="#e6e4ff" stop-opacity=".6"/><stop offset="1" stop-color="#cfd2ff" stop-opacity="0"/></radialGradient>
<linearGradient id="ayyuz" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#fffbe2"/><stop offset="1" stop-color="#f6d98a"/></linearGradient>
<linearGradient id="su" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#b5e6ff"/><stop offset="1" stop-color="#2f9ee6"/></linearGradient>
<linearGradient id="koygok" x1="0" y1="0" x2="0" y2=".4"><stop style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
<linearGradient id="koysu1" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--h2)"/><stop offset="1" style="stop-color:var(--h1)"/></linearGradient>
<linearGradient id="koysu2" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--h2)"/><stop offset="1" stop-color="#1c6fa8"/></linearGradient>
<linearGradient id="bulut" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#fff"/><stop offset="1" style="stop-color:var(--cl)"/></linearGradient>
<radialGradient id="kartop" cx=".36" cy=".3" r=".8"><stop stop-color="#fff"/><stop offset=".6" stop-color="#eef4ff"/><stop offset="1" stop-color="#b9cdee"/></radialGradient>
<radialGradient id="hale"><stop stop-color="#fff3b0"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
<linearGradient id="huzme" x1="1" x2="0"><stop stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
<linearGradient id="huzme2"><stop stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>`;

/* ---------- Havada uçuşanlar ---------- */
const still = matchMedia('(prefers-reduced-motion: reduce)');
const rnd = (a, b) => a + Math.random() * (b - a);
const KINDS = {
  snow: (c, p) => { c.globalAlpha = p.z > .75 ? .55 : .95; c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 1.4 + p.z * 4.2, 0, 7); c.fill(); },
  petal: (c, p) => { c.fillStyle = p.k ? '#ffb6d3' : '#ffd8e8'; c.scale(1, .35 + .65 * Math.abs(Math.sin(p.a * 1.7))); c.beginPath(); c.moveTo(0, -7 * p.s); c.quadraticCurveTo(8 * p.s, -2, 0, 8 * p.s); c.quadraticCurveTo(-8 * p.s, -2, 0, -7 * p.s); c.fill(); },
  leaf: (c, p) => { c.fillStyle = ['#f0904a', '#e2664a', '#ffc94d'][p.k]; c.scale(1, .3 + .7 * Math.abs(Math.sin(p.a * 1.4))); c.beginPath(); c.moveTo(0, -10 * p.s); c.quadraticCurveTo(11 * p.s, 0, 0, 10 * p.s); c.quadraticCurveTo(-11 * p.s, 0, 0, -10 * p.s); c.fill(); c.strokeStyle = 'rgba(120,50,30,.4)'; c.beginPath(); c.moveTo(0, -8 * p.s); c.lineTo(0, 12 * p.s); c.stroke(); },
  heart: (c, p) => { c.fillStyle = p.k ? '#ff7fa6' : '#ffb3cb'; c.scale(p.s, p.s); c.beginPath(); c.moveTo(0, 7); c.bezierCurveTo(-13, -2, -6, -11, 0, -4); c.bezierCurveTo(6, -11, 13, -2, 0, 7); c.fill(); },
  seed: (c, p) => { c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1; for (let i = 0; i < 7; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -8 * p.s); c.stroke(); } c.fillStyle = '#c9a27a'; c.fillRect(-.6, 0, 1.2, 9 * p.s); },
  kopuk: (c, p) => { c.strokeStyle = 'rgba(255,255,255,.85)'; c.fillStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, 4 + p.z * 7, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-1.5 - p.z * 2, -1.5 - p.z * 2, 1 + p.z, 0, 7); c.fill(); },
  confetti: (c, p) => { c.fillStyle = ['#ffd24d', '#7cc9f2', '#ff7fa6', '#8fd488', '#b99af2'][p.i % 5]; c.scale(1, Math.sin(p.a * 3)); c.fillRect(-4, -7, 8, 14); },
};
const UPWARD = { seed: 1, kopuk: 1 };

export function air(back, front) {
  const [cb, cf] = [back.getContext('2d'), front.getContext('2d')];
  let W = 0, H = 0, R = 1, bits = [], stars = [], glow = [], birds = [], shot = null, night = 0, kind = '', seen = true, last = 0, raf = 0, frame = 0;
  const size = () => {
    const r = front.getBoundingClientRect();
    if (!r.width) return;
    R = Math.min(devicePixelRatio || 1, 1.75); W = r.width; H = r.height;
    for (const c of [back, front]) { c.width = W * R; c.height = H * R; }
    stars = Array.from({ length: Math.round(W / 9) }, () => ({ x: Math.random() * W, y: Math.random() ** 1.4 * H * .72, r: rnd(.5, 1.9), p: rnd(0, 7), c: ['#fff', '#fff3c4', '#cfe0ff', '#ffd9ec'][Math.random() * 4 | 0] }));
  };
  const spawn = (p, first) => Object.assign(p, { x: rnd(-40, W), y: first ? rnd(0, H) : UPWARD[kind] ? H + 12 : -14, z: Math.random(), s: rnd(.6, 1.25), a: rnd(0, 7), k: Math.random() * (kind === 'leaf' ? 3 : 2) | 0, v: rnd(.6, 1.3) });
  const set = (k, n) => {
    kind = k; night = n;
    const many = Math.round(Math.min(1, W / 1100 + .25) * ({ snow: 90, confetti: 70, petal: 34, leaf: 28, heart: 18 }[k] ?? 20));
    bits = Array.from({ length: many }, (_, i) => spawn({ i }, true));
    const warm = ['snow', 'heart'].includes(k) === false;
    glow = n > .5 && warm ? Array.from({ length: sea ? 8 : 24 }, () => ({ x: rnd(0, W), y: rnd(H * .45, H * .95), p: rnd(0, 7), q: rnd(0, 7) })) : [];
    birds = n < .4 ? Array.from({ length: sea ? 4 : warm ? 5 : 0 }, (_, i) => ({ x: rnd(0, W), y: rnd(H * .1, H * (sea ? .4 : .8)), p: rnd(0, 7), i })) : [];
    draw(performance.now(), true);
  };
  function draw(t, once) {
    if (!once && t - last < 20) { raf = requestAnimationFrame(draw); return; } // saniyede 45 kare yeter, pil kalsın
    const dt = Math.min(50, t - last) / 16.7; last = t; frame++;
    if (once || frame % 3 === 0) {
      cb.setTransform(R, 0, 0, R, 0, 0); cb.clearRect(0, 0, W, H);
      if (night > .25) {
        for (const s of stars) { cb.globalAlpha = night * (.45 + .55 * Math.sin(t / 900 + s.p) ** 2); cb.fillStyle = s.c; cb.beginPath(); cb.arc(s.x, s.y, s.r, 0, 7); cb.fill(); if (s.r > 1.7) { cb.globalAlpha *= .5; cb.fillRect(s.x - 5, s.y - .4, 10, .8); cb.fillRect(s.x - .4, s.y - 5, .8, 10); } }
        if (!shot && Math.random() < .006) shot = { x: rnd(W * .2, W), y: rnd(0, H * .25), l: 1 };
        if (shot) { const g = cb.createLinearGradient(shot.x, shot.y, shot.x + 110, shot.y - 50); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); cb.globalAlpha = shot.l * night; cb.strokeStyle = g; cb.lineWidth = 2.4; cb.lineCap = 'round'; cb.beginPath(); cb.moveTo(shot.x, shot.y); cb.lineTo(shot.x + 110, shot.y - 50); cb.stroke(); shot.x -= 22; shot.y += 10; shot.l -= .03; if (shot.l <= 0) shot = null; }
        cb.globalAlpha = 1;
      }
    }
    cf.setTransform(R, 0, 0, R, 0, 0); cf.clearRect(0, 0, W, H);
    const up = UPWARD[kind];
    for (const p of bits) {
      p.a += .025 * dt * p.v; p.y += (up ? -1 : 1) * (.35 + p.z * 1.1) * p.v * dt * (kind === 'confetti' ? 1.6 : 1); p.x += (Math.sin(p.a) * .6 + (up ? .25 : .45)) * dt;
      if (p.y > H + 16 || p.y < -16 || p.x > W + 40) spawn(p);
      cf.save(); cf.translate(p.x, p.y); if (kind !== 'snow' && kind !== 'kopuk') cf.rotate(Math.sin(p.a) * 1.2 + p.i); KINDS[kind]?.(cf, p); cf.restore();
    }
    for (const g of glow) {
      g.p += .012 * dt; const x = g.x + Math.sin(g.p + g.q) * 46, y = g.y + Math.cos(g.p * 1.3) * 24, a = .35 + .65 * Math.sin(g.p * 3 + g.q) ** 2;
      const r = cf.createRadialGradient(x, y, 0, x, y, 13); r.addColorStop(0, `rgba(255,250,170,${a})`); r.addColorStop(.25, `rgba(255,232,110,${a * .6})`); r.addColorStop(1, 'rgba(255,232,110,0)'); cf.fillStyle = r; cf.fillRect(x - 13, y - 13, 26, 26);
    }
    for (const b of birds) {
      b.p += .04 * dt; b.x += (sea ? 1.1 : .55) * dt; if (b.x > W + 30) { b.x = -30; b.y = rnd(H * .1, H * (sea ? .4 : .8)); }
      const y = b.y + Math.sin(b.p * .7) * 14, w = Math.sin(b.p * (sea ? 3 : 7));
      cf.save(); cf.translate(b.x + (sea ? 0 : Math.sin(b.p) * 20), y);
      if (sea) { cf.strokeStyle = '#fff'; cf.lineWidth = 3; cf.lineCap = 'round'; cf.beginPath(); cf.moveTo(-15, -5 * w - 3); cf.quadraticCurveTo(-7, -8 * w - 5, 0, 0); cf.quadraticCurveTo(7, -8 * w - 5, 15, -5 * w - 3); cf.stroke(); } else { cf.rotate(.35); cf.fillStyle = ['#ff8fb3', '#ffd24d', '#8ccdf7', '#c4a2f7', '#ff9c7d'][b.i]; for (const s of [-1, 1]) { cf.save(); cf.scale(s * (.25 + .75 * Math.abs(w)), 1); cf.beginPath(); cf.ellipse(6, -4, 6.5, 7, .5, 0, 7); cf.ellipse(5, 5, 4.5, 5, -.4, 0, 7); cf.fill(); cf.fillStyle = 'rgba(255,255,255,.7)'; cf.beginPath(); cf.arc(7, -5, 2, 0, 7); cf.fill(); cf.fillStyle = ['#ff8fb3', '#ffd24d', '#8ccdf7', '#c4a2f7', '#ff9c7d'][b.i]; cf.restore(); } cf.fillStyle = INK; cf.fillRect(-1, -7, 2, 14); }
      cf.restore();
    }
    if (!once) raf = seen && !document.hidden && !still.matches ? requestAnimationFrame(draw) : 0;
  }
  const wake = () => { if (!raf && seen && !document.hidden && !still.matches) { last = performance.now(); raf = requestAnimationFrame(draw); } };
  size();
  new ResizeObserver(() => { const w = W, h = H; size(); if (w && (w !== W || h !== H)) set(kind, night); }).observe(front);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(front);
  document.addEventListener('visibilitychange', wake);
  return { set: (k, n) => { set(k, n); wake(); } };
}

// Ekranda görünmeyen sahne durur
export function rest(...scenes) {
  const io = new IntersectionObserver((all) => all.forEach((e) => e.target.classList.toggle('dur', !e.isIntersecting)));
  scenes.forEach((s) => io.observe(s));
}

// Fareye ve kaydırmaya göre katmanlar birbirinden ayrılır
export function parallax(scene) {
  if (still.matches) return;
  let tx = 0, x = 0, raf = 0;
  const step = () => { x += (tx - x) * .08; scene.style.setProperty('--mx', `${x.toFixed(2)}px`); scene.style.setProperty('--sy', `${Math.min(scrollY, 600) * .3}px`); raf = Math.abs(tx - x) > .1 ? requestAnimationFrame(step) : 0; };
  const go = () => { raf ||= requestAnimationFrame(step); };
  if (matchMedia('(hover: hover)').matches) scene.addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - .5) * -34; go(); });
  addEventListener('scroll', () => { if (scrollY < 700) go(); }, { passive: true });
}
