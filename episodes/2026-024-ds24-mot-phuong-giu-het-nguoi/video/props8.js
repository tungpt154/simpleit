// New props for ds08 "Cả làng gửi lại cùng một lúc" (everything drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth, the lamp flame, small things; props are ink + teal + paper
// with a thin vermilion edge; figures keep their own locked colours (cast.js, not edited). The bamboo bridge is drawn side-on: deck at y 880, in four states.
import { PAL, FR } from './print.js';
import { lerp, clamp, mulberry, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { pole, lashing } from './props7.js';
import { letterBox } from './common.js';

// ───────────────────────── the bamboo bridge ─────────────────────────
export const BR = { x0: 60, x1: 900, deck: 880, th: 30, water: 1130, gap: [452, 598] };
export const sagAt = (x, s) => { const u = clamp((x - BR.x0) / (BR.x1 - BR.x0)); return s * 4 * u * (1 - u); };
export const deckY = (x, s = 0) => BR.deck + sagAt(x, s);

// a ribbon below a left-to-right polyline: { top, bot }
function ribbon(pts, th) {
  const n = pts.length, top = [], bot = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
    top.push(pts[i]); bot.push([pts[i][0] - dy * th, pts[i][1] + dx * th]);
  }
  return { top, bot };
}
const along = (x0, x1, step, f) => { const out = []; for (let x = x0; x < x1; x += step) out.push([x, f(x)]); out.push([x1, f(x1)]); return out; };
// jagged broken end between the top point A and the bottom point B; `out` = unit vector pointing into the gap
function jag(A, B, out, n = 4) {
  const r = [A];
  for (let i = 1; i <= n; i++) { const u = i / (n + 1), o = (i % 2 ? 15 : -7) + (i === 3 ? 5 : 0); r.push([lerp(A[0], B[0], u) + out[0] * o, lerp(A[1], B[1], u) + out[1] * o]); }
  r.push(B); return r;
}
function deckPoly(k, pts, th, fill = 'G', w = LT + 1) {
  const { top, bot } = ribbon(pts, th);
  k.shape([...top, ...bot.slice().reverse()], fill, { w, sharp: true });
  return { top, bot };
}
function nodes(k, pts, th, every = 96, w = LT + 1) {
  let last = pts[0][0] - 1e9;
  const { top, bot } = ribbon(pts, th);
  for (let i = 1; i < pts.length - 1; i++) if (pts[i][0] - last >= every) { k.stroke([top[i], bot[i]], w); last = pts[i][0]; }
  // the seam between two poles lying side by side
  k.stroke(top.map((p, i) => [lerp(p[0], bot[i][0], .5), lerp(p[1], bot[i][1], .5)]), LT - 1.4, { taper: [.1, .1] });
}
const X_SUP = [210, 480, 750];
function supports(k, sag, { broken = false } = {}) {
  X_SUP.forEach((x, i) => {
    const y0 = deckY(x, sag) + BR.th - 4, wl = BR.water;
    if (broken && i === 1) {
      pole(k, 468, 944, 534, wl + 8, 14, 'G'); pole(k, 604, 950, 560, wl - 10, 14, 'G');
      return;
    }
    pole(k, x - 46, y0, x + 46, wl, 14, 'G'); pole(k, x + 46, y0, x - 46, wl, 14, 'G'); lashing(k, x, (y0 + wl) / 2, 34);
    k.stroke(q([x - 70, wl + 4], [x, wl - 8], [x + 70, wl + 4], 6), LT, { taper: [.2, .2] });
  });
}
const RAIL_H = 112;
function rails(k, sag, xs) {
  const pts = xs.map(x => [x, deckY(x, sag) - RAIL_H]);
  xs.forEach(x => pole(k, x, deckY(x, sag) + 2, x, deckY(x, sag) - RAIL_H, 13, 'G'));
  for (let i = 0; i < xs.length - 1; i++) pole(k, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 14, 'G');
}
const RX = [120, 225, 330, 435, 540, 645, 750, 855];
// state: 'whole' | 'broken' | 'patched'.  sag = how far the middle sinks (px).  step = 1..2: the new spans being lowered into the gap (state 'broken')
export function bridge(k, { state = 'whole', sag = 0, step = 0, drop = 1 } = {}) {
  const th = BR.th;
  if (state === 'broken') {
    // drop 0..1: the two halves tilt down about their hinges (x 330 / 720) and the gap opens; 1 = fully broken (gap 452-598, ends 58 px down)
    const d = clamp(drop), xl = 452 + (1 - d) * 60, xr = 598 - (1 - d) * 60, yE = 880 + d * 58;
    supports(k, 0, { broken: d > .6 });
    const L = ribbon([[60, 880], [330, 880], [xl, yE]], th), R = ribbon([[xr, yE], [720, 880], [900, 880]], th);
    const dl = [xl - 330, yE - 880], ml = Math.hypot(...dl), dr = [xr - 720, yE - 880], mr = Math.hypot(...dr);
    const jl = d > .05 ? 1 : 0;
    k.shape([...L.top, ...(jl ? jag(L.top[2], L.bot[2], [dl[0] / ml, dl[1] / ml]) : []), ...L.bot.slice(0, 2).reverse()], 'G', { w: LT + 1, sharp: true });
    k.shape([...(jl ? jag(R.top[0], R.bot[0], [dr[0] / mr, dr[1] / mr]).reverse() : [R.top[0]]), ...R.top.slice(1), ...R.bot.slice(1).reverse()], 'G', { w: LT + 1, sharp: true });
    nodes(k, [[60, 880], [330, 880]], th, 90);
    nodes(k, [[720, 880], [900, 880]], th, 90);
    // rails: the left one snaps and hangs, the right one ends in a stump
    [130, 230, 320].forEach(x => pole(k, x, 882, x, 880 - RAIL_H, 13, 'G'));
    [735, 825].forEach(x => pole(k, x, 882, x, 880 - RAIL_H, 13, 'G'));
    pole(k, 130, 880 - RAIL_H, 320, 880 - RAIL_H, 14, 'G'); pole(k, 320, 880 - RAIL_H, lerp(340, 412, d), lerp(768, 872, d), 14, 'G');
    pole(k, 735, 880 - RAIL_H, 898, 880 - RAIL_H, 14, 'G'); pole(k, 735, 880 - RAIL_H, lerp(716, 676, d), lerp(768, 846, d), 14, 'G');
    if (d > .6) k.shape([[676, 846], [660, 838], [668, 856], [652, 862], [682, 862]], 'G', { w: LT, sharp: true });
    if (step > 0) newSpans(k, step);
    return;
  }
  // whole / patched: one continuous deck that follows the sag
  supports(k, sag);
  const pts = along(BR.x0, BR.x1, 30, x => deckY(x, sag));
  deckPoly(k, pts, th); nodes(k, pts, th, 96);
  rails(k, sag, RX);
  if (state === 'patched') {
    // the old break stays visible as a faint scar on each side of the new bamboo
    [[404, 1], [652, -1]].forEach(([x, d]) => { const y = deckY(x, sag); k.stroke([[x - 12 * d, y - 2], [x - 2 * d, y + 12], [x - 14 * d, y + 22], [x - 4 * d, y + 33]], LT - 1.2, { taper: [.2, .2] }); });
    const pp = along(398, 656, 22, x => deckY(x, sag));
    const { top, bot } = ribbon(pp, th + 4);
    k.shape([...top, ...bot.slice().reverse()], null, { w: LW, sharp: true });
    k.stroke(top.map((p, i) => [lerp(p[0], bot[i][0], .5), lerp(p[1], bot[i][1], .5)]), LT, { taper: [.1, .1] });
    [440, 520, 600].forEach(x => { const y = deckY(x, sag); k.stroke([[x, y], [x, y + th + 4]], LT + 1); });
    [410, 440, 614, 644].forEach(x => lashing(k, x, deckY(x, sag) + th / 2 + 2, th + 10));
    // the new rail piece
    pole(k, 435, deckY(435, sag) - RAIL_H, 645, deckY(645, sag) - RAIL_H, 14, null);
  }
}
// two new spans (paper-white, heavier ink) lowered into the gap, step 1 (high) and 2 (nearer)
function newSpans(k, step) {
  const dy = [0, -96, -44][step];
  [[382, 540], [510, 668]].forEach(([a, b], i) => {
    const pp = [[a, 880 + dy], [b, 880 + dy]];
    const { top, bot } = ribbon(pp, BR.th + 4);
    k.shape([...top, ...bot.slice().reverse()], null, { w: LW, sharp: true });
    k.stroke([[(a + b) / 2, 880 + dy], [(a + b) / 2, 880 + dy + BR.th + 4]], LT);
  });
}
// the barrier at the head: two short posts, a bar lowered in steps (0..3) and a wooden sign with a cross (no lettering)
export function barrier(k, step, sag, bx = 548) {
  if (step <= 0) return;
  const x1 = bx, x2 = bx + 104, y1 = deckY(x1, sag), y2 = deckY(x2, sag), yb = Math.max(y1, y2), top = yb - 140;
  const by = [yb - 330, yb - 230, yb - 140][step - 1];
  pole(k, x1, y1 + 2, x1, top - 8, 14, 'K'); pole(k, x2, y2 + 2, x2, top - 8, 14, 'K');
  pole(k, x1 - 16, by, x2 + 16, by, 15, 'G');
  // the sign hangs from the bar
  const sx0 = x1 + 14, sx1 = x2 - 14, sy0 = by + 8, sy1 = by + 8 + 84;
  k.stroke([[sx0 + 8, by + 6], [sx0 + 8, sy0 + 4]], LT); k.stroke([[sx1 - 8, by + 6], [sx1 - 8, sy0 + 4]], LT);
  k.rect(sx0, sy0, sx1, sy1, 'K', { w: LT + 2 });
  k.cut('K', [[sx0 + 14, sy0 + 14], [sx1 - 14, sy1 - 14]], 7); k.cut('K', [[sx1 - 14, sy0 + 14], [sx0 + 14, sy1 - 14]], 7);
}

// ───────────────────────── the banks and the river ─────────────────────────
export function banks(k) {
  const { shape, stroke, cut } = k;
  // abutments at the two ends of the bridge: paper with ink strokes and a few teal tufts
  shape([[FR.x0 - 4, 878], [118, 878], [150, 930], [176, 1010], [214, 1100], [262, 1180], [FR.x0 - 4, 1180]], null, { w: LW, sharp: true });
  shape([[FR.x1 + 4, 878], [920, 878], [892, 930], [868, 1010], [830, 1100], [790, 1180], [FR.x1 + 4, 1180]], null, { w: LW, sharp: true });
  for (let i = 0; i < 6; i++) { stroke([[70 + i * 26, 940 + i * 36], [96 + i * 26, 946 + i * 36]], LT - 1.2); stroke([[1010 - i * 26, 940 + i * 36], [986 - i * 26, 946 + i * 36]], LT - 1.2); }
  [[96, 872], [910, 872]].forEach(([x, y], i) => { const d = i ? -1 : 1; shape([[x, y], [x + 8 * d, y - 34], [x + 18 * d, y]], 'G', { w: LT - 1, sharp: true }); shape([[x + 16 * d, y], [x + 30 * d, y - 28], [x + 34 * d, y]], 'G', { w: LT - 1, sharp: true }); });
}
// foreground earth: two narrow strips of yellow (y 1180-1290), the river runs between them down to the front
export function earth(k, seed = 8) {
  const R = mulberry(seed), { shape, stroke, cut } = k;
  const L = [[FR.x0 - 4, 1180], ...q([300, 1180], [330, 1230], [372, 1290], 6), [FR.x0 - 4, 1290]];
  const Rr = [[FR.x1 + 4, 1180], ...q([780, 1180], [752, 1232], [716, 1290], 6), [FR.x1 + 4, 1290]];
  shape(L, 'Y', { w: LW, sharp: true }); shape(Rr, 'Y', { w: LW, sharp: true });
  for (let i = 0; i < 22; i++) { const x = FR.x0 + 24 + R() * 270, y = 1198 + R() * 80; cut('Y', [[x, y], [x + 16 + R() * 24, y + (R() - .5) * 3]], 3); }
  for (let i = 0; i < 22; i++) { const x = FR.x1 - 24 - R() * 270, y = 1198 + R() * 80; cut('Y', [[x, y], [x - 16 - R() * 24, y + (R() - .5) * 3]], 3); }
  for (let i = 0; i < 26; i++) { const x = FR.x0 + 30 + R() * 900, y = 1318 + R() * 130; stroke([[x, y], [x + 18 + R() * 26, y + (R() - .5) * 4]], LT - 1.2, { taper: [.2, .2] }); }
  for (let i = 0; i < 9; i++) { const x = FR.x0 + 50 + R() * 880, y = 1330 + R() * 120; for (let j = -1; j <= 1; j++) stroke(q([x, y], [x + j * 9, y - 12], [x + j * 16, y - 30 - Math.abs(j) * -6], 4), LT, { taper: [0, .6] }); }
}
// the far river: a teal band behind the people (y 520-890) with carved scallops, so that a red scarf and a white scarf read in front of it
export function farBand(k) {
  const { shape, cut, stroke } = k, top = q([FR.x0 - 4, 540], [540, 512], [FR.x1 + 4, 540], 20);
  shape([...top, [FR.x1 + 4, 892], [FR.x0 - 4, 892]], 'G', { w: LW, sharp: true });
  for (let r = 0; r < 9; r++) for (let i = 0; i < 17; i++) {
    const x = 70 + i * 60 + (r % 2) * 30, y = 584 + r * 34;
    cut('G', q([x - 18, y + 8], [x, y - 8], [x + 18, y + 8], 4), 2.8);
  }
}
// ink waves on the near river (static); the teal ripples are drawn at 12 fps by the sheet's `tags`
export function riverInk(k, seed = 4) {
  const R = mulberry(seed);
  for (let r = 0; r < 6; r++) for (let i = 0; i < 6; i++) {
    const x = 270 + i * 100 + R() * 30 + (r % 2) * 40, y = 960 + r * 40;
    if (y > 1180) continue;
    k.stroke(q([x, y], [x + 18, y - 7], [x + 38, y], 5), LT - 1, { taper: [.2, .2] });
  }
}

// ───────────────────────── paper things ─────────────────────────
// a stack of identical letters lying on the ground (no lettering): n letters in rows of 3
export function letterPile(k, x, y, n, s = 1.25) {
  for (let i = 0; i < n; i++) { const row = Math.floor(i / 3), c = i % 3; letterBox(k, x + (c - 1) * 46 * s + (row % 2) * 12, y - row * 26 * s, (c - 1) * .06, s); }
}
// the pottery jar for the lots (hũ thăm) with rolled paper lots tied with indigo string
export function lotJar(k, cx, by, s = 1, { rolls = 3 } = {}) {
  k.at(cx, by, s, 1, () => {
    for (let i = 0; i < rolls; i++) {
      const x = -22 + i * 22, top = -112 - (i % 2) * 18;
      k.shape([[x - 8, top], [x + 8, top], [x + 8, -66], [x - 8, -66]], null, { w: LT, sharp: true });
      k.stroke([[x - 8, top + 12], [x + 8, top + 12]], LT + 1);
    }
    k.shape([[-46, -78], [46, -78], [60, -44], [52, -6], [-52, -6], [-60, -44]], null, { w: LW - 1 });
    k.stroke([[-52, -50], [52, -50]], LT); k.stroke([[-48, -28], [48, -28]], LT);
    k.rect(-52, -86, 52, -76, null, { w: LT + 1 });
  });
}
// one rolled lot pulled out of the jar
export function lotRoll(k, x, y, rot = 0, s = 1) {
  k.at(x, y, s, 1, () => {
    const c = Math.cos(rot), sn = Math.sin(rot), P = ([a, b]) => [a * c - b * sn, a * sn + b * c];
    k.shape([[-30, -9], [30, -9], [30, 9], [-30, 9]].map(P), null, { w: LT + .5, sharp: true });
    k.stroke([[-8, -9], [-8, 9]].map(P), LT + 1);
  });
}
// a flat bar of waiting time (thanh chờ): teal bamboo bar with one node
export function waitBar(k, x0, y0, len, h = 24, fill = 'G', bold = false) {
  k.rect(x0, y0, x0 + len, y0 + h, fill, { w: bold ? LW : LT + 1 });
  if (len > 90) k.stroke([[x0 + len * .5, y0], [x0 + len * .5, y0 + h]], LT);
}
// a dashed bar (the extra lots) from x0 to x1
export function dashBar(k, x0, x1, y, h = 14) {
  for (let x = x0; x < x1 - 6; x += 22) k.rect(x, y, Math.min(x + 14, x1), y + h, null, { w: LT, seed: 2 });
}
// the village rule board (bảng luật): wooden board in ink, three rows. Returns the row boxes.
export const BOARD = { x0: 380, y0: 480, x1: 880, y1: 900, legs: [440, 820] };
export function ruleBoard(k, b = BOARD) {
  BOARD.legs.forEach(x => k.rect(x - 13, b.y1, x + 13, 1186, 'K', { w: LT + 1 }));
  k.rect(b.x0, b.y0, b.x1, b.y1, null, { w: LW + 1 });
  k.rect(b.x0 + 16, b.y0 + 16, b.x1 - 16, b.y1 - 16, null, { w: LT });
  const h = (b.y1 - b.y0 - 32) / 3;
  for (let i = 1; i < 3; i++) k.stroke([[b.x0 + 16, b.y0 + 16 + h * i], [b.x1 - 16, b.y0 + 16 + h * i]], LT);
  return [0, 1, 2].map(i => [b.x0 + 16, b.y0 + 16 + h * i, b.x1 - 16, b.y0 + 16 + h * (i + 1)]);
}
// a round counter cell: empty ring, filled with ink, or locked (a bar across)
export function cell(k, cx, cy, r, state = 'empty') {
  k.shape(ell(cx, cy, r, r, 16), null, { w: LT + 2 });
  if (state === 'full' || state === 'lock') k.dot('K', cx, cy, r * .62);
  if (state === 'lock') k.rect(cx - r - 10, cy - 5, cx + r + 10, cy + 5, 'K', { w: LT });
}
// rice grains (hạt gạo): a small oval, paper with an ink edge
export function grain(k, x, y, rot = 0, s = 1) { k.shape(ell(x, y, 15 * s, 7 * s, 10, rot), null, { w: LT - .6 }); }
// the pile of grains on the board: n of 12 grains left (the grains vanish from the end of the list)
export const GRAINS = [[0, 0, .1], [-30, 6, -.2], [30, 4, .3], [-58, 14, .05], [58, 12, -.1], [-14, -16, -.3], [18, -18, .2], [-44, -8, .4], [44, -6, -.4], [0, 20, 0], [-18, 26, .2], [24, 26, -.2]];
export function grainPile(k, cx, cy, n, s = 1.4) { GRAINS.slice(0, n).forEach(([dx, dy, r]) => grain(k, cx + dx * s, cy + dy * s, r, s)); }

// a small bridge in ink for the back (before it becomes a server)
export function miniBridge(k, x0, y0, w = 220) {
  const h = 18, s = w / 220;
  k.rect(x0, y0, x0 + w, y0 + h, null, { w: LW });
  [.18, .5, .82].forEach(u => { const x = x0 + w * u; k.stroke([[x - 20 * s, y0 + h], [x + 20 * s, y0 + 120 * s]], LT + 1); k.stroke([[x + 20 * s, y0 + h], [x - 20 * s, y0 + 120 * s]], LT + 1); });
  k.stroke([[x0, y0 - 44 * s], [x0 + w, y0 - 44 * s]], LT + 1);
  [0, .33, .66, 1].forEach(u => k.stroke([[x0 + w * u, y0 - 44 * s], [x0 + w * u, y0]], LT));
}
// a server in ink: a box with drawers and a lamp, a base
export function serverBox(k, x0, y0, x1, y1, fill = null) {
  k.rect(x0, y0, x1, y1, fill, { w: LW });
  const n = 3, h = (y1 - y0 - 24) / n;
  for (let i = 0; i < n; i++) { const y = y0 + 12 + i * h; k.rect(x0 + 16, y, x1 - 16, y + h - 10, null, { w: LT }); k.rect(x0 + 32, y + h * .3, x0 + (x1 - x0) * .55, y + h * .6, null, { w: LT - 1 }); k.dot('K', x1 - 38, y + (h - 10) / 2, 7); }
  k.rect(x0 - 10, y1, x1 + 10, y1 + 10, 'K', { w: LT });
}
// a small client box (a screen) in ink
export function clientBox(k, x0, y0, w = 84, h = 62) {
  k.rect(x0, y0, x0 + w, y0 + h, null, { w: LT + 2 });
  k.rect(x0 + 10, y0 + 10, x0 + w - 10, y0 + h - 18, null, { w: LT - 1.4 });
  k.stroke([[x0 + w * .3, y0 + h + 8], [x0 + w * .7, y0 + h + 8]], LT + 1);
}
// a slim arrow (stroke + head) for the back diagrams
export function slimArrow(k, x0, y0, x1, y1, w = 8) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 20 + w, hw = 9 + w * .7;
  k.stroke([[x0, y0], [x1 - ux * hl * .6, y1 - uy * hl * .6]], w);
  k.shape([[x1, y1], [x1 - ux * hl + nx * hw, y1 - uy * hl + ny * hw], [x1 - ux * hl - nx * hw, y1 - uy * hl - ny * hw]], 'K', { w: LT - 1.5, sharp: true });
}

// ───────────────────────── the closing room (sheet O) ─────────────────────────
// an oil lamp in ink; the flame is the only yellow (a small halo, <= 200 px). Local to the lamp base.
export function lampInk(k, cx, by, s, P = 0, halo = true) {
  const f = [0, 6, -5][P % 3];
  k.at(cx, by, s, 1, () => {
    if (halo) k.shape(ell(0, -190, 88, 88, 20), 'Y', { line: false });
    k.rect(-34, -22, 34, 0, 'K', { w: LT });
    k.shape([[-26, -22], [26, -22], [34, -90], [-34, -90]], null, { w: LT + 2, sharp: true });
    k.stroke([[-26, -58], [26, -58]], LT);
    k.rect(-8, -118, 8, -90, 'K', { w: LT });
    k.shape([[-46, -118], [46, -118], [30, -176], [-30, -176]], null, { w: LT + 2, sharp: true });   // glass chimney
    k.shape([[-10, -120], [0, -170 + f], [10, -120]], 'Y', { w: LT, sharp: true });
  });
}
// a very thick ledger held against the chest (sổ dày, gáy đỏ): cover teal, red spine on the left, many page edges. Local frame: (cx, cy) = centre.
export function thickBook(k, cx, cy, s = 1, w = 270, h = 205) {
  k.at(cx, cy, s, 1, () => {
    const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
    k.rect(x0 + 8, y0 + 12, x1 + 8, y1 + 12, 'K', { w: LT });                 // the stack of leaves seen behind the cover, down and right
    k.rect(x0, y0, x1, y1, 'G', { w: LW });
    k.stroke([[x0 + 44, y0 + 24], [x1 - 22, y0 + 24], [x1 - 22, y1 - 24], [x0 + 44, y1 - 24], [x0 + 44, y0 + 24]], LT + 1, { taper: [0, 0] });
    for (let i = 0; i < 5; i++) k.stroke([[x1 + 4, y0 + 22 + i * 7 + 12], [x1 + 14, y0 + 24 + i * 7 + 12]], LT - 1);
    for (let i = 0; i < 6; i++) k.stroke([[x0 + 14 + i * 30, y1 + 16 - i], [x0 + 28 + i * 30, y1 + 16 - i]], LT - 1.4);
    k.rect(x0, y0, x0 + 34, y1, 'R', { w: LW - 1 });                          // the red spine
    for (let i = 0; i < 4; i++) k.cut('R', [[x0 + 6, y0 + 36 + i * 52], [x0 + 28, y0 + 36 + i * 52]], 3);
  });
}
