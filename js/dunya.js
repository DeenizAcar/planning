// Hangi sitedeysek onun verileri ve çizimleri
import { ME } from './kim.js';
import * as cayir from './data.js';
import * as koy from './koy.js';
import * as art from './art.js';
import * as koyArt from './koy-art.js';
import { mailbox } from './hediye.js';

const sea = ME === 'deniz';
export const { BDAY, BDAY_LETTERS, BDAY_THEME, BDAY_POKES, SPECIAL, MOOD_REPLY, THEMES, SAYINGS, POKES, S } = { ...cayir, ...(sea ? koy : {}) };
export const mascots = { guzin: art.pamuk, deniz: koyArt.mico };
export const mascot = mascots[ME];
export const hillsBack = sea ? koyArt.seaBack : art.hillsBack;
export const hillsFront = sea ? koyArt.seaFront : art.hillsFront;
export const wishTree = sea ? koyArt.bottles : art.wishTree;
export const trees = { guzin: art.wishTree, deniz: koyArt.bottles };
export const STITCH = { guzin: 'ilmek', deniz: 'dalga' };
export const spriteSvg = () => art.sprite(sea ? koyArt.CREATURES : undefined, { ...(sea ? koyArt.ICONS2 : {}), patika: mailbox, kalp: '<path d="M12 20Q2 13 3 7.5 5 3 9 4.5q2 .8 3 3 1-2.2 3-3 4-1.5 6 3Q22 13 12 20z" class="kalp"/>' }, `<symbol id="dalga" viewBox="0 0 30 34">${koyArt.WAVE}</symbol>`);
