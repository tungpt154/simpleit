// New props for ds19 "Mười bao gạo đi nửa đường" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules (as ds16): paper is the ground; yellow ONLY in the narrow strip of earth and in the cast colours (cast.js). Books, carts, stones, boxes, locks are paper + ink + teal + a thin vermilion
// accent (the front sheets keep red for the "−10" sum of bà Hai only; the back keeps ONE red accent at a time). Quantities are pictures (sacks, strokes), never digits drawn by hand.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { tally } from './props.js';
import { dashedInk } from './props9.js';
import { baoGao13, dashedRect13 } from './props13.js';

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
export function frame19(k, x0, y0, x1, y1, w = LW) {
  k.rect(x0, y0, x1, y1, null, { w }); k.rect(x0 + 9, y0 + 9, x1 - 9, y1 - 9, null, { w: LT - 1.4 });
  k.stroke([[x0, y1], [x0, y0]], w - .5, { taper: [0, 0] }); k.stroke([[x0 + 9, y1 - 9], [x0 + 9, y0 + 9]], LT - 1, { taper: [0, 0] });
}

// speech bubble: super-ellipse, thick ink line, paper, tail pointing at (tx, ty)
export function bongThoai19(k, cx, cy, w, h, tx, ty) {
  const bot = cy + h / 2, bx = clamp(tx, cx - w / 2 + 34, cx + w / 2 - 34), tw = Math.min(15, h * .2);
  k.shape(se(cx, cy, w / 2, h / 2), null, { w: LW - 1 });
  k.shape([[bx - tw, bot - 7], [bx + tw, bot - 7], [tx, ty]], null, { w: LT, line: false, sharp: true });
  k.stroke([[bx - tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] }); k.stroke([[bx + tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] });
}

// ───────────── 1. sổ (ledger): one page with a black spine at the left and `rows` ruled lines; the words/numbers are set by main.js at ledRow19(...) ─────────────
export function ledRow19(x0, y0, x1, y1, rows, i) {
  const dy = (y1 - y0 - 30) / rows;
  return { cy: y0 + 16 + dy * (i + .5), tx: x0 + 62, dy, xr: x1 - 26 };
}
export function soLed19(k, x0, y0, x1, y1, { rows = 3, pale = false } = {}) {
  k.rect(x0 + 8, y0 + 12, x1 + 8, y1 + 12, null, { w: LT });
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0, y0, x0 + 34, y1, 'K', { w: LW - 1 });
  const n = Math.max(2, Math.floor((y1 - y0) / 46));
  for (let i = 0; i < n; i++) { const y = y0 + 24 + i * ((y1 - y0 - 48) / (n - 1)); k.cut('K', [[x0 + 6, y], [x0 + 28, y]], 3); }
  for (let i = 0; i < rows; i++) { const r = ledRow19(x0, y0, x1, y1, rows, i); k.stroke([[x0 + 54, r.cy + r.dy / 2 - 3], [x1 - 22, r.cy + r.dy / 2 - 3]], LT - 1.2, { taper: [.2, .2] }); }
}
// a pencil-written line: a dashed stroke under the words (the words themselves are printed pale by main.js)
export function pencilLine19(k, x0, x1, y) { dashedInk(k, x0, y, x1, y, 4, 14, 9); }

// ───────────── 2. xe bò: cart with ten sacks (2 rows of 5) and an ox; local frame faces +x, feet at y = 0 ─────────────
// broken = the axle has snapped: the wheel lies flat behind, the rear of the bed drops. step 0..2 = walking phase of the ox legs.
export function xeBo19(k, cx, by, s, dir = 1, { broken = false, bags = 10, ox = true, step = 0, flip = 0 } = {}) {
  const piv = [60, -104], A = broken ? -0.34 : 0, ca = Math.cos(A), sa = Math.sin(A);
  const R = ([x, y]) => { const dx = x - piv[0], dy = y - piv[1]; return [piv[0] + dx * ca - dy * sa, piv[1] + dx * sa + dy * ca]; };
  const SP = ([x, y]) => [cx + dir * x * s, by + y * s];   // local -> sheet (the kit's at() does not nest, so the sacks are placed by hand)
  k.at(cx, by, s, dir, () => {
    if (!ox) return;
    const lg = [[300, 0], [330, 1], [418, 0], [446, 1]], sw = [[0, 0], [10, -6], [-8, 4]][step % 3];
    lg.forEach(([x, dz], i) => { const dx = (i % 2 ? sw[0] : -sw[0]) * .8; k.shape([[x - 11 + dx, -122], [x + 11 + dx, -122], [x + 9 + dx * 1.4, -6], [x - 9 + dx * 1.4, -6]], 'K', { w: LT + 1, sharp: true }); k.shape(ell(x + dx * 1.4, -4, 14, 7, 8), null, { w: LT }); });
    k.stroke(q([262, -176], [232, -140], [244, -84], 6), LT + 2, { taper: [.1, .5] }); k.shape(ell(244, -78, 9, 14, 8), 'K', { w: LT });
    k.shape(ell(360, -160, 104, 58, 22), 'K', { w: LW });
    k.shape(ell(305, -208, 42, 24, 12), 'K', { w: LT + 2 });
    [[330, -160, 380, -150], [320, -134, 372, -128], [338, -184, 386, -176]].forEach(([a, b, c, d]) => k.cut('K', q([a, b], [(a + c) / 2, (b + d) / 2 - 10], [c, d], 5), 2.6));
    k.shape([[430, -212], [486, -214], [506, -150], [436, -118]], 'K', { w: LW - 1 });
    k.shape(ell(486, -176, 42, 34, 14), 'K', { w: LW - 1 });
    k.shape(ell(516, -148, 26, 21, 12), null, { w: LT + 2 }); k.dot('K', 524, -150, 3.2);
    k.cutDot('K', 482, -186, 8); k.dot('K', 484, -185, 3.4);
    k.shape(q([462, -204], [448, -250], [412, -262], 8).concat(q([412, -262], [444, -246], [470, -204], 8).slice(1)), null, { w: LT + 2, sharp: true });
    thickPoly(k, [[60, -112], [330, -192]], 11, null); thickPoly(k, [[60, -96], [340, -176]], 11, null);
  });
  // the sacks: a pyramid 4 + 3 + 2 + 1 = ten (countable); the near side board is drawn over their feet
  const rows = [[-130, -78, -26, 26], [-104, -52, 0], [-78, -26], [-52]];
  let n = 0; rows.forEach((xs, r) => xs.forEach(x => { if (n++ < bags) { const [bx, bY] = SP(R([x, -112 - r * 34])); baoGao13(k, bx, bY, .6 * s); } }));
  k.at(cx, by, s, dir, () => {
    k.shape([[-170, -104], [66, -104], [66, -130], [-170, -130]].map(R), null, { w: LW, sharp: true });
    for (let i = 0; i < 9; i++) { const x = -150 + i * 26; k.stroke([R([x, -127]), R([x, -108])], LT - 1.2, { taper: [.2, .2] }); }
    k.shape([[-170, -134], [66, -134], [66, -126], [-170, -126]].map(R), 'G', { w: LT, sharp: true });
    k.shape([[-170, -104], [66, -104], [66, -92], [-170, -92]].map(R), 'K', { w: LT, sharp: true });
    if (!broken) {
      k.shape(ell(-40, -62, 62, 62, 22), null, { w: LW });
      k.shape(ell(-40, -62, 44, 44, 18), null, { w: LT });
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + flip; k.stroke([[-40 + Math.cos(a) * 12, -62 + Math.sin(a) * 12], [-40 + Math.cos(a) * 58, -62 + Math.sin(a) * 58]], LT, { taper: [.1, .1] }); }
      k.shape(ell(-40, -62, 13, 13, 10), 'K', { w: LT });
    } else {
      k.shape(ell(-212, -14, 74, 17, 18), null, { w: LW - 1 });
      k.shape(ell(-212, -14, 50, 10, 14), null, { w: LT });
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; k.stroke([[-212 + Math.cos(a) * 12, -14 + Math.sin(a) * 4], [-212 + Math.cos(a) * 68, -14 + Math.sin(a) * 15]], LT - 1, { taper: [.1, .1] }); }
      k.shape(ell(-212, -14, 10, 5, 8), 'K', { w: LT });
      k.stroke([[-40, -92], [-52, -70], [-30, -58], [-46, -34], [-34, -12]], LT + 3, { taper: [.1, .3] });   // the snapped axle
      for (let i = 0; i < 3; i++) { const a = -2.6 + i * .5; k.stroke([[-34 + Math.cos(a) * 24, -34 + Math.sin(a) * 24], [-34 + Math.cos(a) * 46, -34 + Math.sin(a) * 46]], LT, { taper: [0, .6] }); }
    }
  });
}

// a stool (for the person who calls "ghi")
export function ghe19(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    k.rect(-52, -98, 52, -78, null, { w: LW - 1 });
    k.stroke([[-40, -78], [-52, 0]], LT + 3); k.stroke([[40, -78], [52, 0]], LT + 3); k.stroke([[-46, -38], [46, -38]], LT);
  });
}

// ───────────── 3. stepping stone and the way back (a curved arrow under the stones) ─────────────
export function da19(k, cx, cy, w = 150, h = 46) { k.shape(ell(cx, cy, w / 2, h / 2, 18), null, { w: LW - 1 }); k.stroke(q([cx - w * .25, cy - 4], [cx, cy - h * .28], [cx + w * .25, cy - 4], 6), LT - 1.2, { taper: [.3, .3] }); }
export function quayLai19(k, xFrom, xTo, y, depth = 56, w = 8) {
  const pts = q([xFrom, y], [(xFrom + xTo) / 2, y + depth * 2], [xTo + 22, y + 4], 14);
  k.stroke(pts, w, { taper: [0, 0] });
  const e = [xTo, y - 2]; k.shape([e, [e[0] + 36, e[1] - 22], [e[0] + 38, e[1] + 18]], 'K', { w: LT, sharp: true });
}

// ───────────── 4. back of the sheet: boxes, lanes, locks, hands, lamps, tags ─────────────
export function miniSo19(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => { k.rect(-34, -42, 34, 42, null, { w: LW - 1 }); k.rect(-34, -42, -20, 42, 'K', { w: LT }); for (let i = 0; i < 3; i++) k.stroke([[-10, -22 + i * 22], [24, -22 + i * 22]], LT - 1, { taper: [.2, .2] }); });
}
export function dbBox19(k, x0, y0, x1, y1, { state = 'normal', rows = [] } = {}) {
  if (state === 'ghost') { dashedRect13(k, x0, y0, x1, y1, 7, 24, 14); return; }
  frame19(k, x0, y0, x1, y1);
  miniSo19(k, x0 + 62, y0 + (y1 - y0) * .6, .78);
  rows.forEach((r, i) => { const cy = y0 + (y1 - y0) * (rows.length === 1 ? .62 : .54 + i * .2); if (r.n > 0) tally(k, x0 + 130, cy, r.n, .7); else if (r.dashed) dashedInk(k, x0 + 130, cy + 14, x0 + 250, cy + 14, 5, 12, 10); });
  if (state === 'red') thickPoly(k, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0 - 4]], 10, 'R');
}
// an arrow along a polyline. thin 0..3 = thinner; red = vermilion; head = false for a plain line
export function lan19(k, pts, { w = 9, red = false, head = true, dashed = false } = {}) {
  const L = plen(pts), hl = 22 + w * 1.2, hw = 11 + w * .8, end = pts[pts.length - 1], pe = sub(pts, L - 30, L - 1), p0 = pe[0] || pts[pts.length - 2];
  const dx = end[0] - p0[0], dy = end[1] - p0[1], m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m, nx = -uy, ny = ux, body = head ? L - hl * .6 : L;
  const draw = p => { if (p.length < 2) return; if (red) thickPoly(k, p, Math.max(5, w), 'R'); else k.stroke(p, Math.max(4, w), { taper: [0, 0] }); };
  if (dashed) { for (let s0 = 0; s0 < body - 2; s0 += 30) draw(sub(pts, s0, Math.min(body, s0 + 17))); } else draw(sub(pts, 0, body));
  if (head) k.shape([[end[0], end[1]], [end[0] - ux * hl + nx * hw, end[1] - uy * hl + ny * hw], [end[0] - ux * hl - nx * hw, end[1] - uy * hl - ny * hw]], red ? 'R' : 'K', { w: LT - 1.2, sharp: true });
}
// one operation (a small card with two ink lines); ghost = dashed outline only
export function opCard19(k, cx, cy, w = 150, h = 56, { ghost = false } = {}) {
  if (ghost) { dashedRect13(k, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, 5, 14, 10); return; }
  k.rect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, null, { w: LW - 2 });
  k.stroke([[cx - w / 2 + 18, cy - 8], [cx + w / 2 - 18, cy - 8]], LT - .5, { taper: [.2, .2] }); k.stroke([[cx - w / 2 + 18, cy + 11], [cx + w / 2 - 44, cy + 11]], LT - .5, { taper: [.2, .2] });
}
// padlock (no yellow): closed | broken (two halves, a red crack)
export function lock19(k, cx, cy, s = 1, state = 'closed') {
  k.at(cx, cy, s, 1, () => {
    if (state === 'closed') {
      k.stroke(q([-20, -14], [-20, -64], [0, -64], 6).concat(q([0, -64], [20, -64], [20, -14], 6).slice(1)), LT + 5);
      k.rect(-34, -16, 34, 46, null, { w: LW }); k.dot('K', 0, 12, 6); k.stroke([[0, 14], [0, 30]], LT + 1);
    } else {
      k.stroke(q([-26, -16], [-26, -62], [-8, -66], 6), LT + 5); k.stroke(q([8, -66], [26, -62], [26, -16], 6), LT + 5);
      k.shape([[-44, -16], [-6, -16], [-12, 6], [-2, 24], [-8, 46], [-44, 46]], null, { w: LW - 1, sharp: true });
      k.shape([[10, -16], [44, -16], [44, 46], [4, 46], [10, 24], [0, 6]], null, { w: LW - 1, sharp: true });
      thickPoly(k, [[0, -16], [-8, 6], [4, 24], [-4, 46]], 9, 'R');
    }
  });
}
// a raised open hand ("ready")
export function hand19(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-22, 0], [22, 0], [26, -34], [-26, -34]], null, { w: LW - 2, sharp: true });
    [[-20, -34, -22, -86], [-7, -34, -7, -96], [7, -34, 8, -96], [20, -34, 22, -84]].forEach(([x0, y0, x1, y1]) => k.shape([[x0 - 6, y0], [x0 + 6, y0], [x1 + 5, y1], [x1 - 5, y1]], null, { w: LT + 1, sharp: true }));
    k.shape([[-26, -20], [-52, -44], [-42, -56], [-22, -36]], null, { w: LT + 1, sharp: true });
  });
}
export function lamp19(k, cx, by, s = 1, on = true) {
  k.at(cx, by, s, 1, () => {
    k.rect(-26, -14, 26, 0, 'K', { w: LT });
    k.shape([[-20, -14], [20, -14], [27, -62], [-27, -62]], null, { w: LT + 2, sharp: true });
    k.shape([[-18, -62], [18, -62], [12, -104], [-12, -104]], null, { w: LT + 2, sharp: true });
    if (on) { k.shape([[-8, -64], [0, -96], [8, -64]], 'K', { w: LT, sharp: true }); for (let i = 0; i < 6; i++) { const a = -Math.PI * i / 5 - .0; k.stroke([[Math.cos(a) * 40, -84 + Math.sin(a) * 40], [Math.cos(a) * 54, -84 + Math.sin(a) * 54]], LT - 1, { taper: [.1, .5] }); } }
  });
}
// a tag on a string (the order number from episode 7 as a picture: no digits)
export function tag19(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-30, -22], [20, -22], [40, 0], [20, 22], [-30, 22]], null, { w: LW - 2, sharp: true });
    k.cutDot('K', -18, 0, 5); k.stroke([[-6, -8], [22, -8]], LT - .5, { taper: [.2, .2] }); k.stroke([[-6, 8], [14, 8]], LT - .5, { taper: [.2, .2] });
    k.stroke(q([-18, 0], [-42, -22], [-62, -4], 6), LT - .5);
  });
}
// a loop arrow (retry): ~300 degrees with a head
export function loop19(k, cx, cy, r, w = 8) {
  const pts = Array.from({ length: 22 }, (_, i) => { const a = -2.4 + i / 21 * 5.0; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  k.stroke(pts, w, { taper: [0, 0] });
  const e = pts[21], p = pts[19], dx = e[0] - p[0], dy = e[1] - p[1], m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m;
  k.shape([[e[0] + ux * 22, e[1] + uy * 22], [e[0] - uy * 17, e[1] + ux * 17], [e[0] + uy * 17, e[1] - ux * 17]], 'K', { w: LT, sharp: true });
}
// fog over a region: horizontal bands knocked out of every colour block, with thin wavy ink strokes between them
export function fog19(k, x0, y0, x1, y1, n = 3) {
  const h = (y1 - y0) / (n * 2 + 1);
  for (let i = 0; i < n; i++) {
    const ya = y0 + h * (1 + i * 2), pts = [];
    for (let j = 0; j <= 14; j++) pts.push([lerp(x0, x1, j / 14), ya + Math.sin(j * .9 + i) * 5]);
    for (let j = 14; j >= 0; j--) pts.push([lerp(x0, x1, j / 14), ya + h + Math.sin(j * .9 + i + 1) * 5]);
    k.knock(pts, true);
    k.stroke(pts.slice(0, 15), LT - 1.4, { taper: [.4, .4] }); k.stroke(pts.slice(15), LT - 1.4, { taper: [.4, .4] });
  }
}
// a hinge (bản lề): two leaves with holes and a pin
export function banLe19(k, cx, cy, s = 1) {   // hinge: two leaves with screw holes, three knuckles on a pin
  k.at(cx, cy, s, 1, () => {
    k.shape([[-78, -26], [-14, -26], [-14, 26], [-78, 26]], 'K', { w: LT + 1, sharp: true });
    k.shape([[14, -26], [78, -26], [78, 26], [14, 26]], 'K', { w: LT + 1, sharp: true });
    [-62, -36].forEach(x => k.cutDot('K', x, 0, 6)); [36, 62].forEach(x => k.cutDot('K', x, 0, 6));
    [-34, -4, 26].forEach(y => k.rect(-14, y - 2, 14, y + 12, 'G', { w: LT }));
  });
}
// teaser props that cannot be mistaken for a sword / a shovel / a belt buckle (solid silhouettes: they read at a glance)
// dao: a broad cleaver blade (square back, hole near the spine) on a short thick handle
export function knife19(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-6, -30], [56, -30], [62, 24], [-6, 24]], 'K', { w: LT + 1, sharp: true });
    k.cutDot('K', 42, -14, 6); k.cut('K', [[4, 14], [52, 14]], 2.6);
    k.rect(-64, -10, -6, 8, 'G', { w: LT });
  });
}
// cuoc: a long handle with a broad blade turned at a right angle at the end
export function hoe19(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.rect(-64, 6, 40, 18, 'G', { w: LT - 1 });
    k.shape([[34, -26], [58, -26], [58, 40], [34, 40]], 'K', { w: LT + 1, sharp: true });
    k.shape([[58, 8], [90, 8], [90, 40], [58, 40]], 'K', { w: LT + 1, sharp: true });
  });
}
