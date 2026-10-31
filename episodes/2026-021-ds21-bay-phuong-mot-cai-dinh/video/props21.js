// Props for ds21 "Bảy phường cho một cái đinh" (the first part is carried over from ds20; the new ones start at section 8) (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth, the cast colours (cast.js) and the small core of a flame.
// Forge walls and roofs are teal, pots / hinges / hoe blades are black; the back of the sheet is ink + teal + ONE thin vermilion accent at a time.
// Counts are pictures, never digits. No product names; the only words are set by main.js.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { forgeSmall } from './props5.js';

// rounded-rectangle outline (super-ellipse)
const se = (cx, cy, rx, ry, n = 36, e = .5) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); return [cx + rx * Math.sign(c) * Math.abs(c) ** e, cy + ry * Math.sign(s) * Math.abs(s) ** e]; });

// a double ink frame; the engine leaves the closing (left) edge of a rect open, so it is stroked by hand
export function frame20(k, x0, y0, x1, y1, w = LW) {
  k.rect(x0, y0, x1, y1, null, { w }); k.rect(x0 + 9, y0 + 9, x1 - 9, y1 - 9, null, { w: LT - 1.4 });
  k.stroke([[x0, y1], [x0, y0]], w - .5, { taper: [0, 0] }); k.stroke([[x0 + 9, y1 - 9], [x0 + 9, y0 + 9]], LT - 1, { taper: [0, 0] });
}

// ───────────── 1. pictograms of the four goods (and three more for the teaser signs). Centred at (cx, cy); ~150 px wide at s = 1 ─────────────
export const KINDS = ['knife', 'hoe', 'pot', 'hinge', 'nail', 'hammer', 'tongs'];
export function icon20(k, kind, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    if (kind === 'knife') {
      k.shape([[-52, -6], [28, -16], [60, 0], [28, 10], [-52, 8]], null, { w: LT + 1.5, sharp: true });
      k.stroke([[-40, 0], [40, -2]], LT - 1.5);
      k.rect(-86, -11, -52, 11, 'G', { w: LT });
    } else if (kind === 'hoe') {
      k.shape([[-84, -6], [34, -6], [34, 6], [-84, 6]], null, { w: LT, sharp: true });
      k.shape([[34, -28], [72, -22], [80, 28], [34, 22]], 'K', { w: LT + 1, sharp: true });
      k.cut('K', [[46, -12], [66, -8]], 2.6);
    } else if (kind === 'pot') {
      k.shape([[-50, -26], ...q([-50, -26], [-54, 22], [0, 26], 8).slice(1), ...q([0, 26], [54, 22], [50, -26], 8).slice(1)], 'K', { w: LT + 2 });
      k.cut('K', q([-36, -6], [-28, 10], [-10, 16], 5), 2.8);
      k.shape(ell(0, -26, 50, 11, 16), null, { w: LT + 2 });
      k.rect(-64, -30, -48, -18, 'K', { w: LT - 1 }); k.rect(48, -30, 64, -18, 'K', { w: LT - 1 });
    } else if (kind === 'hinge') {
      k.rect(-66, -32, -8, 32, 'K', { w: LT + 1 }); k.rect(8, -32, 66, 32, 'K', { w: LT + 1 });
      [-18, 0, 18].forEach(y => { k.cutDot('K', -40, y, 5); k.cutDot('K', 40, y, 5); });
      k.rect(-10, -38, 10, 38, null, { w: LT + 1 });
      [-20, 0, 20].forEach(y => k.stroke([[-8, y], [8, y]], LT - 1.2));
    } else if (kind === 'nail') {
      k.shape([[-20, -42], [20, -42], [20, -30], [5, -30], [5, 34], [0, 52], [-5, 34], [-5, -30], [-20, -30]], 'K', { w: LT, sharp: true });
    } else if (kind === 'hammer') {
      k.shape([[-5, -40], [5, -40], [5, 52], [-5, 52]], null, { w: LT, sharp: true });
      k.rect(-34, -58, 34, -34, 'K', { w: LT + 1 }); k.cut('K', [[-24, -48], [24, -48]], 2.6);
    } else if (kind === 'tongs') {
      k.stroke(q([-40, -50], [0, 0], [34, 52], 8), LT + 3); k.stroke(q([40, -50], [0, 0], [-34, 52], 8), LT + 3); k.dot('K', 0, 0, 6);
    }
  });
}
// a crack through a pot (white line cut into the black) or through a paper thing (ink zigzag)
export function crack20(k, cx, cy, s = 1, onBlack = true) {
  const pts = [[-4, -22], [-14, -8], [2, 2], [-12, 14], [-4, 22]].map(([x, y]) => [cx + x * s, cy + y * s]);
  if (onBlack) k.cut('K', pts, 5 * s + 1); else k.stroke(pts, LT + 2 * s);
}
// a small heap of one kind of goods (three copies), standing on the ground at (cx, by)
export function heap20(k, kind, cx, by, s = 1) {
  const base = kind === 'pot' ? 28 : kind === 'hinge' ? 34 : 16;
  [[-46, 0], [46, 0], [0, -base * 1.5]].forEach(([dx, dy], i) => icon20(k, kind, cx + dx * s * .8, by - base * s * .8 + dy * s * .8, s * .72));
}

// ───────────── 2. fire, steam, heat ─────────────
// flames rising from (cx, by); level 1 = a working fire, 2 = a big fire (all the forge fed)
export function fire20(k, cx, by, s, level = 1, P = 0) {
  const f = [0, 8, -6][P % 3];
  k.at(cx, by, s, 1, () => {
    if (level === 1) {
      k.shape([[-34, 0], [-30, -34 + f], [-10, -66], [4, -38 - f], [16, -72 + f], [34, 0]], 'R', { w: LT + 1, sharp: true });
      k.shape([[-10, 0], [0, -30 - f], [12, 0]], 'Y', { w: LT, sharp: true });
    } else {
      k.shape([[-48, 0], [-50, -52 + f], [-28, -100], [-12, -62 - f], [4, -140 + f], [20, -84], [36, -116 - f], [50, -62], [48, 0]], 'R', { w: LT + 1, sharp: true });
      k.shape([[-22, 0], [-8, -56 - f], [2, -92], [14, -52 + f], [26, 0]], 'Y', { w: LT, sharp: true });
      [[-40, -150], [30, -168], [52, -128]].forEach(([x, y], i) => k.dot('R', x + (P % 3) * (i - 1) * 3, y - (P % 3) * 4, 4));
    }
  });
}
// wisps rising from (x, y): n of them, 26 px apart
export function steam20(k, x, y, P, s = 1, n = 3) {
  for (let i = 0; i < n; i++) { const sw = [0, 6, -5][(P + i) % 3] * s; k.stroke(q([x + i * 26 * s, y], [x + i * 26 * s + sw, y - 34 * s], [x + i * 26 * s - sw, y - (66 + (P % 3) * 4) * s], 6), LT, { taper: [0, .7] }); }
}
// wavy heat lines over x0..x1 at height y (three lines, 20 px apart)
export function heat20(k, x0, x1, y, P) {
  for (let i = 0; i < 3; i++) {
    const pts = []; for (let x = x0; x <= x1; x += 10) pts.push([x, y - i * 22 + Math.sin(x / 15 + P * 1.3 + i) * 5]);
    k.stroke(pts, LT - .4, { taper: [.4, .4] });
  }
}
// the forge (teal walls, black doorway): fire 0 none, 1 working fire, 2 big fire ; steam = cold forge hissing ; smoke = a chimney plume when it burns
export function forge20(k, cx, by, s, { fire = 0, steam = false, P = 0, smoke = true } = {}) {
  forgeSmall(k, cx, by, s, P, { fire: false, smoke: false });
  if (fire > 0) fire20(k, cx, by, s * .98, fire, P);
  if (fire > 0 && smoke) steam20(k, cx + 73 * s, by - 262 * s, P, s, 1);
  if (steam) { steam20(k, cx + 73 * s, by - 262 * s, P, s, 1); steam20(k, cx - 38 * s, by - 126 * s, P + 1, s * .9, 3); }
}

// ───────────── 3. a mold (khuôn) for a hinge, and a wall of molds ─────────────
export function mold20(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.rect(-70, -78, 70, 0, null, { w: LW - 1 });
    k.rect(-52, -62, 52, -16, 'K', { w: LT });
    k.cut('K', [[-4, -62], [-4, -16]], 3);
    [-34, -20, 22, 36].forEach(x => k.cutDot('K', x, -39, 4));
    k.stroke([[-70, -90], [-70, -78]], LT + 2); k.stroke([[70, -90], [70, -78]], LT + 2); k.stroke([[-70, -90], [70, -90]], LT + 3);
  });
}
// a wall packed with molds: rows x cols frames, each with a different pictogram; the first `n` are drawn
export function wallMolds20(k, x0, y0, cols, rows, w, h, n = 99) {
  let c = 0;
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
    if (c++ >= n) return;
    const X = x0 + i * (w + 14), Y = y0 + r * (h + 14);
    k.rect(X, Y, X + w, Y + h, null, { w: LT + 2 });
    icon20(k, KINDS[(r * cols + i) % KINDS.length], X + w / 2, Y + h / 2 + 2, Math.min(w, h * 1.6) / 175);
  }
}

// ───────────── 4. speech bubble: super-ellipse, thick ink line, paper, tail pointing at (tx, ty) ─────────────
export function bubble20(k, cx, cy, w, h, tx, ty) {
  const bot = cy + h / 2, bx = clamp(tx, cx - w / 2 + 34, cx + w / 2 - 34), tw = Math.min(15, h * .2);
  k.shape(se(cx, cy, w / 2, h / 2), null, { w: LW - 1 });
  k.shape([[bx - tw, bot - 7], [bx + tw, bot - 7], [tx, ty]], null, { w: LT, line: false, sharp: true });
  k.stroke([[bx - tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] }); k.stroke([[bx + tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] });
}

// ───────────── 7. teaser: a signpost of one guild, and the anvil carried on a pole ─────────────
export function sign20(k, cx, by, topY, kind, w = 120, h = 96) {
  k.rect(cx - 6, topY + h, cx + 6, by, null, { w: LT + 1 });
  k.rect(cx - w / 2, topY, cx + w / 2, topY + h, null, { w: LW - 1 });
  k.rect(cx - w / 2, topY, cx - w / 2 + 12, topY + h, 'G', { w: LT }); k.rect(cx + w / 2 - 12, topY, cx + w / 2, topY + h, 'G', { w: LT });
  icon20(k, kind, cx, topY + h / 2, h / 190);
}
// two bearers' shoulders at (x0, y) and (x1, y); a pole between them, an anvil hanging from its middle by two cords
export function carryAnvil20(k, x0, x1, y, sw = 0) {
  k.stroke([[x0 - 30, y - 6 + sw], [x1 + 30, y + 6 - sw]], LT + 6, { taper: [.1, .1] });
  const xm = (x0 + x1) / 2;
  k.stroke([[xm - 28, y], [xm - 22, y + 40]], LT + 1); k.stroke([[xm + 28, y], [xm + 22, y + 40]], LT + 1);
  anvil(k, xm, y + 112, 1.1);
}

// ═════════════════════════════ ds21 additions ═════════════════════════════
// Everything is drawn with the kit. NOTE: k.at() does not nest (it maps from sheet coordinates), so pictograms that need icon20() are placed AFTER the at() block with absolute coordinates.
// Colours: gate roofs and phường roofs teal, doors / pots / anvils black; vermilion only for the dotted road, the receipt seals and the back-of-sheet accent; no yellow.
import { anvil } from './props.js';

// the gate of one phường (cổng phường): two posts, a beam, a tiled teal roof. Local frame: foot centre; ~184 wide, 164 high at s = 1. closed = black doors with a bar across.
export function gate21(k, cx, by, s = 1, { closed = false } = {}) {
  k.at(cx, by, s, 1, () => {
    [-62, 62].forEach(x => { k.rect(x - 9, -124, x + 9, 0, null, { w: LW - 1 }); [32, 62, 92].forEach(y => k.stroke([[x - 9, -y], [x + 9, -y]], LT - 1.4)); });
    if (closed) { k.rect(-53, -114, 53, 0, 'K', { w: LT + 1 }); k.cut('K', [[0, -114], [0, 0]], 3.4); k.rect(-74, -70, 74, -50, null, { w: LT + 2 }); }
    k.rect(-74, -128, 74, -114, 'K', { w: LT, sharp: true });
    k.rect(-22, -112, 22, -78, 'R', { w: LT, sharp: true }); k.cut('R', [[-12, -100], [12, -100]], 3); k.cut('R', [[-12, -90], [8, -90]], 3);   // the guild's board
    k.shape([[-94, -124], [-60, -166], [60, -166], [94, -124]], 'G', { w: LW - 1, sharp: true });
    k.cut('G', q([-52, -142], [0, -158], [52, -142], 6), 2.6);
  });
}
// a heap of coal: black lumps (the phường Than)
export function coal21(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    [[-34, -14, 26, 15], [4, -12, 30, 17], [38, -12, 22, 13], [-14, -36, 24, 15], [20, -38, 24, 16], [2, -58, 20, 13]].forEach(([x, y, rx, ry], i) => k.shape(ell(x, y, rx, ry, 8, (i % 3 - 1) * .3), 'K', { w: LT, sharp: true }));
  });
}
// a cart wheel (the phường Sửa xe): rim, hub, six spokes
export function wheel21(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape(ell(0, 0, 50, 50, 24), null, { w: LW });
    k.shape(ell(0, 0, 40, 40, 24), null, { w: LT - 1, line: true });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .2; k.stroke([[Math.cos(a) * 12, Math.sin(a) * 12], [Math.cos(a) * 42, Math.sin(a) * 42]], LT + 2); }
    k.shape(ell(0, 0, 13, 13, 12), 'K', { w: LT });
  });
}
// a phường as a building: wall, tiled teal roof, a panel with its pictogram. kind: 'than' | 'ren' | 'noi' | 'xe'. Footprint ~212 x 190 at s = 1 (the Rèn one has a chimney).
export function phuong21(k, cx, by, s, kind, P = 0) {
  k.at(cx, by, s, 1, () => {
    k.rect(-84, -118, 84, 0, null, { w: LW });
    if (kind === 'ren') { k.rect(48, -228, 70, -150, 'G', { w: LT + 1 }); k.cut('G', [[49, -204], [69, -204]], 2.4); k.cut('G', [[49, -178], [69, -178]], 2.4); k.rect(42, -236, 76, -226, 'K', { w: LT }); }
    k.shape([[-106, -114], [-66, -168], [66, -168], [106, -114]], 'G', { w: LW - 1, sharp: true });
    k.cut('G', q([-56, -142], [0, -158], [56, -142], 6), 2.6);
    k.rect(-92, -122, 92, -110, 'K', { w: LT, sharp: true });
    k.rect(-58, -100, 58, -14, null, { w: LT + 1 });
  });
  const px = cx, py = by - 57 * s;
  if (kind === 'than') coal21(k, px, py + 34 * s, .78 * s);
  else if (kind === 'ren') icon20(k, 'hammer', px, py, .62 * s);
  else if (kind === 'noi') icon20(k, 'pot', px, py + 6 * s, .7 * s);
  else if (kind === 'xe') wheel21(k, px, py, .6 * s);
  if (kind === 'ren') steam20(k, cx + 59 * s, by - 238 * s, P, s * .8, 1);
}
// a bellows (bễ lò): two boards, a red folded leather between them, a nozzle and a handle
export function bellows21(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-60, -34], [40, -44], [46, -26], [-60, -18]], null, { w: LT + 1, sharp: true });
    k.shape([[-60, 18], [40, 26], [46, 8], [-60, 2]], null, { w: LT + 1, sharp: true });
    k.shape([[-56, -18], [40, -28], [40, 8], [-56, 2]], 'R', { w: LT, sharp: true });
    [-30, -4, 22].forEach(x => k.cut('R', [[x, -22 + x * .1], [x, 4 + x * .1]], 2.6));
    k.stroke([[46, -18], [92, -10]], LT + 5, { taper: [.1, .1] }); k.stroke([[-60, -26], [-96, -44]], LT + 3); k.dot('K', -96, -44, 6);
  });
}
// a pole carried on two shoulders (x0, x1 at height y); an anvil hangs at 36 %, a bellows at 74 %
export function carryLoads21(k, x0, x1, y, sw = 0) {
  k.stroke([[x0 - 30, y - 6 + sw], [x1 + 30, y + 6 - sw]], LT + 6, { taper: [.1, .1] });
  const xa = x0 + (x1 - x0) * .34, xb = x0 + (x1 - x0) * .74;
  k.stroke([[xa - 22, y - 1], [xa - 18, y + 38]], LT + 1); k.stroke([[xa + 22, y], [xa + 18, y + 38]], LT + 1); anvil(k, xa, y + 108, 1.05);
  k.stroke([[xb - 20, y + 2], [xb - 8, y + 40]], LT + 1); k.stroke([[xb + 20, y + 3], [xb + 8, y + 40]], LT + 1); bellows21(k, xb, y + 70, .8);
}
// a dotted road in vermilion through the points (list of [x, y]); upto = how many segments are drawn (fractional ok)
export function dotRoad21(k, pts, upto = 99, step = 22, r = 5.2) {
  for (let i = 0; i < pts.length - 1; i++) {
    if (upto <= i) break;
    const f = Math.min(1, upto - i), [x0, y0] = pts[i], [x1, y1] = pts[i + 1], m = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(m * f / step));
    for (let j = 0; j <= n; j++) { const u = j * step / m; if (u > f + 1e-6) break; k.dot('R', lerp(x0, x1, u), lerp(y0, y1, u), r); }
  }
}
// a small black lightning bolt (a fast call over the network). Centred at (cx, cy), ~34 x 64 at s = 1
export function bolt21(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => k.shape([[-6, -34], [16, -34], [4, -8], [18, -8], [-14, 36], [-4, 6], [-18, 6]], 'K', { w: LT, sharp: true }));
}
// a service cell: frame with a tiny phường gate inside (the back-of-sheet symbol for "a service"). red = thick vermilion frame.
export function cell21(k, cx, cy, w, h, { closed = false, red = false, dashed = false, plain = false } = {}) {
  const x0 = cx - w / 2, y0 = cy - h / 2, x1 = cx + w / 2, y1 = cy + h / 2;
  if (dashed) { dashedInk(k, x0, y0, x1, y0, 5, 18, 12); dashedInk(k, x1, y0, x1, y1, 5, 18, 12); dashedInk(k, x1, y1, x0, y1, 5, 18, 12); dashedInk(k, x0, y1, x0, y0, 5, 18, 12); }
  else { k.rect(x0, y0, x1, y1, null, { w: LW - 1 }); k.stroke([[x0, y1], [x0, y0]], LW - 1.5, { taper: [0, 0] }); }
  if (red) thickPoly(k, [[x0 - 8, y0 - 8], [x1 + 8, y0 - 8], [x1 + 8, y1 + 8], [x0 - 8, y1 + 8], [x0 - 8, y0 - 12]], 11, 'R');
  if (plain) return;
  const gs = Math.min(w / 190, h / 178) * 0.86;
  gate21(k, cx, cy + h * .44 - 2 * gs, gs, { closed });
}
// the đình in short: a platform, four red posts, a curved teal roof (Cụ Bá's meeting place). x0..x1 at the foot by `by`; ~230 high
export function dinh21(k, x0, x1, by) {
  const cx = (x0 + x1) / 2, w = x1 - x0;
  k.rect(x0, by - 16, x1, by, 'K', { w: LT, sharp: true });
  [x0 + w * .12, x0 + w * .38, x0 + w * .62, x0 + w * .88].forEach(x => k.rect(x - 8, by - 190, x + 8, by - 16, 'R', { w: LT + 1, sharp: true }));
  k.shape([[x0 - 22, by - 176], [x0 + 12, by - 192], [cx - w * .3, by - 236], [cx + w * .3, by - 236], [x1 - 12, by - 192], [x1 + 22, by - 176], [cx, by - 196]], 'G', { w: LW - 1, sharp: true });
  k.rect(x0 + 10, by - 200, x1 - 10, by - 188, 'K', { w: LT, sharp: true });
}
// the new order form (phiếu mới) pinned to a wall: a big sheet with a header box, a grid of boxes, a red seal, a nail at the top; no lettering
export function phieu21(k, cx, cy, s = 1, { seal = true } = {}) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-80, -104], [80, -104], [80, 104], [-80, 104]], null, { w: LW + 3, sharp: true });
    k.rect(-62, -86, 62, -50, 'G', { w: LT + 2 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) k.rect(-62 + c * 64, -34 + r * 44, -4 + c * 64, -34 + r * 44 + 32, null, { w: LT + 2 });
    if (seal) { k.rect(22, 68, 68, 100, 'R', { w: LT, sharp: true }); k.cut('R', [[32, 78], [58, 78]], 3.5); k.cut('R', [[32, 90], [52, 90]], 3.5); }
    k.dot('K', 0, -97, 10);
  });
}
// a faded old form (mẫu cũ): small, plain, ruled
export function phieuCu21(k, cx, cy, s = 1, tilt = -.1) {
  const c = Math.cos(tilt), sn = Math.sin(tilt), R = ([x, y]) => [cx + (x * c - y * sn) * s, cy + (x * sn + y * c) * s];
  k.shape([[-44, -56], [44, -56], [44, 56], [-44, 56]].map(R), null, { w: LT + 2, sharp: true });
  for (let i = 0; i < 4; i++) k.stroke([[-30, -34 + i * 22], [30 - (i === 3 ? 20 : 0), -34 + i * 22]].map(R), LT - 1.2);
}
