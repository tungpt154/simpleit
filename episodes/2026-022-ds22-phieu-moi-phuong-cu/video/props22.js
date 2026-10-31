// Props for ds22 "Phiếu mới, phường cũ" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth, the cast colours (cast.js) and the small core of a flame.
// Forge walls are teal, pots / hinges / coal are black; the back of the sheet is ink + teal + ONE thin vermilion accent at a time.
// The first part of this file (icons, fire, forge, bubble, frame20) is the shared kit of ds20; the workshop section (xShell ...) is kept for the record but unused here;
// "ds22" additions start at the line "ds22 props".
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { forgeSmall } from './props5.js';
import { anvil } from './props.js';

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

// ───────────── 5. the workshop in section (sheet G, K): three bays side by side, bamboo partitions with doors, signs, a shared hearth under the floor ─────────────
// local frame: x 0..688 (bays [0,220] [234,454] [468,688], partitions between), y = 0 is the floor, up is negative, the hearth is below (y 14..96)
export const BAY_CX = [110, 344, 578];
export const WALL_TOP = -352, ROOF_TOP = -452;
const BAY_KIND = ['knife', 'hoe', 'pot'];
// The workshop is drawn in components so that sheet G can print them one by one; xuong20 composes them (sheet K).
const AB = (o, x, y) => [o.ox + x * o.s, o.oy + y * o.s];
export const xBox = (o, x0, y0, x1, y1) => [o.ox + x0 * o.s, o.oy + y0 * o.s, o.ox + x1 * o.s, o.oy + y1 * o.s];
export function xShell(k, o) {
  k.at(o.ox, o.oy, o.s, 1, () => {
    k.rect(-14, 0, 702, 14, 'K', { w: LT });
    [-14, 688].forEach(x => { k.rect(x, WALL_TOP, x + 14, 0, 'G', { w: LT + 1 }); for (let j = 1; j < 6; j++) k.cut('G', [[x + 1, WALL_TOP + j * 58], [x + 13, WALL_TOP + j * 58]], 2.4); });
    k.shape([[-56, WALL_TOP], [28, ROOF_TOP], [660, ROOF_TOP], [744, WALL_TOP]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const x = 20 + i * 55 + (r % 2) * 27, y = ROOF_TOP + 24 + r * 28; k.cut('G', q([x - 17, y + 8], [x, y - 8], [x + 17, y + 8], 4), 2.6); }
    k.rect(-60, WALL_TOP - 6, 748, WALL_TOP + 8, 'K', { w: LT });
  });
}
// partition i (0, 1): bamboo, teal, nodes; door = a doorway knocked out of the bottom with a lintel and jambs
export function xWall(k, o, i, door = false) {
  k.at(o.ox, o.oy, o.s, 1, () => {
    const x = 220 + i * 234;
    k.rect(x, WALL_TOP + 8, x + 14, 0, 'G', { w: LT + 1 });
    for (let j = 1; j < 6; j++) k.cut('G', [[x + 1, WALL_TOP + 8 + j * 57], [x + 13, WALL_TOP + 8 + j * 57]], 2.4);
    if (door) {
      k.knock([[x - 4, -190], [x + 18, -190], [x + 18, -1], [x - 4, -1]], true);
      k.rect(x - 8, -200, x + 22, -188, 'K', { w: LT });
      k.stroke([[x - 3, -190], [x - 3, -1]], LT + 2); k.stroke([[x + 17, -190], [x + 17, -1]], LT + 2);
    }
  });
}
export function xSign(k, o, i) {
  k.at(o.ox, o.oy, o.s, 1, () => {
    const cx = BAY_CX[i];
    k.stroke([[cx - 36, WALL_TOP + 8], [cx - 36, -318]], LT); k.stroke([[cx + 36, WALL_TOP + 8], [cx + 36, -318]], LT);
    k.rect(cx - 54, -322, cx + 54, -250, null, { w: LW - 1 }); k.rect(cx - 54, -322, cx - 42, -250, 'G', { w: LT }); k.rect(cx + 42, -322, cx + 54, -250, 'G', { w: LT });
    icon20(k, BAY_KIND[i], cx, -286, .36);
  });
}
export function xItem(k, o, i) {   // the goods of bay i on its floor (bay 3 moves aside when it has its own forge)
  const own = o.own;
  if (i === 0) icon20(k, 'knife', ...AB(o, BAY_CX[0], -28), .95 * o.s);
  else if (i === 1) icon20(k, 'hoe', ...AB(o, BAY_CX[1], -28), .95 * o.s);
  else icon20(k, 'pot', ...AB(o, own ? 640 : BAY_CX[2], -30), (own ? .78 : .95) * o.s);
}
export function xMallet(k, o) { icon20(k, 'hammer', ...AB(o, 418, -120), .7 * o.s); }
export function xHearth(k, o, seam = false) {
  k.at(o.ox, o.oy, o.s, 1, () => {
    k.rect(-14, 14, 702, 98, null, { w: LW });
    for (let j = 0; j < 12; j++) k.stroke([[-6 + j * 58, 22], [-6 + j * 58, 90]], LT - 1.4, { taper: [.2, .2] });
    if (seam) k.rect(454, 14, 468, 98, 'G', { w: LT });
  });
}
// fire in the hearth: mode 'on' = flames under the bays, 'off' = steam; seam = the third bay is cut off (no flame under it)
export function xFire(k, o, mode, seam = false) {
  const P = o.P || 0;
  for (let i = 0; i < 3; i++) {
    if (seam && i === 2) continue;
    const [X, Y] = AB(o, BAY_CX[i], 96);
    if (mode === 'on') fire20(k, X, Y, .8 * o.s, 1, P + i); else steam20(k, X - 26 * o.s, AB(o, 0, -6)[1], P + i, o.s * 1.3, 2);
  }
}
// the pot bay's own forge (level 1) and its own chimney with a plume (level 2)
export function xOwn(k, o, level) {
  const P = o.P || 0;
  if (level >= 1) forgeSmall(k, ...AB(o, 560, 0), .55 * o.s, P, { fire: true, smoke: false });
  if (level >= 2) {
    k.at(o.ox, o.oy, o.s, 1, () => {
      k.rect(609, -500, 629, -142, 'G', { w: LT + 1 });
      for (let j = 0; j < 7; j++) k.cut('G', [[610, -490 + j * 50], [628, -490 + j * 50]], 2.4);
      k.rect(603, -506, 635, -494, 'K', { w: LT });
    });
    steam20(k, ...AB(o, 612, -508), P, o.s * .9, 2);
  }
}
// everything at once (sheet K): o = { ox, oy, s, P, own, fire }
export function xuong20(k, o) {
  xShell(k, o); xHearth(k, o, o.own >= 1);
  [0, 1, 2].forEach(i => xItem(k, o, i));
  xWall(k, o, 0, true); xWall(k, o, 1, true);
  [0, 1, 2].forEach(i => xSign(k, o, i));
  xFire(k, o, o.fire || 'on', o.own >= 1);
  if (o.own) xOwn(k, o, o.own);
}

// ───────────── 6. the back of the sheet ─────────────
export const ICON_X = [222, 407, 592, 777];
export const ICON_KIND = ['knife', 'hoe', 'pot', 'hinge'];
export const BLK = { x0: 110, y0: 520, x1: 890, y1: 820, iy: 650 };
export function khoi20(k, x0, y0, x1, y1, { red = false } = {}) {
  frame20(k, x0, y0, x1, y1, LW + 1);
  if (red) thickPoly(k, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0 - 4]], 18, 'R');
}
export function icons20(k, cy = BLK.iy, which = [0, 1, 2, 3], s = .9) { which.forEach(i => icon20(k, ICON_KIND[i], ICON_X[i], cy, s)); }
// a wire between two icons dropping to `depth` below the row (ink, or red)
export function wire20(k, i, j, depth, { red = false, y = BLK.iy + 50 } = {}) {
  const xa = ICON_X[i], xb = ICON_X[j], pts = [[xa, y - 10], [xa, y + 10], ...q([xa, y + 10], [(xa + xb) / 2, y + 10 + depth * 1.8], [xb, y + 10], 16).slice(1), [xb, y - 10]];
  if (red) thickPoly(k, pts, 9, 'R'); else k.stroke(pts, LT + 1.4, { taper: [0, 0] });
}
// a zone: a thick vermilion frame round one icon, a doorway at the bottom (the gap in the frame, a small ink door in it)
export function zone20(k, i, { door = false, y0 = 545, y1 = 795 } = {}) {
  const xc = ICON_X[i], x0 = xc - 84, x1 = xc + 84;
  if (door) {
    thickPoly(k, [[xc + 30, y1], [x1, y1], [x1, y0], [x0, y0], [x0, y1], [xc - 30, y1]], 9, 'R');
    k.stroke([[xc - 30, y1 - 4], [xc - 30, y1 - 60]], LT + 1.4); k.stroke([[xc + 30, y1 - 4], [xc + 30, y1 - 60]], LT + 1.4); k.stroke([[xc - 36, y1 - 60], [xc + 36, y1 - 60]], LT + 3);
  } else thickPoly(k, [[x0, y1], [x1, y1], [x1, y0], [x0, y0], [x0, y1 + 4]], 9, 'R');
}
export const zoneBox = i => ({ x0: ICON_X[i] - 84, x1: ICON_X[i] + 84 });
// a chimney with a plume, for the separated pot (base at (cx, by))
export function chimney20(k, cx, by, h, P, smoke = true, ss = .9) {
  k.rect(cx - 13, by - h, cx + 13, by, 'G', { w: LT + 1 });
  for (let j = 1; j < 3; j++) k.cut('G', [[cx - 12, by - h + j * h / 3], [cx + 12, by - h + j * h / 3]], 2.4);
  k.rect(cx - 19, by - h - 8, cx + 19, by - h + 4, 'K', { w: LT });
  if (smoke) steam20(k, cx - 10, by - h - 12, P, ss, 2);
}
// a bamboo partition seen from the front: solid teal (state 0) or a faint dotted line (state 1 = "invisible")
export function vachVo20(k, x, y0, y1, state) {
  if (state === 0) {
    k.rect(x - 7, y0, x + 7, y1, 'G', { w: LT + 1 });
    for (let j = 1; j < 5; j++) k.cut('G', [[x - 6, y0 + j * (y1 - y0) / 5], [x + 6, y0 + j * (y1 - y0) / 5]], 2.4);
  } else dashedInk(k, x, y0, x, y1, 4, 8, 14);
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

// ═════════════════════════════ ds22 props ═════════════════════════════
import { dashedGhostArrow } from './props9.js';
import { qMark } from './props.js';

// ───────────── the form (phiếu): pictograms of the fields ─────────────
// 'id' = number sign (số hiệu) · 'item' = knife (món) · 'size' = three rising bars (cỡ) · 'long' = horizontal double arrow (dài) · 'wide' = vertical double arrow (rộng) · 'new' = a plus
export function picto22(k, kind, cx, cy, s = 1) {
  if (kind === 'item') return icon20(k, 'knife', cx, cy, .78 * s);   // icon20 opens its own k.at: never nest
  if (kind === 'hammer') return icon20(k, 'hammer', cx, cy, .6 * s);
  k.at(cx, cy, s, 1, () => {
    if (kind === 'id') {
      k.stroke([[-11, -28], [-16, 28]], LT + 3); k.stroke([[15, -28], [10, 28]], LT + 3); k.stroke([[-32, -10], [32, -13]], LT + 3); k.stroke([[-32, 12], [32, 9]], LT + 3);
    } else if (kind === 'size') {
      k.rect(-38, 2, -18, 28, 'G', { w: LT }); k.rect(-10, -12, 10, 28, 'G', { w: LT }); k.rect(18, -28, 38, 28, 'G', { w: LT }); k.stroke([[-46, 30], [46, 30]], LT + 1);
    } else if (kind === 'long') {
      k.stroke([[-40, 0], [40, 0]], LT + 3); k.stroke([[-40, 0], [-26, -13]], LT + 3); k.stroke([[-40, 0], [-26, 13]], LT + 3); k.stroke([[40, 0], [26, -13]], LT + 3); k.stroke([[40, 0], [26, 13]], LT + 3);
      k.stroke([[-48, -16], [-48, 16]], LT + 1); k.stroke([[48, -16], [48, 16]], LT + 1);
    } else if (kind === 'wide') {
      k.stroke([[0, -32], [0, 32]], LT + 3); k.stroke([[0, -32], [-13, -18]], LT + 3); k.stroke([[0, -32], [13, -18]], LT + 3); k.stroke([[0, 32], [-13, 18]], LT + 3); k.stroke([[0, 32], [13, 18]], LT + 3);
      k.stroke([[-18, -38], [18, -38]], LT + 1); k.stroke([[-18, 38], [18, 38]], LT + 1);
    } else if (kind === 'new') {
      k.stroke([[-22, 0], [22, 0]], LT + 4); k.stroke([[0, -22], [0, 22]], LT + 4);
    }
  });
}
// An upright form card. rows = [{ kind, mode }] ; mode: undefined normal · 'dash' (new field, dashed box) · 'ghost' (dashed box, nothing in it) · 'strike' (struck through by a thick ink cross)
// o: head (header band fill, 'G' or null), line (write-in lines, default true), n (how many rows are printed; default all)
export function formCard22(k, x0, y0, x1, y1, rows, o = {}) {
  const hh = o.hh ?? 52, nSlots = o.slots || rows.length, rh = (y1 - y0 - hh - 26) / nSlots, w = x1 - x0, bw = Math.min(118, w * .46), n = o.n ?? rows.length;
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0 + 8, y0 + 8, x1 - 8, y1 - 8, null, { w: LT - 1.4 });
  k.stroke([[x0, y1], [x0, y0]], LW - .5, { taper: [0, 0] });
  if (o.head !== null) k.rect(x0 + 18, y0 + 18, x1 - 18, y0 + hh - 6, o.head ?? 'G', { w: LT });
  rows.forEach((r, i) => {
    if (i >= n) return;
    const ry0 = y0 + hh + 8 + i * rh, ry1 = ry0 + rh - 12, bx0 = x0 + 24, bx1 = bx0 + bw, cy = (ry0 + ry1) / 2, sc = Math.min((ry1 - ry0) / 78, bw / 96);
    if (r.mode === 'dash' || r.mode === 'ghost') dashedBox22(k, bx0, ry0, bx1, ry1, r.red ? 'R' : 'K');
    else k.rect(bx0, ry0, bx1, ry1, null, { w: LT + 1.5 });
    if (r.mode !== 'ghost') picto22(k, r.kind, (bx0 + bx1) / 2, cy, sc);
    if (o.line !== false && r.mode !== 'ghost') k.stroke([[bx1 + 14, cy + 8], [x1 - 22, cy + 6]], LT - .6);
    if (r.mode === 'strike') { thickPoly(k, [[bx0 - 4, ry0 - 4], [x1 - 20, ry1 + 4]], 9, 'K'); thickPoly(k, [[x1 - 20, ry0 - 4], [bx0 - 4, ry1 + 4]], 9, 'K'); }
  });
  return { rh, hh };
}
export const rowBox22 = (y0, y1, hh, nSlots, i) => { const rh = (y1 - y0 - hh - 26) / nSlots, a = y0 + hh + 8 + i * rh; return [a, a + rh - 12]; };
// dashed rectangle outline (ink or red)
export function dashedBox22(k, x0, y0, x1, y1, col = 'K', w = 5) {
  const side = (a, b, c, d) => { if (col === 'R') { const n = Math.max(1, Math.floor(Math.hypot(c - a, d - b) / 30)); for (let i = 0; i < n; i++) { const t0 = (i + .1) / n, t1 = (i + .65) / n; thickPoly(k, [[a + (c - a) * t0, b + (d - b) * t0], [a + (c - a) * t1, b + (d - b) * t1]], w + 2, 'R'); } } else dashedInk(k, a, b, c, d, w, 16, 11); };
  side(x0, y0, x1, y0); side(x1, y0, x1, y1); side(x1, y1, x0, y1); side(x0, y1, x0, y0);
}
// a small hand-held / flying card: a frame, a header band and three ink lines; kind 'old' = plain header, 'new' = teal header + a fourth line
export function miniCard22(k, cx, cy, s = 1, kind = 'old', rot = 0) {
  const c = Math.cos(rot), sn = Math.sin(rot), R = (x, y) => [cx + (x * c - y * sn) * s, cy + (x * sn + y * c) * s];
  k.shape([[-34, -46], [34, -46], [34, 46], [-34, 46]].map(([x, y]) => R(x, y)), null, { w: LT + 2, sharp: true });
  k.shape([[-26, -38], [26, -38], [26, -24], [-26, -24]].map(([x, y]) => R(x, y)), kind === 'new' ? 'G' : null, { w: LT - 1, sharp: true });
  const n = kind === 'new' ? 4 : 3;
  for (let i = 0; i < n; i++) k.stroke([R(-24, -10 + i * 17), R(24 - (i === n - 1 ? 14 : 0), -10 + i * 17)], LT - 1);
}
// a tick in a circle (ink) — for the ✓ marks of the front
export function tickCircle22(k, cx, cy, r = 22) { k.shape(ell(cx, cy, r, r, 14), null, { w: LT + 2 }); k.stroke([[cx - r * .5, cy], [cx - r * .12, cy + r * .42], [cx + r * .55, cy - r * .4]], LT + 3.5); }
// a post with a board hung on it (front): the form card is drawn by the caller; this is the two legs and a crossbar
export function post22(k, x, y0, by, w = 12) { k.rect(x - w / 2, y0, x + w / 2, by, 'G', { w: LT + 1 }); for (let j = 1; j < 5; j++) { const yy = y0 + (by - y0) * j / 5; k.cut('G', [[x - w / 2 + 1, yy], [x + w / 2 - 1, yy]], 2.2); } }

// ───────────── a coal kiln (lò than): black mound with a stoking door, lumps, a thin chimney; weak = thin wisp + dim ember ─────────────
export function kiln22(k, cx, by, s, { P = 0, weak = true, smoke = true } = {}) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-120, 0], [-116, -52], [-84, -108], [-30, -142], [30, -142], [84, -108], [116, -52], [120, 0]], 'K', { w: LW });
    [[-70, -40], [-30, -78], [28, -92], [66, -50], [-92, -78], [90, -92]].forEach(([x, y], i) => k.cut('K', [[x - 11, y + 4 + (i % 2) * 3], [x, y - 7], [x + 11, y + 3]], 3.4));
    k.shape([[-34, 0], [-34, -54], [-16, -74], [16, -74], [34, -54], [34, 0]], null, { w: LT + 2 });
    k.shape([[-20, 0], [-20, -34], [-8, -46], [8, -46], [20, -34], [20, 0]], 'K', { w: LT, line: false, sharp: true });
    if (!weak) k.shape([[-14, 0], [-6, -26], [4, -16], [10, -30], [16, 0]], 'R', { w: LT, sharp: true });
    else k.dot('R', 0, -8, 5);
    k.rect(-16, -196, 16, -140, 'G', { w: LT + 1 }); k.cut('G', [[-15, -170], [15, -170]], 2.4); k.rect(-24, -204, 24, -192, 'K', { w: LT });
    if (smoke) { const sw = [0, 7, -6][P % 3]; k.stroke(q([0, -212], [sw, -240], [-sw, -270], 6), LT, { taper: [0, .7] }); if (!weak) k.stroke(q([14, -212], [14 - sw, -250], [14 + sw, -300], 6), LT + 1, { taper: [0, .7] }); }
  });
}
// a two-wheeled cart (xe): a teal bed, handles, a wheel with spokes; stopped = a wedge under the wheel
export function cart22(k, cx, by, s, { stopped = true } = {}) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-100, -118], [100, -118], [86, -64], [-86, -64]], 'G', { w: LW });
    for (let i = 0; i < 4; i++) k.cut('G', [[-84 + i * 52, -108], [-72 + i * 52, -72]], 2.6);
    k.stroke([[-100, -112], [-168, -84]], LT + 3); k.stroke([[-86, -70], [-150, -60]], LT + 2); k.stroke([[-168, -84], [-176, -2]], LT + 2);
    k.shape(ell(0, -44, 44, 44, 20), null, { w: LW }); k.shape(ell(0, -44, 9, 9, 8), 'K', { w: LT });
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI; k.stroke([[-Math.cos(a) * 40, -44 - Math.sin(a) * 40], [Math.cos(a) * 40, -44 + Math.sin(a) * 40]], LT - .6); }
    if (stopped) k.shape([[48, 0], [88, 0], [48, -22]], 'K', { w: LT, sharp: true });
  });
}
// a long knife — "as long as a sword": blade length L above a short handle; drawn upright (tip up) at (cx, by) = handle bottom
export function longKnife22(k, cx, by, L, tilt = 0) {
  const c = Math.cos(tilt), sn = Math.sin(tilt), R = (x, y) => [cx + x * c - y * sn, by + x * sn + y * c];
  k.shape([[-12, -70], [12, -70], [12, 0], [-12, 0]].map(([x, y]) => R(x, y)), 'G', { w: LT + 1, sharp: true });
  k.shape([[-34, -70], [34, -70], [34, -84], [-34, -84]].map(([x, y]) => R(x, y)), 'K', { w: LT, sharp: true });
  k.shape([[-22, -84], [22, -84], [18, -84 - L * .9], [0, -84 - L], [-22, -84 - L * .9]].map(([x, y]) => R(x, y)), null, { w: LT + 2.5, sharp: true });
  k.stroke([R(0, -96), R(0, -84 - L + 14)], LT - 1.2);
}
// the "machine": a plain teal box with two round eyes and a flat mouth — it does not ask, it does not react
export function machine22(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.rect(-80, -230, 80, -20, 'G', { w: LW });
    k.rect(-56, -196, 56, -100, null, { w: LT + 1.5 });
    k.dot('K', -24, -158, 8); k.dot('K', 24, -158, 8); k.stroke([[-26, -122], [26, -122]], LT + 3);
    k.rect(-92, -20, 92, -6, 'K', { w: LT }); k.stroke([[0, -230], [0, -262]], LT + 2); k.dot('K', 0, -266, 7);
    k.stroke([[-40, -72], [40, -72]], LT - 1.2); k.stroke([[-40, -56], [40, -56]], LT - 1.2);
  });
}
// a calendar page: header band, 5 x 4 grid; returns the centre of cell (col, row)
export function calendar22(k, x0, y0, x1, y1) {
  k.rect(x0, y0, x1, y1, null, { w: LW }); k.rect(x0 + 8, y0 + 8, x1 - 8, y1 - 8, null, { w: LT - 1.4 }); k.stroke([[x0, y1], [x0, y0]], LW - .5, { taper: [0, 0] });
  k.rect(x0 + 16, y0 + 16, x1 - 16, y0 + 56, 'G', { w: LT });
  const gx0 = x0 + 20, gx1 = x1 - 20, gy0 = y0 + 70, gy1 = y1 - 20, cw = (gx1 - gx0) / 5, ch = (gy1 - gy0) / 4;
  for (let i = 1; i < 5; i++) k.stroke([[gx0 + i * cw, gy0], [gx0 + i * cw, gy1]], LT - 1.6);
  for (let j = 1; j < 4; j++) k.stroke([[gx0, gy0 + j * ch], [gx1, gy0 + j * ch]], LT - 1.6);
  return (c, r) => [gx0 + (c + .5) * cw, gy0 + (r + .5) * ch, cw, ch];
}
// a lamp: lit = teal disc with short rays; unlit = a bare ring
export function lamp22(k, cx, cy, r, lit = true) {
  if (lit) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; k.stroke([[cx + Math.cos(a) * (r + 8), cy + Math.sin(a) * (r + 8)], [cx + Math.cos(a) * (r + 22), cy + Math.sin(a) * (r + 22)]], LT); }
  k.shape(ell(cx, cy, r, r, 18), lit ? 'G' : null, { w: LT + 2 });
}
// a crack (red zigzag) across a link
export function zig22(k, x0, x1, y, amp = 28) { thickPoly(k, [[x0, y - amp], [(x0 + x1) / 2 - 12, y - 6], [(x0 + x1) / 2 + 12, y + 6], [x1, y + amp]], 9, 'R'); }
export const dashLink22 = (k, a, b, c, d, w = 6) => dashedGhostArrow(k, a, b, c, d, w);
// one far roof (as farRoofs10 draws them), w = half width of the roof
export function roof22(k, cx, y, w = 44, h = 30) {
  const bw = w * .78;
  k.rect(cx - bw, y + h, cx + bw, y + h + 26, null, { w: LT + 1 });
  k.rect(cx - 7, y + h + 8, cx + 7, y + h + 26, 'K', { w: LT - 1.4 });
  k.shape([[cx - w, y + h], [cx - w * .55, y], [cx + w * .55, y], [cx + w, y + h]], 'G', { w: LT + 1.4, sharp: true });
  k.cut('G', q([cx - w * .42, y + h * .66], [cx, y + h * .3], [cx + w * .42, y + h * .66], 6), 2.2);
  k.rect(cx - w * .55 - 4, y - 7, cx + w * .55 + 4, y, 'K', { w: LT - 1.4, sharp: true });
}
