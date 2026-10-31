// Front sheets (the village prints) of ds18 "Bảng vừa xoá, cả chợ ùa vào kho". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (set by main.js: the words of the bubbles, the captions of the three laws).
// Sheets: H the hook (the board is wiped, the market runs to the store) · S the five hamlets' boards (+ the mõ, the copy from the store) · V quiet market · N busy market ·
//         C five streams into the store · L the three laws of cụ Bá (three panels) · K the closing print (the board as a shield) · T the teaser (ox cart, ten sacks).
// Layout (storyboard): the store (kho lương, chú Tào) on the LEFT, the market (gate, price board) on the RIGHT, in every sheet.
// Colour rules: paper ground; yellow ONLY in the narrow strip of earth and the cast colours; store, boards, gate, sacks, bubbles are paper + ink + teal; red only on the mõ and the ring of the teaser.
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL } from './print.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands } from './common.js';
import { reveal, qMark, checkMark } from './props.js';
import { ground9, headDot, sunMark } from './props9.js';
import { queueRow, hourglass, arrow10, penIcon, miniRoof10 } from './props10.js';
import { khoLuong13, baoGao13, panel13, redRing13, xMark13 } from './props13.js';
import { dashedInk } from './props9.js';
import { bongThoai18, bangGia18, congCho18, bangXom18, mo18, khanXoa18, xeBo18, tally18, tallyW } from './props18.js';
import { miniHouse } from './props10.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const bob = P => [0, -2, 0][P % 3];
const cnt = (t, arr, base = 0) => base + arr.filter(w => t >= w).length;
const stepX = (t, times, xs) => xs[cnt(t, times)];        // position after `n` step times has passed (xs has times.length + 1 entries)
const BW = 230, BH = 84;                                   // a bubble with the words "Giá gạo?" (serif 700 44 px)

// ───────── the market gate with the price board (same place in H, V, N) ─────────
export const GATE = { cx: 760, w: 260, ground: 1240, topY: 700 };
export const BOARD = { x0: GATE.cx - GATE.w / 2 + 22, x1: GATE.cx + GATE.w / 2 - 22, y0: 860, y1: 1110 };     // x 652-868
export const ROW_CY = [930, 1030], ROW_S = 1.2, ROW_N = [4, 3];
const TX_ = BOARD.x0 + 100;                                    // x of the first stroke of a row
// the cloth wiping the board, quantised: two passes (row 1, then row 2) between a and b. -> { from: [f1, f2] strokes already rubbed off, hand: {x, y} | null }
function wipeAt(t, a, b) {
  if (t < a) return { from: [0, 0], hand: null };
  if (t >= b) return { from: [ROW_N[0], ROW_N[1]], hand: null };
  const u = (t - a) / (b - a), pass = u < .5 ? 0 : 1, pu = pass ? (u - .5) * 2 : u * 2, x = lerp(TX_ - 70, TX_ + 120, pu), from = [0, 0];
  const gone = i => TX_ + i * 15 * ROW_S < x - 6;
  from[0] = pass === 0 ? [0, 1, 2, 3].filter(gone).length : ROW_N[0];
  from[1] = pass === 1 ? [0, 1, 2].filter(gone).length : 0;
  return { from, hand: { x, y: ROW_CY[pass] + 8 } };
}
// draw the gate and its board. rows: strokes from[i]..ROW_N[i] are on the board (n override: write = how many strokes are written so far)
function gate18(k, { from = [0, 0], n = ROW_N, hand = null, write = null } = {}) {
  const bw = congCho18(k, GATE.cx, GATE.ground, GATE.topY, GATE.w);
  [BOARD.x0 + 36, BOARD.x1 - 36].forEach(x => k.stroke([[x, bw.beamY], [x, BOARD.y0 + 2]], LT + 1));
  bangGia18(k, BOARD.x0, BOARD.y0, BOARD.x1, BOARD.y1, { rows: [{ cy: ROW_CY[0], n: n[0], from: from[0], s: ROW_S }, { cy: ROW_CY[1], n: n[1], from: from[1], s: ROW_S }] });
  if (hand) khanXoa18(k, hand.x, hand.y, .5);
}

// ───────── bubbles (shared with main.js, which prints the words) ─────────
export const QX0 = 470, QGAP = 36;                              // sheet N: the queue starts at x = QX0, person i at QX0 + i * QGAP
export const BUBS = {
  N: t => {
    const out = [];
    Q.crowd4.forEach((tt, j) => { if (t >= tt + .1) out.push({ cx: QX0 + (3 + j) * QGAP, cy: (3 + j) % 2 ? 985 : 1040, tx: QX0 + (3 + j) * QGAP, ty: 1082, w: 110, h: 60, r: rev(t, [tt + .1, tt + .32]), pic: true }); });
    const nh = t >= Q.bub4[0] && t < Q.bub4[0] + 1 ? ((Math.floor((t - Q.bub4[0]) * 8) % 2) ? -6 : 0) : 0;
    [[2, 610, 750], [1, 570, 840], [0, 530, 930]].forEach(([i, cx, cy]) => { const t0 = Q.bub4[i]; if (t >= t0) out.push({ cx, cy: cy + nh, tx: QX0 + i * QGAP, ty: 1082, w: BW, h: BH, r: rev(t, [t0, t0 + .25]) }); });
    return out;
  },
};
const drawBubs = (k, list) => list.forEach(b => reveal(k, [b.cx - b.w / 2 - 6, b.cy - b.h / 2 - 6, b.cx + b.w / 2 + 6, b.ty + 8], b.r, () => bongThoai18(k, b.cx, b.cy, b.w, b.h, b.tx, b.ty, { pic: b.pic })));

// ───────────── H: the hook (B1). Store left; the board is wiped; then the market runs to the store ─────────────
export const H = {
  id: 'H',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 71); },
  dyn(k, t, P) {
    khoLuong13(k, 285, 1235, .95);
    k.opt = {}; CAST.chuTao.draw(k, 400, 1240 + bob(P), .8, 1);
    const w = wipeAt(t, Q.wipe1[0], Q.wipe1[1]);
    gate18(k, { from: w.from, hand: w.hand });
    const n = cnt(t, Q.run1);
    if (n > 0) { const x0 = Math.max(500, 760 - (t - Q.run1[0]) * 300); queueRow(k, x0, 1240, .5, n, 60, -1, P); }
  },
  cam: t => push(0, 2.3, 1.0, 1.05, 540, 960, 1010, 520)(t),
};

// ───────────── S: the five hamlets' boards (B2). Each board has a mõ beside it. The store copies the price back to every board ─────────────
export const XOM_X = [130, 290, 450, 610, 770];
export const XOM = { y0: 600, w: 96, h: 130 };
export const S = {
  id: 'S',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 81); },
  dyn(k, t, P) {
    reveal(k, [250, 960, 640, 1250], rev(t, Q.kho2), () => khoLuong13(k, 445, 1235, .78));
    reveal(k, [570, 840, 800, 1250], rev(t, Q.chu2), () => { k.opt = {}; CAST.chuTao.draw(k, 700, 1240 + bob(P), .66, 1); });
    XOM_X.forEach((X, i) => {
      const r = rev(t, [Q.bd2[i], Q.bd2[i] + .25]);
      const er = t >= Q.erase2[i], wr = t >= Q.write2[i];
      const from = er && !wr ? 3 : 0;
      reveal(k, [X - 90, XOM.y0 - 10, X + 90, 790], r, () => {
        bangXom18(k, X - 22, XOM.y0, XOM.w, XOM.h, { n: 3, from, s: .9 });
        mo18(k, X + 56, 760, .8, t >= Q.tap2[0] && t < Q.tap2[1] ? 1 : 0);
      });
    });
    reveal(k, [100, 780, 800, 990], rev(t, Q.bar2), () => {
      k.stroke([[XOM_X[0] - 22, 872], [XOM_X[4] - 22, 872]], LT + 4, { taper: [0, 0] });
      XOM_X.forEach(X => k.stroke([[X - 22, 872], [X - 22, 800]], LT + 3, { taper: [0, 0] }));
      arrow10(k, 445, 978, 445, 880, 9);
    });
  },
  cam: t => push(2.54, 9.1, 1.0, 1.03, 540, 960, 1000, 520)(t),
};

// ───────────── V: quiet market (B3). The board is wiped; two people go into the store to ask; one comes back and copies the price ─────────────
export const V = {
  id: 'V',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 91); },
  dyn(k, t, P) {
    reveal(k, [60, 900, 440, 1250], rev(t, Q.kho3), () => khoLuong13(k, 250, 1235, .8));
    reveal(k, [380, 840, 560, 1250], rev(t, Q.chu3), () => { k.opt = {}; CAST.chuTao.draw(k, 470, 1240 + bob(P), .7, 1); });
    const w = wipeAt(t, Q.wipe3[0], Q.wipe3[1]);
    // after the wipe the first row is written again (copy), then the second: strokes appear left to right
    const wr1 = clamp((t - Q.write3[0]) / (Q.write3[1] - Q.write3[0])), wr2 = clamp((t - Q.write3[1]) / (Q.write3[2] - Q.write3[1]));
    const nn = [wr1 > 0 ? Math.ceil(wr1 * ROW_N[0]) : ROW_N[0], wr2 > 0 ? Math.ceil(wr2 * ROW_N[1]) : ROW_N[1]];
    const from = [wr1 > 0 ? 0 : w.from[0], wr2 > 0 ? 0 : w.from[1]];
    reveal(k, [560, 640, 920, 1250], rev(t, Q.gate3), () => gate18(k, { from, n: nn, hand: w.hand }));
    // two people walk to the store, one comes back to copy the price
    const sA = Math.max(0, cnt(t, Q.walk3) - 1), back = cnt(t, Q.back3);
    if (t >= Q.walk3[0]) {
      const xa = [660, 600, 545, 510][Math.min(3, sA)];
      k.opt = {}; CAST.danNonLa.draw(k, xa, 1240 + bob(P + 1), .5, -1);
      const xb = back === 0 ? [700, 640, 585, 548][Math.min(3, sA)] : [548, 575, 600, 610][Math.min(3, back)];
      k.opt = {}; CAST.danNonLa.draw(k, xb, 1240 + bob(P), .5, back === 0 ? -1 : 1);
      if (t >= Q.write3[0] - .1 && t < Q.write3[2] + .3) penIcon(k, TX_ + 72, (t < Q.write3[1] ? ROW_CY[0] : ROW_CY[1]) - 36, .6, -.7 + (P - 1) * .15);
    }
    if (t >= Q.done3[0]) reveal(k, [700, 740, 780, 840], rev(t, Q.done3), () => checkMark(k, 740, 790, 26));
  },
  cam: t => push(9.4, 13.4, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

// ───────────── N: busy market (B4). The board is white; the queue grows; the same question over every head ─────────────
export const N = {
  id: 'N',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 101); },
  dyn(k, t, P) {
    khoLuong13(k, 215, 1235, .62);
    k.opt = {}; CAST.chuTao.draw(k, 400, 1240 + bob(P), .55, 1);
    const w = wipeAt(t, Q.wipe4[0], Q.wipe4[1]);
    gate18(k, { from: w.from, hand: w.hand });
    const n = t >= Q.crowdIn[0] ? 3 + cnt(t, Q.crowd4) : 0;
    if (n > 0) reveal(k, [QX0 - 60, 900, QX0 + 11 * QGAP, 1260], rev(t, Q.crowdIn), () => queueRow(k, QX0, 1240, .36, n, QGAP, -1, P));
    drawBubs(k, BUBS.N(t));
  },
  cam: t => push(13.78, 19.6, 1.0, 1.03, 540, 960, 1010, 600)(t),
};

// ───────────── C: five streams into one store (B5). Five blank boards on top; heads stream along five arrows; the store is packed; the sack cannot go out ─────────────
export const C_BOARD_Y = 540;
export const C = {
  id: 'C',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1235, 111); },
  dyn(k, t, P) {
    XOM_X.forEach((X, i) => reveal(k, [X - 90, C_BOARD_Y - 10, X + 70, 700], rev(t, [Q.bd5[i], Q.bd5[i] + .25]), () => bangXom18(k, X - 22, C_BOARD_Y, XOM.w, 120, { n: 0 })));
    reveal(k, [250, 960, 640, 1250], rev(t, Q.kho5), () => khoLuong13(k, 445, 1235, .78));
    const step = Math.floor(t * 8 + 1e-6);
    XOM_X.forEach((X, i) => {
      const ax0 = X - 22, ay0 = C_BOARD_Y + 175, ax1 = 445 + (i - 2) * 38, ay1 = 972;
      const ra = rev(t, [Q.arr5[i], Q.arr5[i] + .25]);
      reveal(k, [Math.min(ax0, ax1) - 40, ay0 - 20, Math.max(ax0, ax1) + 40, ay1 + 20], ra, () => arrow10(k, ax0, ay0, ax1, ay1, 8));
      if (t >= Q.arr5[i] + .3) for (let j = 0; j < 4; j++) {
        const u = .08 + ((j * .22 + step * .045) % .88), x = lerp(ax0, ax1, u), y = lerp(ay0 + 10, ay1 - 45, u);
        headDot(k, x + 22, y, 14); k.stroke(q([x + 4, y + 36], [x + 22, y + 22], [x + 40, y + 36], 5), LT + 1);
      }
    });
    // the packed store: two crowds facing chú Tào
    const nc = cnt(t, Q.crowd5);
    for (let r = 1; r >= 0; r--) for (let i = 0; i < nc; i++) {
      const sc = r ? .34 : .42, by = r ? 1214 : 1242, off = r ? 24 : 0;
      k.opt = {}; CAST.danNonLa.draw(k, 392 - off - i * 46, by + bob(P + i), sc, 1);
      k.opt = {}; CAST.danNonLa.draw(k, 498 + off + i * 46, by + bob(P + i + 1), sc, -1);
    }
    if (t >= Q.chu5[0]) reveal(k, [380, 880, 520, 1260], rev(t, Q.chu5), () => { k.opt = {}; CAST.chuTao.draw(k, 445, 1246 + bob(P), .58, 1); });
    // the sack that cannot go out: a sack with a cross over it, right of the streams
    if (t >= Q.sack5[0]) reveal(k, [700, 900, 880, 1080], rev(t, Q.sack5), () => baoGao13(k, 800, 1066, 1.3));
    if (t >= Q.xm5[0]) reveal(k, [740, 900, 860, 1070], rev(t, Q.xm5), () => xMark13(k, 800, 1000, 34, 12));
  },
  cam: t => push(19.92, 24.6, 1.0, 1.02, 540, 960, 985, 548)(t),
};

// ───────────── L: the three laws (B6). Cụ Bá at the left; three panels, printed one after another ─────────────
export const PN = { 1: { x0: 280, y0: 280, x1: 900, y1: 530 }, 2: { x0: 280, y0: 550, x1: 900, y1: 800 }, 3: { x0: 280, y0: 820, x1: 900, y1: 1070 } };
export const L3_X = [340, 458, 576, 694, 812];
export const P2 = { x0: 400, y0: 640, x1: 640, y1: 790, rows: [680, 745] };
export const L = {
  id: 'L',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1295, 131); },
  dyn(k, t, P) {
    reveal(k, [40, 1000, 280, 1320], rev(t, Q.cuBa6), () => { k.opt = { stroke: P % 3 === 1 ? 1 : 0 }; CAST.cuBa.draw(k, 150, 1300 + bob(P), .6, 1); });
    // panel 1: one person goes to ask, the others wait
    reveal(k, [PN[1].x0 - 10, PN[1].y0 - 10, PN[1].x1 + 10, PN[1].y1 + 10], rev(t, Q.p1), () => {
      panel13(k, PN[1]);
      khoLuong13(k, 350, 522, .3);
      const s = cnt(t, Q.run1b), x = [640, 590, 540, 490, 450][Math.min(4, s)];
      k.opt = {}; CAST.danNonLa.draw(k, x, 520 + bob(P), .34, -1);
      const nw = cnt(t, Q.wait1);
      if (nw > 0) queueRow(k, 740, 520, .3, nw, 40, -1, P);
      if (nw > 0) hourglass(k, 850, 350, .3, 3 - Math.min(3, Math.floor((t - Q.wait1[0]) / .7)));
    });
    // panel 2: write the new price first, then wipe the old one
    reveal(k, [PN[2].x0 - 10, PN[2].y0 - 10, PN[2].x1 + 10, PN[2].y1 + 10], rev(t, Q.p2), () => {
      panel13(k, PN[2]);
      const nw = clamp((t - Q.newRow[0]) / (Q.newRow[1] - Q.newRow[0])), oldGone = t >= Q.oldGone, strike = t >= Q.oldStrike && !oldGone;
      bangGia18(k, P2.x0, P2.y0, P2.x1, P2.y1, { rows: [{ cy: P2.rows[0], n: 4, from: oldGone ? 4 : 0, s: .8 }, { cy: P2.rows[1], n: nw <= 0 ? 0 : Math.ceil(nw * 5), from: 0, s: .8 }] });
      if (strike) k.stroke([[P2.x0 + 90, P2.rows[0] + 6], [P2.x0 + 190, P2.rows[0] - 6]], LT + 5, { taper: [.1, .1] });
      if (nw > 0 && nw < 1) penIcon(k, P2.x0 + 175 + nw * 30, P2.rows[1] - 40, .6, -.7);
    });
    // panel 3: five boards, each wiped at its own moment
    reveal(k, [PN[3].x0 - 10, PN[3].y0 - 10, PN[3].x1 + 10, PN[3].y1 + 10], rev(t, Q.p3), () => {
      panel13(k, PN[3]);
      L3_X.forEach((X, i) => bangXom18(k, X, 925, 84, 96, { n: 3, from: t >= Q.e3[i] ? 3 : 0, s: .8 }));
    });
  },
  cam: t => push(24.94, 36.5, 1.0, 1.02, 540, 960, 985, 560)(t),
};

// ───────────── K: the closing print (B13). The board stands in front of the store like a shield; the crowd stops in front of it ─────────────
export const KB = { x0: 440, y0: 650, x1: 640, y1: 930 };
export const K = {
  id: 'K',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 990, 121); },
  dyn(k, t, P) {
    khoLuong13(k, 190, 1010, .62);
    k.opt = {}; CAST.chuTao.draw(k, 340, 1010 + bob(P), .55, 1);
    [KB.x0 + 40, KB.x1 - 40].forEach(x => k.rect(x - 8, KB.y1, x + 8, 1008, 'K', { w: LT }));
    bangGia18(k, KB.x0, KB.y0, KB.x1, KB.y1, { rows: [{ cy: 760, n: 4, s: 1 }, { cy: 870, n: 3, s: 1 }] });
    const n = cnt(t, Q.crowd13), x0 = n >= 4 ? 700 : 700 + (4 - n) * 30;
    if (n > 0) queueRow(k, x0, 1010, .5, n, 56, -1, n >= 4 ? 0 : P);
  },
  cam: t => push(71.04, 74.6, 1.0, 1.02, 540, 960, 1000, 520)(t),
};

// ───────────── T: the teaser (B14). Two hamlets far apart; between them an ox cart with ten sacks ─────────────
export const T = {
  id: 'T',
  bg(k) { topBand(k); bottomBands(k); ground9(k, 1230, 141); },
  dyn(k, t, P) {
    reveal(k, [40, 640, 360, 840], rev(t, Q.tease), () => miniHouse(k, 170, 700, 200, 'nha'));
    reveal(k, [700, 640, 1000, 840], rev(t, Q.tease), () => miniHouse(k, 800, 700, 200, 'nha'));
    const x = lerp(379, 420, clamp((t - Q.tease[0]) / 2.6)), ns = cnt(t, Q.sacks14);
    reveal(k, [40, 900, 960, 1260], rev(t, Q.cart), () => xeBo18(k, x, 1240, .95, Math.floor(t * 8), ns));
    const f = rev(t, Q.ring14);
    if (f > 0) redRing13(k, x - 30, 995, 110, 125, f, 9);
  },
  cam: t => push(74.94, 77.6, 1.0, 1.03, 540, 960, 1000, 560)(t),
};

export const FRONT = { H, S, V, N, C, L, K, T };
