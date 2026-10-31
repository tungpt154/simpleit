// New props for ds27 "Người lạ trong kho lương" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules: paper is the ground; yellow ONLY in the narrow strip of earth and the cast colours (cast.js); roofs red or teal; the back of the sheet is ink + teal + ONE thin vermilion accent at a time.
// No digits on the diagrams. No product names. The stranger (nguoiLa) is the faceless black figure of cast.js (no region, no group).
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST } from './cast.js';
import { thickPoly } from './props4.js';

export const put = (k, who, cx, by, s, dir = 1, opt = {}) => { k.opt = opt; CAST[who].draw(k, cx, by, s, dir); k.opt = {}; };
const rotP = (pts, cx, cy, a) => pts.map(([x, y]) => { const dx = x - cx, dy = y - cy; return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)]; });

// ───────────── a rice sack (bao gạo), same drawing as ds25: tied neck with two ears and a red cord, woven body ─────────────
export function sack27(k, cx, by, s = 1, rot = 0) {
  const R = pts => rot ? rotP(pts, 0, -50, rot) : pts;
  k.at(cx, by, s, 1, () => {
    k.shape(R([[-46, 0], [-54, -46], [-46, -84], [-20, -98], [20, -98], [46, -84], [54, -46], [46, 0]]), null, { w: LT + 3 });
    k.shape(R([[-15, -98], [-19, -116], [19, -116], [15, -98]]), null, { w: LT + 1.5, sharp: true });
    k.shape(R([[-19, -116], [-34, -140], [-8, -124]]), null, { w: LT + 1, sharp: true }); k.shape(R([[19, -116], [34, -140], [8, -124]]), null, { w: LT + 1, sharp: true });
    k.shape(R([[-21, -112], [21, -112], [21, -102], [-21, -102]]), 'R', { w: LT - 1, sharp: true });
    [-30, -52, -74].forEach(y => k.stroke(R([[-46, y], [46, y]]), LT - 1.4));
    for (let i = -2; i <= 2; i++) [[-30, -52], [-52, -74]].forEach(([a, b], j) => k.stroke(R([[i * 17 + (j % 2) * 8, a], [i * 17 + (j % 2) * 8, b]]), LT - 1.8));
    k.stroke(R(q([0, -96], [4, -50], [0, -4], 6)), LT);
  });
}

// ───────────── the grain store (kho lương): teal plank walls, red tiled roof, a recess for the door (bare paper inside, plank lines), two door leaves.
//   open 0..1 : 0 = leaves shut, 1 = leaves swung out wide.  Door opening in local coordinates: x -86..86, y -200..0.  ~ 470 wide, 330 tall at s = 1 ─────────────
export const KHO_DOOR = { x0: -86, x1: 86, y0: -200 };
export const khoDoorRect = (cx, by, s) => ({ x0: cx - 86 * s, x1: cx + 86 * s, y0: by - 200 * s, y1: by });
export function kho27(k, cx, by, s, { open = 0, lit = true } = {}) {
  k.at(cx, by, s, 1, () => {
    k.rect(-176, -226, 176, 0, 'G', { w: LW });
    for (let i = 0; i < 11; i++) k.cut('G', [[-160 + i * 32, -216], [-160 + i * 32, -10]], 2.4);
    k.shape([[-236, -222], [-170, -330], [170, -330], [236, -222], [208, -208], [-208, -208]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const x = -176 + i * 38 + (r % 2) * 19; k.cut('R', q([x - 13, -262 + r * 15], [x, -274 + r * 15], [x + 13, -262 + r * 15], 4), 2.4); }
    k.rect(-184, -340, 184, -330, 'K', { w: LT });
    // the doorway: bare paper inside, planks of the back wall and a floor line
    k.rect(-86, -200, 86, 0, null, { w: LW + 1 });
    if (lit) { for (let i = 1; i < 6; i++) k.stroke([[-86 + i * 28.7, -194], [-86 + i * 28.7, -6]], LT - 2); k.stroke([[-82, -150], [82, -150]], LT - 2); }
    // leaves: hinged at the posts, swinging outwards (they get narrower and lean out as they open)
    const lw = 86 * (1 - .82 * open), sk = 16 * open;
    if (open < .98) {
      [-1, 1].forEach(sd => {
        const xh = sd * 86, xf = sd * (86 - lw);
        k.shape([[xh, -200], [xf, -200 - sk], [xf, sk], [xh, 0]], 'G', { w: LW - 1, sharp: true });
        for (let i = 1; i < 3; i++) k.cut('G', [[lerp(xh, xf, i / 3), -200 + sk * (i / 3) * -1 + 6], [lerp(xh, xf, i / 3), -6]], 2.4);
        k.dot('K', xf - sd * 10, -100, 4.4);
      });
    }
    k.rect(-190, -2, 190, 10, 'K', { w: LT });
  });
}

// ───────────── the village gate (cổng làng): old brick posts with moss, a teal tiled roof, a bamboo bar across the gateway that swings up (bar 0 = across, 1 = raised) ─────────────
export function gateLang27(k, cx, by, s, { bar = 0 } = {}) {
  k.at(cx, by, s, 1, () => {
    [-1, 1].forEach(sd => {
      const x = sd * 168;
      k.rect(x - 38, -300, x + 38, 0, null, { w: LW });
      for (let r = 0; r < 7; r++) k.stroke([[x - 38, -40 - r * 40], [x + 38, -40 - r * 40]], LT - .6);
      for (let r = 0; r < 7; r++) k.stroke([[x + ((r % 2) ? -12 : 12), -40 - r * 40], [x + ((r % 2) ? -12 : 12), -80 - r * 40]], LT - 1.6);
      [[-14, -90, 9], [12, -150, 7], [-8, -260, 8]].forEach(([dx, y, r], i) => k.shape(ell(x + dx * sd, y, r * 1.5, r, 8), 'G', { w: 1, line: false }));
      k.rect(x - 50, -322, x + 50, -300, 'K', { w: LT + 1 });
    });
    k.rect(-206, -352, 206, -322, null, { w: LW - 1 });
    k.shape([[-262, -346], [-196, -450], [196, -450], [262, -346]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -188 + i * 46 + (r % 2) * 23; k.cut('G', q([x - 15, -376 - r * 22], [x, -391 - r * 22], [x + 15, -376 - r * 22], 4), 2.6); }
    k.rect(-206, -462, 206, -450, 'K', { w: LT });
    // bamboo bar pivoting at the left post
    const a = -bar * 1.4, hx = -130, hy = -120, L = 262, ex = hx + L * Math.cos(a), ey = hy + L * Math.sin(a);
    k.stroke([[hx, hy], [ex, ey]], 22, { taper: [.04, .04] });
    k.shape(ell(hx + (ex - hx) * .84, hy + (ey - hy) * .84, 12, 12, 8), 'R', { w: LT, line: true });
    k.dot('K', hx, hy, 9);
  });
}

// ───────────── festival bunting (cờ hội): a string between two points with small flags hanging, red / teal / bare paper. upto = how many flags are printed ─────────────
export function bunting27(k, x0, y0, x1, y1, n = 12, sag = 46, upto = 99, P = 0) {
  const str = q([x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + sag * 2], [x1, y1], 24);
  k.stroke(str, LT + 1, { taper: [0, 0] });
  for (let i = 0; i < n; i++) {
    if (i >= upto) break;
    const t = (i + .5) / n, u = 1 - t, px = u * u * x0 + 2 * u * t * (x0 + x1) / 2 + t * t * x1, py = u * u * y0 + 2 * u * t * ((y0 + y1) / 2 + sag * 2) + t * t * y1;
    const sw = [0, 4, -3][(P + i) % 3], f = i % 3 === 0 ? 'R' : i % 3 === 1 ? 'G' : null;
    k.shape([[px - 17, py], [px + 17, py], [px + 4 + sw, py + 50]], f, { w: LT + 1, sharp: true });
    if (!f) k.stroke([[px - 6, py + 10], [px + 6, py + 10]], LT - 1.4);
  }
}

// ───────────── a speech bubble (no lettering): ellipse + tail to (tx, ty) ─────────────
export function speech27(k, cx, cy, rx, ry, tx, ty) {
  const dx = tx - cx, dy = ty - cy, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, bx = cx + ux * ry * .8, by = cy + uy * ry * .8;
  k.shape(ell(cx, cy, rx, ry, 22), null, { w: LT + 3 });
  k.shape([[bx + nx * 22, by + ny * 22], [tx, ty], [bx - nx * 22, by - ny * 22]], null, { w: LT + 2, sharp: true });
  k.shape(ell(cx, cy, rx - 6, ry - 6, 22), null, { w: 1, line: false });
}

// ───────────── the name tag (thẻ bài): a bamboo tag with a cord hole, a red cord, carved name lines. ~ 120 x 190 at s = 1 ─────────────
export function theBai27(k, cx, cy, s = 1, rot = 0) {
  const R = pts => rot ? rotP(pts, 0, 0, rot) : pts;
  k.at(cx, cy, s, 1, () => {
    k.shape(R([[-58, -92], [58, -92], [58, 92], [-58, 92]]), 'G', { w: LW, sharp: true });
    k.cutDot('G', ...R([[0, -66]])[0], 14); k.shape(ell(...R([[0, -66]])[0], 14, 14, 10), null, { w: LT + 1 });
    k.stroke(R(q([0, -78], [-6, -108], [-34, -112], 6)), LT + 2); k.dot('R', ...R([[-34, -112]])[0], 9);
    k.stroke(R(q([0, -78], [6, -108], [30, -122], 6)), LT + 2); k.shape(R([[24, -126], [34, -126], [38, -150], [20, -150]]), 'R', { w: LT, sharp: true });
    [-20, 8, 36, 64].forEach((y, i) => k.cut('G', R([[-34, y], [34 - (i === 3 ? 18 : 0), y]]), 5));
  });
}

// ───────────── the rights ledger (sổ quyền): one tall page, red spine, ruled rows. rowY(i) = centre of row i. the rows' text is set by main.js ─────────────
export const SOQ_ROW = 66;
export const soQuyenRowY = (y0, i) => y0 + 30 + (i + .5) * SOQ_ROW;
export function soQuyen27(k, x0, y0, w = 480, rows = 3) {
  const h = 40 + rows * SOQ_ROW;
  k.rect(x0 + 10, y0 + 12, x0 + w + 10, y0 + h + 12, 'K', { w: LT });
  k.rect(x0, y0, x0 + w, y0 + h, null, { w: LW });
  k.rect(x0, y0, x0 + 30, y0 + h, 'R', { w: LW - 1 });
  for (let i = 0; i < 3; i++) k.cut('R', [[x0 + 7, y0 + 34 + i * 70], [x0 + 23, y0 + 34 + i * 70]], 3);
  for (let i = 0; i <= rows; i++) k.stroke([[x0 + 44, y0 + 30 + i * SOQ_ROW], [x0 + w - 14, y0 + 30 + i * SOQ_ROW]], LT - 1.6);
  return { h };
}

// ───────────── village / back icons ─────────────
// a user (người dùng): round blank head on shoulders (as ds25)
export function user27(k, cx, cy, r = 30) {
  k.shape(ell(cx, cy - r * .9, r * .62, r * .62, 14), null, { w: LT + 2 });
  k.shape([[cx - r, cy + r * .9], [cx - r * .86, cy + r * .1], [cx + r * .86, cy + r * .1], [cx + r, cy + r * .9]], 'G', { w: LT + 2, sharp: true });
}
// a small door (cánh cửa): arched frame, planks, handle. state: 'shut' | 'open'. cx, by = foot centre, w x h
export function door27(k, cx, by, w = 110, h = 150, { open = false, leaf = true } = {}) {
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = by - h;
  k.shape([[x0, by], [x0, y0 + 30], ...q([x0, y0 + 30], [cx, y0 - 22], [x1, y0 + 30], 10).slice(1), [x1, by]], null, { w: LW });
  if (open) { k.shape([[x0 + 14, by - 6], [x0 + 14, y0 + 40], ...q([x0 + 14, y0 + 40], [cx, y0 - 2], [x1 - 14, y0 + 40], 8).slice(1), [x1 - 14, by - 6]], 'K', { w: LT, sharp: true }); return; }
  if (leaf) {
    k.shape([[x0 + 12, by - 4], [x0 + 12, y0 + 38], ...q([x0 + 12, y0 + 38], [cx, y0 + 2], [x1 - 12, y0 + 38], 8).slice(1), [x1 - 12, by - 4]], 'G', { w: LT + 1, sharp: true });
    for (let i = 1; i < 3; i++) k.cut('G', [[x0 + 12 + i * (w - 24) / 3, y0 + 46], [x0 + 12 + i * (w - 24) / 3, by - 10]], 2.4);
    k.dot('K', x1 - 28, by - h * .45, 5);
  }
}
// a key (khoá/chìa): ring + shaft + two teeth
export function key27(k, cx, cy, s = 1, rot = 0, red = false) {
  const R = pts => rot ? rotP(pts, 0, 0, rot) : pts;
  k.at(cx, cy, s, 1, () => {
    k.shape(ell(...R([[-44, 0]])[0], 28, 28, 18), red ? 'R' : null, { w: LW });
    k.shape(ell(...R([[-44, 0]])[0], 10, 10, 10), null, { w: LT, seed: 3 });
    k.shape(R([[-16, -7], [74, -7], [74, 7], [-16, 7]]), null, { w: LT + 2, sharp: true });
    k.shape(R([[44, 7], [56, 7], [56, 30], [44, 30]]), null, { w: LT + 1, sharp: true });
    k.shape(R([[62, 7], [74, 7], [74, 24], [62, 24]]), null, { w: LT + 1, sharp: true });
  });
}
// an eye struck through (the machine cannot look at faces)
export function eyeSlash27(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([...q([-62, 0], [0, -52], [62, 0], 12), ...q([62, 0], [0, 52], [-62, 0], 12).slice(1, -1)], null, { w: LW });
    k.shape(ell(0, 0, 24, 24, 14), null, { w: LT + 1 }); k.dot('K', 0, 0, 10);
    k.stroke([[-70, 54], [70, -54]], LT + 6, { taper: [.05, .05] });
  });
}
// a padlock in ink (paper body, black shackle)
export function lock27(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.stroke(q([-18, -14], [-18, -52], [0, -52], 6).concat(q([0, -52], [18, -52], [18, -14], 6)), LT + 4);
    k.shape([[-30, -16], [30, -16], [30, 32], [-30, 32]], null, { w: LW - 1, sharp: true });
    k.dot('K', 0, 8, 5); k.stroke([[0, 10], [0, 22]], LT + 1);
  });
}
// a tick in a circle / a cross in a circle (ink); r = radius
export function tick27(k, cx, cy, r = 30) { k.shape(ell(cx, cy, r, r, 18), null, { w: LT + 2 }); k.stroke([[cx - r * .5, cy], [cx - r * .12, cy + r * .42], [cx + r * .55, cy - r * .42]], LT + 3); }
export function cross27(k, cx, cy, r = 30, fill = 'K') {
  const o = r * .62; thickPoly(k, [[cx - o, cy - o], [cx + o, cy + o]], 9, fill); thickPoly(k, [[cx + o, cy - o], [cx - o, cy + o]], 9, fill);
}
// a little ledger icon for the back (open book, ruled rows, red spine optional)
export function ledgerIcon27(k, x0, y0, x1, y1, { red = false } = {}) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0, y0, x0 + 14, y1, red ? 'R' : 'K', { w: LT, sharp: true });
  const n = 3, h = (y1 - y0 - 18) / n;
  for (let i = 0; i < n; i++) { const y = y0 + 14 + (i + .5) * h; k.stroke([[x0 + 28, y], [x1 - 14, y]], LT); }
}
// a bamboo gate bar / hedge hint: not used on the back. A machine with a counter window is machine27 (copy of ds25 machine25)
export function machine27(k, x0, y0, x1, y1, { eye = false } = {}) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0 + 10, y0 + 10, x1 - 10, y0 + 40, 'G', { w: LT, sharp: true });
  [0, 1].forEach(i => k.stroke([[x0 + 20 + i * 24, y0 + 25], [x0 + 32 + i * 24, y0 + 25]], LT - 1));
  k.dot('K', x1 - 26, y0 + 25, 6);
  k.rect(x0 + 18, y0 + 58, x1 - 18, y1 - 18, null, { w: LT + 1 });
  for (let i = 0; i < 3; i++) k.stroke([[x0 + 32, y0 + 84 + i * 30], [x1 - 32, y0 + 84 + i * 30]], LT - .6);
  k.rect(x0 - 8, y1, x1 + 8, y1 + 10, 'K', { w: LT, sharp: true });
}

// ───────────── the teaser (ds28): the clerk's table with a big forged-looking letter: handwriting-like squiggle lines (no letters), the village head's red seal, a brush and an ink stone ─────────────
export function letter27(k, cx, cy, w = 420, h = 300, rot = -.05) {
  const R = pts => rotP(pts, cx, cy, rot);
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
  k.shape(R([[x0 + 6, y0 + 8], [x1 + 6, y0 + 8], [x1 + 6, y1 + 8], [x0 + 6, y1 + 8]]), 'K', { w: 1, sharp: true });
  k.shape(R([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), null, { w: LW, sharp: true });
  k.shape(R([[x0 + 40, y0], [x0 + 70, y0], [x0 + 70, y1], [x0 + 40, y1]]), 'R', { w: LT, sharp: true });
  for (let i = 0; i < 6; i++) {
    const y = y0 + 44 + i * 36, len = [1, .82, 1, .9, .7, .5][i], pts = [];
    for (let j = 0; j <= 22; j++) { const t = j / 22; pts.push([x0 + 96 + t * (w - 170) * len, y + Math.sin(t * 17 + i) * 7]); }
    k.stroke(R(pts), LT + 1.5, { taper: [.1, .1] });
  }
}
export function seal27(k, cx, cy, r = 38, rot = -.05) {
  const R = pts => rotP(pts, cx, cy, rot);
  k.shape(R([[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]]), 'R', { w: LT + 1, sharp: true });
  k.cut('R', R([[cx - r * .5, cy - r * .5], [cx + r * .5, cy - r * .5], [cx + r * .5, cy + r * .5], [cx - r * .5, cy + r * .5]]), 4, true);
}
export function inkStone27(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-42, 0], [42, 0], [36, -26], [-36, -26]], 'K', { w: LT + 1, sharp: true });
    k.shape(ell(0, -26, 36, 10, 14), null, { w: LT + 1 }); k.shape(ell(0, -24, 20, 5, 10), 'K', { w: 1, line: false });
  });
}
