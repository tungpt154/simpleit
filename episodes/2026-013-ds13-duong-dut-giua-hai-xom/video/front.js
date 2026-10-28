// Front sheets (the village prints) of ds13 "Đường đứt giữa hai xóm". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: labels, titles, chips).
// Sheets: H the hook (bà Hai at the stall, the road cut by water, red ring) · M two hamlets (store + stall + road + Cam) · L the rainy night, water across the road ·
//         P3 three panels · D the two halves (keep selling / stop) · R6 cụ Bá's rule · K the closing print (water goes down, Cam crosses) · T the teaser.
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth and the cast colours; store, stall, sacks, signs, books, water are paper + ink + teal + thin red.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, checkMark, stall } from './props.js';
import { thickBook } from './props8.js';
import { roofHouse, thinBook, ground9, bookInk, anThu } from './props9.js';
import { queueRow, miniHouse, ledgerCard, pageLeaf10, sun10, moon10, signBoard10, hourglass, farRoofs10, penIcon, flood } from './props10.js';
import { ongLanhWade } from './props11.js';
import {
  khoLuong13, baoGao13, duongDat13, songNuoc13, mua13, noiKhong13, doiChieu13, panel13, redRing13, rao13, bienDong13, giayRuong13, baoMong13,
} from './props13.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const GAPLY = 1232;
const NOCAN = { canopy: 'G', wood: null };
const cnt = (t, arr, base) => base + arr.filter(w => t >= w).length;

// ───────────────────────────── H: the hook. Bà Hai behind her stall between two queues; behind her the road is cut by water, ringed in red (B1) ─────────────────────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GAPLY, 71); },
  dyn(k, t, P) {
    farRoofs10(k, 90, 330, 706, 4); farRoofs10(k, 650, 880, 706, 4);
    duongDat13(k, 60, 398, 590, 670, { endR: 'jag' }); duongDat13(k, 582, 900, 590, 670, { endL: 'jag' });
    songNuoc13(k, 382, 598, 556, 790, P);
    redRing13(k, 490, 664, 200, 124, rev(t, Q.ringRed));
    stall(k, 480, 1240, .85, 'back', NOCAN);
    k.opt = {}; CAST.baHai.draw(k, 480, 1240 + bob(P), .85, 1);
    stall(k, 480, 1240, .85, 'front', NOCAN);
    queueRow(k, 80, 1240, .45, cnt(t, Q.qL, 3), 50, 1, P);
    queueRow(k, 676, 1240, .45, cnt(t, Q.qR, 3), 46, -1, P);
  },
  cam: t => push(0, 3.3, 1.0, 1.05, 540, 960, 1000, 524)(t),
};

// ───────────────────────────── M: the two hamlets. Store + book (east, left), stall + bà Hai (market, right), the road between, Cam running across (B2) ─────────────────────────────
export const KHO2 = { x0: 96, y1: 985, w: 150 };
export const M = {
  id: 'M',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 81); },
  dyn(k, t, P) {
    farRoofs10(k, 80, 360, 626, 4); farRoofs10(k, 620, 880, 626, 4);
    duongDat13(k, 60, 900, 1000, 1100);
    reveal(k, [50, 700, 380, 1010], rev(t, Q.kho2), () => {
      khoLuong13(k, 215, 985, .68);
    });
    reveal(k, [80, 840, 270, 1000], rev(t, Q.kho2), () => {
      const s = t >= Q.strike2[2] ? 4 : 5;
      ledgerCard(k, KHO2.x0, KHO2.y1, KHO2.w, s);
      if (t >= Q.strike2[0] && t < Q.strike2[2]) { const y = KHO2.y1 - 20 - (6 - 4) * 15, f = t >= Q.strike2[1] ? 1 : .5; k.stroke([[KHO2.x0 + 30, y], [lerp(KHO2.x0 + 30, KHO2.x0 + 140, f), y]], LT + 4, { taper: [.1, .1] }); }
    });
    reveal(k, [600, 700, 920, 1000], rev(t, Q.quay2), () => {
      stall(k, 760, 985, .72, 'back', NOCAN);
      k.opt = {}; CAST.baHai.draw(k, 760, 985 + bob(P), .66, -1);
      stall(k, 760, 985, .72, 'front', NOCAN);
    });
    doiChieu13(k, 490, 880, 200, rev(t, Q.arr2));
    // Cam: stands at the crossing, then runs left with the page
    if (t >= Q.cam2[0]) {
      const u = ss(rev(t, Q.camRun)), run = t >= Q.camRun[0] && t < Q.camRun[1], x = lerp(560, 330, u);
      reveal(k, [x - 150, 780, x + 150, 1110], rev(t, Q.cam2), () => {
        drawCourier('cam', k, x, 1092 + bob(P), .88, -1, run ? 'run' : 'stand');
        pageLeaf10(k, x - 66, 1092 - 190 + bob(P), -.2, .62);
      });
    }
  },
  cam: t => t < 4.4 ? push(3.58, 4.4, 1.04, 1.0)(t) : push(4.4, 10.3, 1.0, 1.03)(t),
};

// ───────────────────────────── L: the rainy night. The water cuts the only road; Cam on the right bank looks across (B3) ─────────────────────────────
const waterL = t => t >= Q.water3[2] ? [430, 630] : t >= Q.water3[1] ? [472, 588] : t >= Q.water3[0] ? [506, 554] : null;
export const L = {
  id: 'L',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 91); },
  dyn(k, t, P) {
    moon10(k, 200, 520, 44);
    farRoofs10(k, 700, 900, 690, 4);
    khoLuong13(k, 200, 980, .55);
    const w = waterL(t);
    if (!w) duongDat13(k, 60, 900, 980, 1080);
    else { duongDat13(k, 60, w[0] + 6, 980, 1080, { endR: 'jag' }); duongDat13(k, w[1] - 6, 900, 980, 1080, { endL: 'jag' }); songNuoc13(k, w[0], w[1], 720, 1290, P, .5); }
    mua13(k, 100, 900, 440, 900, P);
    reveal(k, [730, 760, 930, 1120], rev(t, Q.cam3), () => {
      const hold = t < Q.shrug3[0];
      drawCourier('cam', k, 820, 1080 + bob(P), .85, -1, hold ? 'hold' : t < Q.shrug3[1] ? 'wave' : 'stand');
    });
  },
  cam: t => push(10.6, 12.8, 1.0, 1.03, 540, 960, 1000, 556)(t),
};

// ───────────────────────────── P3: three panels, three moments (B4) ─────────────────────────────
export const PN = [{ x0: 80, y0: 265, x1: 900, y1: 585 }, { x0: 80, y0: 610, x1: 900, y1: 930 }, { x0: 80, y0: 955, x1: 900, y1: 1290 }];
export const P3 = {
  id: 'P3',
  bg(k) { topBand(k); bottomBands(k); PN.forEach(p => panel13(k, p)); },
  dyn(k, t, P) {
    // K1: the first hour. Bà Hai waits at her small stall beside the hourglass; behind her the road is cut by a little water
    reveal(k, [PN[0].x0, PN[0].y0, PN[0].x1, PN[0].y1], rev(t, Q.k1), () => {
      k.stroke([[104, 572], [876, 572]], LT + 1);
      duongDat13(k, 440, 760, 536, 568, { endR: 'jag' });
      songNuoc13(k, 744, 840, 470, 574, P, .3);
      stall(k, 270, 570, .52, 'back', NOCAN);
      k.opt = {}; CAST.baHai.draw(k, 270, 570 + bob(P), .5, 1);
      stall(k, 270, 570, .52, 'front', NOCAN);
      k.rect(526, 536, 614, 572, null, { w: LT + 1 });
      hourglass(k, 570, 446, .72, t >= Q.sand4[2] ? 0 : t >= Q.sand4[1] ? 1 : t >= Q.sand4[0] ? 2 : 3);
    });
    // K2: the afternoon. The line gets longer, facing the small stall on the left
    reveal(k, [PN[1].x0, PN[1].y0, PN[1].x1, PN[1].y1], rev(t, Q.k2), () => {
      k.stroke([[104, 917], [876, 917]], LT + 1);
      stall(k, 150, 915, .3, 'all', NOCAN);
      queueRow(k, 250, 915, .38, cnt(t, Q.queue4, 3), 66, -1, P);
    });
    // K3: day 2. An empty pot on three stones; a villager looks at it
    reveal(k, [PN[2].x0, PN[2].y0, PN[2].x1, PN[2].y1], rev(t, Q.k3), () => {
      k.stroke([[104, 1252], [876, 1252]], LT + 1);
      noiKhong13(k, 440, 1250, .9, t >= Q.lid4[1] ? 2 : t >= Q.lid4[0] ? 1 : 0);
      k.opt = {}; CAST.danNonLa.draw(k, 740, 1250 + bob(P), .5, -1);
    });
  },
  cam: t => push(13.06, 17.8, 1.0, 1.02, 540, 960, 975, 548)(t),
};

// ───────────────────────────── D: the two halves. Left "keep selling": the store, the stall with sacks that are not in the store. Right "stop": a closed stall, a correct book, people waiting (B5) ─────────────────────────────
export const DV = 540;
const sackPyramid = (k, cx, by, rows, s, solid, t = 99) => {   // rows = [4,3,2,1]; `solid` sacks are real (from the bottom row, left to right), the others are dashed ghosts that print in groups
  let n = 0;
  rows.forEach((cnt0, r) => { for (let i = 0; i < cnt0; i++) {
    const x = cx + (i - (cnt0 - 1) / 2) * 58 * s, y = by - r * 56 * s, g = n - solid;
    if (g < 0) baoGao13(k, x, y, s); else if (t >= Q.ghost5[g < 2 ? 0 : g < 4 ? 1 : 2]) baoGao13(k, x, y, s, { ghost: true });
    n++;
  } });
};
export const D = {
  id: 'D',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 101); },
  dyn(k, t, P) {
    const dv = rev(t, Q.divide5);
    if (dv > 0) reveal(k, [DV - 20, 440, DV + 20, 1290], dv, () => { k.stroke([[DV - 7, 450], [DV - 7, 1290]], LT + 2, { taper: [0, 0] }); k.stroke([[DV + 7, 450], [DV + 7, 1290]], LT + 2, { taper: [0, 0] }); });
    // left: store with five sacks; stall with five real + five ghost sacks
    reveal(k, [70, 760, 530, 1000], rev(t, Q.kho5), () => {
      khoLuong13(k, 170, 985, .42);
      sackPyramid(k, 390, 985, [3, 2], .8, 5);
    });
    reveal(k, [70, 990, 530, 1240], rev(t, Q.quay5), () => {
      stall(k, 150, 1226, .36, 'all', NOCAN);
      sackPyramid(k, 385, 1226, [4, 3, 2, 1], .66, 5, t);
    });
    // right: closed stall, a correct book, people waiting
    reveal(k, [550, 640, 900, 1060], rev(t, Q.tB5), () => {
      stall(k, 730, 1010, .42, 'all', NOCAN);
      thinBook(k, 690, 1062, .55); checkMark(k, 804, 1064, 28);
    });
    const r = rev(t, Q.rao5);
    if (r > 0) { const y = lerp(920, 962, ss(r)); rao13(k, 664, y, 796); if (r >= 1) bienDong13(k, 730, 700, 190, 80); }
    reveal(k, [580, 1090, 880, 1260], rev(t, Q.tB5), () => queueRow(k, 612, 1236, .3, 4 + (t >= Q.wait5[0] ? 2 : 0), 50, -1, P));
  },
  cam: t => push(18.08, 23.7, 1.0, 1.02, 540, 960, 985, 548)(t),
};

// ───────────────────────────── R6: cụ Bá's rule. Two signs hang from a beam; the stall (open) on the left, cụ Bá in the middle, the desk of the field paper on the right (B6) ─────────────────────────────
export const R6S = { rice: { cx: 245, y: 500, w: 330, h: 130 }, land: { cx: 700, y: 500, w: 340, h: 130 }, beamY: 452 };
const R6B = 1240;
export const R6 = {
  id: 'R6',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 111); k.rect(70, R6S.beamY, 890, R6S.beamY + 16, null, { w: LW }); [90, 870].forEach(x => k.rect(x - 7, R6S.beamY + 16, x + 7, R6S.beamY + 40, 'K', { w: LT })); },
  dyn(k, t, P) {
    // sign of rice: comes down in three steps
    const sd = t >= Q.sign6[2] ? 0 : t >= Q.sign6[1] ? 40 : t >= Q.sign6[0] ? 90 : null;
    if (sd !== null) signBoard10(k, R6S.rice.cx, R6S.rice.y - sd, R6S.rice.w, R6S.rice.h, R6S.beamY + 16);
    const sl = t >= Q.sign6c[2] ? 0 : t >= Q.sign6c[1] ? 40 : t >= Q.sign6c[0] ? 90 : null;
    if (sl !== null) signBoard10(k, R6S.land.cx, R6S.land.y - sl, R6S.land.w, R6S.land.h, R6S.beamY + 16);
    // the open stall and bà Hai
    stall(k, 160, R6B, .66, 'back', NOCAN);
    k.opt = {}; CAST.baHai.draw(k, 160, R6B + bob(P + 1), .6, 1);
    stall(k, 160, R6B, .66, 'front', NOCAN);
    // the desk of the field paper: the paper and the book lie face down
    anThu(k, 680, 900, 1050, R6B);
    if (t >= Q.desk6[0]) reveal(k, [670, 900, 910, 1060], rev(t, Q.desk6), () => { giayRuong13(k, 800, 990, .6, true); thinBook(k, 730, 1022, .5); });
    // cụ Bá: strokes his beard, then points at the stall, then at the desk
    const dir = t >= Q.bá6c ? 1 : -1;
    k.opt = t >= Q.bá6 ? { point: true } : { stroke: [0, 1, 2, 1][Math.floor(t * 8) % 4] };
    CAST.cuBa.draw(k, 500, R6B + bob(P), .72, dir); k.opt = {};
    // small ⇄ beside the stall (the check later)
    doiChieu13(k, 160, 935, 120, rev(t, Q.dc6));
    // the price: a thin sack (bought short) and an hourglass (wait)
    reveal(k, [330, 870, 480, 1000], rev(t, Q.sack6), () => baoMong13(k, 410, 985, 1.8));
    reveal(k, [560, 850, 720, 1000], rev(t, Q.hg6), () => hourglass(k, 640, 925, .7, 2));
  },
  cam: t => push(23.9, 32.8, 1.0, 1.02, 540, 960, 975, 546)(t),
};

// ───────────────────────────── K: the closing print. The water goes down, the road is whole again, Cam crosses with the book (B13) ─────────────────────────────
const waterK = t => t >= Q.water13[2] ? 0 : t >= Q.water13[1] ? 34 : t >= Q.water13[0] ? 64 : 100;
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1236, 121); },
  dyn(k, t, P) {
    khoLuong13(k, 185, 900, .5);
    stall(k, 775, 900, .5, 'back', NOCAN); stall(k, 775, 900, .5, 'front', NOCAN);
    duongDat13(k, 60, 900, 900, 1000);
    const w = waterK(t);
    if (w > 0) songNuoc13(k, 515 - w / 2, 515 + w / 2, 912, 1030, P);
    // Cam crosses from right to left with the book (ink only: no red spine)
    const u = ss(rev(t, Q.camK)), x = lerp(850, 380, u);
    if (t >= Q.camK[0] - .5) {
      const run = t >= Q.camK[0] && t < Q.camK[1];
      drawCourier('cam', k, x, 985 + bob(P), .75, -1, run ? 'run' : 'stand');
      bookInk(k, x + 60, 985 - 98 + bob(P), .3);
    }
  },
  cam: t => push(74.4, 77.2, 1.0, 1.02, 540, 960, 975, 546)(t),
};

// ───────────────────────────── T: the teaser. At the keeper's house the book as thick as a pillow, the line waiting, the sun overhead; Cam in the foreground (B14) ─────────────────────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, GAPLY, 131); },
  dyn(k, t, P) {
    reveal(k, [60, 560, 520, 1000], rev(t, Q.tease), () => {
      roofHouse(k, 270, 590, 720, 400, 960);
      thickBook(k, 270, 840, 1.15);
      const pg = Q.page14.filter(w => t >= w).length;
      if (pg > 0 && pg <= 3) pageLeaf10(k, 398 - (pg % 2) * 14, 810, [0, -.5, .1, -.6][pg], .8);
    });
    reveal(k, [790, 440, 910, 570], rev(t, Q.tease), () => sun10(k, 540, 505, 44));
    reveal(k, [60, 960, 540, 1280], rev(t, Q.tease), () => {
      k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }; CAST.ongLanh.draw(k, 130, 1240 + bob(P + 1), .7, 1); k.opt = {};
      const dip = Q.page14.some(w => t >= w && t < w + .2);
      penIcon(k, 206, 1020 + (dip ? 8 : 0), .5, dip ? 2.5 : 2.2);
      queueRow(k, 236, 1245, .5, cnt(t, Q.qT, 3), 58, -1, P);
    });
    // Cam: big, in front of the paper, looking at the line; she looks right and back at the end
    reveal(k, [570, 900, 850, 1300], rev(t, Q.camT), () => {
      const dir = t >= Q.lookR && t < Q.lookL ? 1 : -1;
      drawCourier('cam', k, 700, 1275 + bob(P), .95, dir, 'stand');
    });
  },
  cam: t => push(77.5, 80.7, 1.0, 1.03, 540, 960, 985, 552)(t),
};

export const FRONT = { H, M, L, P3, D, R6, K, T };
