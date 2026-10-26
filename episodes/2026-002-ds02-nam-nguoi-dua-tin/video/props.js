// New props and poses for ds02 (everything is drawn with the kit, no lettering): hand fans, chõng + blanket, the sorting desk with its five-cell rack,
// letter stacks, tick / cross marks, the two-finger "pulse" hand, tally marks, bubbles. Coordinates: absolute on the sheet unless a function says "local".
import { PAL } from './print.js';
import { lerp, clamp, mulberry, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { COURIER, drawCourier, drawQuytLie, chongShape } from './cast.js';

// run fn() with every colour block clipped to a diagonal sweep that opens from the left (r 0..1): an element "printing in" inside a dyn drawing
export function reveal(k, bbox, r, fn) {
  if (r <= 0) return; if (r >= 1) return fn();
  const [x0, y0, x1, y1] = bbox, sl = (y1 - y0) * .25, X = lerp(x0 - sl, x1 + sl, r), cs = Object.values(k.L);
  cs.forEach(c => { c.save(); c.beginPath(); c.moveTo(x0 - 60, y0 - 60); c.lineTo(X + sl, y0 - 60); c.lineTo(X - sl, y1 + 60); c.lineTo(x0 - 60, y1 + 60); c.closePath(); c.clip(); });
  try { fn(); } finally { cs.forEach(c => c.restore()); }
}

// ───────── fans (quạt) for the seated couriers ─────────
// the hand of a seated courier is at local (64, -124) in the frame drawCourier uses; ang = swing from the vertical (rad)
export function sitterFan(k, id, cx, by, s, dir, ang) {
  const sc = s * COURIER[id].size, hx = 64, hy = -124, L = 58, a = ang;
  k.at(cx, by + 84 * sc, sc, dir, () => {
    const tx = hx + Math.sin(a) * L, ty = hy - Math.cos(a) * L, fx = hx + Math.sin(a) * (L + 48), fy = hy - Math.cos(a) * (L + 48);
    k.stroke([[hx, hy], [tx, ty]], LT + 3);
    k.shape(ell(fx, fy, 44, 54, 14, a), 'Y', { w: LT + 2 });
    for (let j = -2; j <= 2; j++) { const b = a + j * .27, R = 92; k.cut('Y', [[tx, ty], [tx + Math.sin(b) * R, ty - Math.cos(b) * R]], 2.6); }
    k.dot('R', fx, fy, 8);
  });
}

// ───────── letters ─────────
export function letterBlk(k, x, y, rot = 0, s = 1, red = false) {   // flat letter, black dot (back of the sheet keeps ONE red accent)
  const c = Math.cos(rot), sn = Math.sin(rot), p = [[-20, -14], [20, -14], [20, 14], [-20, 14]].map(([a, b]) => [x + (a * c - b * sn) * s, y + (a * sn + b * c) * s]);
  k.shape(p, null, { w: LT + .5 * s, sharp: true }); k.stroke([p[0], p[2]], LT - 1); k.stroke([p[1], p[3]], LT - 1); k.dot(red ? 'R' : 'K', x, y, 5 * s);
}
// a stack of n flat letters standing on y = yBot, centred on cx (w x h each). `thick` = the heavy letter (deeper)
export function stackAt(k, cx, yBot, n, w = 56, h = 9, red = false) {
  for (let i = 0; i < n; i++) {
    const j = (i % 3 - 1) * 2, y1 = yBot - i * h, y0 = y1 - h;
    k.rect(cx - w / 2 + j, y0, cx + w / 2 + j, y1, null, { w: LT, seed: i + 3 });
  }
  if (n > 0 && red) k.dot('R', cx, yBot - n * h + h / 2, 3.2);
}
export function heavyLetter(k, x, y, s = 1) {   // the "heavy" one: thick, large, bound with a band
  k.shape([[x - 34 * s, y - 22 * s], [x + 34 * s, y - 22 * s], [x + 34 * s, y + 22 * s], [x - 34 * s, y + 22 * s]], null, { w: LT + 2, sharp: true });
  k.shape([[x - 34 * s, y + 22 * s], [x + 34 * s, y + 22 * s], [x + 40 * s, y + 36 * s], [x - 28 * s, y + 36 * s]], null, { w: LT + 1, sharp: true });
  k.stroke([[x - 34 * s, y - 22 * s], [x + 34 * s, y + 22 * s]], LT); k.stroke([[x + 34 * s, y - 22 * s], [x - 34 * s, y + 22 * s]], LT);
  k.rect(x - 8 * s, y - 22 * s, x + 8 * s, y + 22 * s, 'K', { w: LT - 1 });
}
export function dust(k, x0, y0, x1, y1, n, seed = 9) {   // specks of dust on top of a pile
  const R = mulberry(seed);
  for (let i = 0; i < n; i++) k.dot('K', x0 + R() * (x1 - x0), y0 + R() * (y1 - y0), 1.4 + R() * 1.6);
}

// ───────── Quýt ill: lying on the bed, eyes shut, wrapped in a lozenge-patterned blanket, a drop of sweat (pose `quytLie` in cast.js) ─────────
// (cx, by) = centre and the top surface he lies on; s as for any cast pose (drawn at s * COURIER.quyt.size)
export function quytIll(k, cx, by, s, { dir = 1, sweat = 0, blanket = true } = {}) { drawQuytLie(k, cx, by, s, dir, { sweat, blanket }); }

// ───────── bamboo bed (chõng) — the shape lives in cast.js (also used by the cast-sheet pose) ─────────
export const chong = chongShape;

// ───────── the sorting desk (bàn phân thư) ─────────
// local frame: legs end at y = 0, x 0 = centre, the rack of five cells is 76 wide each: cell i centre = -152 + 76 i, y -322..-226 (inside); returns nothing.
export const CELL_X = [-152, -76, 0, 76, 152];
export const BAND = ['R', 'G', 'Y', 'K', null];   // scarf colours, left to right: Cam, Dừa, Quýt, Mít, Na (paper); the ill one (Quýt) is the middle cell
// o: n [5 stack heights], flash (cell index or -1), card (cell index or -1, the "ill" tag), bands (default true), P
export function deskSet(k, cx, by, s, o = {}) {
  const n = o.n || [0, 0, 0, 0, 0], P = o.P || 0;
  k.at(cx, by, s, 1, () => {
    const { rect, stroke, shape, cut } = k;
    [-190, 160].forEach(x => rect(x, -86, x + 30, 0, null, { w: LT + 2 }));
    stroke([[-160, -30], [160, -30]], LT + 1);
    rect(-196, -190, 196, -86, 'G', { w: LW - 1 });
    for (let c = 0; c < 8; c++) { const x = -168 + c * 48; cut('G', [[x, -170], [x + 18, -140], [x, -110], [x - 18, -140]], 2.8, true); }
    rect(-216, -224, 216, -190, 'Y', { w: LW });
    for (let x = -196; x < 200; x += 36) cut('Y', [[x, -218], [x + 14, -196]], 2.4);
    rect(-192, -342, 192, -224, null, { w: LW });
    [-114, -38, 38, 114].forEach(x => stroke([[x, -342], [x, -224]], LT + 1));
    CELL_X.forEach((x, i) => {
      const fl = o.flash === i, nn = n[i];
      if (o.bands !== false) {
        if (BAND[i]) rect(x - 34, -342, x + 34, -322 - (fl ? 5 : 0), BAND[i], { w: LT });
        else rect(x - 34, -342, x + 34, -322, null, { w: LT });
      }
      stackAt(k, x, -228 - (fl ? 5 : 0), nn, 54, 9, o.red !== false);
    });
    if (o.card >= 0 && o.card !== undefined) {
      const x = CELL_X[o.card], sk = o.card === 2 ? 1 : 1;
      rect(x - 31, -310, x + 31, -226, 'Y', { w: LT + 2 });
      for (let j = 0; j < 4; j++) cut('Y', [[x - 24 + j * 16, -304], [x - 24 + j * 16, -232]], 2.2);
      // the tag shows a tiny Quýt lying under a blanket (drawn, no lettering)
      quytIll(k, cx + x * s, by + -258 * s, .134 * s, { blanket: true });
    }
  });
}

// ───────── marks, hand, tally, bubbles (drawn with strokes, no font) ─────────
export function checkMark(k, cx, cy, r = 18) { k.shape(ell(cx, cy, r, r, 14), null, { w: LT + 2 }); k.stroke([[cx - r * .5, cy], [cx - r * .12, cy + r * .42], [cx + r * .55, cy - r * .42]], LT + 3); }
export function crossMark(k, cx, cy, r = 18) { k.shape(ell(cx, cy, r, r, 14), null, { w: LT + 2 }); k.stroke([[cx - r * .45, cy - r * .45], [cx + r * .45, cy + r * .45]], LT + 3); k.stroke([[cx + r * .45, cy - r * .45], [cx - r * .45, cy + r * .45]], LT + 3); }
export function pulseHand(k, x, y, s = 1) {   // a hand with two fingers (index + middle) pointing right, the wrist to the left
  k.at(x, y, s, 1, () => {
    k.limb([[-70, 6], [-40, 4], [-16, 0]], [22, 24, 26], null);
    k.shape(ell(0, 0, 26, 21, 12), null, { w: LT + 1 });
    k.shape([[12, -17], [64, -17], [68, -9], [64, -2], [12, -2]], null, { w: LT + 1 });
    k.shape([[12, 3], [58, 3], [62, 11], [58, 17], [12, 17]], null, { w: LT + 1 });
  });
}
export function tally(k, x, y, n, s = 1) { for (let i = 0; i < n; i++) k.stroke([[x + i * 15 * s, y - 24 * s], [x + i * 15 * s + 2, y + 24 * s]], LT + 3, { taper: [.1, .1] }); }
export function dottedRing(k, cx, cy, rx, ry, n = 22) { for (let i = 0; i < n; i++) { const a = i / n * TAU; k.dot('K', cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 2.6); } }
export function dots3(k, cx, cy, gap = 22, on = 3, r = 4) { for (let i = 0; i < on; i++) k.dot('K', cx + (i - 1) * gap, cy, r); }
export function qMark(k, cx, cy, s = 1) { k.stroke(q([cx - 14 * s, cy - 18 * s], [cx, cy - 36 * s], [cx + 14 * s, cy - 18 * s], 6).concat(q([cx + 14 * s, cy - 18 * s], [cx + 6 * s, cy - 2 * s], [cx, cy + 4 * s], 5)), LT + 2); k.dot('K', cx, cy + 20 * s, 4 * s); }
export function thoughtBubble(k, cx, cy, rx, ry, tailX, tailY) {   // cloud outline + two small circles toward the thinker
  k.shape(ell(cx, cy, rx, ry, 18), null, { w: LT + 2 });
  const mx = lerp(cx, tailX, .72), my = lerp(cy + ry, tailY, .5);
  k.shape(ell(mx, my, 11, 9, 8), null, { w: LT }); k.shape(ell(lerp(cx, tailX, .88), lerp(cy + ry, tailY, .8), 6, 5, 8), null, { w: LT - .5 });
}
