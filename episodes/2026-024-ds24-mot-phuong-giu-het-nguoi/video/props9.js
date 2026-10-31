// New props for ds09 "Một cuốn sổ, một ngọn đèn dầu" (everything drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth, small flames / their halo (<= 200 px), and the figures' own locked colours (cast.js);
// props are ink + teal + paper with a thin vermilion edge. No yellow on desks, houses, signs, beds or stalls. Coordinates: absolute on the sheet unless a function says "local".
import { PAL, FR } from './print.js';
import { lerp, clamp, mulberry, TAU } from '/core/lib.js';
import { LW, LT, ell, bumpy, q } from './kit.js';
import { thickBook, slimArrow, lampInk } from './props8.js';
import { thickPoly } from './props4.js';

const rotAbout = (a, px, py) => ([x, y]) => { const dx = x - px, dy = y - py, c = Math.cos(a), s = Math.sin(a); return [px + dx * c - dy * s, py + dx * s + dy * c]; };

// ───────────────────────── the lamp, tipping over (local frame like lampInk: (cx, by) = centre of the foot on the desk top) ─────────────────────────
// ang: 0 = upright, up to ~75 deg = lying. dir +1 tips to the right, -1 to the left. The only yellow: the small flame (no halo once it tips).
export function lampTipped(k, cx, by, s, ang, P = 0, dir = 1) {
  const f = [0, 6, -5][P % 3], a = ang * Math.PI / 180, R = rotAbout(a, 34, 0), M = pts => pts.map(R);
  k.at(cx, by, s, dir, () => {
    k.shape(M([[-34, -22], [34, -22], [34, 0], [-34, 0]]), 'K', { w: LT, sharp: true });
    k.shape(M([[-26, -22], [26, -22], [34, -90], [-34, -90]]), null, { w: LT + 2, sharp: true });
    k.stroke(M([[-26, -58], [26, -58]]), LT);
    k.shape(M([[-8, -118], [8, -118], [8, -90], [-8, -90]]), 'K', { w: LT, sharp: true });
    k.shape(M([[-46, -118], [46, -118], [30, -176], [-30, -176]]), null, { w: LT + 2, sharp: true });
    k.shape(M([[-10, -120], [0, -170 + f], [10, -120]]), 'Y', { w: LT, sharp: true });
  });
}
// oil spreading over the desk top (ink outline only, no yellow). It lies between xl and xr on the desk top y; step 2/3 add drips over the edge.
export function oilSpill(k, xl, xr, y, step = 1) {
  const m = (xl + xr) / 2;
  k.shape([[xl, y], [xl + 8, y - 6], [lerp(xl, xr, .35), y - 11], [lerp(xl, xr, .7), y - 8], [xr - 6, y - 5], [xr, y]], null, { w: LT, sharp: true });
  k.stroke([[xl + 14, y - 4], [m + 10, y - 5]], LT - 2);
  if (step >= 2) k.shape(ell(xl - 4, y + 16, 5, 8, 8), null, { w: LT - 1 });
  if (step >= 3) k.shape(ell(m, y + 14, 5, 8, 8), null, { w: LT - 1 });
}
// fire licking the page edge: red tongues with a small yellow core, <= 150 x 170 px. (x, y) = bottom centre of the fire.
export function fireOnBook(k, x, y, s, P = 0) {
  const a = [[-30, 0], [-38, -50], [-14, -30], [-6, -100], [10, -46], [24, -86], [42, -34], [46, 0]],
        b = [[-34, 0], [-22, -76], [-8, -34], [6, -92], [14, -44], [34, -70], [40, 0]],
        c = [[-26, 0], [-40, -34], [-10, -44], [-18, -92], [8, -40], [22, -110], [30, -50], [44, 0]];
  const body = [a, b, c][P % 3], core = [[-10, 0], [-6, -34 - P % 3 * 6], [0, -56 + P % 3 * 4], [8, -30], [12, 0]];
  k.at(x, y, s, 1, () => {
    k.shape(body, 'R', { w: LT + 1, sharp: true });
    k.shape(core, 'Y', { w: LT, sharp: true });
  });
  [[-26, -120 - (P % 3) * 8], [28, -104 + (P % 3) * 6], [6, -148 - (P % 3) * 4]].forEach(([dx, dy], i) => { if (i < 2 || P % 3 === 1) k.dot('Y', x + dx * s, y + dy * s, 3.4); });
}
// the thick ledger with its paper edge burnt black: char 0..3 = how far the burn has spread (sharp black polygon, STYLE section 9), plus a few ink smoke curls
export function burntBook(k, cx, cy, s, ch = 1, P = 0) {
  thickBook(k, cx, cy, s);
  if (ch <= 0) return;
  const polys = [
    [[135, -66], [112, -46], [124, -26], [102, -6], [120, 18], [98, 42], [135, 62]],
    [[135, -102], [74, -102], [96, -80], [84, -58], [108, -38], [88, -14], [112, 12], [90, 40], [114, 66], [96, 102], [135, 102]],
    [[135, -102], [40, -102], [62, -80], [50, -60], [80, -40], [60, -12], [86, 10], [62, 38], [92, 64], [66, 90], [86, 102], [135, 102]],
  ];
  k.at(cx, cy, s, 1, () => k.shape(polys[Math.min(2, ch - 1)], 'K', { w: LT, sharp: true }));
  const sw = [0, 7, -6][P % 3];
  k.stroke(q([cx + 90 * s, cy - 110 * s], [cx + (84 + sw) * s, cy - 150 * s], [cx + 96 * s, cy - 188 * s], 6), LT, { taper: [.1, .7] });
  k.stroke(q([cx + 110 * s, cy - 104 * s], [cx + (118 - sw) * s, cy - 146 * s], [cx + 104 * s, cy - 176 * s], 6), LT - 1, { taper: [.1, .7] });
}
// thin folded ledger (sổ mỏng): same teal cover and red spine as thickBook, about a quarter as thick
export function thinBook(k, cx, cy, s = 1, w = 230, h = 120) {
  k.at(cx, cy, s, 1, () => {
    const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
    k.rect(x0 + 5, y0 + 6, x1 + 5, y1 + 6, 'K', { w: LT });
    k.rect(x0, y0, x1, y1, 'G', { w: LW });
    k.stroke([[x0 + 40, y0 + 18], [x1 - 18, y0 + 18], [x1 - 18, y1 - 18], [x0 + 40, y1 - 18], [x0 + 40, y0 + 18]], LT + 1, { taper: [0, 0] });
    for (let i = 0; i < 2; i++) k.stroke([[x1 + 3, y0 + 18 + i * 7], [x1 + 10, y0 + 19 + i * 7]], LT - 1);
    k.rect(x0, y0, x0 + 30, y1, 'R', { w: LW - 1 });
    for (let i = 0; i < 2; i++) k.cut('R', [[x0 + 6, y0 + 26 + i * 36], [x0 + 24, y0 + 26 + i * 36]], 3);
  });
}

// ───────────────────────── the hanging sign (biển gỗ treo): a paper board with ink edge and a thin vermilion rule; the words are set by main.js ─────────────────────────
// topY = where the two cords start (the panel's top edge); y0 = top of the board.
export function signBoard(k, cx, y0, w = 400, h = 96, topY = null) {
  const x0 = cx - w / 2, x1 = cx + w / 2;
  if (topY !== null && y0 > topY + 4) { k.stroke([[x0 + 40, topY], [x0 + 40, y0 + 4]], LT); k.stroke([[x1 - 40, topY], [x1 - 40, y0 + 4]], LT); }
  k.rect(x0, y0, x1, y0 + h, null, { w: LW });
  k.rect(x0 + 8, y0 + 8, x1 - 8, y0 + h - 8, null, { w: LT - 1.4 });
  k.rect(x0 + 14, y0 + 13, x1 - 14, y0 + 18, 'R', { w: LT - 2 });
  k.rect(x0 + 14, y0 + h - 18, x1 - 14, y0 + h - 13, 'R', { w: LT - 2 });
  [x0 + 40, x1 - 40].forEach(x => k.dot('K', x, y0 + 4, 5));
}

// ───────────────────────── desk (án thư) and the clerk's house (nhà thủ bạ), no yellow ─────────────────────────
export function anThu(k, x0, x1, top, ground = 1210) {
  k.rect(x0 - 14, top, x1 + 14, top + 22, null, { w: LW });
  k.rect(x0 + 14, top + 22, x1 - 14, top + 60, null, { w: LT + 1 });
  k.stroke([[x0 + 14, top + 41], [x1 - 14, top + 41]], LT - 1.6);
  [x0 + 24, x1 - 48].forEach(x => k.rect(x, top + 60, x + 24, ground, 'K', { w: LT }));
}
// open front house: teal tiled roof (sharp), a ridge, two ink posts, a beam. (x0..x1) wide, roof between roofY0 and roofY1.
export function nhaThuBa(k, x0, x1, roofY0, roofY1, ground = 1210) {
  const inset = (x1 - x0) * .09;
  k.shape([[x0 - 10, roofY1], [x0 + inset, roofY0], [x1 - inset, roofY0], [x1 + 10, roofY1]], 'G', { w: LW, sharp: true });
  const rows = Math.max(2, Math.floor((roofY1 - roofY0) / 22));
  for (let r = 0; r < rows; r++) for (let i = 0; i < 18; i++) {
    const t = (r + .5) / rows, xa = lerp(x0 + inset, x0 - 10, t), xb = lerp(x1 - inset, x1 + 10, t), x = lerp(xa + 20, xb - 20, i / 17) + (r % 2) * 14, y = lerp(roofY0 + 10, roofY1 - 8, t);
    if (x > xb - 18) continue;
    k.cut('G', q([x - 11, y + 5], [x, y - 7], [x + 11, y + 5], 4), 2.4);
  }
  k.rect(x0 - 16, roofY0 - 12, x1 + 16, roofY0, 'K', { w: LT });
  k.rect(x0 - 12, roofY1, x1 + 12, roofY1 + 12, 'K', { w: LT });
  [x0 + 6, x1 - 34].forEach(x => k.rect(x, roofY1 + 12, x + 28, ground, 'K', { w: LT + 2 }));
}
// far roofs: small ink houses in a row (no fill), a hint of the whole village
export function farRoofs(k, x0, x1, y, n = 9) {
  for (let i = 0; i < n; i++) {
    const cx = lerp(x0, x1, i / (n - 1)), w = 54 + (i % 3) * 8, h = 30 + (i % 2) * 6;
    k.shape([[cx - w, y + h], [cx - w * .55, y], [cx + w * .55, y], [cx + w, y + h]], null, { w: LT + 1, sharp: true });
    k.stroke([[cx - w * .5, y + h * .55], [cx + w * .5, y + h * .55]], LT - 1.6);
  }
}

// ───────────────────────── sickbed: ông Lành lying (kính tròn, râu dê, nhắm mắt, chăn hoa thoi teal), the bed (chõng) in ink only ─────────────────────────
export function chongInk(k, x0, y0, x1, y1) {
  k.rect(x0, y0, x1, y0 + 34, null, { w: LW });
  for (let x = x0 + 20; x < x1 - 8; x += 22) k.stroke([[x, y0 + 5], [x, y0 + 29]], LT - 1.6);
  [x0 + 18, x1 - 46].forEach(x => k.rect(x, y0 + 34, x + 28, y1, 'K', { w: LT + 2 }));
  k.rect(x0 + 46, y0 + 90, x1 - 46, y0 + 106, null, { w: LT + 1 });
}
function closedEyes(k, hx, hy) {
  const sh = 6.7;
  [-1, 1].forEach(sd => k.stroke(q([hx + sd * 16.8 + sh - 8, hy - 3], [hx + sd * 16.8 + sh, hy + 5], [hx + sd * 16.8 + sh + 8, hy - 3], 4), LT + 1.5, { taper: [.2, .2] }));
  k.stroke(q([hx + sh * 1.2, hy + 1], [hx + sh * 1.2 + 5.6, hy + 15], [hx + sh * 1.2 - 1.7, hy + 17], 4), LT);
  k.stroke([[hx + sh * .9 - 8, hy + 29], [hx + sh * .9 + 8, hy + 29]], LT, { taper: [.2, .2] });
  [-1, 1].forEach(sd => k.dot('R', hx + sd * 30.8 + sh * .5, hy + 16, 7.3));
}
// (cx, by) = centre of the bed top; spans about 480 x 160 local units at s = 1. sweat 0..2 = a drop of sweat at the temple.
export function ongLanhLie(k, cx, by, s, { sweat = 0, bed = true } = {}) {
  const hx = -150, hy = -88, r = 54;
  k.at(cx, by, s, 1, () => {
    if (bed) chongInk(k, -262, 0, 270, 110);
    k.shape(ell(-150, -18, 80, 25, 14), null, { w: LT + 2 });
    k.face(hx, hy, r, 1, { brow: 1, blank: true }); closedEyes(k, hx, hy);
    // round glasses drawn over the shut eyes, goatee below the chin, turban (the same marks as the standing Lành)
    [-1, 1].forEach(sd => k.stroke(ell(hx + sd * 17 + 6.7, hy + 2, 12, 12, 12), LT - .6, { closed: true, taper: [0, 0] }));
    k.stroke([[hx + 6.7 - 5, hy + 2], [hx + 6.7 + 5, hy + 2]], LT - 1);
    k.shape([[hx - 22, hy + 50], [hx + 22, hy + 50], [hx + 14, hy + 80], [hx, hy + 92], [hx - 14, hy + 80]], null, { w: LW - 3 });
    k.shape([[hx - 56, hy - 28], [hx - 62, hy - 56], [hx - 24, hy - 86], [hx + 40, hy - 88], [hx + 68, hy - 52], [hx + 58, hy - 24], [hx + 30, hy - 36], [hx - 20, hy - 38]], 'K', { w: LW - 3 });
    k.cut('K', q([hx - 44, hy - 58], [hx, hy - 76], [hx + 56, hy - 54], 8), 2.6);
    if (sweat) { const dy = [0, 8, 16][(sweat - 1) % 3]; k.shape([[hx + 78, hy - 12 + dy], [hx + 86, hy + 4 + dy], [hx + 78, hy + 18 + dy], [hx + 70, hy + 4 + dy]], null, { w: LT, sharp: true }); }
    k.shape([[-100, -56], [-60, -78], [0, -86], [70, -84], [130, -76], [190, -82], [232, -60], [240, -20], [240, 0], [-100, 0]], 'G', { w: LW - 1 });
    for (let rr = 0; rr < 2; rr++) for (let i = 0; i < 6; i++) { const x = -40 + i * 44 + (rr % 2) * 22, y = -58 + rr * 28; if (x > 214) continue; k.cut('G', [[x, y - 12], [x + 16, y], [x, y + 12], [x - 16, y]], 2.8, true); }
    k.limb([[-74, -70], [-44, -66], [-10, -74]], [30, 26, 22], null); k.hand(0, -74, 13);
  });
}

// ───────────────────────── three kinds of roof for the three books (Tờ R) ─────────────────────────
function tiles(k, cx, y0, y1, wTop, wBot, fill = 'G', rows = null) {
  const n = rows || Math.max(2, Math.floor((y1 - y0) / 22));
  for (let r = 0; r < n; r++) {
    const t = (r + .5) / n, w = lerp(wTop, wBot, t), y = lerp(y0 + 12, y1 - 8, t), cnt = Math.max(3, Math.floor(w / 26));
    for (let i = 0; i < cnt; i++) { const x = cx - w / 2 + 18 + (w - 36) * (i + (r % 2) * .5) / cnt; if (x > cx + w / 2 - 14) continue; k.cut(fill, q([x - 10, y + 5], [x, y - 7], [x + 10, y + 5], 4), 2.4); }
  }
}
// plain house (nhà ông Lành / nhà cụ Bá): small teal tiled roof on two ink posts, a ledge for the book. y0..y1 = roof, posts down to ledgeY.
export function roofHouse(k, cx, y0, y1, w, ledgeY, { tree = false } = {}) {
  const hw = w / 2;
  if (tree) {   // a tree in ink behind the house of the village head: bumpy outline, a few leaf strokes
    k.shape(bumpy(cx + hw - 30, y0 - 6, 70, 52, 5, .3, 7), null, { w: LT + 1 });
    for (let i = 0; i < 4; i++) k.stroke(q([cx + hw - 70 + i * 24, y0 + 6], [cx + hw - 62 + i * 24, y0 - 8], [cx + hw - 52 + i * 24, y0 + 4], 4), LT - 1.4);
  }
  [-hw + 26, hw - 52].forEach(dx => k.rect(cx + dx, y1, cx + dx + 26, ledgeY + 26, 'K', { w: LT + 1 }));
  k.shape([[cx - hw, y1], [cx - hw * .6, y0], [cx + hw * .6, y0], [cx + hw, y1]], 'G', { w: LW, sharp: true });
  tiles(k, cx, y0, y1, hw * 1.2, hw * 1.9);
  k.rect(cx - hw * .6 - 8, y0 - 10, cx + hw * .6 + 8, y0, 'K', { w: LT });
  k.rect(cx - hw - 6, y1, cx + hw + 6, y1 + 10, 'K', { w: LT });
  k.rect(cx - hw + 6, ledgeY, cx + hw - 6, ledgeY + 26, null, { w: LW - 1 });
}
// the communal house (đình): a big curved teal roof (corners lifted), two posts, a ledge
export function roofDinh(k, cx, y0, y1, w, ledgeY) {
  const hw = w / 2, low = q([cx - hw - 10, y1 - 16], [cx, y1 + 22], [cx + hw + 10, y1 - 16], 16);
  [-hw + 34, hw - 62].forEach(dx => k.rect(cx + dx, y1, cx + dx + 28, ledgeY + 26, 'K', { w: LT + 1 }));
  k.shape([[cx - hw * .5, y0], [cx + hw * .5, y0], [cx + hw + 10, y1 - 16], ...low.slice().reverse().slice(1, -1), [cx - hw - 10, y1 - 16]], 'G', { w: LW, sharp: true });
  tiles(k, cx, y0, y1 + 4, hw * 1.0, hw * 1.9);
  k.rect(cx - hw * .5 - 10, y0 - 12, cx + hw * .5 + 10, y0, 'K', { w: LT });
  k.shape([[cx - hw * .5, y0 - 12], [cx - hw * .5 - 10, y0 - 34], [cx - hw * .5 + 16, y0 - 12]], 'K', { w: LT - 1, sharp: true });
  k.shape([[cx + hw * .5, y0 - 12], [cx + hw * .5 + 10, y0 - 34], [cx + hw * .5 - 16, y0 - 12]], 'K', { w: LT - 1, sharp: true });
  k.rect(cx - hw + 6, ledgeY, cx + hw - 6, ledgeY + 26, null, { w: LW - 1 });
}
// a book standing on its ledge under a roof (thickBook scaled down): (cx, ledgeY) = the top of the ledge
export function bookAlcove(k, cx, ledgeY, s = .5) { thickBook(k, cx, ledgeY - 14 * s - 102 * s, s); }
// a loose page (pageLeaf): a tilted rectangle with a few horizontal strokes, no lettering
export function pageLeaf(k, cx, cy, rot = -.2, s = 1) {
  const c = Math.cos(rot), sn = Math.sin(rot), P = ([a, b]) => [cx + (a * c - b * sn) * s, cy + (a * sn + b * c) * s];
  k.shape([[-22, -28], [22, -28], [22, 28], [-22, 28]].map(P), null, { w: LT + .5 * s, sharp: true });
  for (let i = 0; i < 3; i++) k.stroke([[-14, -14 + i * 14], [14, -14 + i * 14]].map(P), LT - 1.8);
}
// moon: an ink crescent (paper fill, no yellow): the left arc of a circle and a shallower arc back
export function moon(k, cx, cy, r) {
  const outer = [], n = 14, phi = 1.75;
  for (let i = 0; i <= n; i++) { const a = Math.PI - phi + (2 * phi) * i / n; outer.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  const p1 = outer[0], p2 = outer[n];
  k.shape([...outer, ...q(p2, [cx - r * .45, cy], p1, 10).slice(1, -1)], null, { w: LT + 1 });
}
// a ring of sun with rays; filled = a dot in the middle ("ngày" has passed)
export function sunMark(k, cx, cy, r, filled = false) {
  k.shape(ell(cx, cy, r, r, 18), null, { w: LT + 1 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; k.stroke([[cx + Math.cos(a) * (r + 7), cy + Math.sin(a) * (r + 7)], [cx + Math.cos(a) * (r + 17), cy + Math.sin(a) * (r + 17)]], LT - .6, { taper: [0, .5] }); }
  if (filled) k.dot('K', cx, cy, r * .5);
}
// a tiny head for the thought bubble (ink circle, two dots)
export function headDot(k, x, y, r = 17) {
  k.shape(ell(x, y, r, r * 1.05, 10), null, { w: LT });
  k.dot('K', x - r * .35, y - r * .1, 2.2); k.dot('K', x + r * .35, y - r * .1, 2.2);
  k.stroke(q([x - r * .3, y + r * .4], [x, y + r * .6], [x + r * .3, y + r * .4], 4), LT - 2);
}
// small roof for the teaser: 'dinh' (curved) or 'nha' (plain), ink + teal
export function miniRoof(k, cx, y0, w, kind = 'nha') {
  const hw = w / 2, h = w * .36;
  if (kind === 'dinh') {
    const low = q([cx - hw - 6, y0 + h - 10], [cx, y0 + h + 14], [cx + hw + 6, y0 + h - 10], 12);
    k.shape([[cx - hw * .5, y0], [cx + hw * .5, y0], [cx + hw + 6, y0 + h - 10], ...low.slice().reverse().slice(1, -1), [cx - hw - 6, y0 + h - 10]], 'G', { w: LW - 1, sharp: true });
    k.rect(cx - hw * .5 - 6, y0 - 8, cx + hw * .5 + 6, y0, 'K', { w: LT - 1 });
  } else {
    k.shape([[cx - hw, y0 + h], [cx - hw * .6, y0], [cx + hw * .6, y0], [cx + hw, y0 + h]], 'G', { w: LW - 1, sharp: true });
    k.rect(cx - hw * .6 - 6, y0 - 8, cx + hw * .6 + 6, y0, 'K', { w: LT - 1 });
  }
}

// ───────────────────────── the back of the sheet: ink only, no colour except teal fills and ONE red accent ─────────────────────────
// a book in ink only (no teal cover, no red spine): the village book as a diagram icon. local frame like thickBook: centre (cx, cy), 270 x 205 at s = 1.
export function bookInk(k, cx, cy, s = 1, w = 270, h = 205) {
  k.at(cx, cy, s, 1, () => {
    const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
    k.rect(x0 + 8, y0 + 12, x1 + 8, y1 + 12, null, { w: LT });
    k.rect(x0, y0, x1, y1, null, { w: LW });
    k.rect(x0, y0, x0 + 34, y1, 'K', { w: LW - 1 });
    for (let i = 0; i < 4; i++) k.cut('K', [[x0 + 6, y0 + 36 + i * 44], [x0 + 28, y0 + 36 + i * 44]], 3);
    k.stroke([[x0 + 56, y0 + 28], [x1 - 22, y0 + 28], [x1 - 22, y1 - 28], [x0 + 56, y1 - 28], [x0 + 56, y0 + 28]], LT + 1, { taper: [0, 0] });
    for (let i = 0; i < 3; i++) k.stroke([[x0 + 80, y0 + 66 + i * 38], [x1 - 48, y0 + 66 + i * 38]], LT - .6);
  });
}
// "the lines already written" inside a box: n of 7 slots (picture, no digits); slot i sits at y1 - 20 - (6 - i) * 15
export const LEDGER_SLOTS = 7;
export const slotY = (y1, i) => y1 - 20 - (LEDGER_SLOTS - 1 - i) * 15;
const LL = [1, .78, 1, .88, .7, 1, .82];
export function ledgerLines(k, x0, x1, y1, n) {
  for (let i = 0; i < Math.min(n, LEDGER_SLOTS); i++) k.stroke([[x0 + 22, slotY(y1, i)], [x0 + 22 + (x1 - x0 - 44) * LL[i], slotY(y1, i)]], LT - 1.4);
}
// a machine with the village book on its face: box + the book icon (bookInk, scaled to the box) + the lines already written + a base. state 'normal' | 'lit' (teal) | 'ghost' (dashed outline only)
export function dbBox(k, x0, y0, x1, y1, { state = 'normal', n = 3, icon = true } = {}) {
  const w = x1 - x0, cx = (x0 + x1) / 2, top = y0 + 10, bot = slotY(y1, 0) - 14;
  if (state === 'ghost') {
    for (let x = x0; x < x1 - 6; x += 30) { k.stroke([[x, y0], [Math.min(x + 18, x1), y0]], LT); k.stroke([[x, y1], [Math.min(x + 18, x1), y1]], LT); }
    for (let y = y0; y < y1 - 6; y += 30) { k.stroke([[x0, y], [x0, Math.min(y + 18, y1)]], LT); k.stroke([[x1, y], [x1, Math.min(y + 18, y1)]], LT); }
    return;
  }
  k.rect(x0, y0, x1, y1, state === 'lit' ? 'G' : null, { w: LW });
  k.stroke([[x0, y1], [x0, y0], [x1, y0]], LW - .5, { taper: [0, 0] });     // the engine leaves the closing edge of a ruled box open: close the left and top edges by hand
  k.dot('K', x1 - 26, y0 + 24, 7);
  if (icon) { const sc = Math.min(w * .44 / 270, (bot - top) / 205 * .86); bookInk(k, cx, (top + bot) / 2 + 4, sc); }
  ledgerLines(k, x0, x1, y1, n);
  k.rect(x0 - 10, y1, x1 + 10, y1 + 10, 'K', { w: LT });
}
// a stack of ink coins (round, with the square hole), n = 1..3, no figures. (cx, by) = bottom centre
export function coinStack(k, cx, by, n) {
  const spots = [[-40, -34], [40, -34], [0, -92]];
  for (let i = 0; i < Math.min(3, n); i++) {
    const [dx, dy] = spots[i], x = cx + dx, y = by + dy;
    k.shape(ell(x, y, 36, 36, 16), null, { w: LT + 2 });
    k.shape(ell(x, y, 27, 27, 14), null, { w: LT - 1.2 });
    k.rect(x - 9, y - 9, x + 9, y + 9, 'K', { w: LT - 1 });
  }
}
export function plusMark(k, cx, cy, r = 24) { k.stroke([[cx - r, cy], [cx + r, cy]], LT + 4); k.stroke([[cx, cy - r], [cx, cy + r]], LT + 4); }
// red dashes on the perimeter of a rectangle (the red accent), e.g. a frame round a group
export function redLine(k, a, b, w = 8) { thickPoly(k, [a, b], w, 'R'); }
export function dashedBracket(k, x0, y0, x1, y1, w = 7, dash = 34, gap = 18, upto = 1) {
  const per = [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]], tot = per.reduce((a, [p, q2, r, s]) => a + Math.hypot(r - p, s - q2), 0);
  let run = 0;
  per.forEach(([a, b, c, d]) => {
    const m = Math.hypot(c - a, d - b), ux = (c - a) / m, uy = (d - b) / m;
    for (let s = 0; s < m - 4; s += dash + gap) {
      if ((run + s) / tot > upto) continue;
      const e = Math.min(m, s + dash); redLine(k, [a + ux * s, b + uy * s], [a + ux * e, b + uy * e], w);
    }
    run += m;
  });
}
// a hollow dashed arrow (nothing completes it): ink dashes and an outlined head, no fill
export function dashedGhostArrow(k, x0, y0, x1, y1, w = 6) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 34, hw = 16;
  for (let s = 0; s < m - hl - 6; s += 30) { const e = Math.min(m - hl, s + 18); k.stroke([[x0 + ux * s, y0 + uy * s], [x0 + ux * e, y0 + uy * e]], w); }
  k.shape([[x1, y1], [x1 - ux * hl + nx * hw, y1 - uy * hl + ny * hw], [x1 - ux * hl - nx * hw, y1 - uy * hl - ny * hw]], null, { w: LT - .5, sharp: true });
}
// a dashed ink line (arrows switched off)
export function dashedInk(k, x0, y0, x1, y1, w = 6, dash = 22, gap = 16) {
  const m = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / m, uy = (y1 - y0) / m;
  for (let s = 0; s < m - 4; s += dash + gap) { const e = Math.min(m, s + dash); k.stroke([[x0 + ux * s, y0 + uy * s], [x0 + ux * e, y0 + uy * e]], w); }
}
export function ground9(k, top = 1190, seed = 2026) {   // like ground5 but with a chosen top edge (the narrow strip of yellow earth)
  const R = mulberry(seed), bot = top + 100 > 1290 ? top + 60 : top + 100;
  const gtop = q([FR.x0 - 6, top], [540, top - 14], [FR.x1 + 6, top], 20), gbot = q([FR.x1 + 6, bot], [540, bot + 10], [FR.x0 - 6, bot], 20);
  k.shape([...gtop, ...gbot], 'Y', { line: false, sharp: true });
  k.stroke(gtop, LW - 1, { taper: [0, 0] });
  for (let i = 0; i < 40; i++) { const x = FR.x0 + 30 + R() * 900, y = bot + 24 + R() * 180; k.stroke([[x, y], [x + 18 + R() * 28, y + (R() - .5) * 4]], LT - 1.2, { taper: [.2, .2] }); }
  for (let i = 0; i < 10; i++) { const x = FR.x0 + 50 + R() * 880, y = bot + 40 + R() * 170; for (let j = -1; j <= 1; j++) k.stroke(q([x, y], [x + j * 9, y - 12], [x + j * 16, y - 30 - Math.abs(j) * -6], 4), LT, { taper: [0, .6] }); }
  for (let i = 0; i < 20; i++) { const x = FR.x0 + 20 + R() * 940, y = top + 14 + (bot - top - 24) * R(); k.cut('Y', [[x, y], [x + 16 + R() * 22, y + (R() - .5) * 3]], 3); }
}
