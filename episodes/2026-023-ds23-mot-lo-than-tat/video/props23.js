// New props for ds23 "Một lò than tắt, cả làng đứng chờ" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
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
export const KINDS = ['knife', 'hoe', 'pot', 'hinge', 'nail', 'hammer', 'tongs', 'coal', 'wheel'];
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
    } else if (kind === 'coal') {   // a small heap of black lumps (ds23)
      [[[-52, 0], [-58, -22], [-36, -40], [-14, -30], [-10, 0]], [[-14, 0], [-12, -34], [12, -52], [38, -38], [40, 0]], [[34, 0], [38, -24], [58, -32], [70, -12], [66, 0]], [[-30, -36], [-18, -62], [6, -66], [14, -44], [-6, -32]]].forEach((p, i) => { k.shape(p, 'K', { w: LT + 1, sharp: true }); k.cut('K', [p[1], p[2]], 2.4); });
      k.shape([[-56, 4], [70, 4], [74, 14], [-60, 14]], null, { w: LT, sharp: true });
    } else if (kind === 'wheel') {   // cart wheel with spokes (ds23)
      k.shape(ell(0, 0, 56, 56, 20), null, { w: LW }); k.shape(ell(0, 0, 40, 40, 18), null, { w: LT - 1 });
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3; k.stroke([[Math.cos(a) * 8, Math.sin(a) * 8], [Math.cos(a) * 42, Math.sin(a) * 42]], LT + 1); }
      k.dot('K', 0, 0, 10);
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

// ───────────── 4. speech bubble: super-ellipse, thick ink line, paper, tail pointing at (tx, ty) ─────────────
export function bubble20(k, cx, cy, w, h, tx, ty) {
  const bot = cy + h / 2, bx = clamp(tx, cx - w / 2 + 34, cx + w / 2 - 34), tw = Math.min(15, h * .2);
  k.shape(se(cx, cy, w / 2, h / 2), null, { w: LW - 1 });
  k.shape([[bx - tw, bot - 7], [bx + tw, bot - 7], [tx, ty]], null, { w: LT, line: false, sharp: true });
  k.stroke([[bx - tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] }); k.stroke([[bx + tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] });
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


// ───────────── ds23 additions ─────────────
// the coal kiln (lò than): a teal dome with a black mouth, a chimney, a heap of black lumps beside it. fire 0 none / 1 low ember-fire / 2 working fire; steam = cold and hissing
export function kiln23(k, cx, by, s, { fire = 0, steam = false, P = 0, heap = true, scaffold = false } = {}) {
  k.at(cx, by, s, 1, () => {
    const dome = [...q([-118, 0], [-124, -196], [0, -200], 12), ...q([0, -200], [124, -196], [118, 0], 12).slice(1)];
    k.rect(66, -262, 98, -150, 'G', { w: LT + 2 }); k.rect(60, -270, 104, -256, 'K', { w: LT });
    k.shape(dome, 'G', { w: LW });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const x = -84 + i * 42 + (r % 2) * 21, y = -168 + r * 38; if (Math.abs(x) < 52 && y > -110) continue; k.cut('G', [[x - 14, y], [x + 14, y]], 2.6); }
    k.shape([[-50, 0], [-50, -60], ...q([-50, -60], [-50, -122], [0, -122], 8).slice(1), ...q([0, -122], [50, -122], [50, -60], 8).slice(1), [50, 0]], 'K', { w: LT + 2 });
  });
  if (fire > 0) fire20(k, cx, by, s * .8 * (fire === 1 ? .8 : 1), fire === 1 ? 1 : 1, P);
  if (steam) { steam20(k, cx + 82 * s, by - 276 * s, P, s, 1); steam20(k, cx - 36 * s, by - 180 * s, P + 1, s * .9, 3); }
  else if (fire > 0) steam20(k, cx + 82 * s, by - 276 * s, P, s, 1);
  if (heap) icon20(k, 'coal', cx - 150 * s, by - 2 * s, 1.05 * s);
  if (scaffold) k.at(cx, by, s, 1, () => { k.stroke([[-140, 0], [-140, -230]], LT + 3); k.stroke([[140, 0], [140, -230]], LT + 3); k.stroke([[-140, -120], [140, -120]], LT + 3); k.stroke([[-140, -230], [140, -230]], LT + 3); k.stroke([[-140, 0], [140, -120]], LT + 1); k.stroke([[-140, -120], [140, -230]], LT + 1); });
}
// a cart drawn from the side (xe bò / xe tải đồ): plank box, big spoked wheel, two shafts to the right. broken = the wheel is off, lying against the box, and the box is propped on a log
export function cart23(k, cx, by, s, { broken = false, P = 0 } = {}) {
  const tilt = broken ? 22 : 0;
  k.at(cx, by, s, 1, () => {
    k.shape([[-100, -118 + tilt], [100, -118], [86, -64], [-86, -64 + tilt]], null, { w: LW, sharp: true });
    for (let i = 1; i < 5; i++) k.stroke([[-100 + i * 40, -114 + tilt * (1 - i / 5)], [-86 + i * 34, -66 + tilt * (1 - i / 5)]], LT - 1.2);
    k.rect(-106, -128 + tilt, 106, -116, 'G', { w: LT, sharp: true });
    k.stroke([[90, -92], [200, -30]], LT + 4); k.stroke([[90, -74], [196, -10]], LT + 4); k.stroke([[196, -30], [200, 0]], LT + 2);
    if (broken) {
      k.shape([[-84, -4], [-24, -4], [-24, -34], [-84, -34]], 'K', { w: LT + 1, sharp: true });            // the log under the low corner
      k.stroke([[-92, -66 + tilt], [-92, -30]], LT + 3);                                                   // axle stub
    }
  });
  if (!broken) icon20(k, 'wheel', cx, by - 52 * s, s);
  else icon20(k, 'wheel', cx + 138 * s, by - 50 * s, s * .9);                                              // the wheel lies by the side
}
// the knife switch (cầu dao): a plank with two terminals, a lever hinged at the left one; closed = the lever lies across, open = it stands up; red grip
export function cauDao23(k, cx, by, s, { open = false, grip = true } = {}) {
  const X = x => cx + x * s, Y = y => by + y * s, th = Math.max(1, s * .8), cl = v => Math.min(v, 1.7);
  k.rect(X(-64), Y(-190), X(64), Y(0), null, { w: LW * cl(th) }); k.rect(X(-54), Y(-180), X(54), Y(-10), null, { w: (LT - 1.4) * cl(th) });
  k.stroke([[X(-64), Y(0)], [X(-64), Y(-190)]], (LW - .5) * cl(th), { taper: [0, 0] }); k.stroke([[X(-54), Y(-10)], [X(-54), Y(-180)]], (LT - 1) * cl(th), { taper: [0, 0] });   // the engine leaves the closing (left) edge of a rect open
  k.shape(ell(X(-34), Y(-46), 15 * s, 15 * s, 12), 'K', { w: LT + 1 }); k.shape(ell(X(34), Y(-46), 15 * s, 15 * s, 12), 'K', { w: LT + 1 });
  k.stroke([[X(-34), Y(-62)], [X(-34), Y(-170)]], (LT + 1) * th); k.stroke([[X(34), Y(-62)], [X(34), Y(-120)]], (LT + 1) * th);
  const a = open ? -1.15 : 0, L = 78 * s, ex = X(-34) + Math.cos(a) * L, ey = Y(-46) + Math.sin(a) * L;
  k.stroke([[X(-34), Y(-46)], [ex, ey]], (LT + 7) * th, { taper: [.05, .05] });
  if (grip) k.shape(ell(ex, ey, 14 * s, 14 * s, 10), 'R', { w: LT + 1 });
  if (open) for (let i = 0; i < 3; i++) k.dot('K', X(8 + i * 14), Y(-48), 3 * Math.max(1, s * .6));
}
// a hanging tag (blank: the words are set by main.js): two cords, a plank with a double border; (cx, cy) = centre of the plank
export function tagPlank23(k, cx, cy, w, h, topY) {
  k.stroke([[cx - w / 3, topY], [cx - w / 3, cy - h / 2]], LT); k.stroke([[cx + w / 3, topY], [cx + w / 3, cy - h / 2]], LT);
  k.rect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, null, { w: LW }); k.rect(cx - w / 2 + 8, cy - h / 2 + 8, cx + w / 2 - 8, cy + h / 2 - 8, null, { w: LT - 1.4 });
}
// a small tally of failures: n crosses in circles
export function fails23(k, x, y, n, gap = 62, r = 22) {
  for (let i = 0; i < n; i++) { const cx = x + i * gap; k.shape(ell(cx, y, r, r, 14), null, { w: LT + 2 }); k.stroke([[cx - r * .5, y - r * .5], [cx + r * .5, y + r * .5]], LT + 3); k.stroke([[cx + r * .5, y - r * .5], [cx - r * .5, y + r * .5]], LT + 3); }
}
// a row of n cells (squares), the first `fill` solid ink; w x w each, `gap` apart; (x, y) = left, centre
export function cells23(k, x, y, n, fill, w = 46, gap = 10, red = false) {
  for (let i = 0; i < n; i++) { const x0 = x + i * (w + gap); k.rect(x0, y - w / 2, x0 + w, y + w / 2, i < fill ? (red ? 'R' : 'K') : null, { w: LT + 1.5 }); }
}
// a porter sitting cross-legged (teaser): black conical hat, teal tunic, black crossed legs, a carrying pole standing at his shoulder
export function porter23(k, cx, by, s, dir = 1) {
  k.at(cx, by, s, dir, () => {
    k.stroke([[52, -8], [92, -196]], LT + 7, { taper: [.05, .05] });
    k.shape([[-50, 0], [50, 0], [38, -30], [-38, -30]], 'K', { w: LT + 2, sharp: true });
    k.shape([[-36, -28], [36, -28], [30, -104], [-30, -104]], 'G', { w: LW, sharp: true });
    k.stroke([[-30, -92], [-44, -40]], LT + 3); k.stroke([[30, -92], [46, -44]], LT + 3);
    k.shape(ell(0, -134, 27, 27, 14), null, { w: LW });
    k.shape([[-52, -140], [0, -202], [52, -140]], 'K', { w: LT + 2, sharp: true });
  });
}
// a guild signpost: post, board with two teal edges, a pictogram on it
export function sign20(k, cx, by, topY, kind, w = 120, h = 96) {
  k.rect(cx - 6, topY + h, cx + 6, by, null, { w: LT + 1 });
  k.rect(cx - w / 2, topY, cx + w / 2, topY + h, null, { w: LW - 1 });
  k.rect(cx - w / 2, topY, cx - w / 2 + 12, topY + h, 'G', { w: LT }); k.rect(cx + w / 2 - 12, topY, cx + w / 2, topY + h, 'G', { w: LT });
  icon20(k, kind, cx, topY + h / 2, h / 190);
}
