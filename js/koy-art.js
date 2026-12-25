// Koyun çizimleri: Miço, deniz canlıları, deniz manzarası, şişeler. Yüzler ve ölçüler çayırınkiyle aynı.
import { face, sun, pamuk } from './art.js';
const INK = '#4a2545';

const star5 = (r1, r2) => Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? r2 : r1; const a = (Math.PI * i) / 5 - Math.PI / 2; return `${(20 + r * Math.cos(a)).toFixed(1)} ${(20.5 + r * Math.sin(a)).toFixed(1)}`; }).join('L');
export const CREATURES = {
  harika: `<path d="M${star5(15, 8)}z" fill="#ffb02e" stroke="#ffb02e" stroke-width="6" stroke-linejoin="round"/><path d="M${star5(12, 7)}z" fill="#ffd05c" stroke="#ffd05c" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity=".8"><circle cx="20" cy="8.5" r="1.1"/><circle cx="31.5" cy="16.7" r="1.1"/><circle cx="8.5" cy="16.7" r="1.1"/><circle cx="12.5" cy="30.5" r="1.1"/><circle cx="27.5" cy="30.5" r="1.1"/></g>${face('harika', 20.4)}`,
  mutlu: `<path d="M31 20q8-9 8-6-2 6 0 12 0 3-8-6z" fill="#ff7fa6" stroke="#ff7fa6" stroke-width="2" stroke-linejoin="round"/><path d="M16 9q6-8 11-1l-2 5z" fill="#ff7fa6"/><ellipse cx="19" cy="20.5" rx="15.5" ry="12" fill="#ff9cc0"/><path d="M5 24q13 9 27 0-4 8.5-13 8.5T5 24z" fill="#ffd0e0"/><path d="M29 15q3 5 0 11" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>${face('mutlu', 19.6)}`,
  sakin: `<g fill="none" stroke="#c9adff" stroke-width="3" stroke-linecap="round"><path d="M10 25q-3 5 0 8t-1 5M16.5 26q-3 5 0 7.5t-1 4.5M23.5 26q3 5 0 7.5t1 4.5M30 25q3 5 0 8t1 5"/></g><path d="M4 24Q4 5 20 5t16 19q-2.7 4-5.3 0-2.7 4-5.4 0-2.6 4-5.3 0-2.7 4-5.3 0-2.7 4-5.4 0-2.6 4-5.3 0z" fill="#b99af2"/><path d="M10 14q3-5 8-5.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.2" stroke-linecap="round"/>${face('sakin', 18.4)}`,
  yorgun: `<path d="M14 32l-3 4h18l-3-4z" fill="#ffd9a8" stroke="#ffd9a8" stroke-width="2" stroke-linejoin="round"/><path d="M20 5q4 0 5 2 4-1 6 2 4 1 4.5 5 3 3 1 7Q33 30 24 34h-8Q7 30 3.5 21q-2-4 1-7Q5 10 9 9q2-3 6-2 1-2 5-2z" fill="#fff4e2" stroke="#e9c79b" stroke-width="1.3"/><g stroke="#efd2ab" stroke-width="1.5" stroke-linecap="round"><path d="M20 28v5M14 27l3 6M26 27l-3 6M9 14l3 5M31 14l-3 5M15 8l1.5 5M25 8l-1.5 5"/></g>${face('yorgun', 20)}`,
  uzgun: `<path d="M33 25q7 0 6-9-3-1-4 2-3-3-5-1 0 5 3 8z" fill="#4d9fdc" stroke="#4d9fdc" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 21Q3 9 18 9t18 14q-1 10-17 10T3 21z" fill="#6db8ee"/><path d="M4 25q14 6 30 2-3 6-15 6T4 25z" fill="#d6efff"/><path d="M18 8q-1-4-4-4M18 8q1-4 4-4" fill="none" stroke="#9fd6f8" stroke-width="2.2" stroke-linecap="round"/>${face('uzgun', 19)}<path d="M25 21.4q1.5 2.2 0 2.9-1.5-.7 0-2.9z" fill="#fff"/>`,
};
export const ICONS2 = {
  orgu: '<path d="M2 17q3-12 10-11 5 1 4 5-1 3-4 1M12 12q-1 6 10 5M2 20.5h20" fill="none"/><path d="M2.5 17q3-11 9.5-11 5 1 4 5-1 3-4 1 0 5 9 5z" fill="#7cc9f2"/>',
  dilek: '<path d="M10 3h4v5q4 2 4 6v5q0 2-2 2H8q-2 0-2-2v-5q0-4 4-6z" fill="#c9f2ea"/><path d="M9.5 3h5" stroke-width="3"/><rect x="9" y="12" width="6" height="6" rx="1" fill="#ff9cc0"/>',
  bahce: '<path d="M16 12q5-6 6-4-1.5 4 0 8-1 2-6-4z" fill="#ffae70"/><ellipse cx="10" cy="12" rx="7.5" ry="5.5" fill="#ffd24d"/><circle cx="6.5" cy="11" r=".8" fill="currentColor"/>',
};
export const WAVE = '<path d="M-.3 34V20Q5 5 16 5q9 0 9.5 7.5 0 5.5-5 5.5-3.2 0-3.8-3Q16 24 30.3 24v10z"/><path d="M4 21Q8 10 16 9" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>';

/* ---------- Miço: Pamuk'un mavisi ---------- */
const MAVI = { wool: '#a5d3fa', shade: '#7db5ea', curl: '#6fa9e2', kit: ['#2f6fb8', '#4c94da'] };
export const mico = (o) => pamuk(o, MAVI, CREATURES);

/* ---------- Deniz manzarası ---------- */
const crest = (y, n, w, h) => { let d = `M0 ${y}`; for (let i = 0; i < n; i++) d += `q${w / 2} ${-h} ${w} 0`; return d; };
export function seaBack(m) {
  const snow = m === 0 || m === 11;
  const green = ['#dbe8f6', '#f5bdd2', '#b0d892', '#a3d69b', '#8bcd82', '#82cd76', '#78c787', '#a5ca68', '#bfb75e', '#d58850', '#a68a80', '#8abdab'][m];
  return `<svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M560 96q60-52 130-26 60-40 130 26z" fill="${green}"/>
    <g fill="#fff"><circle cx="655" cy="64" r="5"/><circle cx="662" cy="61" r="6"/><circle cx="669" cy="65" r="5"/></g><circle cx="650" cy="65" r="3" fill="${INK}"/>
    <path d="M730 62v-14" stroke="#9a6a55" stroke-width="3"/><circle cx="730" cy="44" r="9" fill="${['#f4f9ff', '#ff9fbe', '#ffc4da', '#ffb3d3', '#6fbf72', '#5bb866', '#4fae6a', '#8db84e', '#e0a33f', '#e8743a', '#b8614e', '#f4f9ff'][m]}"/>
    <path d="${crest(94, 20, 72, 9)}V260H0z" fill="var(--h1)"/>
    <g class="boat"><path d="M300 112h74l-12 20h-48z" fill="#ff8f7d"/><path d="M336 108V44" stroke="#9a6a55" stroke-width="5" stroke-linecap="round"/><path d="M342 50q34 20 32 52h-32z" fill="#fff"/><path d="M330 60q-22 18-22 42h22z" fill="#ffd24d"/></g>
    <g transform="translate(985 -28)"><path class="beam" d="M36 14L-190-24v66zM36 14L262-24v66z" fill="#fff3b0"/><path d="M-26 128q10-30 36-26 14-16 34 0 34-8 44 26z" fill="#8a7f9c"/><path d="M20 106L26 28h22l6 78z" fill="#fff"/><path d="M24 54h26l2 18H22.5zM21 88h32l1.5 18H20z" fill="#ff7f7f"/><rect x="21" y="22" width="32" height="7" rx="3" fill="${INK}"/><rect x="27" y="6" width="20" height="17" rx="3" fill="#ffe27a"/><path d="M23 7L37-7 51 7z" fill="${snow ? '#fff' : '#ff7f7f'}" stroke="${snow ? '#fff' : '#ff7f7f'}" stroke-width="3" stroke-linejoin="round"/></g>
    <path d="${crest(152, 15, 96, 14)}V260H0z" fill="var(--h2)"/>
    <g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"><path d="M120 176q14-9 28 0t28 0M480 170q14-9 28 0t28 0M840 180q14-9 28 0t28 0M1220 172q14-9 28 0t28 0"/></g></svg>`;
}
export const seaFront = () => '<svg viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50Q120 18 260 40t280-6 300 10 300-14 300 14V170H0z" fill="#fff" opacity=".85"/><path d="M0 66Q120 34 260 56t280-6 300 10 300-14 300 14V170H0z" fill="var(--ground)"/></svg>';

/* ---------- Şişedeki dilekler ---------- */
const SPOTS = [[150, 250], [262, 222], [362, 262], [470, 226], [204, 318], [318, 336], [430, 318], [540, 296], [130, 376], [250, 392], [370, 396], [486, 386], [596, 364], [590, 246], [414, 190], [196, 188], [310, 178], [540, 200]];
export function bottles(wishes, colors) {
  const one = wishes.slice(0, SPOTS.length).map((w, i) => {
    const [x, y] = SPOTS[i];
    const c = colors[w.color][1];
    const body = w.done
      ? `<svg x="${x - 26}" y="${y - 26}" width="52" height="52" viewBox="0 0 40 40">${CREATURES.harika}</svg>`
      : `<g class="ribbon" style="animation-delay:${-i * .7}s;transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y}) rotate(${i % 2 ? 62 : -58}) scale(1.08)"><path d="M-7-30h14v12q11 5 11 17v20q0 8-8 8h-20q-8 0-8-8V-1q0-12 11-17z" fill="#e6fbf6" stroke="#fff" stroke-width="3"/><rect x="-7" y="-39" width="14" height="12" rx="3" fill="#c98a5b"/><rect x="-9" y="-6" width="18" height="24" rx="4" fill="#fffdf2"/><rect x="-10" y="2" width="20" height="8" rx="2" fill="${c}"/><path d="M-12 0v16" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>`;
    return `<g data-act="wish-edit" data-id="${w.id}" class="hit"><rect x="${x - 34}" y="${y - 34}" width="68" height="68" fill="transparent"/>${body}<path d="M${x - 30} ${y + 24}q10-7 20 0t20 0 20 0" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/></g>`;
  }).join('');
  return `<svg viewBox="70 0 610 440" aria-hidden="true"><defs><clipPath id="koyclip"><rect x="80" y="10" width="590" height="424" rx="54"/></clipPath></defs>
    <g clip-path="url(#koyclip)"><rect x="80" y="10" width="590" height="424" fill="var(--sky1)"/><rect x="80" y="90" width="590" height="80" fill="var(--sky2)" opacity=".7"/>
    <svg x="150" y="26" width="92" height="92" viewBox="0 0 120 120">${sun}</svg>
    <g transform="translate(560 40) scale(1.15)"><path d="M-40 112q10-34 40-26 20-18 44 2 30-4 36 24z" fill="#8a7f9c"/><path d="M8 94L14 20h22l6 74z" fill="#fff"/><path d="M12 44h26l2 18H10.5zM9 78h32l1.5 16H8z" fill="#ff7f7f"/><rect x="9" y="14" width="32" height="7" rx="3" fill="${INK}"/><rect x="15" y="-2" width="20" height="17" rx="3" fill="#ffe27a"/><path d="M11 0l14-14L39 0z" fill="#ff7f7f"/></g>
    <path d="M80 152q37-14 74 0t74 0 74 0 74 0 74 0 74 0 74 0 74 0v290H80z" fill="var(--h2)"/><path d="M80 262q37-14 74 0t74 0 74 0 74 0 74 0 74 0 74 0 74 0v180H80z" fill="var(--h1)" opacity=".45"/></g>${one}</svg>`;
}
