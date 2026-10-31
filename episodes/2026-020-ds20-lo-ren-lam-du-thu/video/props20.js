// New props for ds20 "Lò rèn làm đủ thứ" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth, the cast colours (cast.js) and the small core of a flame.
// Forge walls and roofs are teal, pots / hinges / hoe blades are black; the back of the sheet is ink + teal + ONE thin vermilion accent at a time.
// Counts are pictures, never digits. No product names; the only words are set by main.js.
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
