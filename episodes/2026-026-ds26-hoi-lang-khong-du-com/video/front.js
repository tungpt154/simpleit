// Front sheets (the village prints) of ds26 "Hội làng không đủ cơm". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (the yard full of guests, empty trays, the empty pot) · S the village at the festival (gate, dinh, flags, drum, guests arriving) · V the gate with the almost empty tube, the queue, guests turned back ·
//         N the kitchen cannot keep up (empty trays in a row, hourglasses, the old and the child) · C a borrowed kitchen: fire, rice, the hourglass · G cut the side dishes, plain trays, elders first, the late guest, the missing dishes ·
//         K the closing print (every tray has its rice) · T the teaser (the grain store, a stranger in the doorway).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the cast colours, the nem rolls and the core of a flame; roofs red or teal, mats red, soup / leaves teal.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, dinh, mat } from './common.js';
import { reveal } from './props.js';
import { ground9 } from './props9.js';
import { hourglass, arrow10, sun10 } from './props10.js';
import { bigXR13 } from './props13.js';
import { put, gateCho25, phuon25, tube25, tok25, mam26, bep26, pot26, trong26, gay26, tea26, kho26, ban26, gio26, nem26, bowl26, dashPoly26 } from './props26.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const lerpT = (t, a, b, x0, x1) => lerp(x0, x1, eio(clamp((t - a) / (b - a))));
// a figure that appears with the sweep reveal: [who, x, by, s, dir]
const FIG = (k, t, P, win, f, i = 0) => { const [who, x, by, s, dir] = f; reveal(k, [x - 120 * s * 1.5, by - 440 * s, x + 120 * s * 1.5, by + 10], rev(t, win), () => put(k, who, x, by + bob(P + i), s, dir)); };
const nm = ['danNonLa', 'danQuaiThao', 'beHaiBui'];

// ───────────── H: the hook (B1). The yard of the communal house is full of guests; the trays are empty; in the kitchen the rice pot is bare and the smoke rises ─────────────
// rows: figures stand behind the trays (the trays are drawn after them so they hide the legs)
const H_A = { mam: [250, 430, 610], by: 1050, s: .56, fig: [[170, 'danNonLa', 1], [335, 'danQuaiThao', 1], [345, 'danNonLa', -1], [520, 'danNonLa', 1], [530, 'beHaiBui', -1], [690, 'danQuaiThao', -1]], fy: 1028, fs: .5 };
const H_B = { mam: [215, 460, 705], by: 1218, s: .84, fig: [[110, 'danQuaiThao', 1], [330, 'danNonLa', 1], [350, 'danQuaiThao', -1], [590, 'danNonLa', 1], [590, 'danNonLa', -1], [790, 'beHaiBui', -1]], fy: 1190, fs: .66 };
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 71); },
  dyn(k, t, P) {
    k.at(470, 880, .68, 1, () => dinh(k), 720, 1066);
    mat(k, 430, 985, 1052, 560, 640);
    H_A.fig.forEach(([x, who, d], i) => put(k, who, x, H_A.fy + bob(P + i), H_A.fs, d));
    H_A.mam.forEach(x => mam26(k, x, H_A.by, H_A.s));
    mat(k, 430, 1130, 1226, 740, 860);
    H_B.fig.forEach(([x, who, d], i) => put(k, who, x, H_B.fy + bob(P + i + 1), H_B.fs, d));
    H_B.mam.forEach(x => mam26(k, x, H_B.by, H_B.s));
    bep26(k, 765, 1000, .5, P, { pot: 'empty', fire: false, steam: false, smoke: true });
  },
  cam: t => push(0, 2.4, 1.0, 1.04, 540, 960, 1030, 560)(t),
};

// ───────────── S: the village at the festival (B2): the gate with the old man and his tube, the dinh, flags, the drum; guests arrive ─────────────
const LOCALS = [[['danNonLa', 150, 1262, .5, 1], ['danQuaiThao', 420, 1258, .48, 1]], [['beHaiBui', 330, 1262, .5, 1], ['danNonLa', 480, 1226, .4, 1]], [['danQuaiThao', 215, 1228, .4, 1], ['danNonLa', 560, 1262, .5, -1]]];
const GUESTS = [[['danNonLa', 820, 1262, .52, -1], ['danQuaiThao', 750, 1258, .5, -1]], [['danNonLa', 690, 1264, .54, -1], ['beHaiBui', 640, 1262, .5, -1], ['danQuaiThao', 830, 1226, .42, -1]], [['danQuaiThao', 560, 1226, .42, -1], ['danNonLa', 760, 1226, .42, -1]], [['beHaiBui', 840, 1196, .4, -1], ['danNonLa', 640, 1196, .38, -1], ['danQuaiThao', 330, 1226, .4, 1]]];
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    for (let i = 0; i < 8; i++) if (t >= Q.flags2[i]) reveal(k, [100 + i * 100 - 14, 700, 100 + i * 100 + 90, 1010], rev(t, [Q.flags2[i], Q.flags2[i] + .12]), () => phuon25(k, 100 + i * 100, 1010, 740 + (i % 3) * 16, i % 2 ? 'G' : 'R', P + i));
    reveal(k, [60, 640, 600, 1250], rev(t, Q.gate2), () => gateCho25(k, 310, 1236, .8));
    reveal(k, [490, 740, 880, 1020], rev(t, Q.dinh2), () => k.at(700, 1012, .5, 1, () => dinh(k), 720, 1066));
    reveal(k, [400, 880, 580, 1250], rev(t, Q.cong2), () => put(k, 'ongCong', 490, 1244 + bob(P), .62, 1));
    reveal(k, [550, 880, 700, 1250], rev(t, [Q.cong2[0] + .1, Q.cong2[1] + .1]), () => tube25(k, 585, 1244, .62, { rows: 7 }));
    reveal(k, [560, 880, 780, 1250], rev(t, Q.drum2), () => trong26(k, 690, 1240, .7));
    LOCALS.forEach((wave, w) => wave.forEach((f, i) => FIG(k, t, P, [Q.locals2[w], Q.locals2[w] + .25], f, i + w)));
    GUESTS.forEach((wave, w) => wave.forEach((f, i) => FIG(k, t, P, [Q.guests2[w], Q.guests2[w] + .25], f, i + w)));
    Q.guests2.forEach((tt, i) => { if (t >= tt && t < tt + .5) reveal(k, [650, 1070, 900, 1130], rev(t, [tt, tt + .2]), () => arrow10(k, 860 - i * 30, 1100, 740 - i * 30, 1100, 7)); });
  },
  cam: t => push(2.7, 7.2, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: the gate, the old man beside the almost empty tube; the queue grows; two guests are turned back (B3) ─────────────
const QUEUE3 = [['danNonLa', 620, 1264, .62, -1], ['danQuaiThao', 700, 1260, .6, -1], ['danNonLa', 770, 1264, .62, -1], ['beHaiBui', 825, 1262, .52, -1], ['danQuaiThao', 665, 1210, .46, -1], ['danNonLa', 740, 1208, .46, -1], ['danQuaiThao', 810, 1206, .44, -1], ['danNonLa', 585, 1212, .44, -1]];
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); },
  dyn(k, t, P) {
    reveal(k, [160, 640, 700, 1250], rev(t, Q.gate3), () => gateCho25(k, 430, 1236, .95));
    reveal(k, [60, 880, 270, 1250], rev(t, Q.cong3), () => put(k, 'ongCong', 140, 1244 + bob(P), .66, 1));
    reveal(k, [190, 880, 330, 1250], rev(t, Q.tube3), () => tube25(k, 250, 1244, .7, { rows: t >= Q.tok3[1] ? 1 : 2 }));
    if (t >= Q.tok3[0] && t < Q.tok3[0] + .3) { const u = (t - Q.tok3[0]) / .3; tok25(k, lerp(250, 360, u), lerp(1060, 1100, u) - 70 * Math.sin(u * Math.PI), .8, u * 2); }
    // the first guest at the gate has his token
    reveal(k, [280, 880, 450, 1250], rev(t, [Q.tok3[0], Q.tok3[0] + .3]), () => put(k, 'danNonLa', 380, 1262 + bob(P + 1), .68, 1));
    [0, 1, 2, 3].forEach(w => QUEUE3.slice(w * 2, w * 2 + 2).forEach((f, i) => FIG(k, t, P, [Q.queue3[w], Q.queue3[w] + .25], f, i + w)));
    // two guests are turned back: they swing round and walk away along the road, a dotted arrow behind them
    if (t >= Q.turn3[0]) reveal(k, [400, 1020, 560, 1290], rev(t, [Q.turn3[0], Q.turn3[0] + .25]), () => put(k, 'danQuaiThao', 470, 1278 + bob(P), .52, 1));
    if (t >= Q.turn3[1]) reveal(k, [500, 1020, 660, 1290], rev(t, [Q.turn3[1], Q.turn3[1] + .25]), () => put(k, 'danNonLa', 565, 1280 + bob(P + 1), .52, 1));
    if (t >= Q.turn3[2]) reveal(k, [380, 990, 700, 1050], rev(t, [Q.turn3[2], Q.turn3[2] + .2]), () => arrow10(k, 400, 1022, 640, 1022, 8));
  },
  cam: t => push(7.48, 11.1, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: too many guests, the kitchen cannot keep up (B4): three empty trays in a row with an hourglass over each, a crowd pressing in, one small kitchen, the old and the child ─────────────
const MAM4 = [[190, 930], [400, 930], [610, 930]];
const CROWD4 = [
  [['danNonLa', 95, 912, .46, 1], ['danQuaiThao', 295, 910, .46, 1], ['danNonLa', 505, 912, .46, -1], ['danQuaiThao', 715, 910, .46, -1]],
  [['danQuaiThao', 310, 1160, .56, 1], ['danNonLa', 395, 1166, .56, -1], ['danNonLa', 480, 1160, .56, 1], ['beHaiBui', 555, 1164, .5, -1]],
  [['danNonLa', 345, 1272, .62, 1], ['danQuaiThao', 440, 1276, .62, 1], ['danNonLa', 535, 1272, .62, -1], ['danQuaiThao', 625, 1276, .62, -1]],
];
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 101); },
  dyn(k, t, P) {
    CROWD4[0].forEach((f, i) => FIG(k, t, P, [Q.crowd4[0], Q.crowd4[0] + .25], f, i));
    MAM4.forEach(([x, y], i) => { if (t >= Q.mam4[i]) reveal(k, [x - 140, y - 100, x + 140, y + 6], rev(t, [Q.mam4[i], Q.mam4[i] + .15]), () => mam26(k, x, y, .8)); });
    CROWD4.slice(1).forEach((wave, w) => wave.forEach((f, i) => FIG(k, t, P, [Q.crowd4[w + 1], Q.crowd4[w + 1] + .25], f, i + w)));
    // the kitchen: one pot, a cook, thin smoke
    reveal(k, [610, 640, 890, 1250], rev(t, Q.bep4), () => bep26(k, 750, 1236, .56, P, { pot: 'empty', fire: true, steam: false, smoke: t >= Q.smoke4 }));
    reveal(k, [750, 880, 880, 1250], rev(t, Q.cook4), () => put(k, 'danNonLa', 815, 1256 + bob(P), .46, -1));
    // the trays wait for each other: an hourglass above each, dotted arrows from tray to tray
    Q.glass4.forEach((tt, i) => { if (t >= tt) reveal(k, [MAM4[i][0] - 60, MAM4[i][1] - 380, MAM4[i][0] + 60, MAM4[i][1] - 200], rev(t, [tt, tt + .2]), () => hourglass(k, MAM4[i][0], MAM4[i][1] - 290, .62, [3, 2, 1][i])); });
    Q.chain4.forEach((tt, i) => { if (t >= tt && i < 2) reveal(k, [MAM4[i][0] + 40, MAM4[i][1] - 120, MAM4[i + 1][0] - 40, MAM4[i][1] - 30], rev(t, [tt, tt + .2]), () => dashPoly26(k, [[MAM4[i][0] + 100, MAM4[i][1] - 60], [MAM4[i + 1][0] - 100, MAM4[i + 1][1] - 60]], 5, 14, 10)); });
    // the old woman with her stick and a child at her skirt, hungry since the morning (a low sun at the top left)
    reveal(k, [80, 780, 360, 1300], rev(t, Q.elder4), () => { put(k, 'danQuaiThao', 170, 1276 + bob(P + 2), .74, 1); gay26(k, 245, 1276, 196, 1); put(k, 'beHaiBui', 250, 1280 + bob(P), .62, 1); });
    reveal(k, [740, 500, 860, 640], rev(t, Q.sun4), () => sun10(k, 800, 560, 40));
  },
  cam: t => push(11.38, 16.6, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── C: a borrowed kitchen (B5): the new hearth, people from another hamlet, the fire, rice washed, the lid on, the hourglass ─────────────
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 111); },
  dyn(k, t, P) {
    reveal(k, [230, 560, 820, 1250], rev(t, Q.bep5), () => bep26(k, 520, 1244, 1.12, P, {
      pot: t >= Q.lid5[0] ? 'lid' : t >= Q.fire5[0] ? 'water' : 'empty', fire: t >= Q.fire5[0], steam: t >= Q.steam5, smoke: t >= Q.fire5[0] + .1,
    }));
    // three helpers arrive from the right with baskets, one after another
    [['danQuaiThao', 770, 1266, .62, -1], ['danNonLa', 820, 1262, .6, -1], ['danQuaiThao', 715, 1264, .6, -1]].forEach((f, i) => FIG(k, t, P, [Q.arrive5[i], Q.arrive5[i] + .25], f, i));
    reveal(k, [650, 1090, 880, 1140], rev(t, [Q.arrive5[0], Q.arrive5[0] + .25]), () => arrow10(k, 850, 1110, 730, 1110, 7));
    // the rice is washed in a basin at the left (water drops)
    reveal(k, [60, 960, 330, 1290], rev(t, Q.wash5), () => {
      put(k, 'danNonLa', 110, 1266 + bob(P + 1), .66, 1);
      k.shape(ell(225, 1266, 70, 18, 16), null, { w: LT + 2 }); k.shape(ell(225, 1266, 56, 11, 16), 'G', { w: LT - .6 });
      for (let i = 0; i < 3; i++) k.dot('K', 200 + i * 24, 1264 + (i % 2) * 3, 3);
      [0, 1, 2].forEach(i => k.stroke(q([175 + i * 50, 1214 + (P + i) % 3 * 3], [181 + i * 50, 1230], [177 + i * 50, 1244], 3), LT));
    });
    // the hourglass: sand runs while we wait
    reveal(k, [680, 540, 880, 860], rev(t, Q.glass5), () => hourglass(k, 790, 680, 1.25, [3, 2, 1, 0][cnt(t, Q.sand5)]));
  },
  cam: t => push(16.88, 22.02, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── G: the village cuts the side dishes and serves plain trays (B6) ─────────────
const MAM6 = [[330, 1000, 1.1], [610, 1000, 1.1], [470, 1150, 1.4]];
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1240, 121); },
  dyn(k, t, P) {
    k.at(540, 830, .56, 1, () => dinh(k), 720, 1066);
    // the side dishes on a table: giò and nem, crossed out, then taken away
    if (t < Q.gone6[1]) {
      const fade = t >= Q.gone6[0] ? 1 - rev(t, Q.gone6) : 1;
      reveal(k, [180, 880, 780, 1260], rev(t, Q.board6), () => {
        ban26(k, 270, 770, 1030, 200);
        if (fade > .4) { gio26(k, 400, 995, 1.6); nem26(k, 630, 990, 1.6); }
        if (t >= Q.xGio[0]) reveal(k, [290, 900, 520, 1060], rev(t, Q.xGio), () => bigXR13(k, 300, 905, 505, 1050, 13));
        if (t >= Q.xNem[0]) reveal(k, [540, 900, 760, 1060], rev(t, Q.xNem), () => bigXR13(k, 550, 905, 745, 1050, 13));
      });
      // the cook who cuts them
      reveal(k, [100, 780, 300, 1300], rev(t, Q.cook6), () => put(k, 'danNonLa', 190, 1272 + bob(P), .72, 1));
    }
    // three plain trays: rice, soup, greens (and, at the end, the dashed shapes of the dishes that are missing)
    MAM6.forEach(([x, y, s], i) => {
      if (t < Q.mam6[i]) return;
      const it = { rice: t >= Q.rice6[i], soup: t >= Q.canh6[i], rau: t >= Q.rau6[i], ghost: t >= Q.ghost6[i] };
      reveal(k, [x - 190, y - 230, x + 190, y + 6], rev(t, [Q.mam6[i], Q.mam6[i] + .2]), () => mam26(k, x, y, s, it, P));
    });
    // the old woman and the child are served first
    reveal(k, [80, 800, 380, 1300], rev(t, Q.elder6), () => {
      put(k, 'danQuaiThao', 175, 1276 + bob(P), .76, 1); gay26(k, 252, 1276, 196, 1); put(k, 'beHaiBui', 275, 1280 + bob(P + 1), .62, 1);
      if (t >= Q.serve6[0]) bowl26(k, 230, 1141, 18, 'rice');
      if (t >= Q.serve6[1]) bowl26(k, 316, 1168, 15, 'rice');
    });
    // the late guest gets a bowl of tea, then goes home with a dotted arrow pointing to tomorrow (a sun)
    if (t >= Q.late6[0]) {
      const going = t >= Q.leave6[0];
      reveal(k, [640, 780, 920, 1300], rev(t, [Q.late6[0], Q.late6[1]]), () => { put(k, 'danNonLa', 800, 1278 + bob(P), .66, going ? 1 : -1); });
      if (t >= Q.tea6[0]) reveal(k, [440, 1150, 780, 1295], rev(t, [Q.tea6[0], Q.tea6[1]]), () => tea26(k, 540, 1280, .9, P));
      if (going) reveal(k, [730, 640, 880, 1010], rev(t, [Q.leave6[0], Q.leave6[0] + .3]), () => { sun10(k, 800, 740, 34); dashPoly26(k, q([815, 1000], [850, 900], [815, 790], 8), 5, 12, 9); });
    }
  },
  cam: t => push(22.3, 32.46, 1.0, 1.02, 540, 960, 985, 560)(t),
};

// ───────────── K: the closing print (B12). Every tray has its bowl of rice, soup and greens; the old and the child are at the first tray ─────────────
const MAMK = [[250, 905], [500, 905], [750, 905], [370, 1030], [630, 1030]];
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1085, 131); },
  dyn(k, t, P) {
    k.at(540, 700, .6, 1, () => dinh(k), 720, 1066);
    MAMK.forEach(([x, y], i) => { if (t >= Q.mamK[i]) reveal(k, [x - 140, y - 190, x + 140, y + 6], rev(t, [Q.mamK[i], Q.mamK[i] + .16]), () => mam26(k, x, y, .8, { rice: 1, soup: 1, rau: 1 }, P)); });
    [['danNonLa', 130, 940, .5, 1], ['danQuaiThao', 370, 930, .5, -1], ['danNonLa', 630, 930, .5, 1], ['beHaiBui', 840, 940, .46, -1], ['danQuaiThao', 215, 1095, .6, 1], ['beHaiBui', 505, 1090, .5, -1], ['danNonLa', 790, 1095, .6, -1]]
      .forEach((f, i) => FIG(k, t, P, [Q.figK[i % 5] + (i > 4 ? .2 : 0), Q.figK[i % 5] + .22 + (i > 4 ? .2 : 0)], f, i));
  },
  cam: t => push(67.54, 70.6, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B13). The grain store, the door ajar; a stranger without a face walks in (a few villagers crowd the road) ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1160, 141); },
  dyn(k, t, P) {
    reveal(k, [200, 560, 880, 1180], rev(t, Q.tease), () => kho26(k, 540, 1130, 1.5, rev(t, Q.doorOpen)));
    [['danNonLa', 130, 1250, .46, 1], ['danQuaiThao', 215, 1254, .44, 1], ['beHaiBui', 290, 1252, .4, 1], ['danNonLa', 840, 1252, .44, -1], ['danQuaiThao', 770, 1256, .44, -1]]
      .forEach((f, i) => FIG(k, t, P, [Q.crowdT[i % 3] + (i > 2 ? .1 : 0), Q.crowdT[i % 3] + .25 + (i > 2 ? .1 : 0)], f, i));
    // the stranger walks up to the door and stands in the doorway, half behind the open leaf
    const u = eio(rev(t, Q.strangerIn));
    if (t >= Q.strangerIn[0] - .1) put(k, 'nguoiLa', lerp(300, 560, u), 1130 + 100 * (1 - u) + bob(P), lerp(.62, .66, u), 1);
    // the open door leaf stands in front of him (drawn again on top)
    if (u > .85 && t >= Q.doorOpen[0]) { k.at(540, 1130, 1.5, 1, () => { const o = rev(t, Q.doorOpen), w = 70 * (1 - .5 * o); k.shape([[70, -176], [70 + w * .3 + 28 * o, -168], [70 + w * .3 + 28 * o, -8], [70, 0]], 'K', { w: LT + 1, sharp: true }); }); }
  },
  cam: t => push(70.88, 74.6, 1.0, 1.04, 540, 960, 1000, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
