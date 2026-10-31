// New props for ds07 "Hai con dao cho một đơn hàng" (everything drawn with the kit; the only lettering is drawn by front.js / back.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth, the forge fire, small things; props are ink + teal + paper
// with a thin vermilion edge; figures keep their own locked colours (cast.js, not edited).
import { PAL, FR } from './print.js';
import { lerp, clamp, mulberry, TAU } from '/core/lib.js';
import { LW, LT, ell, q, bumpy } from './kit.js';
import { knife } from './props6.js';
import { thickPoly } from './props4.js';
import { sack5 } from './props5.js';

// ───────── the forge yard ─────────
// a broad anvil seen from the side: slab with the horn on the right, a waist, a foot. x0..x1 = slab, top = y of the working face
export function bigAnvil(k, x0, x1, top = 975, h = 148) {
  const w = x1 - x0;
  k.shape([[x0, top], [x1 - w * .1, top], [x1 + w * .06, top - 16], [x1 - w * .12, top + 52], [x1 - w * .22, top + 52], [x1 - w * .2, top + h], [x0 + w * .2, top + h], [x0 + w * .22, top + 52], [x0 + w * .05, top + 52], [x0, top + 30]], 'K', { w: LT + 2, sharp: true });
  k.cut('K', [[x0 + w * .05, top + 14], [x1 - w * .14, top + 14]], 3);
}
// a stump under the anvil (paper, bark strokes, ring lines on the front)
export function stump(k, x0, x1, y0, y1) {
  k.rect(x0, y0, x1, y1, null, { w: LW - 1 });
  for (let i = 1; i < 7; i++) k.stroke([[x0 + i * (x1 - x0) / 7, y0 + 8], [x0 + i * (x1 - x0) / 7 + (i % 2 ? 4 : -4), y1 - 8]], LT - 1.5, { taper: [.2, .3] });
  k.stroke(q([x0 + 14, y0 + 20], [(x0 + x1) / 2, y0 + 34], [x1 - 14, y0 + 20], 8), LT - .5);
}
// a hammer lying on a surface: handle along x, black head at the right end
export function hammerLying(k, x, y, s = 1) {
  k.at(x, y, s, 1, () => {
    k.shape([[-70, -6], [34, -6], [34, 6], [-70, 6]], null, { w: LT, sharp: true });
    k.shape([[34, -22], [64, -22], [64, 12], [34, 12]], 'K', { w: LT + 1, sharp: true });
    k.cut('K', [[40, -14], [58, -14]], 2.6);
  });
}
// a hoe (cuốc) lying flat: long handle, black blade at the right end
export function hoe(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-64, -5], [46, -5], [46, 5], [-64, 5]], null, { w: LT, sharp: true });
    k.shape([[46, -20], [76, -16], [82, 20], [46, 16]], 'K', { w: LT + 1, sharp: true });
    k.cut('K', [[54, -8], [70, -6]], 2.4);
  });
}
// two IDENTICAL things tied with a teal cord: the same function is called twice
export function pairOf(k, fn, cx, cy, gap = 34) {
  fn(k, cx, cy - gap / 2); fn(k, cx, cy + gap / 2);
  k.rect(cx - 5, cy - gap / 2 - 16, cx + 5, cy + gap / 2 + 16, 'G', { w: LT - 1 });
}
export const knifeAt = (k, x, y) => knife(k, x, y, 1.25);
export const hoeAt = (k, x, y) => hoe(k, x, y, 1.25);

// ───────── paper things ─────────
// an open ledger (sổ): chàm cover, two pages with ruled rows; entries = short strokes on the left page (old), `rowsOn` = how many rows of the right page carry a mark.
export function ledgerOpen(k, x0, y0, x1, y1, { rows = 3, oldRows = 3 } = {}) {
  const mx = (x0 + x1) / 2;
  k.rect(x0 - 14, y0 - 12, x1 + 14, y1 + 14, 'K', { w: LT + 2 });
  k.rect(x0, y0, mx - 3, y1, null, { w: LT + 1 });
  k.rect(mx + 3, y0, x1, y1, null, { w: LT + 1 });
  k.rect(mx - 3, y0 - 6, mx + 3, y1 + 6, 'K', { w: LT - 1 });
  const rh = (y1 - y0 - 24) / rows;
  for (let i = 0; i < rows; i++) {
    const yb = y0 + 12 + (i + 1) * rh;
    k.stroke([[x0 + 14, yb], [mx - 14, yb]], LT - 1.8); k.stroke([[mx + 14, yb], [x1 - 14, yb]], LT - 1.8);
    if (i < oldRows) { const yc = yb - rh / 2, len = [96, 70, 110, 84][i % 4]; k.stroke([[x0 + 28, yc], [x0 + 28 + len, yc]], LT + 1, { taper: [.2, .2] }); k.dot('K', mx - 34, yc, 4.4); }
  }
  return { mx, rh, rowY: i => y0 + 12 + (i + .5) * rh };
}
// the page turning from the right to the left around the spine (p 0..1); drawn over the open ledger
export function pageTurn(k, x0, y0, x1, y1, p) {
  const mx = (x0 + x1) / 2, a = p * Math.PI, wc = (x1 - mx) * Math.cos(a), lift = Math.sin(a) * 22;
  if (p <= 0 || p >= 1) return;
  k.shape([[mx, y0], [mx + wc, y0 - lift], [mx + wc, y1 - lift * .6], [mx, y1]], null, { w: LT + 1, sharp: true });
  k.stroke([[mx + wc * .2, y0 + 30 - lift * .2], [mx + wc * .8, y0 + 30 - lift * .8]], LT - 1.8);
}
// a plain slip of paper for a number written on it: x0..x1, y0..y1 (text drawn by the caller)
export function numberSlip(k, x0, y0, x1, y1) { k.rect(x0, y0, x1, y1, null, { w: LT + 2 }); }

// ───────── a low table ─────────
export function table(k, x0, x1, top, ground = 1190) {
  k.rect(x0, top, x1, top + 22, null, { w: LW - 1 });
  k.rect(x0 + 20, top + 22, x0 + 40, ground, 'K', { w: LT });
  k.rect(x1 - 40, top + 22, x1 - 20, ground, 'K', { w: LT });
  k.stroke([[x0 + 40, top + 80], [x1 - 40, top + 80]], LT);
}

// ───────── the grain store (kho thóc): plank walls (paper), a teal roof with ink tiles, a black doorway; no yellow ─────────
export function granary7(k, cx, by, s) {
  const { rect, shape, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    rect(-190, -230, 190, 0, null, { w: LW });
    for (let i = 0; i < 12; i++) stroke([[-174 + i * 32, -222], [-174 + i * 32, -8]], LT - 1.6);
    shape([[-236, -226], [-170, -330], [170, -330], [236, -226], [208, -212], [-208, -212]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const x = -176 + i * 38 + (r % 2) * 19; cut('G', q([x - 13, -260 + r * 14], [x, -272 + r * 14], [x + 13, -260 + r * 14], 4), 2.4); }
    rect(-60, -170, 60, 0, 'K', { w: LT + 2 }); stroke([[0, -170], [0, 0]], LT + 2);
  });
}
// a wheelbarrow (xe cút kít): plank tray, a black wheel at the left, two handles at the right, a leg. n = sacks in the tray (up to 3)
export function barrow(k, cx, by, s, n = 0) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-78, -92], [78, -92], [58, -38], [-58, -38]], null, { w: LT + 2, sharp: true });
    for (let i = 1; i < 4; i++) k.stroke([[-78 + i * 39 + 10, -90], [-58 + i * 29 + 6, -40]], LT - 1.6);
    k.stroke([[50, -52], [160, -30]], LT + 3); k.stroke([[40, -44], [150, -12]], LT + 3);
    k.stroke([[110, -26], [114, 0]], LT + 2);
    k.shape(ell(-86, -30, 30, 30, 16), 'K', { w: LT + 1 }); k.cut('K', [[-86, -52], [-86, -8]], 2.6); k.cut('K', [[-108, -30], [-64, -30]], 2.6);
  });
  for (let i = 0; i < n; i++) sack5(k, cx + (-44 + i * 42) * s, by - 40 * s, .34 * s / .8);
}

// ───────── a banyan drawn in ink and teal (trunk paper, roots in strokes, a teal crown) ─────────
export function banyanInk(k, cx, by, s = 1, P = 0) {
  k.at(cx, by, s, 1, () => {
    // trunk with a flared foot; hanging roots; a bumpy teal crown with scalloped leaf rows
    k.shape([[-92, 0], [-52, -60], [-34, -200], [-52, -300], [-30, -390], [34, -390], [56, -300], [38, -200], [58, -60], [100, 0]], null, { w: LW });
    for (let i = 0; i < 5; i++) k.stroke(q([-30 + i * 15, -20], [-24 + i * 15 + (i % 2 ? 7 : -7), -200], [-24 + i * 12, -370], 8), LT - 1.2, { taper: [.1, .5] });
    [[-96, -330, -10], [-60, -350, 6], [88, -340, 9], [60, -350, -6]].forEach(([x, y, b], i) => k.stroke(q([x, y], [x + b, y + 150], [x + b * 2, y + 300 + (i % 2) * 30], 8), LT, { taper: [.1, .4] }));
    k.shape(bumpy(0, -450, 190, 120, 7, .3, 5), 'G', { w: LW });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const x = -150 + c * 38 + (r % 2) * 19, y = -520 + r * 30 + [0, 1, -1][(P + c) % 3]; if ((x / 190) ** 2 + ((y + 450) / 120) ** 2 > .55) continue; k.cut('G', q([x - 11, y + 4], [x, y - 9], [x + 11, y + 4], 4), 3); }
  });
}

// ───────── the bamboo bridge pieces (sheet N): bamboo poles with joint rings ─────────
export function pole(k, x0, y0, x1, y1, w = 20, fill = 'G') {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), nx = -dy / m * w / 2, ny = dx / m * w / 2;
  k.shape([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], fill, { w: LT + 1, sharp: true });
  const n = Math.max(2, Math.floor(m / 90));
  for (let i = 1; i < n; i++) { const t = i / n, px = lerp(x0, x1, t), py = lerp(y0, y1, t); k.stroke([[px + nx * 1.15, py + ny * 1.15], [px - nx * 1.15, py - ny * 1.15]], LT + 1.5); }
}
export function lashing(k, x, y, h = 30) { k.stroke([[x - 3, y - h / 2], [x + 3, y + h / 2]], LT + 2.5); k.stroke([[x + 4, y - h / 2], [x - 2, y + h / 2]], LT + 1.2); }
export const dotRow = (k, x0, y0, x1, y1, step = 20, r = 3.6) => { const n = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / step)); for (let j = 0; j <= n; j++) k.dot('K', lerp(x0, x1, j / n), lerp(y0, y1, j / n), r); };
