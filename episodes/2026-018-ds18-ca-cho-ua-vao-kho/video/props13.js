// New props for ds13 "Đường đứt giữa hai xóm" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth and in the cast colours (cast.js). Houses, store, stall, sacks, signs,
// books, water and everything on the back of the sheet are paper + ink + teal + a thin vermilion accent. Water = flood() (teal with paper bands), never a solid mass.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dotRow } from './props7.js';
import { slimArrow } from './props8.js';
import { bookInk, dashedInk } from './props9.js';
import { flood, signBoard10, ledgerBox } from './props10.js';

// ───────────── copies of the local helpers of ds11 front.js (they are not exported there) ─────────────
export const panel13 = (k, p) => { k.rect(p.x0, p.y0, p.x1, p.y1, null, { w: LW }); k.rect(p.x0 + 8, p.y0 + 8, p.x1 - 8, p.y1 - 8, null, { w: LT - 1.4 }); };
export const xMark13 = (k, x, y, r = 40, w = 11) => { k.stroke([[x - r, y - r], [x + r, y + r]], w, { taper: [.1, .1] }); k.stroke([[x + r, y - r], [x - r, y + r]], w, { taper: [.1, .1] }); };
export const redRing13 = (k, cx, cy, rx, ry, f, w = 8) => { const n = Math.round(f * 44); if (n < 2) return; thickPoly(k, Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / 44 * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; }), w, 'R'); };
export const bigX13 = (k, x0, y0, x1, y1, w = 9) => { thickPoly(k, [[x0, y0], [x1, y1]], w, 'K'); thickPoly(k, [[x1, y0], [x0, y1]], w, 'K'); };
export const bigXR13 = (k, x0, y0, x1, y1, w = 11) => { thickPoly(k, [[x0, y0], [x1, y1]], w, 'R'); thickPoly(k, [[x1, y0], [x0, y1]], w, 'R'); };

// dashed outline of a rectangle (ink)
export function dashedRect13(k, x0, y0, x1, y1, w = 6, dash = 24, gap = 15) {
  dashedInk(k, x0, y0, x1, y0, w, dash, gap); dashedInk(k, x1, y0, x1, y1, w, dash, gap); dashedInk(k, x1, y1, x0, y1, w, dash, gap); dashedInk(k, x0, y1, x0, y0, w, dash, gap);
}
// dashed polyline/curve (ink): alternate on/off along the points
function dashedPath(k, pts, w = 5, on = 3, off = 2) {
  for (let i = 0; i + 1 < pts.length; i++) if ((i % (on + off)) < on) k.stroke([pts[i], pts[i + 1]], w, { taper: [0, 0] });
}

// ───────────── kho lương (the grain store of the east hamlet): paper body with plank strokes, teal tiled roof, double door, sacks (paper + ink) ─────────────
export function khoLuong13(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.rect(-170, -214, 170, 0, null, { w: LW });
    for (let i = 0; i < 11; i++) k.stroke([[-150 + i * 30, -204], [-150 + i * 30, -10]], LT - .6, { taper: [.2, .2] });
    k.shape([[-226, -210], [-166, -310], [166, -310], [226, -210], [198, -196], [-198, -196]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -168 + i * 42 + (r % 2) * 21; k.cut('G', q([x - 14, -262 + r * 17], [x, -276 + r * 17], [x + 14, -262 + r * 17], 4), 2.6); }
    k.rect(-176, -322, 176, -310, 'K', { w: LT });
    k.rect(-62, -166, 62, 0, 'K', { w: LT + 2 }); k.stroke([[0, -166], [0, 0]], LT + 2); k.cut('K', [[-46, -150], [-46, -10]], 2.4); k.cut('K', [[46, -150], [46, -10]], 2.4);
    k.rect(-190, -2, 190, 10, 'K', { w: LT });
    [[-132, -2], [-98, -2], [136, -2]].forEach(([x, y], i) => {
      k.shape(ell(x, y - 34, 27, 33, 10), null, { w: LT + 2, seed: i }); k.stroke([[x - 13, y - 62], [x + 13, y - 62]], LT + 1); k.stroke([[x - 20, y - 40], [x + 20, y - 40]], LT - .8);
    });
  });
}

// ───────────── bao gạo: a paper egg with a black tie; ghost = dashed line only (a sack sold that is not in the store) ─────────────
export function baoGao13(k, cx, by, s, { ghost = false } = {}) {
  k.at(cx, by, s, 1, () => {
    const body = ell(0, -38, 35, 40, 18);
    if (ghost) { dashedPath(k, [...body, body[0]], 6, 2, 1); dashedInk(k, -16, -76, 16, -76, 6, 10, 8); return; }
    k.shape(body, null, { w: LT + 2.4 });
    k.stroke([[-15, -74], [15, -74]], LT + 1.5); k.stroke([[-22, -50], [22, -50]], LT - .6);
    k.dot('K', 0, -78, 4);
  });
}

// ───────────── con đường đất: a paper strip, two heavy edges, hatch strokes, a dotted middle; endL/endR 'jag' = the torn edge ─────────────
export function duongDat13(k, x0, x1, y0, y1, { endL = null, endR = null } = {}) {
  const jag = (x, dir, ya, yb) => { const n = 7, pts = []; for (let i = 0; i <= n; i++) pts.push([x + (i % 2 ? dir * 26 : 0), lerp(ya, yb, i / n)]); return pts; };
  const top = [[x0, y0], [x1, y0]], bot = [[x1, y1], [x0, y1]];
  const right = endR === 'jag' ? jag(x1, -1, y0, y1) : [[x1, y0], [x1, y1]];
  const left = endL === 'jag' ? jag(x0, 1, y0, y1).reverse() : [[x0, y1], [x0, y0]];
  k.shape([[x0, y0], ...right, ...left], null, { w: LW + 1, sharp: true });
  const ym = (y0 + y1) / 2;
  for (let x = x0 + 54; x < x1 - 40; x += 74) k.stroke([[x, y1 - 12], [x + 24, y1 - 30]], LT - .4, { taper: [.2, .2] });
  for (let x = x0 + 80; x < x1 - 50; x += 96) k.stroke([[x, y0 + 14], [x + 22, y0 + 28]], LT - .4, { taper: [.2, .2] });
  dotRow(k, x0 + (endL === 'jag' ? 44 : 20), ym, x1 - (endR === 'jag' ? 44 : 20), ym, 36, 3.6);
}

// ───────────── dòng nước xiết: flood() plus slanted V strokes (it runs) ─────────────
export function songNuoc13(k, x0, x1, yTop, yBot, P = 0, tp = 0) {   // tp = how much narrower the far (top) end is, 0..1
  const n = 9, left = [], right = [], xt0 = x0 + (x1 - x0) * tp / 2, xt1 = x1 - (x1 - x0) * tp / 2;
  for (let i = 0; i <= n; i++) {
    const y = lerp(yTop, yBot, i / n), wob = Math.sin(i * 1.9 + P * 2.1) * 6;
    left.push([lerp(xt0, x0, i / n) + wob, y]); right.push([lerp(xt1, x1, i / n) + Math.sin(i * 1.5 + 1 + P * 2.1) * 6, y]);
  }
  const top = Array.from({ length: 9 }, (_, i) => [lerp(xt0, xt1, i / 8), yTop + Math.sin(i * 1.7 + P * 2.1) * 6]);
  k.shape([...top, ...right.slice(1), ...left.slice().reverse().slice(0, -1)], 'G', { w: LW + 1, sharp: true });
  for (let r = 0; r < 40; r++) {   // slanted paper bands carved through the teal: the stream runs
    const y = yTop + 26 + r * 30 + ((P + r) % 3) * 4; if (y > yBot - 20) break;
    k.cut('G', [[x0 + 12, y + 10], [lerp(x0, x1, .5), y - 6 + (r % 2) * 8], [x1 - 12, y + 12]], 11);
  }
  for (let r = 0; r < 20; r++) {
    const y = yTop + 52 + r * 52 + ((r + P) % 3) * 5; if (y > yBot - 30) break;
    const x = lerp(x0 + 36, x1 - 36, ((r * 5 + 2) % 7) / 6);
    k.stroke([[x - 16, y - 12], [x + 2, y + 10], [x + 24, y - 14]], LT + 1, { taper: [.2, .2] });
  }
}
// a few slanted rain strokes (8 fps: they jump with P)
export function mua13(k, x0, x1, y0, y1, P = 0) {
  const n = 46;
  for (let i = 0; i < n; i++) {
    const fx = ((i * 0.6180339) % 1), fy = (((i * 0.7548776) + P * 0.173) % 1);
    const x = lerp(x0, x1, fx), y = lerp(y0, y1, fy);
    k.stroke([[x, y], [x - 9, y + 34]], LT - .6, { taper: [0, .5] });
  }
}

// ───────────── nồi đất không: three stones, the pot with an EMPTY mouth (dark, nothing in it), the lid lying beside ─────────────
export function noiKhong13(k, cx, by, s, lid = 2) {   // lid: 0 on the pot, 1 lifted, 2 lying beside
  k.at(cx, by, s, 1, () => {
    [[-60, -2], [0, -2], [60, -2]].forEach(([x, y], i) => k.shape(ell(x, y - 18, 24, 20, 10), null, { w: LT + 2, seed: i }));
    k.shape([...q([-74, -112], [-96, -52], [-52, -34], 8), ...q([-52, -34], [0, -22], [52, -34], 8).slice(1), ...q([52, -34], [96, -52], [74, -112], 8).slice(1)], null, { w: LW });
    k.shape(ell(0, -116, 76, 17, 18), null, { w: LT + 2 });
    if (lid > 0) k.shape(ell(0, -113, 62, 11, 16), 'K', { w: 1, line: false });
    k.stroke([[-84, -90], [-100, -92]], LT + 1); k.stroke([[84, -90], [100, -92]], LT + 1);
    k.stroke(q([-62, -70], [0, -56], [62, -70], 8), LT - .6, { taper: [.2, .2] });
    const [lx, ly, ang] = lid === 0 ? [0, -128, 0] : lid === 1 ? [70, -206, -.5] : [150, -20, 0];
    const c = Math.cos(ang), sn = Math.sin(ang), P = ([x, y]) => [lx + x * c - y * sn, ly + x * sn + y * c];
    k.shape(ell(0, 0, 54, 15, 14).map(P), null, { w: LT + 2 }); k.shape(ell(0, -9, 13, 8, 8).map(P), null, { w: LT });
  });
}

// ───────────── cái cân đòn (B8): the beam is ALWAYS level. Pan C (left) carries the one-copy book, pan A (right) the speech frame with an arrow going OUT.
// weightOn = 'C' | 'A' | null: a small vermilion block (<= 70 px) on that pan; that pan sinks a notch; the other pan is a dashed empty shadow. fall 0..1 = the block dropping in. ─────────────
export const CAN = { px: 500, beamY: 590, plateY: 830, cx: 240, ax: 760, pw: 220, base: 960 };
export function canCap13(k, cx, by, weightOn = null, fall = 1) {
  const top = CAN.beamY;   // beam level (the beam never tilts)
  k.rect(cx - 13, top, cx + 13, by, null, { w: LT + 2 });
  k.rect(cx - 112, by - 4, cx + 112, by + 18, 'K', { w: LT });
  k.stroke([[cx - 12, top + 70], [cx - 70, top + 130]], LT + 1); k.stroke([[cx + 12, top + 70], [cx + 70, top + 130]], LT + 1);
  k.rect(CAN.cx - 60, top - 9, CAN.ax + 60, top + 9, null, { w: LW });
  k.shape(ell(cx, top, 24, 24, 14), 'K', { w: LT });
  const pan = (px, side, ghost) => {
    const dip = weightOn === side ? 14 : 0, y = CAN.plateY + dip, hw = CAN.pw / 2;
    const bowl = [[px - hw, y - 8], ...q([px - hw, y - 8], [px - hw * .8, y + 34], [px, y + 40], 8).slice(1), ...q([px, y + 40], [px + hw * .8, y + 34], [px + hw, y - 8], 8).slice(1)];
    if (ghost) {
      dashedPath(k, [...bowl, bowl[0]], 6, 2, 1);
      dashedInk(k, px - hw, y - 8, px + hw, y - 8, 6, 14, 10);
      dashedInk(k, px, top + 9, px - hw * .85, y - 8, 4, 12, 12); dashedInk(k, px, top + 9, px + hw * .85, y - 8, 4, 12, 12);
    } else {
      k.stroke([[px, top + 9], [px - hw * .85, y - 8]], LT + 1, { taper: [0, 0] }); k.stroke([[px, top + 9], [px + hw * .85, y - 8]], LT + 1, { taper: [0, 0] });
      k.shape(bowl, weightOn === side ? 'G' : null, { w: LW, sharp: true });
      if (weightOn === side) { k.cut('G', [[px - hw * .6, y + 12], [px + hw * .6, y + 12]], 3); k.cut('G', [[px - hw * .4, y + 24], [px + hw * .4, y + 24]], 3); }
    }
    return y;
  };
  const yC = pan(CAN.cx, 'C', weightOn === 'A'), yA = pan(CAN.ax, 'A', weightOn === 'C');
  iconBanDuLieu13(k, CAN.cx, yC - 150, .5, weightOn === 'A');
  iconTraLoi13(k, CAN.ax - 14, yA - 150, weightOn === 'C');
  if (weightOn) {
    const px = weightOn === 'C' ? CAN.cx : CAN.ax, y = (weightOn === 'C' ? yC : yA) - 8, h = lerp(-150, 0, fall * fall);
    k.shape([[px - 28, y - 56 + h], [px + 28, y - 56 + h], [px + 34, y + h], [px - 34, y + h]], 'R', { w: LT + 1, sharp: true });
    k.stroke([[px, y - 56 + h], [px, y - 72 + h]], LT + 1); k.shape(ell(px, y - 76 + h, 8, 8, 8), null, { w: LT });
  }
}
// the book of ONE copy (C): bookInk, small; ghost = dashed
export function iconBanDuLieu13(k, cx, cy, s = .5, ghost = false) {
  if (!ghost) { bookInk(k, cx, cy, s); return; }
  const w = 270 * s, h = 205 * s; dashedRect13(k, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, 5, 14, 11);
  for (let i = 0; i < 3; i++) dashedInk(k, cx - w / 2 + 40 * s, cy - h * .2 + i * 38 * s, cx + w / 2 - 30 * s, cy - h * .2 + i * 38 * s, 4, 12, 10);
}
// the answer (A): a speech frame with an arrow LEAVING it (a reply goes out). Not a tick: the tick means "correct" at B5.
export function iconTraLoi13(k, cx, cy, ghost = false, s = 1) {
  k.at(cx, cy, s, 1, () => {
    const x0 = -80, x1 = 30, y0 = -46, y1 = 34;
    if (ghost) { dashedRect13(k, x0, y0, x1, y1, 5, 14, 11); dashedInk(k, x1 + 8, -6, x1 + 92, -6, 5, 14, 10); return; }
    k.shape([[x0, y0], [x1, y0], [x1, y1], [x0 + 52, y1], [x0 + 22, y1 + 28], [x0 + 24, y1], [x0, y1]], null, { w: LW, sharp: true });
    for (let i = 0; i < 2; i++) k.stroke([[x0 + 18, y0 + 24 + i * 24], [x1 - 18 - i * 22, y0 + 24 + i * 24]], LT);
    slimArrow(k, x1 + 8, -6, x1 + 96, -6, 9);
  });
}

// ───────────── cụm máy (B7): a dashed frame round two small ledger boxes ─────────────
export function cumMay13(k, x0, y0, x1, y1, { n1 = 2, n2 = 2 } = {}) {
  dashedRect13(k, x0, y0, x1, y1, 6, 26, 15);
  const pad = 22, bw = (x1 - x0 - pad * 3) / 2, by0 = y0 + 40, by1 = y1 - 44;
  ledgerBox(k, x0 + pad, by0, x0 + pad + bw, by1, { n: n1 });
  ledgerBox(k, x0 + pad * 2 + bw, by0, x0 + pad * 2 + bw * 2, by1, { n: n2 });
}
// the network cable with a plug at each end, cut in the middle: two halves with a torn edge; redCut = two red slashes across the cut (the one red accent of B7)
export function cableDut13(k, xa, xb, y, gap = 70, { redCut = false, open = 1 } = {}) {
  const xm = (xa + xb) / 2, g = gap / 2 * open;
  const half = (xs, xe) => {
    k.stroke([[xs, y], [xe, y]], LT + 4, { taper: [0, 0] });
    k.rect(xs - (xe > xs ? 14 : -14), y - 12, xs + (xe > xs ? 4 : -4), y + 12, 'K', { w: LT, sharp: true });
    const d = xe > xs ? 1 : -1;
    [[xe, y - 14], [xe - d * 10, y - 2], [xe + d * 2, y + 6], [xe - d * 8, y + 16]].forEach((p, i, a) => { if (i) k.stroke([a[i - 1], p], LT + 2); });
  };
  half(xa, xm - g); half(xb, xm + g);
  if (redCut) { thickPoly(k, [[xm - 20, y - 46], [xm + 4, y + 46]], 10, 'R'); thickPoly(k, [[xm + 6, y - 46], [xm + 30, y + 46]], 10, 'R'); }
}
// a small block of water (back of the sheet): flood() in a box
export function nuocIcon13(k, x0, y0, x1, y1, P = 0) { songNuoc13(k, x0, x1, y0, y1, P, 0); }

// ───────────── ô chữ C / A / P: a double-framed cell; state normal | dashed (loosened) | water (the P cell: water + a dotted arrow arriving from outside) ─────────────
export function celCAP13(k, x0, y0, x1, y1, state = 'normal', P = 0) {
  if (state === 'dashed') { dashedRect13(k, x0, y0, x1, y1, 7, 24, 14); dashedRect13(k, x0 + 9, y0 + 9, x1 - 9, y1 - 9, 3, 16, 12); }
  else if (state === 'lit') { k.rect(x0, y0, x1, y1, 'G', { w: LW }); k.rect(x0 + 16, y0 + 16, x1 - 16, y1 - 16, null, { w: LT }); }
  else { k.rect(x0, y0, x1, y1, null, { w: LW }); k.rect(x0 + 9, y0 + 9, x1 - 9, y1 - 9, null, { w: LT - 1.4 }); }
}
// the P cell: water arriving by itself (a dotted arrow from outside); lvl 1 = full, small = the water has gone down to a thin strip
export function waterInCell13(k, x0, y0, x1, y1, lvl = 1, arrow = true, P = 0) {
  const cx = (x0 + x1) / 2;
  flood(k, y1 - 22 - 52 * lvl, x0 + 22, x1 - 22, y1 - 22, P);
  if (!arrow) return;
  const ax = cx + 62;
  dotRow(k, ax, y0 - 36, ax, y1 - 100, 22, 4.6);
  k.shape([[ax, y1 - 78], [ax - 17, y1 - 108], [ax + 17, y1 - 108]], 'K', { w: LT - 1, sharp: true });
}

// ───────────── giấy ruộng (scroll with a grid of fields); down = face down (blank, seen from the back, tilted) ─────────────
export function giayRuong13(k, cx, cy, s = 1, down = false) {
  k.at(cx, cy, s, 1, () => {
    if (down) {
      k.shape([[-100, -54], [100, -62], [104, 54], [-96, 62]], null, { w: LW, sharp: true });
      k.stroke([[-60, -20], [60, -24]], LT - .6); k.stroke([[-56, 10], [40, 6]], LT - .6);
    } else {
      k.rect(-100, -64, 100, 64, null, { w: LW });
      [-100, 100].forEach(x => { k.shape(ell(x, 0, 10, 70, 10), null, { w: LT + 1 }); });
      for (let i = 1; i < 4; i++) k.stroke([[-100 + i * 50, -64], [-100 + i * 50, 64]], LT - .6);
      for (let j = 1; j < 3; j++) k.stroke([[-100, -64 + j * 43], [100, -64 + j * 43]], LT - .6);
    }
  });
}
// a closed sign: the hanging board with a big black cross over it (no lettering)
export function bienDong13(k, cx, y0, w = 220, h = 92, topY = null, red = false) {
  signBoard10(k, cx, y0, w, h, topY);
  (red ? bigXR13 : bigX13)(k, cx - 38, y0 + 18, cx + 38, y0 + h - 18, 10);
}
// the bar across a box (closed door of the stall / of the box B)
export function rao13(k, x0, y, x1) {
  k.rect(x0, y - 11, x1, y + 11, 'K', { w: LT + 1 });
  [x0 + 12, x1 - 34].forEach(x => k.rect(x, y - 36, x + 22, y + 46, null, { w: LT + 2 }));
}
// two-way arrow ⇄ (r = how much is drawn, 0..1)
export function doiChieu13(k, cx, cy, w, r = 1) {
  if (r < .3) return;
  const x0 = cx - w / 2, x1 = cx + w / 2, L = w * clamp(r), gy = 22;
  slimArrow(k, x0, cy - gy, x0 + L, cy - gy, 8);
  slimArrow(k, x1, cy + gy, x1 - L, cy + gy, 8);
}
// a tally of n strokes (the "lines written"); picture, never a digit
export function tallyBars13(k, x, y, n, w = 70, gap = 14, h = 7) {
  for (let i = 0; i < n; i++) k.stroke([[x, y + i * gap], [x + w * [1, .8, 1, .86, .72, .94][i % 6], y + i * gap]], h, { taper: [0, 0] });
}
// the thin sack (a sack bought short): lower egg with a loose tie
export function baoMong13(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.shape([...q([-34, -6], [-44, -28], [-22, -40], 6), ...q([-22, -40], [0, -48], [22, -40], 6).slice(1), ...q([22, -40], [44, -28], [34, -6], 6).slice(1)], null, { w: LT + 2.4 });
    k.stroke([[-12, -44], [12, -44]], LT + 1.5); k.stroke([[-24, -20], [24, -20]], LT - .6);
  });
}
