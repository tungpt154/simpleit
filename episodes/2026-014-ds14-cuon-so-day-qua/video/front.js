// Front sheets (the village prints) of ds14 "Cuốn sổ dày quá". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: labels, chips).
// Sheets: H the hook (the keeper small beside the thick book, ông Lành beside him, the queue) · S2 (copies + main book + five pages) · N3 / N4 / N5 (1.000 / 3.000 / 5.000 people) ·
//         S1 (ông Lành splits the book) · S2p (five hamlets, five keepers, Cam runs) · K (the closing print: short queues) · T (the teaser: four keepers fan themselves, the Chợ keeper is hemmed in).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth, the hats of the villagers, the robe of giuSoBa and the small lamp flame; books, desks, houses are ink + teal + paper + thin red.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal } from './props.js';
import { thickBook, slimArrow, lampInk } from './props8.js';
import { roofHouse, roofDinh, thinBook, ground9, dashedInk } from './props9.js';
import { queueRow, pageLeaf10, sun10, hourglass, farRoofs10, penIcon, eyeIcon, pageHeap, redArrow, miniHouse } from './props10.js';
import { stakes, gatePosts } from './props11.js';
import { dashedRect13 } from './props13.js';
import { dotRow } from './props7.js';
import { banNgoi14, quat14, chenTra14, dongNguoi14, who } from './props14.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const GY = 1236;
const cnt = (t, arr, base) => base + arr.filter(w => t >= w).length;

// ───────────────────────────── H: the hook. The keeper of the temple small beside the thick book, ông Lành beside him, the queue waiting outside (B1) ─────────────────────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 71); },
  dyn(k, t, P) {
    farRoofs10(k, 650, 900, 640, 3);
    roofDinh(k, 330, 480, 570, 520, 960);
    thickBook(k, 350, 838, 1.1);
    who(k, 'giuSoDinh', { noBook: true, pose: 'hold' }, 160, 1020 + bob(P), .6, 1);
    who(k, 'ongLanh', { noLedger: true, robe: 'R', sleeve: 'R' }, 660, 1020 + bob(P + 1), .7, -1);
    queueRow(k, 105, 1245, .5, cnt(t, Q.qH, 3), 100, -1, P);
  },
  cam: t => push(0, 2.94, 1.0, 1.04, 540, 960, 1000, 530)(t),
};

// ───────────────────────────── S2: three copies (to look at) on the left, the main book with the pen, five pages arriving, the keeper (B2) ─────────────────────────────
export const S2 = {
  id: 'S2',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 81); },
  dyn(k, t, P) {
    [0, 1, 2].forEach(i => {
      const cy = 560 + i * 130;
      reveal(k, [60, cy - 70, 280, cy + 70], rev(t, [Q.cp2[i], Q.cp2[i] + .3]), () => thinBook(k, 170, cy, .85));
      reveal(k, [270, cy - 40, 350, cy + 40], rev(t, [Q.eye2[i], Q.eye2[i] + .25]), () => eyeIcon(k, 306, cy, .45));
    });
    const sag = t >= Q.sag2 ? 7 : 0;
    reveal(k, [440, 600, 780, 900], rev(t, Q.main2), () => thickBook(k, 610, 760 + sag, 1.0));
    reveal(k, [500, 520, 720, 650], rev(t, Q.pen2), () => penIcon(k, 610, 590, 1.0, -.5 + (Math.floor(t * 8) % 2) * .06));
    const LX = [450, 530, 610, 690, 770], TX = [545, 580, 612, 645, 680];
    LX.forEach((x, i) => {
      const r = rev(t, [Q.lf2[i], Q.lf2[i] + .3]);
      reveal(k, [x - 50, 890, x + 50, 1120], r, () => { pageLeaf10(k, x, 1085, [-.12, .08, -.05, .12, -.1][i], 1.0); slimArrow(k, x, 1040, TX[i], 902, 8); });
    });
    reveal(k, [790, 650, 940, 1030], rev(t, Q.keep2), () => who(k, 'giuSoDinh', { noBook: true, pose: 'hold' }, 862, 1010 + bob(P), .6, -1));
  },
  cam: t => push(2.94, 10.1, 1.0, 1.03, 540, 960, 985, 548)(t),
};

// ───────────────────────────── N3 / N4: the keeper behind a closed desk (B3: 1.000 people, a thin book, tea; B4: 3.000, a thick book, the pile grows, the lamp) ─────────────────────────────
export const DESK = { x0: 180, x1: 710, top: 1080, ground: 1240 };
export const N3 = {
  id: 'N3',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 91); },
  dyn(k, t, P) {
    dashedRect13(k, 70, 450, 900, 1290);
    sun10(k, 200, 580, 46);
    farRoofs10(k, 560, 840, 640, 3);
    who(k, 'giuSoDinh', { noBook: true, pose: 'hold' }, 340, 1215 + bob(P), .9, 1);
    banNgoi14(k, DESK.x0, DESK.x1, DESK.top, DESK.ground);
    thinBook(k, 625, 1028, .8);
    const st = Q.pen3.filter(w => t >= w).length;
    penIcon(k, 462 + 10 * st, 1068 + 2 * st, .5, .12 * st);
    chenTra14(k, 228, DESK.top, .8, P);
    pageHeap(k, 810, 1230, 44);
  },
  cam: t => push(10.36, 13.5, 1.0, 1.03, 540, 960, 985, 530)(t),
};
export const N4 = {
  id: 'N4',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 101); },
  dyn(k, t, P) {
    sun10(k, 200, 580, 46);
    farRoofs10(k, 560, 840, 640, 3);
    who(k, 'giuSoDinh', { noBook: true, pose: 'hold' }, 340, 1215 + bob(P), .9, 1);
    banNgoi14(k, DESK.x0, DESK.x1, DESK.top, DESK.ground);
    thickBook(k, 620, 1080 - 72 - 8, .7);
    if (t >= Q.lamp4[0]) lampInk(k, 232, DESK.top, .75, P, false);
    const h = [44, 88, 154][Math.max(0, Q.pile4.filter(w => t >= w).length - 1)];
    pageHeap(k, 810, 1230, t >= Q.pile4[0] ? h : 44);
  },
  cam: t => push(13.78, 16.6, 1.0, 1.03, 540, 960, 985, 530)(t),
};

// ───────────────────────────── N5: 5.000 people. The queue winds round the bamboo fence to the village gate; the keeper by the big book; the sand runs (B5) ─────────────────────────────
const FAR5 = [[850, 1200, .44], [843, 1165, .42], [835, 1130, .40], [827, 1100, .37], [819, 1075, .34], [812, 1055, .31]];
export const N5 = {
  id: 'N5',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 111); },
  dyn(k, t, P) {
    gatePosts(k, 800, 150, 790, 1020);
    stakes(k, 470, 5, 50, 945, 1060, 14);
    roofDinh(k, 235, 660, 735, 330, 1060);
    hourglass(k, 235, 825, .72, t >= Q.sand5[2] ? 1 : t >= Q.sand5[1] ? 2 : 3);
    thickBook(k, 235, 974, .75);
    sun10(k, 610, 800, 44);
    const look = t >= Q.look5[1] ? 1 : t >= Q.look5[0] ? -1 : 0;
    who(k, 'giuSoDinh', { noBook: true, pose: 'hold' }, 420, 1112 + bob(P), .55, look === 1 ? 1 : -1);
    FAR5.slice().reverse().forEach(([x, by, s], i) => { k.opt = {}; CAST.danNonLa.draw(k, x, by + [0, -3, 2][(i + P) % 3], s, -1); });
    queueRow(k, 470, 1245, .5, cnt(t, Q.q5, 4), 66, -1, P);
  },
  cam: t => push(16.8, 22.5, 1.0, 1.03, 540, 960, 985, 540)(t),
};

// ───────────────────────────── S1: ông Lành raises a hand; the big book is cut by four dashed lines and falls apart into five thin books (B6a) ─────────────────────────────
const ROW5 = [360, 480, 600, 720, 840];
export const S1 = {
  id: 'S1',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 121); },
  dyn(k, t, P) {
    who(k, 'ongLanh', { robe: 'R', sleeve: 'R', book: 'teal', pose: t >= Q.raise6 ? 'raise' : 'hold' }, 200, 1000 + bob(P), .75, 1);
    if (t < Q.fall6[0]) {
      thickBook(k, 600, 760, 1.4);
      Q.cuts6.forEach((w, i) => { const f = clamp((t - w) / .12); if (f > 0) { const x = 411 + 378 * (i + 1) / 5; dashedInk(k, x, 596, x, 596 + 330 * f, 7, 22, 14); } });
    } else {
      ROW5.forEach((x, i) => {
        const w = Q.fall6[i], y = t < w + .125 ? 760 : t < w + .25 ? 880 : 1000;
        if (t >= w) thinBook(k, x, y, .5);
      });
    }
  },
  cam: t => push(22.7, 25.6, 1.0, 1.03, 540, 960, 985, 540)(t),
};

// ───────────────────────────── S2p / K / T: the row of five hamlets (Đông, Đoài, Chợ, Bến, Thượng, left to right), a keeper behind a closed desk in each ─────────────────────────────
export const XR = [175, 335, 495, 655, 815];
const KEEP = [   // the five keepers (cast.js): Đông giuSoNam, Đoài giuSoHai, Chợ giuSoDinh, Bến giuSoBa, Thượng ongLanh
  { id: 'giuSoNam', dir: 1, wx: 1.12, tall: .9, opt: {} },
  { id: 'giuSoHai', dir: 1, wx: 1, tall: 1, opt: {} },
  { id: 'giuSoDinh', dir: 1, wx: 1, tall: 1, opt: {} },
  { id: 'giuSoBa', dir: -1, wx: .92, tall: 1.05, opt: {} },
  { id: 'ongLanh', dir: -1, wx: 1, tall: 1, opt: { noLedger: true, robe: 'R', sleeve: 'R' } },
];
const RY = { y0: 490, y1: 565, ledge: 830, deskTop: 822, foot: 890, w: 134 };
function unit(k, i, P, { book = true, fan = null } = {}) {
  const cx = XR[i], K = KEEP[i], s = .62;
  roofHouse(k, cx, RY.y0, RY.y1, RY.w, RY.ledge);
  who(k, K.id, { ...K.opt, noBook: true, pose: fan !== null ? 'raise' : 'hold' }, cx, RY.foot + bob(P + i), s, K.dir);
  if (fan !== null) quat14(k, cx + K.dir * 104 * K.wx * s * K.tall, RY.foot - 344 * s * K.tall - 8, fan);
  banNgoi14(k, cx - 60, cx + 60, RY.deskTop, RY.foot);
  if (book) thinBook(k, cx, RY.deskTop - 32, .48);
}
const CAMX = XR.map(x => x);
function camPos(t) {   // [x, pose, dir] for Cam on the dotted road: runs right through the five hamlets (one 8 fps beat at each), then back
  if (t < Q.camIn) return null;
  if (t < Q.camRun[0]) return [XR[0] - 70, 'stand', 1];
  if (t < Q.camRun[1]) {
    const u = (t - Q.camRun[0]) / (Q.camRun[1] - Q.camRun[0]), seg = 4, seg_i = Math.min(seg - 1, Math.floor(u * seg)), f = u * seg - seg_i;
    const stop = f < .14 || f > .86 ? 0 : 1;
    const x0 = XR[seg_i], x1 = XR[seg_i + 1], ff = clamp((f - .14) / .72);
    return [lerp(x0, x1, ff), stop ? 'run' : 'stand', 1];
  }
  if (t < Q.camBack[1]) { const u = ss(rev(t, Q.camBack)); return [lerp(XR[4], XR[0] + 40, u), 'run', -1]; }
  return [XR[0] + 40, 'stand', -1];
}
export const S2p = {
  id: 'S2p',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 131); },
  dyn(k, t, P) {
    XR.forEach((cx, i) => reveal(k, [cx - 100, 440, cx + 100, 880], rev(t, [Q.house6[i], Q.house6[i] + .25]), () => unit(k, i, P)));
    // 6c: one household (a small house) with one red arrow to the hamlet it belongs to (Bến); the other hamlets get none
    const ho = rev(t, Q.hoU), ar = rev(t, Q.arr6);
    if (t < Q.hoOff) {
      reveal(k, [590, 1020, 720, 1170], ho, () => miniHouse(k, 655, 1078, 100));
      reveal(k, [630, 970, 680, 1075], ar, () => redArrow(k, 655, 1066, 655, 988, 9));
    }
    // 6d: the dotted road between the hamlets
    reveal(k, [90, 1120, 900, 1180], rev(t, Q.road6), () => dotRow(k, 110, 1160, 880, 1160, 22, 4));
    // 6e: Cam runs along the road through all five hamlets and back
    const cp = camPos(t);
    if (cp) drawCourier('cam', k, cp[0], 1142 + bob(P), .5, cp[2], cp[1]);
  },
  cam: t => push(25.5, 34.7, 1.0, 1.02, 540, 960, 985, 544)(t),
};

// K: the closing print (B13): the same five desks, a short queue at each (4 -> 3 -> 2 -> 1), thin books on the desks
const QY = [945, 978, 1011, 1044];
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 141); },
  dyn(k, t, P) {
    XR.forEach((cx, i) => {
      unit(k, i, P);
      const n = 4 - Q.q13.filter(w => t >= w).length;
      for (let j = n - 1; j >= 0; j--) { k.opt = {}; CAST.danNonLa.draw(k, cx + (j % 2 ? 20 : -20), QY[j] + [0, -2, 2][(j + P + i) % 3], .27 + .01 * j, i < 2 ? 1 : -1); }
    });
  },
  cam: t => push(71.3, 75.6, 1.0, 1.02, 540, 960, 985, 544)(t),
};

// T: the teaser (B14): four keepers fan themselves behind their desks; in the middle below, the Chợ keeper (black robe, bald) is hemmed in by villagers, head and shoulders above the crowd
const FANX = [0, 1, 3, 4];
const CROWD = [   // [x, footY, s, dir] in the order they come; the first four are already there when the sheet appears
  [495, 1250, .5, -1], [440, 1250, .5, 1], [550, 1250, .5, -1], [400, 1190, .5, 1],
  [590, 1190, .5, -1], [360, 1250, .5, 1], [630, 1250, .5, -1], [420, 1130, .5, 1],
  [575, 1130, .5, -1], [390, 1130, .5, 1], [610, 1130, .5, -1], [335, 1190, .5, 1], [655, 1190, .5, -1],
];
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GY, 151); },
  dyn(k, t, P) {
    reveal(k, [60, 440, 920, 920], rev(t, [Q.tease[0], Q.tease[0] + .3]), () => {
      const ph = t >= Q.fan0 ? Math.floor(t * 8) % 2 : 0;
      FANX.forEach(i => unit(k, i, P, { book: false, fan: t >= Q.fan0 ? ph : 0 }));
    });
    reveal(k, [280, 820, 720, 1290], rev(t, [Q.tease[0] + .1, Q.tease[0] + .4]), () => {
      const n = 4 + Q.q14.filter(w => t >= w).length;
      const crowd = CROWD.slice(0, n).map(([x, by, s, d], i) => [x, by + [0, -3, 2][(i + P) % 3], s, d]);
      const back = crowd.filter(c => c[1] < 1170), front = crowd.filter(c => c[1] >= 1170);
      dongNguoi14(k, back);
      who(k, 'giuSoDinh', { pose: 'hold' }, 495, 1170 + bob(P), .85, 1);
      dongNguoi14(k, front);
    });
  },
  cam: t => push(75.7, 78.6, 1.0, 1.03, 540, 960, 985, 548)(t),
};

export const FRONT = { H, S2, N3, N4, N5, S1, S2p, K, T };
