// Front sheets (the village prints) of ds27 "Người lạ trong kho lương". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (the store door ajar, the faceless stranger among the sacks) · S the village gate after the festival · V the old gatekeeper asks "Anh là ai?" and knows every face ·
//         N the stranger says a name, the bar goes up · C the stranger walks through the village to the store, nobody asks · G the two questions (name tag, rights ledger) ·
//         K the closing print (a keeper with a ledger at the gate and at the store) · T the teaser (the clerk's table, the big letter).
// Colour rules: paper ground; yellow ONLY in the narrow strip of earth and the cast colours; gate roof teal, store roof red.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, bamboo, cloud, mat } from './common.js';
import { reveal, qMark, dots3, checkMark } from './props.js';
import { ground9 } from './props9.js';
import { hourglass, penIcon, farRoofs10 } from './props10.js';
import { forgeBuilding, anvil } from './props.js';
import { table, ledgerOpen } from './props7.js';
import { put, sack27, kho27, khoDoorRect, gateLang27, bunting27, speech27, theBai27, soQuyen27, soQuyenRowY, tick27, letter27, seal27, inkStone27, user27 } from './props27.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const lerpT = (t, a, b, x0, x1) => lerp(x0, x1, eio(clamp((t - a) / (b - a))));
// a figure that appears with the sweep reveal: [who, x, by, s, dir]
const FIG = (k, t, P, win, f, i = 0) => { const [who, x, by, s, dir] = f; reveal(k, [x - 120 * s * 1.5, by - 440 * s, x + 120 * s * 1.5, by + 10], rev(t, win), () => put(k, who, x, by + bob(P + i), s, dir)); };
const hedge = (k, xs, base, top, flip = 1) => xs.forEach((x, i) => bamboo(k, x, base, top + i * 26, (i % 2 ? 10 : -10) * flip, 18, 40 + i, true));

// ───────────── H: the hook (B1). The store door swings ajar; a faceless stranger stands among the sacks inside ─────────────
export const HK = { cx: 540, by: 1250, s: 1.7 };
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1250, 71); cloud(k, 250, 520, 1.0); cloud(k, 800, 580, .8); hedge(k, [72, 124], 1244, 720); hedge(k, [968, 916], 1244, 740, -1); },
  dyn(k, t, P) {
    const open = .8 * eio(rev(t, Q.doorOpen));
    kho27(k, HK.cx, HK.by, HK.s, { open });
    // sacks piled inside the doorway, the stranger among them
    const D = khoDoorRect(HK.cx, HK.by, HK.s);
    if (open > .05) {
      [[D.x0 + 52, D.y1 - 6, .6], [D.x1 - 52, D.y1 - 6, .6], [D.x0 + 66, D.y1 - 100, .5], [D.x1 - 66, D.y1 - 100, .5]].forEach(([x, y, s]) => sack27(k, x, y, s));
    }
    reveal(k, [D.x0 - 20, D.y0 - 20, D.x1 + 20, D.y1 + 10], rev(t, Q.strangerIn), () => put(k, 'nguoiLa', HK.cx, D.y1 - 4 + bob(P), .64, 1));
    // two sacks outside, one spilled grain-less on its side
    sack27(k, 160, 1268, .86); sack27(k, 232, 1276, .8, .35); sack27(k, 900, 1270, .86);
    // the sentence: a speech bubble with three dots (no words) from the stranger
    if (t >= Q.bubble1[0]) reveal(k, [200, 900, 480, 1130], rev(t, Q.bubble1), () => { speech27(k, 318, 1010, 92, 62, 478, 985); dots3(k, 318, 1010, 28, 3, 6); });
  },
  cam: t => push(0, 2.32, 1.0, 1.05, 540, 960, 1040, 540)(t),
};

// ───────────── S: the village gate after the festival (B2). Bunting still up, people in and out, the old gatekeeper on his stool ─────────────
const STREET = [   // four waves of people on the street, revealed one after the other (the left third stays free for the gatekeeper)
  [['danNonLa', 330, 1262, .5, 1], ['danQuaiThao', 420, 1256, .46, 1], ['beHaiBui', 500, 1262, .5, 1]],
  [['danQuaiThao', 590, 1258, .5, -1], ['danNonLa', 680, 1264, .52, -1], ['danNonLa', 770, 1258, .46, 1]],
  [['danNonLa', 860, 1262, .5, -1], ['danQuaiThao', 950, 1256, .46, -1], ['danNonLa', 380, 1226, .4, 1], ['danQuaiThao', 560, 1226, .4, -1]],
  [['beHaiBui', 460, 1226, .4, 1], ['nguoiLa', 700, 1230, .42, -1], ['danNonLa', 800, 1226, .4, -1], ['danNonLa', 910, 1224, .4, -1]],
];
const GATE_S = { cx: 580, by: 1236, s: 1.0 };
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); k.stroke([[70, 1236], [70, 590]], LT + 6, { taper: [.1, .3] }); k.stroke([[1005, 1236], [1005, 640]], LT + 6, { taper: [.1, .3] }); k.dot('R', 70, 584, 9); k.dot('R', 1005, 634, 9); },
  dyn(k, t, P) {
    const u = rev(t, Q.bunting2);
    if (u > 0) reveal(k, [60, 580, 1020, 860], u, () => bunting27(k, 72, 604, 1003, 654, 12, 50, 99, P));
    reveal(k, [300, 700, 860, 1250], rev(t, Q.gate2), () => gateLang27(k, GATE_S.cx, GATE_S.by, GATE_S.s, { bar: 1 }));
    reveal(k, [30, 880, 330, 1250], rev(t, Q.cong2), () => put(k, 'ongCong', 175, 1244 + bob(P), .72, 1));
    STREET.forEach((wave, w) => wave.forEach((f, i) => FIG(k, t, P, [Q.street2[w], Q.street2[w] + .25], f, i + w)));
  },
  cam: t => push(2.62, 6.4, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: the old gatekeeper asks "Anh là ai?" (B3). A small village: he knows every face (a tick above each) ─────────────
const GATE_V = { cx: 270, by: 1236, s: .98 };
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); cloud(k, 760, 560, .9); hedge(k, [985, 940], 1240, 900, -1); },
  dyn(k, t, P) {
    reveal(k, [30, 700, 560, 1250], rev(t, Q.gate3), () => gateLang27(k, GATE_V.cx, GATE_V.by, GATE_V.s));
    reveal(k, [440, 880, 640, 1250], rev(t, Q.cong3), () => put(k, 'ongCong', 545, 1244 + bob(P), .7, 1));
    // A walks up to the gatekeeper and stops; B and C wait behind
    const xA = lerpT(t, Q.vilA3[0], Q.vilA3[1], 980, 720);
    if (t >= Q.vilA3[0] - .1) put(k, 'danNonLa', xA, 1252 + bob(P + 1), .72, -1);
    reveal(k, [790, 900, 900, 1250], rev(t, Q.vilB3), () => put(k, 'danQuaiThao', 835, 1258 + bob(P), .66, -1));
    reveal(k, [880, 900, 1030, 1250], rev(t, Q.vilC3), () => put(k, 'beHaiBui', 945, 1260 + bob(P + 2), .66, -1));
    // his question: a bubble with a question mark
    if (t >= Q.bubble3[0] && t < Q.bubbleOff3) reveal(k, [440, 780, 780, 1020], rev(t, Q.bubble3), () => { speech27(k, 610, 880, 84, 64, 565, 985); qMark(k, 610, 882, 1.5); });
    [[720, 955], [835, 965], [945, 965]].forEach(([x, y], i) => { if (t >= Q.tick3[i]) reveal(k, [x - 50, y - 50, x + 50, y + 50], rev(t, [Q.tick3[i], Q.tick3[i] + .2]), () => tick27(k, x, y, 30)); });
  },
  cam: t => push(6.68, 11.18, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: the stranger says a name (B4). A bubble with a tiny village head; the gatekeeper hesitates (question mark), then the bar goes up ─────────────
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 101); cloud(k, 800, 560, 1.0); hedge(k, [985, 940], 1240, 900, -1); },
  dyn(k, t, P) {
    const bar = eio(rev(t, Q.bar4));
    reveal(k, [30, 700, 560, 1250], rev(t, Q.gate4), () => gateLang27(k, GATE_V.cx, GATE_V.by, GATE_V.s, { bar }));
    reveal(k, [440, 880, 640, 1250], rev(t, Q.cong4), () => put(k, 'ongCong', 545, 1244 + bob(P), .7, 1));
    const xS = lerpT(t, Q.str4[0], Q.str4[1], 1000, 790);
    if (t >= Q.str4[0] - .1) put(k, 'nguoiLa', xS, 1262 + bob(P + 1), .82, -1);
    if (t >= Q.bubble4[0] && t < Q.bubbleOff4) reveal(k, [660, 560, 960, 960], rev(t, Q.bubble4), () => { speech27(k, 800, 760, 130, 112, 800, 950); put(k, 'cuBa', 800, 868, .46, 1); });
    if (t >= Q.q4[0] && t < Q.qOff4) reveal(k, [490, 790, 610, 960], rev(t, Q.q4), () => qMark(k, 545, 900, 1.6));
  },
  cam: t => push(11.46, 16.9, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── C: the stranger walks through the village to the store (B5). Gate, forge, store; nobody asks (three dots above the smith and the storekeeper) ─────────────
const KHO_C = { cx: 810, by: 1240, s: .8 };
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 111); cloud(k, 540, 600, .9); },
  dyn(k, t, P) {
    reveal(k, [30, 780, 290, 1250], rev(t, Q.gate5), () => gateLang27(k, 120, 1240, .62, { bar: 1 }));
    reveal(k, [230, 840, 540, 1250], rev(t, Q.forge5), () => forgeBuilding(k, 380, 1240, 1.2, P));
    reveal(k, [500, 860, 650, 1250], rev(t, Q.forge5), () => { anvil(k, 545, 1240, .9); put(k, 'bacThiet', 600, 1240 + bob(P), .68, -1); });
    reveal(k, [620, 780, 1010, 1250], rev(t, Q.kho5), () => kho27(k, KHO_C.cx, KHO_C.by, KHO_C.s, { open: 0 }));
    reveal(k, [900, 860, 1030, 1250], rev(t, Q.kho5), () => put(k, 'chuTao', 975, 1246 + bob(P + 1), .6, -1));
    if (t >= Q.walk5[0] - .1) { const x = lerpT(t, Q.walk5[0], Q.walk5[1], 170, 735); put(k, 'nguoiLa', x, 1280 + bob(P + 2), .74, 1); }
    if (t >= Q.dots5[0]) reveal(k, [500, 790, 700, 940], rev(t, Q.dots5), () => { speech27(k, 600, 870, 56, 38, 600, 955); dots3(k, 600, 870, 20, 3, 4); });
    if (t >= Q.dots5b[0]) reveal(k, [880, 830, 1030, 980], rev(t, Q.dots5b), () => { speech27(k, 965, 900, 56, 38, 975, 985); dots3(k, 965, 900, 20, 3, 4); });
  },
  cam: t => push(17.2, 21.38, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── G: the two questions (B6). Village head on a mat strokes his beard; the name tag on a stand; the rights ledger; the store keepers ─────────────
export const BOOK6 = { x0: 58, y0: 1045, w: 545 };
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1290, 121); },
  dyn(k, t, P) {
    // zone A: the mat with the village head and a villager; the tag hangs from a stand
    mat(k, 270, 782, 826, 380, 440);
    reveal(k, [90, 380, 330, 820], rev(t, Q.cuBa6), () => { k.opt = { stroke: [0, 1, 2][P % 3] }; CAST.cuBa.draw(k, 200, 806 + bob(P), .78, 1); k.opt = {}; });
    reveal(k, [330, 480, 520, 820], rev(t, Q.vil6), () => put(k, 'danNonLa', 420, 808 + bob(P + 1), .68, -1));
    if (t >= Q.tick6[0]) reveal(k, [370, 400, 470, 500], rev(t, Q.tick6), () => tick27(k, 420, 480, 30));
    reveal(k, [610, 420, 850, 840], rev(t, Q.tag6), () => {
      k.stroke([[780, 838], [780, 480]], LT + 6, { taper: [.1, .3] }); k.stroke([[780, 490], [640, 490]], LT + 5, { taper: [.2, .1] }); k.rect(742, 832, 818, 846, 'K', { w: LT });
      theBai27(k, 640, 600, 1.0, .06);
    });
    // zone B: the rights ledger (rows are written in) and the store with its two keepers
    reveal(k, [BOOK6.x0 - 20, BOOK6.y0 - 20, BOOK6.x0 + BOOK6.w + 40, BOOK6.y0 + 270], rev(t, Q.book6), () => soQuyen27(k, BOOK6.x0, BOOK6.y0, BOOK6.w, 3));
    reveal(k, [650, 940, 1000, 1300], rev(t, Q.kho6), () => kho27(k, 815, 1285, .55, { open: .3 }));
    reveal(k, [610, 1090, 720, 1300], rev(t, Q.tao6), () => put(k, 'chuTao', 680, 1283 + bob(P), .46, 1));
    reveal(k, [900, 1090, 1030, 1300], rev(t, Q.lanh6), () => put(k, 'ongLanh', 962, 1283 + bob(P + 1), .46, -1));
    if (t >= Q.glass6[0]) hourglass(k, 815, 1055, .8, [3, 2, 1][clamp(Math.floor((t - Q.glass6[0]) / .35), 0, 2)]);
    if (t >= Q.pen6[0]) reveal(k, [540, 1010, 640, 1100], rev(t, Q.pen6), () => tick27(k, 585, 1060, 30));
  },
  cam: t => push(21.66, 34.9, 1.0, 1.02, 540, 960, 985, 560)(t),
};

// ───────────── K: the closing print (B12). A keeper with a ledger at the gate and at the store; people go through one by one ─────────────
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 955, 131); farRoofs10(k, 90, 990, 760, 9); },
  dyn(k, t, P) {
    bunting27(k, 72, 520, 1003, 560, 12, 40, 99, P);
    reveal(k, [30, 560, 450, 1020], rev(t, Q.gateK), () => gateLang27(k, 245, 1004, .72, { bar: 1 }));
    reveal(k, [440, 600, 640, 1020], rev(t, Q.keepK), () => { put(k, 'ongCong', 505, 1010 + bob(P), .56, 1); table(k, 565, 645, 930, 1004); ledgerOpen(k, 572, 868, 638, 925, { rows: 2, oldRows: 2 }); });
    reveal(k, [640, 640, 1010, 1020], rev(t, Q.khoK), () => kho27(k, 800, 1004, .6, { open: 0 }));
    reveal(k, [880, 800, 1010, 1020], rev(t, Q.keepK), () => put(k, 'ongLanh', 958, 1012 + bob(P + 1), .5, -1));
    [['danNonLa', 345, 1030, .5, 1], ['danQuaiThao', 705, 1032, .5, 1]].forEach((f, i) => { if (t >= Q.streamK[i * 2]) FIG(k, t, P, [Q.streamK[i * 2], Q.streamK[i * 2] + .25], f, i); });
  },
  cam: t => push(68.4, 71.26, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B13). The clerk's table: a big letter, a brush and an ink stone; the storekeeper scratches his head ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1100, 141); },
  dyn(k, t, P) {
    reveal(k, [40, 880, 940, 1130], rev(t, Q.tease), () => { table(k, 360, 940, 960, 1110); });
    reveal(k, [60, 640, 320, 1130], rev(t, Q.tao13), () => put(k, 'chuTao', 200, 1114 + bob(P), .9, 1));
    reveal(k, [330, 450, 920, 960], rev(t, Q.letter13), () => { k.stroke([[640, 470], [395, 532]], LT + 1); k.stroke([[640, 470], [885, 512]], LT + 1); k.dot('K', 640, 468, 8); letter27(k, 640, 710, 500, 360, -.05); });
    if (t >= Q.brush13[0]) reveal(k, [780, 860, 940, 970], rev(t, Q.brush13), () => { inkStone27(k, 880, 960, 1.0); penIcon(k, 760, 930, .8, -.35); });
    if (t >= Q.seal13T[0]) reveal(k, [730, 730, 880, 880], rev(t, Q.seal13T), () => seal27(k, 800, 800, 46, -.05));
  },
  cam: t => push(71.52, 74.9, 1.0, 1.04, 540, 960, 1000, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
