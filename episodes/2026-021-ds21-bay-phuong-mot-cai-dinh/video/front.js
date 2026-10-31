// Front sheets (the village prints) of ds21 "Bảy phường cho một cái đinh". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words printed on the sheet).
// Sheets: H the hook (a nail and a dotted road through seven gates) · S the village splits (signs sprout, a pole with an anvil and a bellows) · V the seven stages = seven gates with labels ·
//         N two guilds fine / seven guilds: letter, wait, receipt, seven times · C one guild is shut, six wait, bà Hai waits for her nail · G Cụ Bá's meeting: seven gates merge into Rèn, Than · Rèn · Nồi · Sửa xe ·
//         K the closing print (four guilds, a street full of order slips) · T the teaser (the Rèn guild, a new order form, Bác Thiết's hammer).
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth and the cast colours; gate / phường roofs teal, doors / pots / coal black; vermilion for the dotted road and seals.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, qMark, checkMark } from './props.js';
import { ground9, dashedGhostArrow } from './props9.js';
import { hourglass, arrow10, farRoofs10 } from './props10.js';
import { orderSheet } from './props5.js';
import { stall } from './props.js';
import { receipt } from './props10.js';
import { sunMark } from './props9.js';
import { dotsLine } from './props4.js';
import { icon20, sign20, bubble20, steam20 } from './props21.js';
import { gate21, phuong21, dinh21, carryLoads21, dotRoad21, phieu21, phieuCu21, coal21 } from './props21.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[cnt(t, times)];        // position after `n` step times has passed (xs has times.length + 1 entries)
const put = (k, who, cx, by, s, dir = 1, opt = {}) => { k.opt = opt; CAST[who].draw(k, cx, by, s, dir); k.opt = {}; };
const GR = (x0, y0, x1, y1) => [x0, y0, x1, y1];

// ───────────── the seven-gate grid (sheets H and V): four gates on the top row, three on the bottom row, the road snakes through them ─────────────
export const GS = .9;
export const GX = [200, 400, 600, 800, 700, 500, 300];
export function gridPos(top, bot) { return GX.map((x, i) => [x, i < 4 ? top : bot]); }
export const V_TOP = 780, V_BOT = 1080, H_TOP = 880, H_BOT = 1180;
function roadAround(top, bot, lead) {      // the road centre line at arch height (arch ~ 36 px above the foot)
  const y1 = top - 36 * GS, y2 = bot - 36 * GS;
  return [...lead, [200, y1], [400, y1], [600, y1], [800, y1], [885, y1], [885, y2], [700, y2], [500, y2], [300, y2], [215, y2]];
}

// ───────────── H: the hook (B1). A big nail, a dotted road, seven gates ─────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1290, 71); },
  dyn(k, t, P) {
    reveal(k, GR(330, 520, 900, 640), rev(t, Q.roofs1), () => farRoofs10(k, 400, 860, 540, 6));
    reveal(k, GR(80, 500, 320, 720), rev(t, Q.nail1), () => icon20(k, 'nail', 200, 610, 1.5));
    const road = roadAround(H_TOP, H_BOT, [[200, 700], [104, 722], [104, 844]]);
    const n = cnt(t, Q.gates1), up = t < Q.gates1[0] ? 0 : (n >= 7 ? 99 : 1 + (n - 1) * 1.6 + clamp((t - Q.gates1[n - 1]) / .1) * 1.6);
    if (t >= Q.gates1[0] - .1) dotRoad21(k, road, up, 22, 5);
    gridPos(H_TOP, H_BOT).forEach(([x, y], i) => { if (t >= Q.gates1[i]) reveal(k, GR(x - 110, y - 190, x + 110, y + 10), rev(t, [Q.gates1[i], Q.gates1[i] + .18]), () => gate21(k, x, y, GS)); });
  },
  cam: t => push(0, 1.9, 1.0, 1.05, 540, 960, 1000, 540)(t),
};

// ───────────── S: the village splits (B2). Roofs, the signs of new guilds sprout, two bearers carry an anvil and a bellows across ─────────────
export const SIGNS2 = { xs: [130, 270, 410, 550, 690, 830], top: [860, 800, 880, 790, 850, 810], kinds: ['knife', 'hoe', 'pot', 'nail', 'hammer', 'tongs'] };
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    reveal(k, GR(60, 600, 900, 760), rev(t, Q.roofs2), () => farRoofs10(k, 90, 860, 610, 9));
    SIGNS2.xs.forEach((x, i) => {
      const top = SIGNS2.top[i];
      if (t >= Q.signs2[i]) reveal(k, GR(x - 70, top - 20, x + 70, 1240), rev(t, [Q.signs2[i], Q.signs2[i] + .25]), () => sign20(k, x, 1232, top, SIGNS2.kinds[i], 100, 88));
    });
    const xa = stepX(t, Q.walk2, [560, 525, 490, 455, 420, 385, 350, 320, 290]), xb = xa + 330, sw = [0, -3, 2][P % 3];
    reveal(k, GR(200, 900, 1100, 1250), rev(t, Q.carry2), () => {
      put(k, 'danNonLa', xa, 1246 + bob(P), .5, -1); put(k, 'danQuaiThao', xb, 1246 + bob(P + 1), .5, -1);
      carryLoads21(k, xa + 4, xb - 4, 1124, sw);
    });
  },
  cam: t => push(2.14, 5.7, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── V: the seven stages = seven gates; labels are printed by main.js (tags) ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1290, 91); },
  dyn(k, t, P) {
    const road = roadAround(V_TOP, V_BOT, [[110, V_TOP - 36 * GS]]);
    const n = cnt(t, Q.gates3);
    if (n > 0) dotRoad21(k, road, n >= 7 ? 99 : n * 1.5 + clamp((t - Q.gates3[n - 1]) / .14) * 1.5, 22, 5);
    gridPos(V_TOP, V_BOT).forEach(([x, y], i) => { if (t >= Q.gates3[i]) reveal(k, GR(x - 110, y - 190, x + 110, y + 10), rev(t, [Q.gates3[i], Q.gates3[i] + .2]), () => gate21(k, x, y, GS)); });
  },
  cam: t => push(5.88, 8.7, 1.0, 1.03, 540, 960, 1000, 540)(t),
};

// ───────────── N: two guilds are fine (letter, check) / seven guilds: letter, wait, receipt, seven times (B4) ─────────────
export const NG = { y: 1000, xL: 250, xR: 730, s: 1.25 };
export const NROW = { y0: 570, dy: 105, xg: 170, xl: 380, xh: 580, xr: 790 };
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1290, 101); },
  dyn(k, t, P) {
    if (t < Q.twoOff) {
      // two guilds: one letter crosses the dotted road and nothing goes wrong
      if (t >= Q.g2L[0]) reveal(k, GR(NG.xL - 150, NG.y - 240, NG.xL + 150, NG.y + 10), rev(t, Q.g2L), () => gate21(k, NG.xL, NG.y, NG.s));
      if (t >= Q.g2R[0]) reveal(k, GR(NG.xR - 150, NG.y - 240, NG.xR + 150, NG.y + 10), rev(t, Q.g2R), () => gate21(k, NG.xR, NG.y, NG.s));
      if (t >= Q.g2R[0]) dotRoad21(k, [[NG.xL + 150, NG.y - 45], [NG.xR - 150, NG.y - 45]], 1, 24, 5);
      if (t >= Q.run4[0]) {
        const u = clamp(rev(t, Q.run4)), x = lerp(NG.xL + 150, NG.xR - 150, u);
        put(k, 'cam', x, NG.y + 170 + bob(P), .8, 1);
        k.letter(x + 90, NG.y - 40, 1.8, -.12);
      }
      if (t >= Q.ok4[0]) reveal(k, GR(NG.xR - 80, NG.y - 380, NG.xR + 80, NG.y - 240), rev(t, Q.ok4), () => checkMark(k, NG.xR, NG.y - 310, 56));
    } else {
      const R = NROW, ys = i => R.y0 + i * R.dy;
      for (let i = 0; i < 7; i++) {
        if (t >= Q.rowG[i]) reveal(k, GR(R.xg - 90, ys(i) - 70, R.xg + 90, ys(i) + 40), rev(t, [Q.rowG[i], Q.rowG[i] + .12]), () => gate21(k, R.xg, ys(i) + 48, .55));
        if (t >= Q.rowL[i]) reveal(k, GR(R.xl - 60, ys(i) - 40, R.xl + 60, ys(i) + 40), rev(t, [Q.rowL[i], Q.rowL[i] + .12]), () => k.letter(R.xl, ys(i) - 2, 1.9, -.1));
        if (t >= Q.rowH[i]) reveal(k, GR(R.xh - 50, ys(i) - 60, R.xh + 50, ys(i) + 60), rev(t, [Q.rowH[i], Q.rowH[i] + .12]), () => hourglass(k, R.xh, ys(i) - 2, .5, 2));
        if (t >= Q.rowR[i]) reveal(k, GR(R.xr - 60, ys(i) - 60, R.xr + 60, ys(i) + 60), rev(t, [Q.rowR[i], Q.rowR[i] + .12]), () => receipt(k, R.xr, ys(i) - 2, .52, 1, -.08));
      }
    }
  },
  cam: t => push(8.9, 15.2, 1.0, 1.02, 540, 960, 990, 540)(t),
};

// ───────────── C: one guild shut, the other six wait; bà Hai waits for her nail (B5) ─────────────
export const CG = { y: 840, s: .6, xs: [150, 265, 380, 495, 610, 725, 840], shut: 5 };
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1290, 111); },
  dyn(k, t, P) {
    reveal(k, GR(60, 700, 900, 900), rev(t, Q.gates5), () => {
      CG.xs.forEach((x, i) => gate21(k, x, CG.y, CG.s, { closed: i === CG.shut && t >= Q.close5[0] }));
      dotRoad21(k, [[70, CG.y - 20], [900, CG.y - 20]], 1, 26, 4.4);
    });
    // the six that wait: an hourglass above each
    const hs = cnt(t, Q.hg5), who = CG.xs.map((_, i) => i).filter(i => i !== CG.shut);
    who.slice(0, hs).forEach((i, j) => hourglass(k, CG.xs[i], CG.y - 160, .5, [3, 2, 1][(j + Math.floor(t * 2)) % 3]));
    // bà Hai at her counter
    reveal(k, GR(60, 860, 540, 1270), rev(t, Q.hai5), () => {
      stall(k, 300, 1255, 1.0, 'back', { canopy: 'G', wood: null });
      put(k, 'baHai', 300, 1235 + bob(P + 1), .9, 1);
      stall(k, 300, 1255, 1.0, 'front', { canopy: 'G', wood: null });
    });
    if (t >= Q.bub5[0]) reveal(k, GR(500, 1000, 760, 1200), rev(t, Q.bub5), () => { bubble20(k, 640, 1060, 220, 130, 520, 1150); icon20(k, 'nail', 640, 1062, 1.1); });
    if (t >= Q.sun5[0]) reveal(k, GR(720, 1090, 790, 1180), rev(t, [Q.sun5[0], Q.sun5[0] + .2]), () => sunMark(k, 760, 1140, 24, false));
    if (t >= Q.sun5[1]) reveal(k, GR(800, 1090, 870, 1180), rev(t, [Q.sun5[1], Q.sun5[1] + .2]), () => sunMark(k, 840, 1140, 24, false));
  },
  cam: t => push(15.44, 19.8, 1.0, 1.02, 540, 960, 985, 548)(t),
};

// ───────────── G: Cụ Bá's meeting (B6). Seven gates merge into the Rèn guild; then Than · Rèn · Nồi · Sửa xe stand apart; orders pass between them ─────────────
export const GG = { y: 770, s: 1.0, than: 190, ren: 500, xe: 810, noi: 500, noiY: 1050, gx: [202, 308, 414, 520, 626, 732, 838], gs: .55 };
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1290, 111); },
  dyn(k, t, P) {
    reveal(k, GR(30, 960, 340, 1260), rev(t, Q.ba6), () => { dinh21(k, 50, 300, 1245); put(k, 'cuBa', 175, 1228 + bob(P), .6, 1, { stroke: P % 3 }); });
    // seven gates in a row, then squeezed together into one place
    if (t >= Q.gates6[0] && t < Q.ren6[0]) {
      const u = eio(rev(t, Q.squeeze));
      GG.gx.forEach((x, i) => { if (t >= Q.gates6[i]) reveal(k, GR(x - 70, GG.y - 130, x + 70, GG.y + 10), rev(t, [Q.gates6[i], Q.gates6[i] + .12]), () => gate21(k, lerp(x, GG.ren, u), GG.y, lerp(GG.gs, .3, u))); });
    }
    if (t >= Q.ren6[0]) reveal(k, GR(GG.ren - 130, GG.y - 260, GG.ren + 130, GG.y + 10), rev(t, Q.ren6), () => phuong21(k, GG.ren, GG.y, GG.s, 'ren', P));
    if (t >= Q.nail6[0]) reveal(k, GR(GG.ren + 100, GG.y - 120, GG.ren + 190, GG.y), rev(t, Q.nail6), () => icon20(k, 'nail', GG.ren + 140, GG.y - 60, .8));
    if (t >= Q.than6[0]) reveal(k, GR(GG.than - 130, GG.y - 200, GG.than + 130, GG.y + 10), rev(t, Q.than6), () => phuong21(k, GG.than, GG.y, GG.s, 'than'));
    if (t >= Q.noi6[0]) reveal(k, GR(GG.noi - 130, GG.noiY - 200, GG.noi + 130, GG.noiY + 10), rev(t, Q.noi6), () => phuong21(k, GG.noi, GG.noiY, GG.s, 'noi'));
    if (t >= Q.xe6[0]) reveal(k, GR(GG.xe - 130, GG.y - 200, GG.xe + 130, GG.y + 10), rev(t, Q.xe6), () => phuong21(k, GG.xe, GG.y, GG.s, 'xe'));
    // orders pass between the guilds: slips on dotted roads, then the two solid arrows (Than -> Rèn -> Sửa xe)
    const ay = GG.y - 70;
    if (t >= Q.edges6[0]) {
      reveal(k, GR(GG.than + 90, ay - 50, GG.ren - 90, ay + 50), rev(t, [Q.edges6[0], Q.edges6[0] + .2]), () => { dotsLine(k, GG.than + 100, ay + 30, GG.ren - 100, ay + 30, 22, 4.4); orderSheet(k, (GG.than + GG.ren) / 2, ay - 8, .55, { folded: true }); });
      reveal(k, GR(GG.ren + 90, ay - 50, GG.xe - 90, ay + 50), rev(t, [Q.edges6[1], Q.edges6[1] + .2]), () => { dotsLine(k, GG.ren + 100, ay + 30, GG.xe - 100, ay + 30, 22, 4.4); orderSheet(k, (GG.ren + GG.xe) / 2, ay - 8, .55, { folded: true }); });
    }
    if (t >= Q.arr6a[0]) reveal(k, GR(GG.than + 90, ay - 20, GG.ren - 70, ay + 60), rev(t, Q.arr6a), () => arrow10(k, GG.than + 104, ay + 30, GG.ren - 100, ay + 30, 8));
    if (t >= Q.arr6a[0]) reveal(k, GR(GG.than + 90, ay - 100, GG.ren - 90, ay - 20), rev(t, Q.arr6a), () => coal21(k, GG.than + 148, ay - 28, .32));
    if (t >= Q.arr6b[0]) reveal(k, GR(GG.ren + 90, ay - 20, GG.xe - 70, ay + 60), rev(t, Q.arr6b), () => arrow10(k, GG.ren + 104, ay + 30, GG.xe - 100, ay + 30, 8));
    if (t >= Q.arr6b[0]) reveal(k, GR(GG.ren + 90, ay - 100, GG.xe - 90, ay - 20), rev(t, Q.arr6b), () => icon20(k, 'nail', GG.ren + 190, ay - 30, .42));
  },
  cam: t => push(20.06, 31.9, 1.0, 1.02, 540, 960, 985, 560)(t),
};

// ───────────── K: the closing print (B13). The four guilds, a street full of people carrying order slips ─────────────
export const KG = { y: 880, s: .8, xs: [175, 392, 608, 825], kinds: ['than', 'ren', 'noi', 'xe'] };
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 905, 121); },
  dyn(k, t, P) {
    farRoofs10(k, 90, 880, 520, 9);
    KG.xs.forEach((x, i) => phuong21(k, x, KG.y, KG.s, KG.kinds[i], P));
    // the street: couriers and villagers hurry with order slips
    [['cam', 150, 1, 'run'], ['na', 330, -1], ['dua', 520, 1], ['mit', 700, -1], ['quyt', 880, 1]].forEach(([who, x, d], i) => {
      k.opt = {}; const c = CAST[who]; c.draw(k, x, 1010 + bob(P + i), .5, d);
      orderSheet(k, x + d * 52, 905 + (i % 2) * 18 + bob(P + i + 1), .5, { folded: true, tilt: d * .15 });
    });
    dotsLine(k, 60, 1040, 900, 1040, 26, 4);
  },
  cam: t => push(68.62, 72.6, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B14). The Rèn guild, a new order form on a post, Bác Thiết with his hammer ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 131); },
  dyn(k, t, P) {
    reveal(k, GR(60, 780, 520, 1250), rev(t, Q.tease), () => phuong21(k, 290, 1180, 1.45, 'ren', P));
    // the post with the new form
    if (t >= Q.hang14[0]) reveal(k, GR(500, 640, 760, 1240), rev(t, Q.hang14), () => {
      k.rect(610, 1000, 628, 1235, null, { w: LT + 2 });
      phieu21(k, 619, 840, 1.5);
    });
    reveal(k, GR(660, 900, 900, 1260), rev(t, Q.tease), () => put(k, 'bacThiet', 790, 1245 + bob(P), .85, -1));
    if (t >= Q.hammer14[0]) { const h = cnt(t, Q.hammer14) % 2 ? -14 : 8; icon20(k, 'hammer', 700, 960 + h, .8); }
    phieuCu21(k, 110, 1210, 1.0, -.2); phieuCu21(k, 175, 1220, 1.0, .15);
  },
  cam: t => push(72.84, 75.1, 1.0, 1.03, 540, 960, 985, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
