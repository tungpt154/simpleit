// New props for ds15 "Xóm Chợ quá đông" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth and in the cast colours (cast.js). Houses, books, mills, columns, cells
// and everything on the back of the sheet are paper + ink + teal + a thin vermilion accent (one red accent at a time on the back).
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST } from './cast.js';
import { thickPoly } from './props4.js';
import { thickBook } from './props8.js';
import { dashedInk } from './props9.js';
import { miniHouse } from './props10.js';
import { inkBar } from './props11.js';

// ───────────── a low bamboo bench: it hides the legs of the keepers so that they look seated (cast.js has no seated pose for the five keepers) ─────────────
export function chieu15(k, x0, x1, by, h = 96) {
  k.rect(x0, by - h, x1, by - 6, null, { w: LW });
  for (let x = x0 + 18; x < x1 - 8; x += 22) k.stroke([[x, by - h + 16], [x, by - 14]], LT - .8, { taper: [.2, .2] });
  k.rect(x0 - 6, by - h - 12, x1 + 6, by - h + 6, 'K', { w: LT, sharp: true });
  [x0 + 10, x1 - 30].forEach(x => k.rect(x, by - 6, x + 20, by + 8, 'K', { w: LT - 1, sharp: true }));
}
// a hand fan held in the far hand of a giuSo* / ongLanh figure drawn with scale s * tall (hand at local (hx0 * wx, -146), hx0 = 66 for the keepers with a hanging arm); ang = swing from the vertical (rad)
export function quatTay15(k, cx, by, s, dir, ang, wx = 1, tall = 1, hx0 = 66) {
  k.at(cx, by, s * tall, dir, () => {
    const hx = hx0 * wx + 4, hy = -150, L = 46, tx = hx + Math.sin(ang) * L, ty = hy - Math.cos(ang) * L, fx = hx + Math.sin(ang) * (L + 40), fy = hy - Math.cos(ang) * (L + 40);
    k.stroke([[hx, hy], [tx, ty]], LT + 3);
    k.shape(ell(fx, fy, 38, 46, 14, ang), null, { w: LT + 2 });
    for (let j = -2; j <= 2; j++) { const b = ang + j * .26; k.stroke([[tx, ty], [tx + Math.sin(b) * 80, ty - Math.cos(b) * 80]], LT - 1.6, { taper: [0, .3] }); }
    k.dot('K', fx, fy, 6);
  });
}
// a drop of sweat (giọt mồ hôi)
export function giot15(k, x, y, s = 1) {
  k.shape([[x, y - 16 * s], [x + 9 * s, y + 1 * s], [x + 6 * s, y + 11 * s], [x, y + 14 * s], [x - 6 * s, y + 11 * s], [x - 9 * s, y + 1 * s]], null, { w: LT + 1 });
}
// "Zz": a sleeper (two zigzag letters drawn with strokes)
export function zz15(k, x, y, s = 1, n = 2) {
  for (let i = 0; i < n; i++) { const sc = s * (1 - i * .28), ox = x + i * 34 * s, oy = y - i * 38 * s; k.stroke([[ox, oy], [ox + 26 * sc, oy], [ox, oy + 30 * sc], [ox + 26 * sc, oy + 30 * sc]], LT + 2, { taper: [.1, .1] }); }
}
// a ring of villagers closing in on one point (danNonLa, all facing it). n = how many are there (they come in this order); P = 8 fps phase.
const RING = [[-165, 0, .56, 1], [165, 0, .56, -1], [-100, -48, .44, 1], [100, -48, .44, -1], [-120, 20, .6, 1], [120, 20, .6, -1], [-40, -56, .42, 1], [40, -56, .42, -1], [-70, -92, .38, 1], [70, -92, .38, -1]];
export function vayNguoi15(k, cx, by, n, P = 0, sc = 1) {
  RING.slice(0, n).map((r, i) => ({ r, i })).sort((a, b) => a.r[1] - b.r[1]).forEach(({ r: [dx, dy, s, dir], i }) => { k.opt = {}; CAST.danNonLa.draw(k, cx + dx * sc, by + dy * sc + [0, -3, 2][(i + P) % 3], s * sc, dir); });
}

// ───────────── the swollen ledger (sổ phồng): lvl 0..3 grows ─────────────
export function soPhong15(k, cx, cy, s, lvl = 3) { thickBook(k, cx, cy, s, 270 + lvl * 46, 205 + lvl * 34); }

// ───────────── houses ─────────────
// a small house, solid (miniHouse) or dashed (ink dashes only: "an ordinary hamlet" in the comparison of B4)
export function nhaNho15(k, cx, y0, w, dashed = false) {
  if (!dashed) { miniHouse(k, cx, y0, w); return; }
  const hw = w / 2, h = w * .36, pts = [[cx - hw, y0 + h], [cx - hw * .6, y0], [cx + hw * .6, y0], [cx + hw, y0 + h], [cx - hw, y0 + h]];
  for (let i = 0; i + 1 < pts.length; i++) dashedInk(k, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], LT + 3, 18, 12);
  dashedInk(k, cx - hw * .62, y0 + h, cx - hw * .62, y0 + h + 48, LT + 3, 14, 10); dashedInk(k, cx + hw * .62, y0 + h, cx + hw * .62, y0 + h + 48, LT + 3, 14, 10);
}
// the flag of the market hamlet planted on a roof: a pole and a paper pennant with a heavy outline (not coloured)
export function coHo15(k, x, y, s = 1) {
  k.stroke([[x, y], [x, y - 52 * s]], LT + 1.5, { taper: [0, 0] });
  k.shape([[x, y - 52 * s], [x + 34 * s, y - 41 * s], [x, y - 30 * s]], null, { w: LT + 1.5, sharp: true });
  k.dot('K', x + 9 * s, y - 41 * s, 3 * s);
}
// a small house with the flag (a household of the market hamlet)
export function nhaCo15(k, cx, y0, w) { miniHouse(k, cx, y0, w); coHo15(k, cx + w * .2, y0 - 6, w / 70); }

// ───────────── the abacus (bàn tính) of ông Lành: frame, four rods, beads (teal). ph 0..3 shifts the beads (they click) ─────────────
export function banTinh15(k, cx, by, s, ph = 0) {
  k.at(cx, by, s, 1, () => {
    k.rect(-140, -170, 140, 0, null, { w: LW });
    k.rect(-140, -170, -118, 0, 'K', { w: LT, sharp: true }); k.rect(118, -170, 140, 0, 'K', { w: LT, sharp: true });
    k.stroke([[-118, -118], [118, -118]], LT + 2, { taper: [0, 0] });
    for (let r = 0; r < 4; r++) {
      const ry = -150 + r * 38 + (r > 0 ? 6 : 0);
      k.stroke([[-118, ry], [118, ry]], LT - 1, { taper: [0, 0] });
      const left = 3 + ((r + ph) % 3);
      for (let i = 0; i < 6; i++) { const bx = i < left ? -100 + i * 24 : 24 + (i - left) * 24 + 20; k.shape(ell(bx, ry, 11, 15, 10), 'G', { w: LT }); }
    }
  });
}
// a name tag of bamboo (thẻ tên chủ hộ): a rectangle with a hole and a cord, three ink strokes for "writing" (no lettering)
export function theTen15(k, cx, cy, w = 190, h = 86, flag = false) {
  k.rect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, null, { w: LW });
  k.shape(ell(cx - w / 2 + 20, cy - h / 2 + 18, 7, 7, 8), 'K', { w: LT - 1 });
  k.stroke([[cx - w / 2 + 20, cy - h / 2 + 18], [cx - w / 2 + 6, cy - h / 2 - 20]], LT - .6);
  for (let i = 0; i < 2; i++) k.stroke([[cx - w / 2 + 44, cy - 8 + i * 24], [cx + w / 2 - 20 - i * 30, cy - 8 + i * 24]], LT);
  if (flag) coHo15(k, cx + w / 2 - 30, cy - h / 2 + 2, .7);
}

// ───────────── the grinding mill (cối xay) of `hash`: hopper, teal body with a paper window for the label, spout, a crank. (cx, by) = foot centre ─────────────
export const MILL = { w: 260, h: 320, labelDy: -118 };
export function coiXay15(k, cx, by, s, { speed = false, P = 0 } = {}) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-34, -30], [34, -30], [22, 0], [-22, 0]], null, { w: LW - 1, sharp: true });
    k.shape([[-110, -190], [110, -190], [96, -30], [-96, -30]], 'G', { w: LW, sharp: true });
    k.cut('G', [[-100, -176], [100, -176]], 4); k.cut('G', [[-92, -44], [92, -44]], 4);
    k.rect(-90, -164, 90, -72, null, { w: LT + 1 });                                         // the paper window (label "hash" set by main.js)
    k.shape([[-132, -322], [132, -322], [60, -190], [-60, -190]], null, { w: LW, sharp: true });
    k.rect(-142, -334, 142, -322, 'K', { w: LT, sharp: true });
    for (let i = 0; i < 3; i++) k.stroke([[-90 + i * 8 + i * 30, -300], [-30 + i * 14, -216]], LT - 1.6, { taper: [0, .3] });
    const a = P * TAU / 3 + .4, hx = 128, hy = -116;
    k.stroke([[hx, hy], [hx + Math.cos(a) * 40, hy + Math.sin(a) * 40]], LT + 2); k.shape(ell(hx + Math.cos(a) * 40, hy + Math.sin(a) * 40, 11, 11, 8), 'K', { w: LT - 1 });
    k.shape(ell(hx, hy, 12, 12, 10), null, { w: LT });
    if (speed) [[-140, -250, 40], [-150, -210, 56], [-140, -170, 44]].forEach(([x, y, l]) => k.stroke([[x - l, y], [x, y]], 7, { taper: [0, .4] }));
  });
}

// ───────────── a shard cell (ô shard): state 'normal' | 'hot' (solid vermilion, white ruled lines, flames) | 'empty' | 'dashed' (ghost) ─────────────
export function oShard15(k, x0, y0, x1, y1, { state = 'normal', n = 3, over = false, P = 0 } = {}) {
  if (state === 'dashed') {
    for (let x = x0; x < x1 - 6; x += 30) { k.stroke([[x, y0], [Math.min(x + 18, x1), y0]], LT + 1); k.stroke([[x, y1], [Math.min(x + 18, x1), y1]], LT + 1); }
    for (let y = y0; y < y1 - 6; y += 30) { k.stroke([[x0, y], [x0, Math.min(y + 18, y1)]], LT + 1); k.stroke([[x1, y], [x1, Math.min(y + 18, y1)]], LT + 1); }
    return;
  }
  const LL = [1, .78, 1, .86, .7, .92, .8, 1], rows = Math.floor((y1 - y0 - 34) / 13.5);
  if (state === 'hot') {
    k.rect(x0, y0, x1, y1, 'R', { w: LW + 1 });
    k.rect(x0, y0, x0 + 15, y1, 'K', { w: LW - 2, sharp: true });
    for (let i = 0; i < rows; i++) k.cut('R', [[x0 + 30, y0 + 26 + i * 13.5], [x0 + 30 + (x1 - x0 - 50) * LL[i % 8], y0 + 26 + i * 13.5]], 3.2);
    const f = [0, 6, -5][P % 3];
    [[.28, 38], [.5, 52], [.72, 41]].forEach(([u, h], i) => { const x = lerp(x0, x1, u); k.stroke(q([x, y0 - 6], [x + (i % 2 ? -10 : 10) + f, y0 - h * .55], [x, y0 - h - (i === 1 ? f : -f)], 6), LT + 2, { taper: [.1, .6] }); });
    if (over) for (let i = 0; i < 3; i++) inkBar(k, lerp(x0, x1, .26 + i * .24), y0 - 16 - i * 4, 40, 12, (i - 1) * .2);
  } else if (state === 'lit') {
    k.rect(x0, y0, x1, y1, 'G', { w: LW + 1 });
    k.rect(x0, y0, x0 + 15, y1, 'K', { w: LW - 2, sharp: true });
    for (let i = 0; i < Math.min(n, rows); i++) k.cut('G', [[x0 + 30, y0 + 26 + i * 13.5], [x0 + 30 + (x1 - x0 - 50) * LL[i % 8], y0 + 26 + i * 13.5]], 3.2);
  } else {
    k.rect(x0, y0, x1, y1, null, { w: LW + 1 });
    k.rect(x0, y0, x0 + 15, y1, 'G', { w: LW - 2 });
    for (let i = 0; i < 3 && i < rows; i++) k.cut('G', [[x0 + 4, y0 + 26 + i * 40], [x0 + 11, y0 + 26 + i * 40]], 3);
    for (let i = 0; i < Math.min(n, rows); i++) k.stroke([[x0 + 30, y0 + 26 + i * 13.5], [x0 + 30 + (x1 - x0 - 50) * LL[i % 8], y0 + 26 + i * 13.5]], LT - .4);
  }
  k.rect(x0 - 8, y1, x1 + 8, y1 + 10, 'K', { w: LT });
}

// ───────────── a load column (cột tải): teal body with paper bands, a heavy top edge; red = the red cap (only the market hamlet's column) ─────────────
export function cotTai15(k, x0, yBase, w, h, { red = false, mark = 0 } = {}) {
  k.rect(x0, yBase - h, x0 + w, yBase, 'G', { w: LW, sharp: true });
  for (let y = yBase - 20; y > yBase - h + 14; y -= 26) k.cut('G', [[x0 + 8, y], [x0 + w - 8, y]], 5);
  k.stroke([[x0 - 4, yBase - h], [x0 + w + 4, yBase - h]], LW, { taper: [0, 0] });
  if (red) thickPoly(k, [[x0 - 8, yBase - h - 10], [x0 + w + 8, yBase - h - 10]], 12, 'R');
  void mark;
}

// ───────────── the strip of keys A-Z cut into runs (range partitioning): the bars are "keys"; cuts 0..4 separators drawn; dense = index of the crowded run ─────────────
export const DAI = { runs: 5 };
export function dai15(k, x0, y0, x1, y1, { cuts = 4, dense = 1, lit = -1, redBars = false } = {}) {
  const w = (x1 - x0) / DAI.runs;
  k.rect(x0, y0, x1, y1, null, { w: LW });
  const CNT = [3, 12, 4, 3, 2];
  for (let r = 0; r < DAI.runs; r++) {
    const xa = x0 + r * w;
    if (r === lit) k.rect(xa + 6, y0 + 6, xa + w - 6, y1 - 6, 'G', { w: LT - 1, sharp: true });
    const n = CNT[r];
    for (let i = 0; i < n; i++) {
      const bx = xa + 14 + (w - 28) * (i + .5) / n, hgt = 24 + ((i * 37 + r * 11) % 5) * 9;
      const col = redBars && r === dense && i % 3 === 1 ? 'R' : 'K';
      k.rect(bx - 4, y1 - 14 - hgt, bx + 4, y1 - 14, col, { w: LT - 1.6, sharp: true });
    }
  }
  for (let c = 1; c <= Math.min(cuts, DAI.runs - 1); c++) { const x = x0 + c * w; k.stroke([[x, y0 - 18], [x, y1 + 18]], LW, { taper: [0, 0] }); }
}

// ───────────── hundreds of bars piled in layers (one hot key: not counted) falling into the mill; ph = 8 fps phase ─────────────
export function vachNong15(k, cx, y0, y1, ph = 0) {
  const n = Math.floor((y1 - y0) / 16);
  for (let i = 0; i < n; i++) {
    const y = y0 + ((i * 16 + ph * 6) % (y1 - y0)), tt = (y - y0) / (y1 - y0), sp = lerp(120, 36, tt);
    for (let j = -1; j <= 1; j++) inkBar(k, cx + j * sp * .62 + ((i * 13) % 9 - 4), y, 52, 11, ((i + j) % 3 - 1) * .08);
  }
}
// a thin arrow with a solid head; red = vermilion (shaft and head). w = shaft width
export function arrow15(k, x0, y0, x1, y1, w = 6, red = false) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 22 + w * 1.2, hw = 10 + w * .9;
  const sx = x1 - ux * hl * .6, sy = y1 - uy * hl * .6;
  if (red) thickPoly(k, [[x0, y0], [sx, sy]], w, 'R'); else k.stroke([[x0, y0], [sx, sy]], w, { taper: [0, 0] });
  k.shape([[x1, y1], [x1 - ux * hl + nx * hw, y1 - uy * hl + ny * hw], [x1 - ux * hl - nx * hw, y1 - uy * hl - ny * hw]], red ? 'R' : 'K', { w: LT - 1, sharp: true });
}
// a key (a dot with a small ring) for the 12-key diagram
export function key15(k, x, y, r = 11, fill = 'K') { k.shape(ell(x, y, r, r, 10), fill, { w: LT - 1 }); }
