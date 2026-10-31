// Front sheets (the village prints) of ds28 "Thư giả của trưởng làng". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
// Sheets: H the hook (two letters, same hand) · S the village, the store, the notice tag · M the stranger posts a letter, chú Tào reads it · X fifty sacks leave the village ·
//         C cụ Bá, the two letters, no one can tell · D1 cụ Bá's own seal, in its box · D2 the sample board at the communal house, chú Tào compares · K the closing print · T the teaser (a quiet market).
// Colour rules: paper ground; yellow ONLY in the narrow strip of earth and the cast colours; red = seal imprints and the gate roof; teal = roofs, boxes, bamboo.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { Q } from './story.js';
import { topBand, bottomBands, dinh, mat, bamboo } from './common.js';
import { reveal, qMark, mailbox } from './props.js';
import { ground9, thinBook } from './props9.js';
import { hourglass, farRoofs10 } from './props10.js';
import { khoLuong13, bigXR13 } from './props13.js';
import { warnTri } from './props11.js';
import { table } from './props7.js';
import { put, putO, gateCho25, sack25, stall25, scroll28, imprint28, sealStamp28, sealBox28, boardSeal28, letterSeal28, tick28, cart28, hedge28 } from './props28.js';
import { tok25 } from './props28.js';
import { padlock } from './props.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const FIG = (k, t, P, win, f, i = 0) => { const [who, x, by, s, dir] = f; reveal(k, [x - 120 * s * 1.5, by - 440 * s, x + 120 * s * 1.5, by + 10], rev(t, win), () => put(k, who, x, by + bob(P + i), s, dir)); };

// ───────────── H: the hook (B1). Two letters side by side on the mat, the hand is identical; a question mark between ─────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 71); table(k, 110, 890, 1096, 1236); },
  dyn(k, t, P) {
    reveal(k, [60, 640, 480, 1110], rev(t, Q.scrollL), () => scroll28(k, 270, 880, 300, 380));
    reveal(k, [520, 640, 960, 1110], rev(t, Q.scrollR), () => scroll28(k, 730, 880, 300, 380));
    if (t >= Q.q1[0]) reveal(k, [440, 760, 560, 1000], rev(t, Q.q1), () => qMark(k, 500, 890, 2.6));
  },
  cam: t => push(0, 2.8, 1.0, 1.04, 540, 960, 1010, 540)(t),
};

// ───────────── S: the village (B2): the store with chú Tào, the name tag hanging at the door, people in the street ─────────────
const CROWD2 = [['danNonLa', 120, 1262, .55, 1], ['danQuaiThao', 190, 1256, .5, 1], ['beHaiBui', 880, 1262, .52, -1]];
const CROWD2B = [['danNonLa', 800, 1258, .55, -1], ['danQuaiThao', 330, 1262, .52, 1]];
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    reveal(k, [40, 700, 1040, 940], rev(t, Q.kho2), () => farRoofs10(k, 90, 940, 840, 8));
    reveal(k, [350, 760, 860, 1250], rev(t, Q.kho2), () => khoLuong13(k, 610, 1240, 1.3));
    reveal(k, [200, 880, 420, 1250], rev(t, Q.tao2), () => put(k, 'chuTao', 330, 1256 + bob(P), .62, 1));
    if (t >= Q.tag2[0]) reveal(k, [740, 960, 860, 1100], rev(t, Q.tag2), () => { k.stroke([[792, 972], [792, 1006]], LT + 1); tok25(k, 792, 1034, .9, 0); });
    CROWD2.forEach((f, i) => FIG(k, t, P, [Q.crowd2[Math.min(i, 2)], Q.crowd2[Math.min(i, 2)] + .22], f, i));
    CROWD2B.forEach((f, i) => FIG(k, t, P, [Q.crowd2[2], Q.crowd2[2] + .22], f, i + 3));
  },
  cam: t => push(3.1, 5.26, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── M: the stranger drops a letter in the store's mailbox; chú Tào takes it and reads (B3) ─────────────
export const M = {
  id: 'M',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); },
  dyn(k, t, P) {
    reveal(k, [440, 760, 920, 1250], rev(t, Q.kho3), () => khoLuong13(k, 680, 1240, 1.15));
    // the door is barred: two crossing planks (the store is shut to him)
    if (t >= Q.bar3[0]) reveal(k, [600, 1040, 770, 1240], rev(t, Q.bar3), () => { thickPoly(k, [[608, 1060], [752, 1214]], 16, 'G'); thickPoly(k, [[752, 1060], [608, 1214]], 16, 'G'); });
    reveal(k, [160, 960, 400, 1250], rev(t, Q.kho3), () => mailbox(k, 300, 1246, 1.25, { fill: null, roof: 'G', n: t >= Q.letterIn3[1] ? 1 : 0, ink: true }));
    // the stranger walks in from the left to the mailbox
    if (t >= Q.stranger3[0]) {
      const x = lerp(70, 168, eio(clamp((t - Q.stranger3[0]) / (Q.stranger3[1] - Q.stranger3[0]))));
      const gone = t >= Q.tao3[0] + .3, ox = gone ? lerp(x, 40, clamp((t - Q.tao3[0] - .3) / .6)) : x;
      reveal(k, [ox - 130, 800, ox + 130, 1250], rev(t, [Q.stranger3[0], Q.stranger3[0] + .25]), () => put(k, 'nguoiLa', ox, 1256 + bob(P + 1), .7, 1));
    }
    if (t >= Q.letterIn3[0] && t < Q.letterIn3[1]) { const u = (t - Q.letterIn3[0]) / (Q.letterIn3[1] - Q.letterIn3[0]); letterSeal28(k, lerp(220, 300, u), lerp(1130, 1070, u), 56, 40, 'none', 2, -.2); }
    // chú Tào comes out, holds the letter open and reads it
    reveal(k, [330, 780, 560, 1260], rev(t, Q.tao3), () => { put(k, 'chuTao', 470, 1256 + bob(P), .72, 1); letterSeal28(k, 505, 1110, 120, 90, 'none', 3, -.06); });
    if (t >= Q.sacks3[0]) reveal(k, [440, 1130, 640, 1270], rev(t, Q.sacks3), () => { sack25(k, 560, 1262, .5, 0, false); sack25(k, 625, 1266, .5, 0, false); sack25(k, 592, 1222, .5, .05, false); });
  },
  cam: t => push(5.56, 11.08, 1.0, 1.03, 540, 960, 1000, 520)(t),
};
import { thickPoly } from './props4.js';

// ───────────── X: the sacks leave the village (B4). Chú Tào, content, writes in the book; the cart goes out behind the bamboo ─────────────
export const X = {
  id: 'X',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 101); },
  dyn(k, t, P) {
    reveal(k, [120, 700, 700, 1250], rev(t, Q.gate4), () => gateCho25(k, 400, 1236, .95));
    reveal(k, [60, 780, 280, 1260], rev(t, Q.tao4), () => put(k, 'chuTao', 160, 1258 + bob(P), .72, 1));
    if (t < Q.nod4[0]) reveal(k, [180, 1050, 340, 1180], rev(t, Q.tao4), () => letterSeal28(k, 265, 1120, 120, 90, 'none', 3, -.06));
    if (t >= Q.nod4[0]) reveal(k, [180, 1050, 340, 1180], rev(t, Q.nod4), () => { thinBook(k, 262, 1130, .55, 200, 110); k.stroke([[300, 1090], [330, 1060]], LT + 2); });
    if (t >= Q.cart4[0]) { const x = lerp(360, 760, eio(clamp((t - Q.cart4[0]) / (Q.cart4[1] - Q.cart4[0])))); reveal(k, [x - 220, 900, x + 340, 1250], rev(t, [Q.cart4[0], Q.cart4[0] + .2]), () => cart28(k, x, 1240 + bob(P), .8, 5)); }
    if (t >= Q.cart4[0]) hedge28(k, 800, 900, 1240, 5);
  },
  cam: t => push(11.38, 15.22, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── C: cụ Bá holds the letter, frowning; on the low table two letters of the same hand; nobody can tell (B5) ─────────────
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 111); },
  dyn(k, t, P) {
    reveal(k, [60, 740, 520, 1260], rev(t, Q.cuba5), () => putO(k, 'cuBa', 290, 1258 + bob(P), .98, 1, { scroll: true, stroke: P % 3 }));
    reveal(k, [500, 930, 900, 1250], rev(t, Q.scrolls5), () => { table(k, 540, 880, 1170, 1250); scroll28(k, 610, 1030, 130, 200); scroll28(k, 800, 1030, 130, 200); });
    Q.q5.forEach((tt, i) => { if (t >= tt) reveal(k, [500 + i * 150, 780, 700 + i * 150, 930], rev(t, [tt, tt + .2]), () => qMark(k, [610, 705, 800][i], 850, 1.5)); });
  },
  cam: t => push(15.52, 18.88, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── D1: cụ Bá's own seal: out of its box once, then locked in (B6, first half) ─────────────
export const D1 = {
  id: 'D1',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 121); },
  dyn(k, t, P) {
    reveal(k, [60, 740, 520, 1260], rev(t, Q.cuba6), () => putO(k, 'cuBa', 270, 1258 + bob(P), .98, 1, { stroke: P % 3 }));
    reveal(k, [520, 930, 900, 1250], rev(t, Q.box6), () => table(k, 480, 900, 1090, 1250));
    const locked = t >= Q.lock6[0];
    reveal(k, [540, 800, 900, 1100], rev(t, Q.box6), () => sealBox28(k, 770, 1090, locked ? 1.1 : 1.0, !locked, false));
    if (t >= Q.seal6[0] && !locked) reveal(k, [480, 940, 640, 1100], rev(t, Q.seal6), () => sealStamp28(k, 560, 1090, 1.5));
    if (locked) reveal(k, [700, 900, 860, 1080], rev(t, Q.lock6), () => padlock(k, 770, 940, 1.9));
  },
  cam: t => push(19.18, 21.76, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── D2: the sample board hangs at the communal house; chú Tào compares a letter; a mismatching seal is refused; the price: a seal can be copied (B6, second half) ─────────────
export const D2 = {
  id: 'D2',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1100, 131); },
  dyn(k, t, P) {
    reveal(k, [240, 620, 900, 1110], rev(t, Q.dinh6), () => k.at(560, 1100, .86, 1, () => dinh(k), 720, 1066));
    reveal(k, [90, 880, 360, 1260], rev(t, Q.board6), () => boardSeal28(k, 220, 1262, 1.0));
    const bad = t >= Q.bad6[0];
    reveal(k, [440, 800, 740, 1260], rev(t, Q.tao6), () => { put(k, 'chuTao', 650, 1262 + bob(P), .8, -1); letterSeal28(k, 565, 1110, 130, 96, bad ? 'bad' : 'ok', 3, .05); });
    if (t >= Q.cmp6[0] && !bad) reveal(k, [340, 940, 560, 1080], rev(t, Q.cmp6), () => tick28(k, 430, 1010, 38, true));
    if (t >= Q.x6[0]) reveal(k, [490, 1030, 650, 1180], rev(t, Q.x6), () => bigXR13(k, 515, 1060, 620, 1155, 13));
    if (t >= Q.stranger6[0]) reveal(k, [690, 900, 900, 1270], rev(t, Q.stranger6), () => put(k, 'nguoiLa', 820, 1264 + bob(P + 1), .6, -1));
    if (t >= Q.copy6[0]) reveal(k, [700, 1100, 900, 1270], rev(t, Q.copy6), () => { sealStamp28(k, 740, 1236, .8); letterSeal28(k, 760, 1262, 100, 40, 'ok', 1); });
  },
  cam: t => push(22.3, 27.9, 1.0, 1.03, 540, 960, 1010, 540)(t),
};

// ───────────── K: the closing print (B13). chú Tào compares the letter at the sample board under the communal house ─────────────
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 880, 141); },
  dyn(k, t, P) {
    reveal(k, [200, 480, 920, 900], rev(t, Q.dinh13), () => k.at(560, 884, .84, 1, () => dinh(k), 720, 1066));
    boardSeal28(k, 240, 1062, .8);
    reveal(k, [460, 700, 760, 1070], rev(t, Q.tao13), () => { put(k, 'chuTao', 640, 1064 + bob(P), .6, -1); letterSeal28(k, 580, 930, 110, 80, 'ok', 3, .05); });
    tick28(k, 410, 860 + 70, 30, true);
  },
  cam: t => push(70.48, 74.96, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B14). A quiet market: the stall nearly idle, an hourglass, people looking at each other ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 151); },
  dyn(k, t, P) {
    reveal(k, [60, 700, 560, 1250], rev(t, Q.tease), () => stall25(k, 300, 1248, .8));
    reveal(k, [220, 900, 420, 1260], rev(t, Q.hai14), () => put(k, 'baHai', 310, 1226 + bob(P), .62, 1));
    [['danNonLa', 640, 1258, .78, -1], ['danQuaiThao', 770, 1262, .78, -1], ['beHaiBui', 870, 1262, .7, -1]].forEach((f, i) => FIG(k, t, P, [Q.ppl14[i], Q.ppl14[i] + .22], f, i));
    if (t >= Q.glass14[0]) reveal(k, [190, 540, 420, 820], rev(t, Q.glass14), () => hourglass(k, 300, 650, 1.6, [3, 2, 2, 2][Math.floor(t * 2) % 4]));
    Q.q14.forEach((tt, i) => { if (t >= tt) reveal(k, [[600, 730, 840][i], 800, [700, 830, 940][i], 940], rev(t, [tt, tt + .2]), () => qMark(k, [650, 780, 880][i], 870, 1.6)); });
  },
  cam: t => push(75.26, 78.62, 1.0, 1.04, 540, 960, 1000, 560)(t),
};

export const FRONT = { H, S, M, X, C, D1, D2, K, T };
