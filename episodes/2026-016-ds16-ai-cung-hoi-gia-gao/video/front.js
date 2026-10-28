// Front sheets (the village prints) of ds16 "Ai cũng hỏi giá gạo". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words of the bubbles, the price board, ...).
// Sheets: H the hook (chú Tào at the store door, a queue, four identical bubbles) · S the village books (five desks, one arrow to the store) · V quiet market ·
//         N busy market (the queue grows, tally post) · C the two halves (stall waits / store waits) · G the price board at the market gate · K the closing print · T the teaser.
// Layout (storyboard): the store (kho lương, chú Tào) on the LEFT, the market (stall, price board) on the RIGHT, in every sheet.
// Colour rules (storyboard): paper ground; yellow ONLY in the narrow strip of earth and the cast colours; store, stall, board, desks, measure, sacks, bubbles are paper + ink + teal + thin red.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, stall, qMark, tally } from './props.js';
import { ground9, bookInk } from './props9.js';
import { queueRow, hourglass, arrow10 } from './props10.js';
import { khoLuong13, baoGao13, panel13, doiChieu13, redRing13 } from './props13.js';
import {
  bongThoai16, banSo16, dauDong16, bangGia16, congCho16, bangCon16, cotDem16, GIA_ROW_W, groundIn16, tallyW,
} from './props16.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const NOCAN = { canopy: 'G', wood: null };
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[cnt(t, times)];        // position after `n` step times has passed (xs has times.length + 1 entries)
const BW = 230, BH = 84;                                   // a bubble with the words "Giá gạo?" (serif 700 44 px)

// ───────── bubbles (shared with main.js, which prints the words): list of { cx, cy, w, h, tx, ty, r (print-in 0..1), pic } per sheet at time t ─────────
export const BUBS = {
  H: t => [
    { cx: 790, cy: 690, tx: 860, ty: 1022, t0: Q.bub1[3] }, { cx: 735, cy: 785, tx: 770, ty: 1022, t0: Q.bub1[2] },
    { cx: 640, cy: 880, tx: 680, ty: 1022, t0: Q.bub1[1] }, { cx: 545, cy: 975, tx: 590, ty: 1022, t0: Q.bub1[0] },
  ].map(b => ({ ...b, w: BW, h: BH, r: rev(t, [b.t0, b.t0 + .25]) })),
  V: t => {
    const x1 = stepX(t, [9.60, 9.85], [1000, 890, 780]);
    return t >= Q.bub3[0] && t < Q.bub3off ? [{ cx: 780, cy: 930, tx: 780, ty: 1024, w: BW, h: BH, r: rev(t, Q.bub3) }] : [];
  },
  N: t => {
    const out = [];
    // pictures (no words) over the newcomers, then the three bubbles with words over the first three
    [3, 4, 5, 6].forEach((i, j) => { if (t >= Q.queue4[j]) out.push({ cx: 660 + i * 36, cy: i % 2 ? 985 : 1040, tx: 660 + i * 36, ty: 1082, w: 110, h: 60, r: rev(t, [Q.queue4[j], Q.queue4[j] + .22]), pic: true }); });
    const nh = t >= Q.bub4[0] && t < 16.0 ? ((Math.floor((t - Q.bub4[0]) * 8) % 2) ? -6 : 0) : 0;
    [[2, 820, 790], [1, 740, 880], [0, 650, 970]].forEach(([i, cx, cy], j) => { const t0 = Q.bub4[i]; if (t >= t0) out.push({ cx, cy: cy + nh, tx: 660 + i * 36, ty: 1082, w: BW, h: BH, r: rev(t, [t0, t0 + .25]) }); });
    return out;
  },
  C: t => (t >= Q.bub5[0] && t < 23.52) || t >= Q.bub5[1] ? [{ cx: 330, cy: 830, tx: 365, ty: 932, w: BW, h: BH, r: rev(t, [t >= Q.bub5[1] ? Q.bub5[1] : Q.bub5[0], (t >= Q.bub5[1] ? Q.bub5[1] : Q.bub5[0]) + .22]) }] : [],
  G: t => t >= Q.bub6[0] && t < Q.offB ? [{ cx: 470, cy: 880, tx: 482, ty: 1022, w: BW, h: BH, r: rev(t, Q.bub6) }] : [],
};
const drawBubs = (k, list) => list.forEach(b => reveal(k, [b.cx - b.w / 2 - 6, b.cy - b.h / 2 - 6, b.cx + b.w / 2 + 6, b.ty + 8], b.r, () => bongThoai16(k, b.cx, b.cy, b.w, b.h, b.tx, b.ty, { pic: b.pic })));

// ───────────── H: the hook (B1). Chú Tào at the store door, in front of a queue; the same bubble over every head ─────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 71); },
  dyn(k, t, P) {
    khoLuong13(k, 285, 1235, .95);
    k.opt = {}; CAST.chuTao.draw(k, 380, 1240 + bob(P), .8, 1);
    queueRow(k, 590, 1240, .5, 4, 90, -1, P);
    drawBubs(k, BUBS.H(t));
  },
  cam: t => push(0, 2.5, 1.0, 1.05, 540, 960, 1010, 470)(t),
};

// ───────────── S: the village books (B2). Five desks (one book each) → one arrow to the store; chú Tào beside a slate ─────────────
export const DESK_X = [130, 290, 450, 610, 770];
export const SLATE = { cx: 852, y0: 1000, w: 96, h: 130 };
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    DESK_X.forEach((cx, i) => reveal(k, [cx - 90, 520, cx + 90, 740], rev(t, [Q.desk2[i], Q.desk2[i] + .25]), () => banSo16(k, cx, 720, 1)));
    reveal(k, [100, 710, 800, 810], rev(t, Q.bar2), () => {
      DESK_X.forEach(cx => k.stroke([[cx, 724], [cx, 790]], LT + 3, { taper: [0, 0] }));
      k.stroke([[DESK_X[0], 790], [DESK_X[4], 790]], LT + 4, { taper: [0, 0] });
    });
    reveal(k, [400, 780, 500, 980], rev(t, Q.arr2), () => arrow10(k, 445, 790, 445, 968, 10));
    reveal(k, [250, 960, 640, 1250], rev(t, Q.kho2), () => khoLuong13(k, 445, 1235, .78));
    reveal(k, [570, 840, 780, 1250], rev(t, Q.chu2), () => { k.opt = {}; CAST.chuTao.draw(k, 685, 1240 + bob(P), .66, 1); });
    reveal(k, [SLATE.cx - 80, SLATE.y0 - 10, SLATE.cx + 80, SLATE.y0 + SLATE.h + 40], rev(t, Q.bc2), () => bangCon16(k, SLATE.cx, SLATE.y0, SLATE.w, SLATE.h, { n: t >= Q.tal2[0] ? 4 : 0 }));
    // the four strokes of today's price appear on the slate (reveal over the already printed slate)
  },
  cam: t => push(2.78, 8.3, 1.0, 1.03, 540, 960, 1000, 520)(t),
};

// ───────────── V: quiet market (B3). Chú Tào measures rice for one customer; a second one arrives ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 91); },
  dyn(k, t, P) {
    reveal(k, [60, 900, 440, 1250], rev(t, Q.kho3), () => khoLuong13(k, 250, 1235, .8));
    k.opt = {}; CAST.chuTao.draw(k, 480, 1240 + bob(P), .7, 1);
    const lvl = t >= Q.rice3[2] ? .55 : 1, ph = t >= Q.rice3[0] && t < Q.rice3[0] + .75 ? Math.min(2, Math.floor((t - Q.rice3[0]) * 4)) : -1;
    dauDong16(k, 668, 1240, .8, lvl, ph);
    const x1 = stepX(t, [9.60, 9.85], [1000, 890, 780]), x2 = stepX(t, [11.2, 11.45], [1070, 975, 880]);
    if (t >= Q.cust1[0]) { k.opt = {}; CAST.danNonLa.draw(k, x1, 1240 + bob(P + 1), .5, -1); }
    if (t >= Q.cust2[0]) { k.opt = {}; CAST.danNonLa.draw(k, x2, 1240 + bob(P), .5, -1); }
    drawBubs(k, BUBS.V(t));
  },
  cam: t => push(8.6, 12.04, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── N: busy market (B4). The queue grows, the bubbles multiply, the tally post fills up ─────────────
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 101); },
  dyn(k, t, P) {
    khoLuong13(k, 215, 1235, .62);
    reveal(k, [330, 740, 500, 1250], rev(t, Q.cot4in), () => cotDem16(k, 415, 760, 1240, t < Q.cot4[0] ? 1 : Math.min(8, 1 + cnt(t, Q.cot4))));
    k.opt = {}; CAST.chuTao.draw(k, 540, 1240 + bob(P), .55, 1);
    queueRow(k, 660, 1240, .36, 3 + cnt(t, Q.queue4), 36, -1, P);
    drawBubs(k, BUBS.N(t));
  },
  cam: t => push(12.34, 18.7, 1.0, 1.03, 540, 960, 1010, 600)(t),
};

// ───────────── C: the two halves (B5). Left: in the store the sacks wait, chú Tào has his back to them. Right: bà Hai's stall, customers wait ─────────────
export const PNL = { L: { x0: 70, y0: 600, x1: 500, y1: 1290 }, R: { x0: 540, y0: 600, x1: 900, y1: 1290 } };
const BAGS5 = [[120, 1240], [185, 1240], [250, 1240], [152, 1180], [217, 1180], [185, 1120]];
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); },
  dyn(k, t, P) {
    const rp = rev(t, Q.panels5);
    reveal(k, [60, 440, 910, 1300], rp, () => {
      panel13(k, PNL.L); panel13(k, PNL.R);
      groundIn16(k, PNL.L.x0 + 10, PNL.L.x1 - 10, 1238, 1280); groundIn16(k, PNL.R.x0 + 10, PNL.R.x1 - 10, 1238, 1280);
      for (let x = 100; x < 490; x += 46) k.stroke([[x, 630], [x, 1100]], LT - .8, { taper: [.2, .2] });       // the plank wall of the store
      k.stroke([[80, 760], [490, 760]], LT + 1);
    });
    // right half: the stall, bà Hai running to and fro, customers, the hourglass
    reveal(k, [550, 860, 890, 1240], rev(t, Q.baHai5), () => {
      stall(k, 735, 1190, .6, 'back', NOCAN);
      const x = stepX(t, Q.run5, [720, 700, 670, 650, 685, 720]), dir = cnt(t, Q.run5) >= 1 && cnt(t, Q.run5) <= 3 ? -1 : cnt(t, Q.run5) >= 4 ? 1 : -1;
      k.opt = {}; CAST.baHai.draw(k, x + 15, 1190 + bob(P), .6, dir);
      stall(k, 735, 1190, .6, 'front', NOCAN);
    });
    const g = cnt(t, Q.guests5);
    if (g > 0) { reveal(k, [560, 1020, 780, 1260], 1, () => queueRow(k, 575, 1245, .45, g, 62, 1, P)); }
    const hs = t >= Q.hg5[0] ? [3, 2, 1, 0][cnt(t, Q.hg5)] : -1;
    if (hs >= 0) hourglass(k, 840, 780, .6, hs);
    doiChieu13(k, 520, 700, 240, rev(t, Q.dc5));
    // left half: the sacks, chú Tào with his back to them
    BAGS5.forEach(([x, y], i) => { if (t >= Q.bags5[i]) baoGao13(k, x, y, .85); });
    reveal(k, [250, 880, 500, 1250], rev(t, Q.chu5), () => { k.opt = {}; CAST.chuTao.draw(k, 365, 1240 + bob(P), .78, 1); });
    drawBubs(k, BUBS.C(t));
  },
  cam: t => push(18.96, 24.4, 1.0, 1.02, 540, 960, 985, 548)(t),
};

// ───────────── G: the price board (B6) ─────────────
export const GATE = { cx: 740, w: 330, ground: 1240, topY: 640 };
export const BOARD = { x0: 598, x1: 882, h: 300 };
export const boardY = t => t >= Q.gate6[2] ? 850 : t >= Q.gate6[1] ? 830 : t >= Q.gate6[0] ? 810 : null;
export const ROW_DY = [50, 130, 210];                        // row centres below the top of the board
export const rowCy = (t, i) => boardY(t) + ROW_DY[i];
export const TX0 = BOARD.x0 + 24;
const custA = t => {   // customer A: looks at the board, turns away and leaves to the left
  if (t < Q.custA[0]) return null;
  const x = t < Q.turnA ? 560 : [560, 545, 530, 515][cnt(t, Q.leaveA)];
  return { x, dir: t < Q.turnA ? 1 : -1, r: rev(t, [Q.custA[0], Q.custA[0] + .3]) * (1 - rev(t, Q.outA)) };
};
const custB = t => {   // customer B: finds nothing, goes to the store, comes back
  if (t < Q.custB[0]) return null;
  const x = t < Q.toKho[0] ? 560 : t < Q.backB[0] ? [560, 520, 480][cnt(t, Q.toKho)] : [480, 520, 560][cnt(t, Q.backB)];
  const dir = t >= Q.toKho[0] && t < Q.backB[0] ? -1 : 1;
  return { x, dir, r: rev(t, [Q.custB[0], Q.custB[0] + .3]) };
};
export const G = {
  id: 'G',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 111); },
  dyn(k, t, P) {
    reveal(k, [50, 900, 400, 1250], rev(t, Q.kho6), () => khoLuong13(k, 215, 1240, .66));
    reveal(k, [330, 840, 520, 1250], rev(t, Q.chu6), () => { k.opt = {}; CAST.chuTao.draw(k, 400, 1245 + bob(P), .66, 1); });
    const by = boardY(t);
    if (by !== null) {
      const bw = congCho16(k, GATE.cx, GATE.ground, GATE.topY, GATE.w);
      [BOARD.x0 + 40, BOARD.x1 - 40].forEach(x => { if (by > bw.beamY + 4) k.stroke([[x, bw.beamY], [x, by + 2]], LT + 1); });
      const r1 = rev(t, Q.row1), r2 = rev(t, Q.row2), tw = GIA_ROW_W;
      bangGia16(k, BOARD.x0, by, BOARD.x1, by + BOARD.h, { rows: [] });
      reveal(k, [BOARD.x0 + 20, by + 10, BOARD.x1 - 14, by + 100], r1, () => tallyRow(k, TX0 + tw.tea + 16, by + ROW_DY[0], 4, 1));
      reveal(k, [BOARD.x0 + 20, by + 90, BOARD.x1 - 14, by + 180], r2, () => tallyRow(k, TX0 + tw.nep + 16, by + ROW_DY[1], 3, 1));
      if (t >= Q.qm6b[0]) qMark(k, TX0 + tw.tea + 16 + tallyW(4, 1) + 22, by + ROW_DY[0] + 4, .7);
    }
    const a = custA(t), b = custB(t);
    if (a && a.r > 0) reveal(k, [a.x - 60, 980, a.x + 60, 1250], a.r, () => { k.opt = {}; CAST.danNonLa.draw(k, a.x, 1240 + bob(P + 1), .5, a.dir); });
    if (b && b.r > 0) reveal(k, [b.x - 60, 940, b.x + 60, 1250], b.r, () => {
      k.opt = {}; CAST.danNonLa.draw(k, b.x, 1240 + bob(P), .5, b.dir);
      if (t >= Q.qm6[0] && t < Q.toKho[0]) qMark(k, b.x, 985, 1.2);
    });
    drawBubs(k, BUBS.G(t));
  },
  cam: t => push(24.7, 35.5, 1.0, 1.02, 540, 960, 985, 560)(t),
};
const tallyRow = (k, x, cy, n, s) => tally(k, x, cy, n, s);

// ───────────── K: the closing print (B13). The gate is free, one customer at the board, one at the store, the sacks go out ─────────────
export const GK = { cx: 760, w: 300, ground: 1050, topY: 700 };
export const BK = { x0: 636, x1: 884, y0: 850, y1: 1010 };
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1030, 121); },
  dyn(k, t, P) {
    khoLuong13(k, 200, 1050, .55);
    k.opt = {}; CAST.chuTao.draw(k, 290, 1050 + bob(P), .6, 1);
    k.opt = {}; CAST.danNonLa.draw(k, 415, 1050 + bob(P + 1), .45, -1);          // a customer at the store: a miss still goes to the store
    BAGS_K.forEach(([x], i) => { if (t >= Q.bags13[i]) baoGao13(k, x, 1050, .6); });
    const bw = congCho16(k, GK.cx, GK.ground, GK.topY, GK.w);
    [BK.x0 + 40, BK.x1 - 40].forEach(x => k.stroke([[x, bw.beamY], [x, BK.y0 + 2]], LT + 1));
    bangGia16(k, BK.x0, BK.y0, BK.x1, BK.y1, { rows: [{ cy: BK.y0 + 80, n: 4, tx: BK.x0 + 20 + GIA_ROW_W.tea + 12, s: .8 }] });
    k.opt = {}; CAST.danNonLa.draw(k, 580, 1050 + bob(P), .45, 1);                // a customer reading the board
  },
  cam: t => push(69.76, 72.5, 1.0, 1.02, 540, 960, 1000, 520)(t),
};
export const BAGS_K = [[470], [505], [540]];

// ───────────── T: the teaser (B14). In the store chú Tào has changed the number on the slate (4 strokes → 7); at the gate the board still shows the old price ─────────────
export const GT = { cx: 725, w: 370, ground: 1240, topY: 560 };
export const BT = { x0: 566, x1: 884, y0: 830, y1: 1050 };
export const TROW = { cy: 940, s: 1.4 };
export const SL14 = { cx: 215, y0: 1000, w: 180, h: 130 };
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 131); },
  dyn(k, t, P) {
    reveal(k, [40, 900, 460, 1250], rev(t, Q.tease), () => khoLuong13(k, 250, 1235, .85));
    reveal(k, [SL14.cx - 120, SL14.y0 - 10, SL14.cx + 120, SL14.y0 + SL14.h + 40], rev(t, Q.tease), () => {
      const st = t < Q.strike14[0] ? { n: 4 } : t < Q.strike14[1] ? { n: 4, strike: true } : t < Q.strike14[2] ? { n: 5 } : { n: 7 };
      bangCon16(k, SL14.cx, SL14.y0, SL14.w, SL14.h, { ...st, s: 1.15 });
    });
    reveal(k, [350, 840, 600, 1250], rev(t, Q.tease), () => { k.opt = {}; CAST.chuTao.draw(k, 445, 1240 + bob(P), .8, -1); });
    reveal(k, [520, 540, 940, 1250], rev(t, Q.boardIn14), () => {
      const bw = congCho16(k, GT.cx, GT.ground, GT.topY, GT.w);
      [BT.x0 + 40, BT.x1 - 40].forEach(x => k.stroke([[x, bw.beamY], [x, BT.y0 + 2]], LT + 1));
      bangGia16(k, BT.x0, BT.y0, BT.x1, BT.y1, { rows: [{ cy: TROW.cy, n: 4, tx: BT.x0 + 28 + GIA_ROW_W.tea + 24, s: TROW.s }] });
    });
    const f = rev(t, Q.ring14);
    if (f > 0) redRing13(k, BT.x0 + 28 + GIA_ROW_W.tea + 24 + tallyW(4, TROW.s) / 2, TROW.cy, 50, 54, f, 8);
  },
  cam: t => push(72.78, 75.5, 1.0, 1.03, 540, 960, 985, 560)(t),
};

export const FRONT = { H, S, V, N, C, G, K, T };
