// Front sheets (the village prints) of ds30 "Đêm kho lương cháy". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
// Sheets: H the hook (night, both buildings burn) · S the village by day (kho + gian đình, the book and its copy) · V an ordinary day (a page is torn, the copy opens) · N the night of the fire (drum, buckets, both books burn) ·
//         C the morning after (ruins, ash, bà Hai and bác Thiết) · G1 cụ Bá's rule (ten days, the chest crosses the bridge) · G2 (at most ten days lost, three days to reopen) · G3 (the rehearsal, the cost) ·
//         K the closing print (the store rebuilt, the chest opened) · R the retrospective (eleven little prints) · T the teaser (the village from above, roads, carts).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the cast colours and the core of a flame; roofs teal; the night sky is a flat black block.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, bamboo, cloud, sun } from './common.js';
import { reveal, qMark, checkMark } from './props.js';
import { ground9, thinBook, dashedInk, fireOnBook } from './props9.js';
import { hourglass, arrow10, farRoofs10, miniHouse, pageLeaf10 } from './props10.js';
import { baoGao13, songNuoc13, dashedRect13, bigXR13 } from './props13.js';
import { miniBridge, thickBook } from './props8.js';
import { miniRoof10 } from './props10.js';
import { table } from './props7.js';
import { dotRow } from './props7.js';
import { thickPoly } from './props4.js';
import { fieldPatch } from './props.js';
import { put, khoIntact30, dinhIntact30, khoRuin30, dinhRuin30, nightSky30, roofFire30, lens30, book30, trong30, xo30, splash30, hom30, ganhHom30, days30, sweat30, recapCell30, CELL,
         elbow30, villageTop30, cart30, gateCho25, smoke30, bridge30 } from './props30.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const lerpT = (t, a, b, x0, x1) => lerp(x0, x1, eio(clamp((t - a) / (b - a))));
// a figure that appears with the sweep reveal: [who, x, by, s, dir]
const FIG = (k, t, P, win, f, i = 0) => { const [who, x, by, s, dir] = f; reveal(k, [x - 120 * s * 1.5, by - 440 * s, x + 120 * s * 1.5, by + 10], rev(t, win), () => put(k, who, x, by + bob(P + i), s, dir)); };
const dim = (k, cx, cy, r) => lens30(k, cx, cy, r);
// the leader from a lens to its building: a dashed paper line cut through the black sky (night) or an ink dash line (day)
const leaderDay = (k, x0, y0, x1, y1) => dashedInk(k, x0, y0, x1, y1, 5, 12, 10);
const leaderNight = (k, x0, y0, x1, y1) => { const m = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / m, uy = (y1 - y0) / m; for (let s = 0; s < m - 4; s += 22) k.cut('K', [[x0 + ux * s, y0 + uy * s], [x0 + ux * Math.min(m, s + 12), y0 + uy * Math.min(m, s + 12)]], 5); };

// geometry shared by the sheets with the two buildings
const KHO = { cx: 270, by: 1236, s: .88 }, DIN = { cx: 680, by: 1236, s: .55 };
const LENS_Y = 760, LENS_R = 130, LK = { x: 270 }, LD = { x: 690 };
const KHO_FIRE = [[165, 980, 1.25], [240, 962, 1.5], [315, 972, 1.35], [385, 992, 1.15]];
const DIN_FIRE = [[600, 1022, 1.2], [680, 1000, 1.45], [760, 1024, 1.2]];

// ───────────── H: the hook (B1). Night. The store burns, the fire jumps to the communal hall, the copy of the book catches fire ─────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); nightSky30(k, 470, 1236); ground9(k, 1235, 71); },
  dyn(k, t, P) {
    reveal(k, [40, 880, 500, 1250], rev(t, Q.kho1), () => khoIntact30(k, KHO.cx, KHO.by, KHO.s));
    reveal(k, [470, 940, 940, 1250], rev(t, Q.din1), () => dinhIntact30(k, DIN.cx, DIN.by, DIN.s));
    roofFire30(k, KHO_FIRE, cnt(t, Q.fireK1), P);
    roofFire30(k, DIN_FIRE, cnt(t, Q.fireD1), P + 1);
    if (t >= Q.spark1[0] && t < Q.spark1[1]) { const u = rev(t, Q.spark1); for (let i = 0; i < 3; i++) { const v = clamp(u - i * .07), x = lerp(400, 590, v), y = lerp(960, 1010, v) - Math.sin(v * Math.PI) * 120; if (v > 0 && v < 1) k.dot(i === 0 ? 'Y' : 'R', x, y, 7 - i * 1.6); } }
    // the two books, in their lenses
    reveal(k, [LK.x - 150, LENS_Y - 150, LK.x + 150, LENS_Y + 150], rev(t, Q.lensK1), () => { dim(k, LK.x, LENS_Y, LENS_R); book30(k, LK.x, LENS_Y + 10, .5, cnt(t, Q.burnK1), P); });
    reveal(k, [LD.x - 150, LENS_Y - 150, LD.x + 150, LENS_Y + 150], rev(t, Q.lensD1), () => { dim(k, LD.x, LENS_Y, LENS_R); book30(k, LD.x, LENS_Y + 10, .5, cnt(t, Q.burnD1), P); });
    if (t >= Q.lensK1[1]) leaderNight(k, LK.x, LENS_Y + LENS_R + 4, LK.x, 940);
    if (t >= Q.lensD1[1]) leaderNight(k, LD.x, LENS_Y + LENS_R + 4, LD.x, 985);
    [['danNonLa', 150, 1340, .5, 1, 1.0], ['danQuaiThao', 470, 1342, .5, 1, 1.2], ['beHaiBui', 600, 1342, .46, -1, 1.4], ['danNonLa', 840, 1340, .5, -1, 1.1]].forEach((f, i) => FIG(k, t, P, [f[5], f[5] + .22], f.slice(0, 5), i));
  },
  cam: t => push(0, 3.3, 1.0, 1.04, 540, 960, 1030, 560)(t),
};

// ───────────── S: the village by day (B2). The store of chú Tào and, wall to wall, the communal hall that keeps the copy ─────────────
const STREET = [   // the village by day: a few people, low in the print, clear of the doors
  [['danNonLa', 110, 1304, .4, 1], ['beHaiBui', 172, 1308, .34, 1]],
  [['danQuaiThao', 470, 1310, .38, 1]],
  [['danNonLa', 340, 1336, .34, 1], ['danQuaiThao', 650, 1338, .34, -1]],
  [['danNonLa', 790, 1336, .34, -1], ['beHaiBui', 220, 1340, .32, 1]],
];
const dayBackdrop = (k, y = 640, cx = 190, sx = 800) => { sun(k, sx, y, 34, 0, 16); cloud(k, cx, y + 8, .9); };
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    reveal(k, [40, 880, 500, 1250], rev(t, Q.kho2), () => khoIntact30(k, KHO.cx, KHO.by, KHO.s));
    reveal(k, [470, 940, 940, 1250], rev(t, Q.din2), () => dinhIntact30(k, DIN.cx, DIN.by, DIN.s));
    reveal(k, [60, 880, 300, 1300], rev(t, Q.tao2), () => put(k, 'chuTao', 150, 1282 + bob(P), .64, 1));
    STREET.forEach((wave, w) => wave.forEach((f, i) => FIG(k, t, P, [Q.street2[w], Q.street2[w] + .25], f, i + w)));
    reveal(k, [LK.x - 150, LENS_Y - 150, LK.x + 150, LENS_Y + 150], rev(t, Q.lensK2), () => { dim(k, LK.x, LENS_Y, LENS_R); book30(k, LK.x, LENS_Y + 10, .5, 0, P); });
    reveal(k, [LD.x - 150, LENS_Y - 150, LD.x + 150, LENS_Y + 150], rev(t, Q.lensD2), () => { dim(k, LD.x, LENS_Y, LENS_R); book30(k, LD.x, LENS_Y + 10, .5, 0, P); });
    if (t >= Q.lensK2[1]) leaderDay(k, LK.x, LENS_Y + LENS_R + 4, LK.x, 940);
    if (t >= Q.lensD2[1]) leaderDay(k, LD.x, LENS_Y + LENS_R + 4, LD.x, 985);
    reveal(k, [396, 700, 564, 820], rev(t, Q.arrow2), () => arrow10(k, 408, LENS_Y, 552, LENS_Y, 10));
  },
  cam: t => push(3.6, 8.8, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: an ordinary day (B3). A page of the store book is torn: open the copy and it is done ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 91); farRoofs10(k, 60, 900, 680, 7); dayBackdrop(k, 560); },
  dyn(k, t, P) {
    reveal(k, [60, 1080, 900, 1260], rev(t, Q.table3), () => table(k, 200, 880, 1090, 1236));
    reveal(k, [330, 760, 760, 1260], rev(t, Q.tao3), () => put(k, 'chuTao', 540, 1222 + bob(P), 1.0, 1));
    reveal(k, [230, 880, 440, 1100], rev(t, Q.sokho3), () => book30(k, 330, 1010, .62, 0, P));
    const tr = rev(t, Q.torn3);
    if (tr > 0) { const u = eio(tr); pageLeaf10(k, lerp(262, 232, u), lerp(1020, 1066, u), lerp(-.2, .9, u), 1.7); }
    reveal(k, [650, 880, 880, 1100], rev(t, Q.copy3), () => book30(k, 770, 1010, .62, 0, P));
    reveal(k, [300, 700, 820, 960], rev(t, Q.arrow3), () => elbow30(k, [[770, 925], [770, 760], [330, 760], [330, 905]], 9));
    reveal(k, [240, 780, 480, 900], rev(t, Q.tick3), () => checkMark(k, 330, 820, 30));
  },
  cam: t => push(9.08, 11.74, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: the night of the fire (B4). Drum, buckets, both buildings burn, the two books turn to ash ─────────────
const bookSt = (t, arr, ash) => t >= ash ? 5 : t >= arr[2] ? 3 : t >= arr[1] ? 2 : t >= arr[0] ? 1 : 0;
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); nightSky30(k, 470, 1236); ground9(k, 1235, 101); },
  dyn(k, t, P) {
    reveal(k, [40, 880, 500, 1250], rev(t, Q.bld4), () => khoIntact30(k, KHO.cx, KHO.by, KHO.s));
    reveal(k, [470, 940, 940, 1250], rev(t, Q.bld4), () => dinhIntact30(k, DIN.cx, DIN.by, DIN.s));
    roofFire30(k, KHO_FIRE, cnt(t, Q.fireK4), P + 1);
    roofFire30(k, DIN_FIRE, cnt(t, Q.fireD4), P);
    // anh Tuần beats the alarm drum
    reveal(k, [60, 880, 420, 1340], rev(t, Q.tuan4), () => { put(k, 'anhTuan', 170, 1312 + bob(P), .62, 1); trong30(k, 350, 1318, .5); });
    // the villagers with buckets
    Q.hands4.forEach((tt, i) => { const f = [['danNonLa', 560, 1.1, -1], ['danQuaiThao', 690, 1.0, -1], ['beHaiBui', 820, 0.9, -1]][i]; if (t >= tt) reveal(k, [f[1] - 100, 900, f[1] + 100, 1360], rev(t, [tt, tt + .22]), () => { put(k, f[0], f[1], 1318 + bob(P + i), f[2] * .56, f[3]); xo30(k, f[1] - 40, 1262, .8); }); });
    if (t >= Q.hands4[1] + .25) splash30(k, 700, 1180, 740, 1090, P);
    // the books
    const sK = bookSt(t, Q.burnK4, Q.ash4[0]), sD = bookSt(t, Q.burnD4, Q.ash4[0] + .12);
    reveal(k, [LK.x - 150, LENS_Y - 160, LK.x + 150, LENS_Y + 150], rev(t, Q.lensK4), () => { dim(k, LK.x, LENS_Y, LENS_R); book30(k, LK.x, LENS_Y + 10, .5, sK, P); });
    reveal(k, [LD.x - 150, LENS_Y - 160, LD.x + 150, LENS_Y + 150], rev(t, Q.lensD4), () => { dim(k, LD.x, LENS_Y, LENS_R); book30(k, LD.x, LENS_Y + 10, .5, sD, P); });
    if (t >= Q.lensK4[1]) leaderNight(k, LK.x, LENS_Y + LENS_R + 4, LK.x, 940);
    if (t >= Q.lensD4[1]) leaderNight(k, LD.x, LENS_Y + LENS_R + 4, LD.x, 985);
  },
  cam: t => push(12.02, 16.44, 1.0, 1.04, 540, 960, 1020, 560)(t),
};

// ───────────── C: the morning after (B5). Ruins, ash, bà Hai and bác Thiết look at each other ─────────────
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 111); dayBackdrop(k, 600); },
  dyn(k, t, P) {
    reveal(k, [40, 780, 500, 1250], rev(t, Q.ruin5), () => khoRuin30(k, KHO.cx, KHO.by, KHO.s, P));
    reveal(k, [470, 840, 940, 1250], rev(t, Q.ruin5), () => dinhRuin30(k, DIN.cx, DIN.by, DIN.s, P));
    reveal(k, [LK.x - 150, LENS_Y - 150, LK.x + 150, LENS_Y + 150], rev(t, Q.ash5), () => { dim(k, LK.x, LENS_Y, LENS_R); book30(k, LK.x, LENS_Y + 10, .5, 5, P); });
    reveal(k, [LD.x - 150, LENS_Y - 150, LD.x + 150, LENS_Y + 150], rev(t, Q.ash5), () => { dim(k, LD.x, LENS_Y, LENS_R); book30(k, LD.x, LENS_Y + 10, .5, 5, P); });
    if (t >= Q.ash5[1]) { leaderDay(k, LK.x, LENS_Y + LENS_R + 4, LK.x, 860); leaderDay(k, LD.x, LENS_Y + LENS_R + 4, LD.x, 890); }
    reveal(k, [200, 860, 480, 1340], rev(t, Q.hai5), () => put(k, 'baHai', 330, 1318 + bob(P), .84, 1));
    reveal(k, [500, 860, 780, 1340], rev(t, Q.thiet5), () => put(k, 'bacThiet', 650, 1318 + bob(P + 1), .84, -1));
    if (t >= Q.qm5[0]) { reveal(k, [380, 900, 620, 1060], rev(t, Q.qm5), () => { qMark(k, 440, 990, 1.3); qMark(k, 548, 990, 1.3); }); }
    Q.sacks5.forEach((tt, i) => { if (t >= tt) reveal(k, [60 + i * 60, 1190, 300 + i * 60, 1340], rev(t, [tt, tt + .2]), () => baoGao13(k, 110 + i * 70, 1316, .8, { ghost: true })); });
  },
  cam: t => push(16.72, 19.86, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── G1: cụ Bá's rule (B6a). Ten days → one copy; the chest crosses the bridge to the next village ─────────────
const BR_X0 = 360, BR_Y = 1140;
export const G1 = {
  id: 'G1',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1130, 121); dayBackdrop(k, 800, 560, 840); },
  dyn(k, t, P) {
    reveal(k, [60, 780, 330, 1300], rev(t, Q.ba6), () => { k.opt = { scroll: true, stroke: cnt(t, [20.9, 21.2, 21.5, 21.8, 22.1]) % 3 }; CAST.cuBa.draw(k, 180, 1190 + bob(P), .78, 1); k.opt = {}; });
    reveal(k, [330, 1000, 900, 1360], rev(t, Q.bank6), () => {
      songNuoc13(k, 410, 610, 1160, 1330, P, 0);
      bridge30(k, BR_X0, BR_X0 + 300, BR_Y);
      miniHouse(k, 745, 1024, 130, 'nha'); miniHouse(k, 850, 1040, 100, 'nha');
    });
    // the ten days: a box per day, filled one by one
    const n = cnt(t, Q.days6);
    if (t >= Q.days6[0] - .1) reveal(k, [110, 560, 840, 700], rev(t, [Q.days6[0] - .1, Q.days6[0] + .1]), () => days30(k, 130, 600, 10, 60, 64, 10, n));
    // the copy: a chest on the left bank, then the villager carries it over the bridge
    const c0 = Q.hom6[0], c1 = Q.carry6[0], c2 = Q.carry6[1];
    if (t >= c0 && t < c1) reveal(k, [330, 1000, 560, 1160], rev(t, Q.hom6), () => hom30(k, 440, 1170, .7, { open: false }));
    if (t >= c1) {
      const x = lerpT(t, c1, c2, 400, 780);
      if (t < c2 + .1) ganhHom30(k, x, BR_Y + 2 + bob(P), .62, 1);
      else { put(k, 'danNonLa', 760, BR_Y + 30, .6, -1); hom30(k, 835, 1150, .5, { open: false }); }
    }
  },
  cam: t => push(20.14, 23.46, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── G2: at most ten days lost, three days to open the store again (B6b) ─────────────
export const G2 = {
  id: 'G2',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 131); dayBackdrop(k, 820, 700, 840); },
  dyn(k, t, P) {
    reveal(k, [110, 560, 840, 700], rev(t, Q.row10), () => days30(k, 130, 600, 10, 60, 64, 10, cnt(t, Q.flame10) ? 9 : 10));
    reveal(k, [110, 670, 840, 770], rev(t, Q.brk10), () => thickPoly(k, [[130, 690], [130, 728], [820, 728], [820, 690]], 10, 'R'));
    if (t >= Q.flame10[0]) { roofFire30(k, [[790, 600, .8], [720, 600, .7], [650, 600, .7]], cnt(t, Q.flame10), P); }
    reveal(k, [40, 880, 560, 1250], rev(t, Q.kho6), () => { khoIntact30(k, 300, 1236, .95); });
    if (t >= Q.door6[0]) reveal(k, [200, 1020, 400, 1236], rev(t, Q.door6), () => { k.rect(238, 1080, 362, 1230, null, { w: LT + 2 }); [262, 300, 338].forEach(x => baoGao13(k, x, 1228, .5)); });
    if (t >= Q.days3[0]) reveal(k, [610, 1070, 900, 1210], rev(t, [Q.days3[0] - .05, Q.days3[0] + .1]), () => days30(k, 640, 1110, 3, 70, 70, 12, cnt(t, Q.days3)));
    if (t >= Q.days3[0]) reveal(k, [520, 1100, 640, 1170], rev(t, Q.days3), () => arrow10(k, 530, 1146, 628, 1146, 8));
  },
  cam: t => push(23.74, 26.02, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── G3: the rehearsal under the roof of the hall, and the cost (B6c) ─────────────
const PATH3 = [[810, 930], [650, 850], [820, 760], [640, 680], [800, 600], [670, 530], [790, 460]];
export const G3 = {
  id: 'G3',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 141); cloud(k, 190, 640, .9); },
  dyn(k, t, P) {
    reveal(k, [160, 700, 840, 1000], rev(t, Q.roof3), () => miniRoof10(k, 500, 740, 640, 'dinh'));
    reveal(k, [200, 940, 800, 1250], rev(t, Q.roof3), () => { [220, 756].forEach(x => { k.rect(x, 960, x + 26, 1236, 'R', { w: LT + 1 }); k.rect(x - 8, 1226, x + 34, 1244, 'K', { w: LT }); }); table(k, 370, 630, 1120, 1236); });
    reveal(k, [360, 950, 650, 1140], rev(t, Q.hom3), () => hom30(k, 500, 1120, .74, { open: true, book: true }));
    reveal(k, [60, 860, 340, 1360], rev(t, Q.lanh3), () => { k.opt = { }; put(k, 'ongLanh', 290, 1316 + bob(P), .8, 1); });
    reveal(k, [700, 860, 900, 1360], rev(t, Q.tao3b), () => put(k, 'chuTao', 790, 1316 + bob(P + 1), .78, -1));
    if (t >= Q.sweat3[0]) { sweat30(k, 352, 1050, P); sweat30(k, 730, 1056, P + 1); }
    // the long road to the next village: a winding dotted path up the print, the village at its end, a small carrier on it
    if (t >= Q.road3[0]) reveal(k, [600, 420, 900, 960], rev(t, Q.road3), () => {
      for (let i = 0; i < PATH3.length - 1; i++) dotRow(k, PATH3[i][0], PATH3[i][1], PATH3[i + 1][0], PATH3[i + 1][1], 26, 4.6);
      miniHouse(k, 760, 330, 90, 'nha'); miniHouse(k, 850, 346, 70, 'nha');
    });
    if (t >= Q.far3[0]) {
      const u = rev(t, [Q.far3[0], Q.far3[0] + 1.4]) * (PATH3.length - 1), i = Math.min(PATH3.length - 2, Math.floor(u)), r = u - i;
      const x = lerp(PATH3[i][0], PATH3[i + 1][0], r), y = lerp(PATH3[i][1], PATH3[i + 1][1], r);
      ganhHom30(k, x, y + 8, .36, PATH3[i + 1][0] > PATH3[i][0] ? 1 : -1);
    }
    // the last ten days: a missing page, dashed, with a red cross
    if (t >= Q.page3[0]) reveal(k, [540, 940, 720, 1130], rev(t, Q.page3), () => dashedRect13(k, 580, 980, 690, 1100, 5, 12, 9));
    if (t >= Q.x3[0]) reveal(k, [540, 940, 720, 1130], rev(t, Q.x3), () => bigXR13(k, 590, 990, 680, 1090, 10));
  },
  cam: t => push(26.3, 31.2, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── K: the closing print (B13). The store stands again, the chest of the copy is open ─────────────
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 960, 151); dayBackdrop(k, 600); },
  dyn(k, t, P) {
    reveal(k, [40, 640, 600, 1020], rev(t, Q.kho13), () => khoIntact30(k, 310, 1010, 1.05));
    reveal(k, [60, 640, 360, 1100], rev(t, Q.tao13), () => put(k, 'chuTao', 130, 1062 + bob(P), .66, 1));
    reveal(k, [620, 800, 900, 1020], rev(t, Q.bridge13), () => { miniHouse(k, 820, 905, 120, 'nha'); });
    reveal(k, [560, 800, 880, 1120], rev(t, Q.hom13), () => { hom30(k, 660, 1074, .9, { open: true, book: true }); put(k, 'danNonLa', 800, 1074 + bob(P + 1), .62, -1); });
    reveal(k, [60, 900, 500, 1100], rev(t, Q.tao13), () => { [0, 1, 2].forEach(i => baoGao13(k, 420 + i * 56, 1070, .7)); });
  },
  cam: t => push(72.14, 75.54, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── R: the retrospective (B14). Eleven little prints, one every quarter second ─────────────
export const GRID = (() => { const cols = [200, 470, 740], out = []; for (let i = 0; i < 11; i++) { const r = Math.floor(i / 3), c = i % 3, last = r === 3; out.push({ x: last ? [335, 605][c] : cols[c], y: 628 + r * 190 }); } return out; })();
export const R = {
  id: 'R',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    GRID.forEach((g, i) => { if (t >= Q.cells14[i]) reveal(k, [g.x - CELL.w / 2 - 10, g.y - CELL.h / 2 - 10, g.x + CELL.w / 2 + 10, g.y + CELL.h / 2 + 10], rev(t, [Q.cells14[i], Q.cells14[i] + .2]), () => recapCell30(k, i, g.x, g.y, P)); });
  },
  cam: t => push(75.82, 78.96, 1.0, 1.015, 540, 960, 990, 540)(t),
};

// ───────────── T: the teaser (B15). The village from above, roads to new villages, a line of carts ─────────────
const CEN = { x: 480, y: 1060, rx: 210, ry: 120 };
const ROOFS15 = [[-120, -20, 64], [-50, 0, 64], [20, -20, 64], [90, 0, 64], [-90, 30, 64], [-10, 46, 64], [70, 36, 64]];
export const FAR = [   // far villages: [x, y, rx, ry], the road to each: points from the ring of the village to the ring of the far one
  { x: 200, y: 740, rx: 96, ry: 54, road: [[350, 970], [300, 900], [250, 840], [210, 800]] },
  { x: 790, y: 770, rx: 96, ry: 54, road: [[600, 975], [670, 910], [740, 860], [780, 826]] },
  { x: 500, y: 620, rx: 84, ry: 48, road: [[480, 945], [500, 850], [490, 740], [500, 670]] },
  { x: 800, y: 1190, rx: 84, ry: 48, road: [[680, 1110], [730, 1140], [760, 1160], [770, 1170]] },
];
const roadAt = (road, u) => { const n = road.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), r = f - i; return [lerp(road[i][0], road[i + 1][0], r), lerp(road[i][1], road[i + 1][1], r)]; };
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    FAR.forEach((f, i) => { if (t >= Q.roads15[i]) reveal(k, [60, 560, 940, 1260], rev(t, [Q.roads15[i], Q.roads15[i] + .3]), () => {
      thickPoly(k, f.road, 34, null);
      for (let j = 0; j < f.road.length - 1; j++) dotRow(k, f.road[j][0], f.road[j][1], f.road[j + 1][0], f.road[j + 1][1], 24, 3.4);
    }); });
    reveal(k, [250, 900, 720, 1210], rev(t, Q.vil15), () => villageTop30(k, CEN.x, CEN.y, CEN.rx, CEN.ry, ROOFS15, true));
    FAR.forEach((f, i) => { if (t >= Q.far15[i]) reveal(k, [f.x - f.rx - 20, f.y - f.ry - 50, f.x + f.rx + 20, f.y + f.ry + 20], rev(t, [Q.far15[i], Q.far15[i] + .25]), () => villageTop30(k, f.x, f.y, f.rx, f.ry, [[-40, -6, 46], [10, 4, 46]], false)); });
    // a line of handcarts leaves on the roads to the upper right and the upper left
    if (t >= Q.cart15[0]) {
      const u = rev(t, Q.cart15);
      [[1, 3], [0, 2]].forEach(([ri, n]) => { for (let i = 0; i < n; i++) { const v = clamp(u * 1.5 - i * .26); if (v > 0 && v < 1) { const [x, y] = roadAt(FAR[ri].road, v); cart30(k, x, y + 16, lerp(.5, .3, v), 2, P + i); } } });
    }
  },
  cam: t => push(79.28, 81.84, 1.0, 1.04, 540, 960, 1000, 540)(t),
};

export const FRONT = { H, S, V, N, C, G1, G2, G3, K, R, T };
