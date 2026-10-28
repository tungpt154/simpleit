// New props for ds14 "Cuốn sổ dày quá" (everything drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth, the villagers' hats, one keeper's robe (cast.js) and the small lamp flame.
// Desks, fans, cups are paper + ink (+ a little teal). cast.js is a symlink shared with other episodes and is NOT edited: the keepers "sit" by standing behind a CLOSED desk.
import { lerp, clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST } from './cast.js';

// a desk with a CLOSED front (the keeper stands behind it and only the upper body shows, so he reads as seated): top plank + a front panel with a few planks. No yellow.
export function banNgoi14(k, x0, x1, top, ground) {
  k.rect(x0 - 8, top, x1 + 8, top + 18, null, { w: LW });
  k.rect(x0, top + 18, x1, ground, null, { w: LT + 2 });
  const n = 4, step = (x1 - x0) / n;
  for (let i = 1; i < n; i++) k.stroke([[x0 + i * step, top + 24], [x0 + i * step, ground - 4]], LT - 1.2, { taper: [0, 0] });
  k.stroke([[x0 + 8, top + 18 + (ground - top - 18) * .55], [x1 - 8, top + 18 + (ground - top - 18) * .55]], LT - 1.4, { taper: [.1, .1] });
  k.rect(x0 - 2, ground - 10, x1 + 2, ground, 'K', { w: LT - 1, sharp: true });
}

// a round fan (quạt nan) held up in the keeper's raised hand: (hx, hy) = the hand. ph 0/1 = two poses (8 fps), swinging left / right.
export function quat14(k, hx, hy, ph = 0) {
  const sw = ph ? 14 : -14, tilt = ph ? .22 : -.22, cx = hx + sw * .8, cy = hy - 76;
  k.stroke([[hx, hy - 4], [hx + sw * .5, hy - 34]], LT + 3, { taper: [0, 0] });
  k.shape(ell(cx, cy, 36, 42, 16, tilt), null, { w: LW - 1 });
  for (let j = -2; j <= 2; j++) { const a = tilt + j * .3; k.stroke([[cx + sw * .05, cy + 34], [cx + Math.sin(a) * 32, cy - Math.cos(a) * 36]], LT - 1.6, { taper: [0, .3] }); }
  k.shape(ell(cx, cy + 32, 8, 6, 8), 'G', { w: LT - 1 });
}

// a tea cup on a saucer with three steam strokes (P = 8 fps pose): (cx, by) = centre of the saucer on the desk top
export function chenTra14(k, cx, by, s = 1, P = 0) {
  k.at(cx, by, s, 1, () => {
    k.stroke([[-34, 0], [34, 0]], LT + 2, { taper: [.1, .1] });
    k.shape([[-22, -34], [22, -34], [17, -3], [-17, -3]], null, { w: LT + 2, sharp: true });
    k.stroke([[-20, -24], [20, -24]], LT - 1.2);
    const sw = [0, 6, -6][P % 3];
    [-12, 0, 12].forEach((dx, i) => k.stroke(q([dx, -42], [dx + 8 + sw * (i % 2 ? -1 : 1), -62], [dx - 2, -84 - i * 4], 6), LT - .4, { taper: [.1, .7] }));
  });
}

// the crowd closing in: list of [x, footY, s, dir]; drawn from the back to the front (smaller footY first) with the villager of cast.js
export function dongNguoi14(k, list) {
  list.slice().sort((a, b) => a[1] - b[1]).forEach(([x, by, s, dir]) => { k.opt = {}; CAST.danNonLa.draw(k, x, by, s, dir); });
}

// a keeper (or any cast member) with options for one call: k.opt is reset afterwards
export function who(k, id, opt, cx, by, s, dir = 1) { k.opt = opt || {}; CAST[id].draw(k, cx, by, s, dir); k.opt = {}; }

// the lines written in a box (picture, no digits): n lines from the left of the box; used for the small shard boxes of the back (box is ~112 wide)
const LL = [1, .74, .92, .8, .66, .9];
export function boxLines14(k, x0, y0, x1, n) {
  for (let i = 0; i < Math.min(n, 6); i++) { const y = y0 + 86 + i * 16; k.stroke([[x0 + 26, y], [x0 + 26 + (x1 - x0 - 40) * LL[i], y]], 6.5, { taper: [0, 0] }); }
}
// the "copy" of a box, seen only where it sticks out behind the box (right and bottom edges, dashed): box (x0..x1, y0..y1) offset by (dx, dy)
export function ghostBox14(k, x0, y0, x1, y1, dx = 20, dy = 26) {
  const X0 = x0 + dx, Y0 = y0 + dy, X1 = x1 + dx, Y1 = y1 + dy, d = (ax, ay, bx, by) => {
    const m = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / m, uy = (by - ay) / m;
    for (let s = 0; s < m - 3; s += 30) { const e = Math.min(m, s + 18); k.stroke([[ax + ux * s, ay + uy * s], [ax + ux * e, ay + uy * e]], 6.5, { taper: [0, 0] }); }
  };
  d(x1 + 3, Y0, X1, Y0); d(X1, Y0, X1, Y1); d(X1, Y1, X0, Y1); d(X0, Y1, X0, y1 + 20);
}
// light teal fill on a box interior (paper bands carved through it, like the water): the "asked" box
export function litBox14(k, x0, y0, x1, y1) {
  k.shape([[x0 + 15, y0 + 4], [x1 - 4, y0 + 4], [x1 - 4, y1 - 4], [x0 + 15, y1 - 4]], 'G', { line: false, sharp: true });
  for (let y = y0 + 22; y < y1 - 8; y += 26) k.cut('G', [[x0 + 18, y], [x1 - 6, y]], 13);
}
