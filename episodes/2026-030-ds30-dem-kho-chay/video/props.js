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

// ═════════════════════════ ds03 additions (everything drawn with the kit, no lettering) ═════════════════════════
import { letterBox } from './common.js';

// the mailbox (hòm thư): a wooden box with a slot on a low post, a small roof. fill = body colour ('Y' wood on the front, 'R' for the one red accent on the back, null = line only),
// n = letters sticking out of the slot (0..n), fall = letters lying on the ground. local frame: feet of the post at (0,0), about 104 wide x 206 tall at s = 1.
export function mailbox(k, cx, by, s, { fill = 'Y', roof = 'R', n = 0, fall = 0, ink = false } = {}) {
  const { rect, shape, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    rect(-12, -96, 12, 0, ink ? null : 'Y', { w: LT + 2 });
    rect(-52, -172, 52, -92, fill, { w: LW });
    if (fill) for (let i = -1; i <= 1; i++) cut(fill, [[i * 30, -164], [i * 30, -100]], 2.4);
    else for (let i = -1; i <= 1; i++) stroke([[i * 30, -164], [i * 30, -100]], LT - 1);
    shape([[-64, -172], [-4, -208], [4, -208], [64, -172]], roof, { w: LW - 1, sharp: true });
    for (let j = 0; j < n; j++) {   // letters pushed out of the slot, fanned out
      const a = (j - (n - 1) / 2) * .34, x = j * 3 - (n - 1) * 1.5;
      k.shape([[-17, -18], [17, -18], [17, 10], [-17, 10]].map(([px, py]) => [x + px * Math.cos(a) - py * Math.sin(a), -152 - 16 + px * Math.sin(a) + py * Math.cos(a) - j * 2]), null, { w: LT, sharp: true, seed: j });
    }
    rect(-34, -150, 34, -138, 'K', { w: LT - 1 });                    // the slot
    for (let j = 0; j < fall; j++) letterBox(k, -60 + j * 46 + (j % 2) * 10, 10 + (j % 3) * 10, (j - 1) * .5, 1.1);
  });
}
// a village gate (cổng nhà): tiled red roof on two yellow posts, a woven teal wall behind, an open door. About 200 x 290 at s = 1; (cx, by) = centre of the ground line.
export function gateHouse(k, cx, by, s, { door = true } = {}) {
  const { rect, shape, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    rect(-64, -224, 64, 0, 'G', { w: LW });
    for (let i = 0; i < 6; i++) cut('G', [[-56, -206 + i * 36], [56, -206 + i * 36]], 2.2);
    if (door) { shape([[-34, 0], [-34, -146], [0, -176], [34, -146], [34, 0]], null, { w: LW - 1, sharp: true }); stroke([[0, -176], [0, 0]], LT - 1); }
    rect(-80, -236, -58, 0, 'Y', { w: LT + 2 }); rect(58, -236, 80, 0, 'Y', { w: LT + 2 });
    shape([[-108, -232], [-72, -292], [72, -292], [108, -232], [86, -222], [-86, -222]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = -78 + i * 31 + r * 15; cut('R', q([x - 11, -244 + r * 20], [x, -256 + r * 20], [x + 11, -244 + r * 20], 4), 2.4); }
    rect(-30, -300, 30, -290, 'Y', { w: LT, sharp: true });
  });
}
// the forge (lò rèn): same building as in ds02's last scene, drawn at any size; fire flickers with P; sparks = list of [dx, dy] (screen offsets from the anvil)
export function forgeBuilding(k, cx, by, s, P = 0, { fire = true } = {}) {
  const { shape, rect, cut } = k;
  k.at(cx, by, s, 1, () => {
    shape([[650, 1290], [650, 1130], [704, 1082], [846, 1082], [900, 1130], [900, 1290]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) cut('R', [[664 + i * 40 + (r % 2) * 20, 1112 + r * 36], [664 + i * 40 + (r % 2) * 20 + 30, 1112 + r * 36]], 2.6);
    shape([[706, 1290], [706, 1196], [730, 1168], [820, 1168], [844, 1196], [844, 1290]], 'K', { w: LT + 2, sharp: true });
    rect(840, 1042, 884, 1090, 'R', { w: LT + 2 });
    if (fire) {
      const f = [0, 8, -6][P % 3];
      shape([[750, 1290], [760, 1262 + f], [775, 1240], [790, 1262 - f], [800, 1290]], 'R', { w: LT + 1, sharp: true });
      shape([[766, 1290], [775, 1266 - f], [784, 1290]], 'Y', { w: LT, sharp: true });
      for (let i = 0; i < 3; i++) k.stroke(q([862, 1036 - i * 30], [862 + [0, 10, -8][(P + i) % 3], 1018 - i * 30], [862, 1000 - i * 30], 4), LT, { taper: [.1, .5] });
    }
  }, 775, 1290);
}
export function anvil(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-46, -52], [58, -52], [76, -64], [50, -34], [34, -34], [40, 0], [-40, 0], [-30, -34], [-46, -34]], 'K', { w: LT + 2, sharp: true });
    k.cut('K', [[-30, -46], [44, -46]], 2.6);
  });
}
export function sparks(k, x, y, P, n = 5) { for (let i = 0; i < n; i++) { const a = -Math.PI * (.15 + .7 * ((i * 37 + P * 13) % 10) / 10), r = 22 + ((i * 53 + P * 29) % 40); k.dot('Y', x + Math.cos(a) * r, y + Math.sin(a) * r, 3.4); } }
// speech bubble holding only a hammer lying on an anvil (no lettering). (cx, cy) centre; tail points down-left to (tx, ty)
export function hammerBubble(k, cx, cy, tx, ty) {
  const { shape } = k;
  shape(ell(cx, cy, 108, 78, 18), null, { w: LT + 3 });
  shape([[cx - 40, cy + 62], [tx, ty], [cx - 8, cy + 74]], null, { w: LT + 2, sharp: true });
  k.at(cx, cy + 26, 1.5, 1, () => {
    k.shape([[-40, -4], [40, -4], [52, -16], [30, 0], [22, 0], [26, 24], [-26, 24], [-20, 0], [-40, 0]], 'K', { w: LT, sharp: true });
    k.shape([[-8, -34], [34, -34], [34, -22], [-8, -22]], 'K', { w: LT, sharp: true, seed: 3 });     // hammer head
    k.stroke([[-8, -28], [-52, -4]], LT + 3);
  });
}
export function padlock(k, cx, cy, s = 1) {
  const { shape, stroke, dot } = k;
  k.at(cx, cy, s, 1, () => {
    stroke(q([-16, -14], [-16, -48], [0, -48], 6).concat(q([0, -48], [16, -48], [16, -14], 6)), LT + 4);
    shape([[-28, -16], [28, -16], [28, 30], [-28, 30]], 'Y', { w: LW - 1, sharp: true });
    dot('K', 0, 6, 5); stroke([[0, 8], [0, 20]], LT + 1);
  });
}
// a flat rice field: teal paddies in rows, a yellow dyke; (x0..x1, y0..y1) = the patch
export function fieldPatch(k, x0, y0, x1, y1, P = 0) {
  const { rect, cut, stroke } = k;
  rect(x0, y0, x1, y1, 'G', { line: false });
  for (let r = 0; r < 4; r++) { const y = y0 + 14 + r * (y1 - y0 - 20) / 4; cut('G', [[x0 + 6, y], [x1 - 6, y]], 2.4); for (let i = 0; i < 8; i++) { const x = x0 + 20 + i * (x1 - x0 - 40) / 7 + (r % 2) * 10; stroke(q([x, y + 12], [x + [0, 2, -2][(P + i + r) % 3], y - 2], [x + 4, y - 10], 3), LT - 1.5, { taper: [0, .7] }); } }
  rect(x0, y0 - 14, x1, y0, 'Y', { w: LT });
}
// water with ripples (moves every step): cut lines in a teal block
export function waterPatch(k, x0, y0, x1, y1, P = 0, step = 0) {
  const { rect, cut } = k;
  rect(x0, y0, x1, y1, 'G', { w: LT });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const x = x0 + 24 + i * (x1 - x0 - 48) / 3 + ((step + r) % 3) * 8 + (r % 2) * 20, y = y0 + 12 + r * (y1 - y0 - 18) / 4; if (x + 36 < x1 - 4) cut('G', q([x, y], [x + 18, y - 7], [x + 36, y], 4), 2.4); }
}
// a market stall: striped red canopy on two posts (part 'back'), wooden counter with baskets (part 'front'); draw the seller between the two
// ds09 (additive, defaults give exactly the old drawing): o.canopy = fill of the canopy ('R' default; 'G' = teal), o.wood = fill of posts / counter / baskets ('Y' default; null = paper with ink strokes, no yellow)
export function stall(k, cx, by, s, part = 'all', o = {}) {
  const { rect, shape, cut, stroke } = k, cf = o.canopy === undefined ? 'R' : o.canopy, wf = o.wood === undefined ? 'Y' : o.wood;
  const carveW = (fill, pts, w) => fill ? cut(fill, pts, w) : stroke(pts, w > 3 ? 2.4 : 1.8);
  k.at(cx, by, s, 1, () => {
    if (part !== 'front') {
      [-150, 138].forEach(x => rect(x, -300, x + 12, 0, wf, { w: LT + 2 }));
      shape([[-190, -300], [-150, -380], [150, -380], [190, -300]], cf, { w: LW, sharp: true });
      for (let i = 0; i < 7; i++) carveW(cf, [[-150 + i * 50, -374], [-170 + i * 56, -306]], 4);
    }
    if (part !== 'back') {
      rect(-170, -120, 170, 0, wf, { w: LW });
      for (let i = 0; i < 6; i++) carveW(wf, [[-140 + i * 56, -110], [-140 + i * 56, -10]], 2.4);
      [-100, 60].forEach(x => { shape(ell(x, -140, 52, 24, 12), wf, { w: LT + 2 }); carveW(wf, [[x - 40, -140], [x + 40, -140]], 2.4); for (let i = 0; i < 6; i++) k.dot('K', x - 30 + i * 12, -152 + (i % 2) * 5, 2.4); });
    }
  });
}
// the grain store (kho thóc): big red roof, plank walls, a double door, sacks
export function granaryHouse(k, cx, by, s) {
  const { rect, shape, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    rect(-190, -230, 190, 0, 'Y', { w: LW });
    for (let i = 0; i < 12; i++) cut('Y', [[-174 + i * 32, -220], [-174 + i * 32, -10]], 2.4);
    shape([[-236, -226], [-170, -330], [170, -330], [236, -226], [208, -212], [-208, -212]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const x = -176 + i * 38 + (r % 2) * 19; cut('R', q([x - 13, -260 + r * 14], [x, -272 + r * 14], [x + 13, -260 + r * 14], 4), 2.4); }
    rect(-60, -170, 60, 0, 'K', { w: LT + 2 }); stroke([[0, -170], [0, 0]], LT + 2); k.dot('Y', -12, -80, 5); k.dot('Y', 12, -80, 5);
    [[-150, 0], [-110, -2], [140, 0], [100, -2]].forEach(([x, y], i) => { shape(ell(x, y - 34, 30, 36, 10), 'Y', { w: LT + 2, seed: i }); stroke([[x - 14, y - 70], [x + 14, y - 70]], LT); });
  });
}
// small icons for the back of the sheet (ink only; one tiny red dot on Cam's scarf to know who he is)
export function camIcon(k, cx, by, s, { pose = 'stand', dir = 1 } = {}) {
  const sc = s * COURIER.cam.size;
  drawCourier('cam', k, cx, by, s, dir, pose, { scarf: 'K', jacket: ROBE_, bag: 'G' });
  k.at(cx, by, sc, dir, () => k.dot('R', 40, -316, 7));
}
const ROBE_ = 'G';
export function forgeIcon(k, cx, by, s, hit = 0, dim = false) {   // dim = line only, no fills ("busy / faded")
  const { shape, rect, cut } = k;
  k.at(cx, by, s, 1, () => {
    shape([[-100, 0], [-100, -150], [-52, -202], [52, -202], [100, -150], [100, 0]], dim ? null : 'G', { w: dim ? LT + 1 : LW, sharp: true });
    if (!dim) for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) cut('G', [[-80 + i * 40 + (r % 2) * 20, -170 + r * 38], [-54 + i * 40 + (r % 2) * 20, -170 + r * 38]], 2.6);
    shape([[-50, 0], [-50, -92], [-24, -122], [24, -122], [50, -92], [50, 0]], dim ? null : 'K', { w: LT + 2, sharp: true });
    rect(56, -250, 90, -196, dim ? null : 'G', { w: LT + 2 });
    k.shape([[-34, -34], [34, -34], [44, -44], [30, -22], [20, -22], [22, 0], [-22, 0], [-18, -22], [-34, -22]], dim ? null : 'Y', { w: LT, sharp: true });
    if (hit) { k.shape([[-6, -96 - hit * 26], [38, -96 - hit * 26], [38, -78 - hit * 26], [-6, -78 - hit * 26]], 'K', { w: LT, sharp: true }); k.stroke([[16, -86 - hit * 26], [60, -40 - hit * 26 * .6]], LT + 3); }
  });
}
export function rackIcon(k, cx, by, s) {   // the "machine": a rack of three drawers with two lamps (as in ds02)
  k.at(cx, by, s, 1, () => {
    [0, 1, 2].forEach(i => { const y = -210 + i * 70; k.rect(-90, y, 90, y + 62, 'G', { w: LW - 1 }); k.rect(-76, y + 12, 40, y + 50, null, { w: LT }); k.dot('Y', 60, y + 31, 9); });
    k.rect(-102, 0, 102, 12, 'K', { w: LT });
  });
}
