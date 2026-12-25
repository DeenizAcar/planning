// Işık: İzmir'de güneşin aylara göre doğuş ve batış saatine bakıp göğün rengini, güneşin yerini ve gecenin tonunu verir.
import { ME } from './kim.js';

const RISE = [8.4, 8, 7.3, 6.6, 6, 5.8, 6, 6.4, 6.9, 7.4, 7.9, 8.3];
const SET = [18.3, 18.8, 19.3, 19.8, 20.3, 20.6, 20.6, 20.1, 19.3, 18.5, 18, 17.9];

const rgb = (h) => (h.length < 7 ? [1, 2, 3].map((i) => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
export const mix = (a, b, t) => { const [x, y] = [rgb(a), rgb(b)]; return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`; };

// Dört saatin göğü: üst, orta, ufuk
const NIGHT = ME === 'deniz' ? ['#0e1a44', '#24407c', '#6a86bd'] : ['#191745', '#423a83', '#9a7fbd'];
const DAWN = ['#7d9be6', '#f3b7cf', '#ffe2b8'];
const DUSK = ['#5a63c0', '#ee8fa6', '#ffc98f'];

export function light(m, [s1, s2], date = new Date()) {
  const h = date.getHours() + date.getMinutes() / 60;
  const [r, s] = [RISE[m], SET[m]];
  const DAY = [s1, mix(s1, s2, .55), mix(s2, '#ffffff', .35)];
  // [saat, gök, gece oranı, ılık ışık oranı]
  const keys = [[0, NIGHT, 1, 0], [r - 1.2, NIGHT, 1, 0], [r - .1, DAWN, .34, .8], [r + 1.3, DAY, 0, .1], [s - 1.8, DAY, 0, .15], [s - .2, DUSK, .26, 1], [s + 1.1, NIGHT, 1, 0], [24, NIGHT, 1, 0]];
  const i = keys.findIndex((k, j) => h >= k[0] && h <= keys[j + 1][0]);
  const [a, b] = [keys[i], keys[i + 1]];
  const t = (h - a[0]) / (b[0] - a[0] || 1);
  const sky = a[1].map((c, j) => mix(c, b[1][j], t));
  const night = a[2] + (b[2] - a[2]) * t, warm = a[3] + (b[3] - a[3]) * t;
  const up = h > r - .3 && h < s + .3;
  const p = up ? (h - r) / (s - r) : ((h - s + 24) % 24) / (24 - s + r);
  // Işığın altında kalan her rengin o saatteki hâli
  const tone = (c) => mix(mix(c, '#ff9d7d', warm * .2), '#1c2158', night * .6);
  return { sky, night, warm, up, x: 9 + 78 * Math.min(1, Math.max(0, p)), y: 70 - 60 * Math.sin(Math.PI * Math.min(1, Math.max(0, p))), tone, key: Math.round(h * 5) };
}
