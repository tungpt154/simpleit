// New props for ds18 "Bảng vừa xoá, cả chợ ùa vào kho" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules (as ds16): paper is the ground; yellow ONLY in the narrow strip of earth and in the cast colours (cast.js). Kho, boards, gates, funnels, sacks, bubbles and
// everything on the back of the sheet are paper + ink + teal + a thin vermilion accent. Prices / counts are TALLY strokes (pictures), never digits.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { baoGao13, dashedRect13 } from './props13.js';
import { miniRoof10, miniHouse } from './props10.js';
import { khoLuong13 } from './props13.js';

export const tallyW = (n, s = 1) => Math.max(0, n - 1) * 15 * s;
const se = (cx, cy, rx, ry, n = 36, e = .5) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); return [cx + rx * Math.sign(c) * Math.abs(c) ** e, cy + ry * Math.sign(s) * Math.abs(s) ** e]; });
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
export function frame18(k, x0, y0, x1, y1, w = LW) {
  k.rect(x0, y0, x1, y1, null, { w }); k.rect(x0 + 9, y0 + 9, x1 - 9, y1 - 9, null, { w: LT - 1.4 });
  k.stroke([[x0, y1], [x0, y0]], w - .5, { taper: [0, 0] }); k.stroke([[x0 + 9, y1 - 9], [x0 + 9, y0 + 9]], LT - 1, { taper: [0, 0] });
}

// speech bubble (super-ellipse), tail at (tx, ty); pic = no words (two bars)
export function bongThoai18(k, cx, cy, w, h, tx, ty, { pic = false } = {}) {
  const bot = cy + h / 2, bx = clamp(tx, cx - w / 2 + 34, cx + w / 2 - 34), tw = Math.min(15, h * .2);
  k.shape(se(cx, cy, w / 2, h / 2), null, { w: LW - 1 });
  k.shape([[bx - tw, bot - 7], [bx + tw, bot - 7], [tx, ty]], null, { w: LT, line: false, sharp: true });
  k.stroke([[bx - tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] }); k.stroke([[bx + tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] });
  if (pic) { k.stroke([[cx - w * .26, cy - h * .12], [cx + w * .26, cy - h * .12]], LT + 1, { taper: [.2, .2] }); k.stroke([[cx - w * .26, cy + h * .16], [cx + w * .1, cy + h * .16]], LT + 1, { taper: [.2, .2] }); }
}

// tally strokes i = from .. n-1 (a wiped board loses its strokes from the left: from > 0)
export function tally18(k, x, y, n, s = 1, from = 0) { for (let i = from; i < n; i++) k.stroke([[x + i * 15 * s, y - 24 * s], [x + i * 15 * s + 2, y + 24 * s]], LT + 3, { taper: [.1, .1] }); }
export function tallyFaint18(k, x, y, n, s = 1) {
  for (let i = 0; i < n; i++) { const xa = x + i * 15 * s; for (let j = 0; j < 4; j++) { const a = j / 4, b = a + .16; k.stroke([[xa + 2 * a, y - 24 * s + 48 * s * a], [xa + 2 * b, y - 24 * s + 48 * s * b]], LT + 1, { taper: [0, 0] }); } }
}

// a bowl of rice (what is priced on a board row): a bowl with a foot and a heap of rice with a few grains. (cx, cy) = centre; ~70 x 62 at s = 1
export function bat18(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.stroke(q([-30, -2], [0, -40], [30, -2], 8), LT + 1, { taper: [.1, .1] });
    [[-12, -16], [4, -22], [14, -12], [-2, -8], [-20, -6]].forEach(([x, y]) => k.dot('K', x, y, 2.6));
    k.shape([[-36, -2], [36, -2], [28, 24], [-28, 24]], null, { w: LT + 2.4, sharp: true });
    k.rect(-16, 24, 16, 32, 'K', { w: LT });
  });
}

// ───────────── price board (bảng giá): double frame, paper, thin teal margins; every row = a little sack (what is priced) + tally strokes (the price). No words. ─────────────
// rows = [{cy, n, from, s, sack}] ; the sack icon sits at x0 + 46, the tally starts at x0 + 98
export function bangGia18(k, x0, y0, x1, y1, { rows = [] } = {}) {
  frame18(k, x0, y0, x1, y1, LW + 1);
  k.rect(x0, y0, x0 + 13, y1, 'G', { w: LW - 2 }); k.rect(x1 - 13, y0, x1, y1, 'G', { w: LW - 2 });
  rows.forEach(r => {
    if (r.sack !== false) bat18(k, x0 + 52, r.cy + 4, .62 * Math.min(1.1, r.s || 1) + .1);
    const n = r.n || 0; if (n > (r.from || 0)) tally18(k, x0 + 100, r.cy, n, r.s || 1, r.from || 0);
  });
}
// the gate of the market (two black posts, a small tiled roof, a cross-beam). (cx, ground) ; roof top at topY
export function congCho18(k, cx, ground, topY, w) {
  const x0 = cx - w / 2, x1 = cx + w / 2, rh = (w + 50) * .36, beamY = topY + rh;
  k.rect(x0, beamY - 2, x0 + 22, ground, 'K', { w: LT }); k.rect(x1 - 22, beamY - 2, x1, ground, 'K', { w: LT });
  miniRoof10(k, cx, topY, w + 50, 'nha');
  k.rect(x0, beamY, x1, beamY + 13, 'K', { w: LT });
  return { beamY: beamY + 13 };
}
// a small board on two legs (one hamlet's price board): n tally strokes centred
export function bangXom18(k, cx, y0, w, h, { n = 3, from = 0, s = .9 } = {}) {
  k.stroke([[cx - w * .3, y0 + h], [cx - w * .3 - 5, y0 + h + 30]], LT + 2); k.stroke([[cx + w * .3, y0 + h], [cx + w * .3 + 5, y0 + h + 30]], LT + 2);
  frame18(k, cx - w / 2, y0, cx + w / 2, y0 + h, LW - 1);
  if (n > from) tally18(k, cx - tallyW(n, s) / 2, y0 + h / 2, n, s, from);
}
// a little mõ (wooden fish-gong) on a post; tap = 1 draws two short strokes of a hit. Silent in the picture (the sound is only played once, at the turn of the sheet).
export function mo18(k, cx, by, s = 1, tap = 0) {
  k.at(cx, by, s, 1, () => {
    k.rect(-6, -34, 6, 0, 'K', { w: LT }); k.rect(-24, -4, 24, 6, 'K', { w: LT });
    k.shape(ell(0, -62, 30, 25, 14), 'R', { w: LW - 1 });
    k.cut('R', [[-18, -62], [18, -62]], 3.2);
    k.stroke(q([-16, -76], [0, -84], [16, -76], 5), LT - 1, { taper: [.2, .2] });
    if (tap) { k.stroke(q([34, -96], [46, -84], [48, -68], 5), LT, { taper: [0, .3] }); k.stroke(q([-34, -96], [-46, -84], [-48, -68], 5), LT, { taper: [0, .3] }); }
  });
}
// a hand with a wiping cloth (the chalk is rubbed off): cloth centred at (cx, cy), sleeve from the upper right
export function khanXoa18(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.limb([[190, -150], [110, -90], [40, -40]], [50, 44, 38], 'K');
    k.shape([[-52, -26], [46, -30], [54, 26], [-48, 30]], 'G', { w: LT + 2, sharp: true });
    k.stroke([[-30, -10], [30, -12]], LT - 1, { taper: [.2, .2] }); k.stroke([[-30, 10], [34, 12]], LT - 1, { taper: [.2, .2] });
    k.hand(26, -44, 17);
  });
}
// the funnel that gathers many into one: trapezoid, teal, outline; red = vermilion outline
export function phau18(k, cx, yTop, wTop, yBot, wBot, red = false) {
  const P = [[cx - wTop / 2, yTop], [cx + wTop / 2, yTop], [cx + wBot / 2, yBot], [cx - wBot / 2, yBot]];
  k.shape(P, 'G', { w: LW, sharp: true });
  k.stroke([[cx - wTop * .32, yTop + 14], [cx - wBot * .55, yBot - 10]], LT - 1, { taper: [.2, .2] }); k.stroke([[cx + wTop * .32, yTop + 14], [cx + wBot * .55, yBot - 10]], LT - 1, { taper: [.2, .2] });
  if (red) thickPoly(k, [...P, P[0], [P[1][0], P[1][1]]], 9, 'R');
}

// ───────────── an ox cart with sacks (teaser): the cart bed, one big wheel, ten sacks in a 4-3-2-1 pyramid, the ox in front (black, horns, legs). Local origin = the ground under the wheel axle ─────────────
export const SACK_POS = [[-112, 0], [-62, 0], [-12, 0], [38, 0], [-87, -40], [-37, -40], [13, -40], [-62, -80], [-12, -80], [-37, -120]];   // local (x, y of the foot of each sack on the bed); y relative to the bed top
export function xeBo18(k, cx, by, s, P = 0, nSacks = 10) {
  const bed = -128;
  k.at(cx, by, s, 1, () => {
    // wheel
    const wx = -20, wy = -64, ang = P * .35;
    k.shape(ell(wx, wy, 64, 64, 22), null, { w: LW }); k.shape(ell(wx, wy, 52, 52, 22), null, { w: LT });
    for (let i = 0; i < 8; i++) { const a = ang + i / 8 * TAU; k.stroke([[wx + Math.cos(a) * 14, wy + Math.sin(a) * 14], [wx + Math.cos(a) * 52, wy + Math.sin(a) * 52]], LT + 1, { taper: [0, 0] }); }
    k.shape(ell(wx, wy, 14, 14, 10), 'K', { w: LT });
    // bed + end posts
    k.rect(-172, bed - 10, 148, bed + 14, 'K', { w: LT });
    k.rect(-172, bed - 130, -160, bed - 10, 'K', { w: LT }); k.rect(136, bed - 130, 148, bed - 10, 'K', { w: LT });
    k.stroke([[148, bed + 2], [262, bed - 22]], LT + 5);                                   // the shaft to the ox
    // the ox (black), facing right
    const o = Math.sin(P * 1.5) * 5;
    [[300, o], [330, -o], [408, -o], [436, o]].forEach(([x, d], i) => { k.rect(x - 11 + d, -112, x + 11 + d, 0, i < 2 ? 'K' : 'K', { w: LT }); });
    k.shape(ell(366, -150, 112, 60, 20), 'K', { w: LW });
    k.cut('K', q([300, -176], [340, -192], [390, -178], 6), 3); k.cut('K', q([306, -150], [346, -164], [392, -150], 6), 3);
    k.shape([[438, -176], [492, -214], [524, -186], [508, -142], [450, -134]], 'K', { w: LW - 1 });
    k.stroke(q([470, -216], [468, -270], [512, -276], 6), LT + 5, { taper: [0, .2] });    // horn
    k.stroke(q([488, -208], [500, -250], [540, -252], 6), LT + 4, { taper: [0, .2] });
    k.cutDot('K', 492, -184, 5); k.cutDot('K', 520, -164, 3);
    k.stroke(q([252, -176], [214, -150], [226, -96], 6), LT + 3, { taper: [0, .5] });     // tail
  });
  const sc = .66 * s;
  SACK_POS.slice(0, nSacks).forEach(([x, y]) => baoGao13(k, cx + x * s, by + (bed - 10 + y) * s, sc));
}

// ───────────── arrows and lanes for the back of the sheet ─────────────
// lan18: an arrow along a polyline; red = vermilion
export function lan18(k, pts, { w = 9, red = false, head = true } = {}) {
  const L = plen(pts), hl = 22 + w * 1.2, hw = 11 + w * .8, end = pts[pts.length - 1], pe = sub(pts, L - 30, L - 1), p0 = pe[0] || pts[pts.length - 2];
  const dx = end[0] - p0[0], dy = end[1] - p0[1], m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m, nx = -uy, ny = ux;
  const body = head ? L - hl * .6 : L;
  const draw = p => { if (p.length < 2) return; if (red) thickPoly(k, p, Math.max(5, w), 'R'); else k.stroke(p, Math.max(4, w), { taper: [0, 0] }); };
  draw(sub(pts, 0, body));
  if (head) k.shape([[end[0], end[1]], [end[0] - ux * hl + nx * hw, end[1] - uy * hl + ny * hw], [end[0] - ux * hl - nx * hw, end[1] - uy * hl - ny * hw]], red ? 'R' : 'K', { w: LT - 1.2, sharp: true });
}
// the dashed "copy / result" arrow, any direction
export function copyArrow18(k, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 34, hw = 15;
  dashedInk(k, x0, y0, x1 - ux * hl, y1 - uy * hl, 6, 20, 14);
  k.shape([[x1, y1], [x1 - ux * hl + nx * hw, y1 - uy * hl + ny * hw], [x1 - ux * hl - nx * hw, y1 - uy * hl - ny * hw]], 'K', { w: LT - 1.2, sharp: true });
}
// a box of the diagram (back of the sheet): double ink frame, a small icon at the left, one row of tally strokes (or a dashed empty slot); state red = vermilion frame
export function hopSoDo18(k, x0, y0, x1, y1, { kind = 'cache', state = 'normal', row = 'none', n = 4 } = {}) {
  frame18(k, x0, y0, x1, y1);
  if (kind === 'cache') {   // the little price board
    k.rect(x0 + 22, y0 + 52, x0 + 112, y0 + 132, null, { w: LW - 1.5 }); k.rect(x0 + 22, y0 + 52, x0 + 34, y0 + 132, 'G', { w: LT }); k.rect(x0 + 100, y0 + 52, x0 + 112, y0 + 132, 'G', { w: LT });
    tally18(k, x0 + 48, y0 + 92, 4, .62);
  } else khoLuong13(k, x0 + 68, y1 - 34, .24);
  const cy = y0 + (y1 - y0) * .64, tx = x0 + 150;
  if (row === 'tally') tally18(k, tx, cy, n, .7); else if (row === 'faint') tallyFaint18(k, tx, cy, n, .7); else if (row === 'dashed') dashedInk(k, tx, cy + 16, tx + 100, cy + 16, 5, 12, 10);
  if (state === 'red') thickPoly(k, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0 - 4]], 10, 'R');
}
