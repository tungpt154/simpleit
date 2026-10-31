// New props for ds16 "Ai cũng hỏi giá gạo" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth and in the cast colours (cast.js). Kho, stall, boards, tables, measures, sacks,
// bubbles and everything on the back of the sheet are paper + ink + teal + a thin vermilion accent. Price / lines written / queue counts are TALLY strokes (pictures), never digits.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { tally, stall } from './props.js';
import { grainPile, grain } from './props8.js';
import { bookInk, dashedGhostArrow, dashedInk } from './props9.js';
import { miniRoof10 } from './props10.js';
import { khoLuong13, dashedRect13 } from './props13.js';

const NOCAN = { canopy: 'G', wood: null };
export const tallyW = (n, s = 1) => Math.max(0, n - 1) * 15 * s;
// rounded-rectangle outline (super-ellipse)
const se = (cx, cy, rx, ry, n = 36, e = .5) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); return [cx + rx * Math.sign(c) * Math.abs(c) ** e, cy + ry * Math.sign(s) * Math.abs(s) ** e]; });
// point at distance u along a polyline, and the part of a polyline between two distances
const plen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
function sub(pts, a, b) {
  const out = []; let acc = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const p = pts[i], r = pts[i + 1], L = Math.hypot(r[0] - p[0], r[1] - p[1]), s0 = acc, s1 = acc + L;
    if (s1 > a && s0 < b && L > 0) { const u0 = Math.max(a, s0), u1 = Math.min(b, s1), f = u => [lerp(p[0], r[0], (u - s0) / L), lerp(p[1], r[1], (u - s0) / L)]; if (!out.length) out.push(f(u0)); out.push(f(u1)); }
    acc = s1;
  }
  return out;
}


// a double ink frame; the engine leaves the closing (left) edge of a rect open, so it is stroked by hand
export function frame16(k, x0, y0, x1, y1, w = LW) {
  k.rect(x0, y0, x1, y1, null, { w }); k.rect(x0 + 9, y0 + 9, x1 - 9, y1 - 9, null, { w: LT - 1.4 });
  k.stroke([[x0, y1], [x0, y0]], w - .5, { taper: [0, 0] }); k.stroke([[x0 + 9, y1 - 9], [x0 + 9, y0 + 9]], LT - 1, { taper: [0, 0] });
}

// ───────────── 1. bong bóng thoại: super-ellipse, thick ink line, paper, tail pointing at (tx, ty). pic = no words (two bars instead) ─────────────
export function bongThoai16(k, cx, cy, w, h, tx, ty, { pic = false } = {}) {
  const bot = cy + h / 2, bx = clamp(tx, cx - w / 2 + 34, cx + w / 2 - 34), tw = Math.min(15, h * .2);
  k.shape(se(cx, cy, w / 2, h / 2), null, { w: LW - 1 });
  k.shape([[bx - tw, bot - 7], [bx + tw, bot - 7], [tx, ty]], null, { w: LT, line: false, sharp: true });
  k.stroke([[bx - tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] }); k.stroke([[bx + tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] });
  if (pic) { k.stroke([[cx - w * .26, cy - h * .12], [cx + w * .26, cy - h * .12]], LT + 1, { taper: [.2, .2] }); k.stroke([[cx - w * .26, cy + h * .16], [cx + w * .1, cy + h * .16]], LT + 1, { taper: [.2, .2] }); }
}

// ───────────── 2. bàn sổ xóm: a table with a slab, two black legs, a small ink book on it. (cx, by) = middle of the feet; ~144 x 150 at s = 1 ─────────────
export function banSo16(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.rect(-58, -66, -44, 0, 'K', { w: LT }); k.rect(44, -66, 58, 0, 'K', { w: LT });
    k.rect(-72, -88, 72, -64, null, { w: LW - 1 }); k.stroke([[-60, -76], [60, -76]], LT - 1.2, { taper: [.2, .2] });
  });
  bookInk(k, cx, by - 124 * s, .34 * s);
}

// ───────────── 3. đấu đong gạo: a wooden measure (trapezoid, planks, a dark rim) with a heap of grains of height `level` 0..1; ph 0..2 = grains falling in (-1 = none) ─────────────
export function dauDong16(k, cx, by, s, level = 1, ph = -1) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-62, -84], [62, -84], [46, 0], [-46, 0]], null, { w: LW, sharp: true });
    for (let i = 0; i < 4; i++) k.stroke([[-38 + i * 25, -76], [-30 + i * 20, -8]], LT - .6, { taper: [.2, .2] });
    k.rect(-70, -100, 70, -82, 'K', { w: LT });
    grainPile(k, 0, -112, Math.round(clamp(level) * 12), 1.4);
    if (ph >= 0) { [[-4, -250 + ph * 44], [14, -214 + ph * 40]].forEach(([x, y], i) => grain(k, x + i * 6, y, .5 + i, 1.3)); }
  });
}

// ───────────── 4. bảng giá: double frame, paper, thin teal margins; rows = [{cy, n, tx, s}] -> a tally of n strokes at x = tx (the words are set by main.js) ─────────────
export const GIA_ROW_W = { tea: 150, nep: 178 };   // widths of "Gạo tẻ:" / "Gạo nếp:" in Noto Serif 700 44 px (main.js overwrites with the measured ones)
export function bangGia16(k, x0, y0, x1, y1, { rows = [] } = {}) {
  frame16(k, x0, y0, x1, y1, LW + 1);
  k.rect(x0, y0, x0 + 13, y1, 'G', { w: LW - 2 }); k.rect(x1 - 13, y0, x1, y1, 'G', { w: LW - 2 });
  rows.forEach(r => { if (r.n > 0) tally(k, r.tx, r.cy, r.n, r.s || 1); });
}

// ───────────── 5. cổng chợ: two black posts, a small tiled roof, a cross-beam. (cx, ground) ; the roof top at topY ─────────────
export function congCho16(k, cx, ground, topY, w) {
  const x0 = cx - w / 2, x1 = cx + w / 2, rh = (w + 50) * .36, beamY = topY + rh;
  k.rect(x0, beamY - 2, x0 + 22, ground, 'K', { w: LT }); k.rect(x1 - 22, beamY - 2, x1, ground, 'K', { w: LT });
  miniRoof10(k, cx, topY, w + 50, 'nha');
  k.rect(x0, beamY, x1, beamY + 13, 'K', { w: LT });
  return { beamY: beamY + 13 };
}

// ───────────── 6. bảng con (small slate by the store): n tally strokes; strike = an ink line through them (the old price struck out) ─────────────
export function bangCon16(k, cx, y0, w, h, { n = 4, strike = false, s = 1 } = {}) {
  const x0 = cx - w / 2, x1 = cx + w / 2, cy = y0 + h / 2;
  k.stroke([[cx - w * .3, y0 + h], [cx - w * .3 - 8, y0 + h + 22]], LT + 2); k.stroke([[cx + w * .3, y0 + h], [cx + w * .3 + 8, y0 + h + 22]], LT + 2);
  frame16(k, x0, y0, x1, y0 + h);
  if (n > 0) tally(k, cx - tallyW(n, s) / 2, cy, n, s);
  if (strike) k.stroke([[x0 + 16, cy + 22], [x1 - 16, cy - 22]], LT + 5, { taper: [.1, .1] });
}

// ───────────── 7. cột đếm: a post with a small board; `rows` 0..8 rows of tally groups (pictures, no digits) ─────────────
export function cotDem16(k, cx, y0, ground, rows = 0) {
  k.rect(cx - 12, y0 + 320, cx + 12, ground, null, { w: LT + 2 });
  frame16(k, cx - 55, y0, cx + 55, y0 + 340);
  for (let r = 0; r < Math.min(8, rows); r++) { const y = y0 + 40 + r * 38; tally(k, cx - 38, y, 5, .5); tally(k, cx + 6, y, 4, .5); }
}

// ───────────── 8. ô sơ đồ (back of the sheet): double ink frame, a small icon at the left, rows of tally strokes inside. kind app | cache | db ;
// state normal | red (the red frame) | ghost (dashed) ; rows = [{n, dashed}] (dashed = an empty row, dotted line) ─────────────
export function hopSoDo16(k, x0, y0, x1, y1, { kind = 'app', state = 'normal', rows = [], icon = true } = {}) {
  if (state === 'ghost') { dashedRect13(k, x0, y0, x1, y1, 7, 24, 14); return; }
  frame16(k, x0, y0, x1, y1);
  if (icon) {
    if (kind === 'app') stall(k, x0 + 66, y0 + 138, .27, 'all', NOCAN);
    else if (kind === 'cache') {   // the little price board
      k.rect(x0 + 22, y0 + 52, x0 + 112, y0 + 132, null, { w: LW - 1.5 }); k.rect(x0 + 22, y0 + 52, x0 + 34, y0 + 132, 'G', { w: LT }); k.rect(x0 + 100, y0 + 52, x0 + 112, y0 + 132, 'G', { w: LT });
      tally(k, x0 + 48, y0 + 92, 4, .62);
    } else khoLuong13(k, x0 + 68, y0 + (y1 - y0) - 34, .24);
  }
  const cyOf = i => rows.length === 1 ? y0 + (y1 - y0) * .64 : y0 + (y1 - y0) * (.56 + i * .22);
  rows.forEach((r, i) => {
    const cy = cyOf(i), tx = x0 + 150;
    if (r.dashed) dashedInk(k, tx, cy + 16, tx + 100, cy + 16, 5, 12, 10); else if (r.n > 0) tally(k, tx, cy, r.n, .7);
  });
  if (state === 'red') thickPoly(k, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0 - 4]], 10, 'R');
}
export const hopRowPos = (x0, y0, x1, y1, i, n) => ({ tx: x0 + 150, cy: n === 1 ? y0 + (y1 - y0) * .64 : y0 + (y1 - y0) * (.56 + i * .22) });

// ───────────── 9. làn: an arrow along a polyline. thin 0..3 = thinner by thirds: thick -> thin -> dashed (the lane stays joined to the end) ; red = vermilion ─────────────
export function lan16(k, pts, { w = 9, thin = 0, red = false, head = true } = {}) {
  const L = plen(pts), hl = 22 + w * 1.2, hw = 11 + w * .8, end = pts[pts.length - 1], pe = sub(pts, L - 30, L - 1), p0 = pe[0] || pts[pts.length - 2];
  const dx = end[0] - p0[0], dy = end[1] - p0[1], m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m, nx = -uy, ny = ux;
  const body = head ? L - hl * .6 : L, ws = [[w, w, w], [w, w, w * .55], [w, w * .55, 0], [w * .62, w * .42, 0]][clamp(thin, 0, 3)];
  const piece = (a, b, ww, dashed) => {
    const draw = p => { if (p.length < 2) return; if (red) thickPoly(k, p, Math.max(5, ww), 'R'); else k.stroke(p, Math.max(4, ww), { taper: [0, 0] }); };
    if (!dashed) return draw(sub(pts, a, b));
    for (let s = a; s < b - 2; s += 30) draw(sub(pts, s, Math.min(b, s + 17)));
  };
  [0, 1, 2].forEach(i => { const a = body * i / 3, b = body * (i + 1) / 3; piece(a, b, ws[i] || w * .42, ws[i] === 0); });
  if (head) k.shape([[end[0], end[1]], [end[0] - ux * hl + nx * hw, end[1] - uy * hl + ny * hw], [end[0] - ux * hl - nx * hw, end[1] - uy * hl - ny * hw]], red ? 'R' : 'K', { w: LT - 1.2, sharp: true });
}

// ───────────── 10. cái cân đòn nghiêng: tilt > 0 = the left pan (đọc) is down. Left pan: five small speech bubbles (no words); right pan: a brush pen (red when redPen) ─────────────
export function penIcon16(k, cx, cy, s = 1, ang = -.6, red = false) {
  const c = Math.cos(ang), sn = Math.sin(ang), P = ([x, y]) => [cx + (x * c - y * sn) * s, cy + (x * sn + y * c) * s], PP = a => a.map(P);
  const handle = [[-92, -4], [-98, 0], [-92, 4], ...q([-92, 8], [-30, 10], [24, 8], 6), ...q([24, -8], [-30, -10], [-92, -8], 6)];
  k.shape(PP(handle), red ? 'R' : null, { w: LT + 2, sharp: true });
  [-58, -22].forEach(x => k.stroke(PP([[x, -9], [x, 9]]), LT));
  k.shape(PP([[24, -11], [50, -11], [50, 11], [24, 11]]), red ? 'R' : 'G', { w: LT + 1, sharp: true });
  k.shape(PP([[50, -12], ...q([50, -12], [74, -20], [92, -4], 6).slice(1), [112, 0], ...q([92, 4], [74, 20], [50, 12], 6)]), 'K', { w: LT + 1, sharp: true });
}
export const CAN16 = { L: 290, pillar: 420, drop: 150, hw: 105 };
export function canDocGhi16(k, cx, by, tilt, { redPen = false } = {}) {
  const { L, pillar, drop, hw } = CAN16, top = by - pillar, ca = Math.cos(tilt), sa = Math.sin(tilt);
  const ends = [[cx - L * ca, top + L * sa], [cx + L * ca, top - L * sa]];
  k.rect(cx - 14, top, cx + 14, by, null, { w: LT + 2 });
  k.rect(cx - 120, by - 4, cx + 120, by + 18, 'K', { w: LT });
  thickPoly(k, [ends[0], ends[1]], 18, 'K');
  k.shape(ell(cx, top, 24, 24, 14), 'K', { w: LT });
  const pans = ends.map(([ex, ey], i) => {
    const y = ey + drop, bowl = [[ex - hw, y - 8], ...q([ex - hw, y - 8], [ex - hw * .8, y + 34], [ex, y + 40], 8).slice(1), ...q([ex, y + 40], [ex + hw * .8, y + 34], [ex + hw, y - 8], 8).slice(1)];
    k.stroke([[ex, ey + 10], [ex - hw * .85, y - 8]], LT + 1, { taper: [0, 0] }); k.stroke([[ex, ey + 10], [ex + hw * .85, y - 8]], LT + 1, { taper: [0, 0] });
    k.shape(bowl, null, { w: LW, sharp: true });
    return { x: ex, y };
  });
  const [pl, pr] = pans;   // five bubbles on the left pan (3 + 2), the pen on the right
  [[-72, -30], [0, -30], [72, -30], [-36, -80], [36, -80]].forEach(([dx, dy]) => bongThoai16(k, pl.x + dx, pl.y + dy, 66, 42, pl.x + dx + 6, pl.y + dy + 30, { pic: true }));
  penIcon16(k, pr.x, pr.y - 22, .62, -.12, redPen);
  return { pl, pr };
}

// ───────────── 11. vòng miss: a mini price board (left), a mini store (right); miss = a red curved arrow that goes round into the store (+ a thin ink arrow back); hit = a mini check ─────────────
export function checkRed16(k, cx, cy, r = 18) { k.shape(ell(cx, cy, r, r, 14), null, { w: LT + 2 }); thickPoly(k, [[cx - r * .5, cy], [cx - r * .12, cy + r * .42], [cx + r * .55, cy - r * .42]], Math.max(6, r * .34), 'R'); }
export function vongMiss16(k, cx, cy, s, kind = 'miss') {
  k.at(cx, cy, s, 1, () => {
    k.rect(-74, -44, -18, 12, null, { w: LW - 1.5 }); k.rect(-74, -44, -64, 12, 'G', { w: LT }); k.rect(-28, -44, -18, 12, 'G', { w: LT });
    tally(k, -57, -16, 3, .5);
    if (kind === 'miss') {
      thickPoly(k, q([-46, 18], [-4, 92], [42, 44], 10), 9, 'R');
      k.shape([[52, 36], [26, 34], [38, 58]], 'R', { w: LT - 1.5, sharp: true });
    } else {
      k.shape(ell(40, -14, 24, 24, 14), null, { w: LT + 2 });
      k.stroke([[28, -14], [37, -4], [53, -26]], LT + 3);
    }
  });
  if (kind === 'miss') khoLuong13(k, cx + 52 * s, cy + 34 * s, .15 * s);
}

// ───────────── 13. ô nhớ có hạn của cache (B12) và ô lớn của database ─────────────
const LL = [1, .78, 1, .86, .7, .92, .8, .9];
export function slotBang16(k, x0, y0, x1, y1, { n = 5, fade = true, erase = 0 } = {}) {
  const rowH = (y1 - y0 - 30) / 5, tx = x0 + 34;
  frame16(k, x0, y0, x1, y1);
  for (let i = 0; i < Math.min(5, n); i++) {
    const cy = y0 + 24 + rowH * (i + .5), faded = fade && i === 4;
    if (faded) { if (erase < .34) dashedInk(k, tx, cy, tx + 150 * LL[i], cy, 5, 14, 12); }   // the 5th line is pale (dashed)
    else tally(k, tx, cy, 7, .8);
  }
  if (erase >= .34 && n >= 5) {   // the 5th line is struck out, then gone: only the dashed frame of the empty slot is left
    const cy = y0 + 24 + rowH * 4.5;
    if (erase < .67) { dashedInk(k, tx, cy, tx + 150, cy, 5, 14, 12); k.stroke([[tx - 6, cy], [tx + 156, cy]], LT + 4, { taper: [.1, .1] }); }
    else dashedRect13(k, tx - 14, cy - 28, x1 - 22, cy + 28, 5, 14, 12);
  }
}
export function slotDb16(k, x0, y0, x1, y1) {
  frame16(k, x0, y0, x1, y1);
  const rowH = (y1 - y0 - 40) / 8;
  for (let i = 0; i < 8; i++) { const cy = y0 + 28 + rowH * (i + .5); dashedInk(k, x0 + 34, cy, x0 + 34 + (x1 - x0 - 80) * LL[i], cy, 4, 16, 10); }
}

// two stroke helpers shared by the front sheets
export const groundIn16 = (k, x0, x1, y0, y1) => { k.shape([[x0, y0], [x1, y0 - 4], [x1, y1], [x0, y1]], 'Y', { line: false, sharp: true }); k.stroke([[x0, y0], [x1, y0 - 4]], LW - 1, { taper: [0, 0] }); };

// a tally drawn pale: every stroke is a short dashed line (the copy that has gone stale, B11)
export function tallyFaint16(k, x, y, n, s = 1) {
  for (let i = 0; i < n; i++) { const xa = x + i * 15 * s; for (let j = 0; j < 4; j++) { const a = j / 4, b = a + .16; k.stroke([[xa + 2 * a, y - 24 * s + 48 * s * a], [xa + 2 * b, y - 24 * s + 48 * s * b]], LT + 1, { taper: [0, 0] }); } }
}

// the dashed "copy" arrow (Database -> Cache): a dashed shaft and a solid head, any direction
export function copyArrow16(k, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 34, hw = 15;
  dashedInk(k, x0, y0, x1 - ux * hl, y1 - uy * hl, 6, 20, 14);
  k.shape([[x1, y1], [x1 - ux * hl + nx * hw, y1 - uy * hl + ny * hw], [x1 - ux * hl - nx * hw, y1 - uy * hl - ny * hw]], 'K', { w: LT - 1.2, sharp: true });
}
