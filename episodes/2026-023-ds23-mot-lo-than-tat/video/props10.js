// New props for ds10 "Hai cuốn sổ, hai con số" (everything drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth and small flames (<= 200 px halo); props are ink + teal + paper
// with a thin vermilion edge. No yellow on boards, sổ-giá, shelves, signs or water. Water is ink waves on paper (no teal fill).
import { PAL } from './print.js';
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q, bumpy } from './kit.js';
import { CAST } from './cast.js';
import { thickPoly } from './props4.js';
import { ledgerLines } from './props9.js';

// a stamped receipt (biên nhận): white sheet, a few ruled lines (no lettering), a small square vermilion seal (<= 70 px) when stamp > 0
export function receipt(k, cx, cy, s = 1, stamp = 1, tilt = -.08) {
  k.at(cx, cy, s, 1, () => {
    const c = Math.cos(tilt), sn = Math.sin(tilt), R = ([x, y]) => [x * c - y * sn, x * sn + y * c];
    k.shape([[-65, -82], [65, -82], [65, 82], [-65, 82]].map(R), null, { w: LT + 2, sharp: true });
    for (let i = 0; i < 4; i++) k.stroke([[-44, -52 + i * 22], [i === 3 ? 4 : 44, -52 + i * 22]].map(R), LT - 1.6);
    if (stamp > 0) {
      const a = stamp >= 1 ? 54 : 54 * (1.35 - .35 * stamp);
      k.shape([[10 - a / 2 + 22, 44 - a / 2 + 4], [10 + a / 2 + 22, 44 - a / 2 + 4], [10 + a / 2 + 22, 44 + a / 2 + 4], [10 - a / 2 + 22, 44 + a / 2 + 4]].map(R), 'R', { w: LT, sharp: true });
      k.cut('R', [[22 - 14, 44 - 10 + 4], [22 + 18, 44 - 10 + 4], [22 + 18, 44 + 18 + 4], [22 - 14, 44 + 18 + 4]].map(R), 3, true);
    }
  });
}

// the ledger on its wooden easel in front of the đình: board with a red spine at the RIGHT edge, a few tally strokes and one ruled row for the words "còn nợ"
// returns the centre of that row (main.js prints the words there)
export function bookBoard(k, x0, y0, x1, y1, ground) {
  [x0 + 36, x1 - 70].forEach(x => k.rect(x, y1, x + 22, ground, 'K', { w: LT }));
  k.stroke([[x0 + 36, y1 + 60], [x1 - 48, y1 + 60]], LT);
  k.rect(x0 - 10, y0 - 10, x1 + 4, y1 + 12, null, { w: LW });
  k.rect(x0, y0, x1 - 30, y1, null, { w: LT + 1 });
  k.rect(x1 - 30, y0 - 10, x1 + 4, y1 + 12, 'R', { w: LW - 1 });
  for (let i = 0; i < 4; i++) k.cut('R', [[x1 - 22, y0 + 20 + i * 62], [x1 - 6, y0 + 20 + i * 62]], 3);
  for (let i = 0; i < 4; i++) k.stroke([[x0 + 30 + i * 18, y0 + 34], [x0 + 32 + i * 18, y0 + 78]], LT + 2, { taper: [.1, .1] });
  k.stroke([[x0 + 30, y0 + 108], [x1 - 56, y0 + 108]], LT - 1);
  const oy = y0 + (y1 - y0) * .62;
  k.stroke([[x0 + 22, oy + 40], [x1 - 50, oy + 40]], LT - 1); k.stroke([[x0 + 22, oy - 40], [x1 - 50, oy - 40]], LT - 1);
  return { x: (x0 + x1 - 30) / 2, y: oy };
}

// hourglass in ink (no numbers, no letters), v2: wooden frame (two plates, two posts), two glass bulbs with a neck, sand as a solid ink mass.
// sand 0..3 = how much is still in the top; a stream when it is running. Coordinates are scaled by hand (not k.at) so the lines keep their full weight at small sizes.
const BULB = y => (y < -44 ? 30 : 4 + 26 * Math.pow(Math.min(1, (-4 - y) / 40), 1.5));      // half-width of the top bulb at height y (-60 .. -4)
export function hourglass(k, cx, cy, s, sand = 3) {
  const P = ([x, y]) => [cx + x * s, cy + y * s], PP = a => a.map(P), L = clamp(sand / 3);
  const top = [], bot = [];
  for (let i = 0; i <= 10; i++) { const y = -60 + i * 5.6; top.push([BULB(y), y]); }
  const outline = (sg) => [...top.map(([hw, y]) => [-hw * sg.x, y * sg.y]), ...top.slice().reverse().map(([hw, y]) => [hw * sg.x, y * sg.y])];
  k.shape(PP(outline({ x: 1, y: 1 })), null, { w: LT + 2, sharp: true });
  k.shape(PP(outline({ x: 1, y: -1 })), null, { w: LT + 2, sharp: true });
  if (L > 0) {          // the sand left in the top bulb
    const yl = -4 - L * 54, pts = [];
    for (let y = yl; y <= -5; y += 5) pts.push([-BULB(y) + 3, y]);
    for (let y = -5; y >= yl; y -= 5) pts.push([BULB(y) - 3, y]);
    k.shape(PP(pts), 'K', { w: 1, sharp: true, line: false });
  }
  const h = (1 - L) * 44;   // the heap in the bottom bulb
  if (h > 3) k.shape(PP([[-27 + (44 - h) * .3, 57], [27 - (44 - h) * .3, 57], [0, 57 - h]]), 'K', { w: 1, sharp: true, line: false });
  if (L > 0 && L < 1) k.stroke(PP([[0, -4], [0, 57 - h]]), LT);
  [[-46, -76, 46, -62], [-46, 62, 46, 76]].forEach(([a, b, c, d]) => { const [x0, y0] = P([a, b]), [x1, y1] = P([c, d]); k.rect(x0, y0, x1, y1, 'K', { w: LT, sharp: true }); });
  [-40, 40].forEach(x => { const [x0, y0] = P([x - 5, -62]), [x1, y1] = P([x + 5, 62]); k.rect(x0, y0, x1, y1, 'K', { w: LT - 1, sharp: true }); });
}
// the small "tick" version: the same hourglass with one grain in the neck at three phases (ph 0, 1, 2)
export function hourglassTick(k, cx, cy, s, ph = 0) {
  hourglass(k, cx, cy, s, 2);
  k.dot('K', cx, cy + [-14, 14, 40][ph % 3] * s, 6);
}

// the brush (bút lông), v2: a bamboo handle with two nodes and a round butt, a teal ferrule, a swelling black hair that ends in a point (not an arrow).
// ang in radians (0 = horizontal, tip to the right); coordinates scaled by hand so the lines keep their weight.
export function penIcon(k, cx, cy, s = 1, ang = -.6) {
  const c = Math.cos(ang), sn = Math.sin(ang), P = ([x, y]) => [cx + (x * c - y * sn) * s, cy + (x * sn + y * c) * s], PP = a => a.map(P);
  const handle = [[-92, -4], [-98, 0], [-92, 4], ...q([-92, 8], [-30, 10], [24, 8], 6), ...q([24, -8], [-30, -10], [-92, -8], 6)];
  k.shape(PP(handle), null, { w: LT + 2, sharp: true });
  [-58, -22].forEach(x => k.stroke(PP([[x, -9], [x, 9]]), LT));
  k.shape(PP([[24, -11], [50, -11], [50, 11], [24, 11]]), 'G', { w: LT + 1, sharp: true });
  k.stroke(PP([[34, -11], [34, 11]]), LT - 1);
  k.shape(PP([[50, -12], ...q([50, -12], [74, -20], [92, -4], 6).slice(1), [112, 0], ...q([92, 4], [74, 20], [50, 12], 6)]), 'K', { w: LT + 1, sharp: true });
  k.cut('K', PP([[58, -6], [78, -8]]), 2.4);
}
// an eye (con mắt): almond outline, iris, pupil — the sign for "look only"
export function eyeIcon(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([...q([-62, 0], [0, -52], [62, 0], 12), ...q([62, 0], [0, 52], [-62, 0], 12).slice(1, -1)], null, { w: LW });
    k.shape(ell(0, 0, 24, 24, 14), null, { w: LT + 1 });
    k.dot('K', 0, 0, 10);
  });
}

// a heap of loose pages seen from the side (v2): h = total height in px; slabs of 22 px, a little out of line, thick outline, ruled lines and a teal edge on every other page
export function pageHeap(k, cx, yBot, h, w = 130) {
  const n = Math.max(1, Math.round(h / 22));
  for (let i = 0; i < n; i++) {
    const off = ((i * 37) % 5 - 2) * 5, y = yBot - (i + 1) * 22, x0 = cx - w / 2 + off, x1 = cx + w / 2 + off;
    k.rect(x0, y, x1, y + 22, null, { w: LT + 2 });
    if (i % 2 === 0) k.rect(x0, y, x0 + 12, y + 22, 'G', { w: LT + 1 });
    k.stroke([[x0 + 22, y + 11], [x1 - 22 - (i % 3) * 10, y + 11]], LT - .6);
  }
}

// a row of villagers waiting (danNonLa), n people from x0 going right (dir -1 = they face left); feet at by
export function queueRow(k, x0, by, s, n, gap = 66, dir = -1, P = 0) {
  for (let i = n - 1; i >= 0; i--) { k.opt = {}; CAST.danNonLa.draw(k, x0 + i * gap, by + [0, -3, 2][(i + P) % 3], s, dir); }
}

// tall shelf (chạn cao): a plank on two posts with a cross brace. (cx, boardY) = centre of the plank top
export function chanCao(k, cx, boardY, w, ground) {
  [-w / 2 + 26, w / 2 - 52].forEach(dx => k.rect(cx + dx, boardY + 22, cx + dx + 26, ground, 'K', { w: LT }));
  k.stroke([[cx - w / 2 + 52, boardY + 40], [cx + w / 2 - 40, boardY + 200]], LT + 3); k.stroke([[cx + w / 2 - 52, boardY + 40], [cx - w / 2 + 40, boardY + 200]], LT + 3);
  k.rect(cx - w / 2, boardY, cx + w / 2, boardY + 22, null, { w: LW });
}

// flood (v2): a wavy body of water from the surface y down to yb. Ink only plus a LIGHT teal: the body is teal with white bands carved through it (about half
// teal, half paper), ink wave marks on the bands and a heavy ink surface line. No yellow, never a solid teal mass.
export function flood(k, ySurf, x0, x1, yb, P = 0) {
  const top = [], n = 18;
  for (let i = 0; i <= n; i++) top.push([lerp(x0, x1, i / n), ySurf + Math.sin(i * 1.7 + P * 2.1) * 5]);
  k.shape([...top, [x1, yb], [x0, yb]], 'G', { w: LW + 1 });
  for (let r = 0; r < 24; r++) {
    const y = ySurf + 24 + r * 21; if (y > yb - 10) break;
    const pts = Array.from({ length: 19 }, (_, i) => [lerp(x0 + 8, x1 - 8, i / 18), y + Math.sin(i * 1.3 + r * 1.9 + P * 2.1) * 4]);
    k.cut('G', pts, 16);
  }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) {
    const x = x0 + 40 + i * ((x1 - x0 - 80) / 5.4) + ((r + P) % 2) * 26, y = ySurf + 24 + r * 21 + (r % 2) * 21;
    if (y > yb - 14 || x > x1 - 60) continue;
    k.stroke(q([x, y], [x + 22, y - 10], [x + 44, y], 5), LT, { taper: [.2, .2] });
  }
}

// a small house icon for the back of the sheet (v2): a teal tiled roof with a ridge cap on two thick posts and a ground step; kind 'nha' | 'dinh'
export function miniHouse(k, cx, y0, w, kind = 'nha') {
  const hw = w / 2, h = w * .36;
  [-hw * .62, hw * .62 - 12].forEach(dx => k.rect(cx + dx, y0 + h - 4, cx + dx + 12, y0 + h + 44, 'K', { w: LT }));
  k.rect(cx - hw * .8, y0 + h + 44, cx + hw * .8, y0 + h + 54, 'K', { w: LT });
  miniRoof10(k, cx, y0, w, kind);
}
// the small tiled roof (v2): thick outline, white tile scallops carved into the teal, a ridge cap; 'dinh' has the lifted corners and two horns
export function miniRoof10(k, cx, y0, w, kind = 'nha') {
  const hw = w / 2, h = w * .36;
  if (kind === 'dinh') {
    const low = q([cx - hw - 6, y0 + h - 10], [cx, y0 + h + 14], [cx + hw + 6, y0 + h - 10], 12);
    k.shape([[cx - hw * .5, y0], [cx + hw * .5, y0], [cx + hw + 6, y0 + h - 10], ...low.slice().reverse().slice(1, -1), [cx - hw - 6, y0 + h - 10]], 'G', { w: LW, sharp: true });
    k.shape([[cx - hw * .5, y0 - 8], [cx - hw * .5 - 8, y0 - 26], [cx - hw * .5 + 14, y0 - 8]], 'K', { w: LT - 1, sharp: true });
    k.shape([[cx + hw * .5, y0 - 8], [cx + hw * .5 + 8, y0 - 26], [cx + hw * .5 - 14, y0 - 8]], 'K', { w: LT - 1, sharp: true });
  } else k.shape([[cx - hw, y0 + h], [cx - hw * .6, y0], [cx + hw * .6, y0], [cx + hw, y0 + h]], 'G', { w: LW, sharp: true });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const t = (r + .5) / 2, wd = lerp(hw * 1.2, hw * 2, t) - 36, x = cx - wd / 2 + wd * (i + (r % 2) * .5) / 4 + 8, y = y0 + 10 + r * (h * .42); k.cut('G', q([x - 9, y + 5], [x, y - 6], [x + 9, y + 5], 4), 2.6); }
  k.rect(cx - hw * .6 - 8, y0 - 10, cx + hw * .6 + 8, y0, 'K', { w: LT });
}

// a small ledger card with the lines already written (v2, heavier lines): n of 7 slots (picture, no digits). Card h = 130
export function ledgerCard(k, x0, y1, w, n) {
  const x1 = x0 + w, y0 = y1 - 130, LL = [1, .78, 1, .88, .7, 1, .82];
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0, y0, x0 + 16, y1, 'G', { w: LW - 1 });
  for (let i = 0; i < Math.min(n, 7); i++) { const y = y1 - 20 - (6 - i) * 15; k.stroke([[x0 + 38, y], [x0 + 38 + (x1 - x0 - 60) * LL[i], y]], LT - .2); }
}

// oil lamp with a flame that can shrink to nothing: flame 0..1; halo only when the flame is full (<= 200 px)
export function lampDim(k, cx, by, s, flame = 1, P = 0, smoke = false) {
  const f = [0, 6, -5][P % 3];
  k.at(cx, by, s, 1, () => {
    if (flame >= 1) k.shape(ell(0, -190, 88, 88, 20), 'Y', { line: false });
    k.rect(-34, -22, 34, 0, 'K', { w: LT });
    k.shape([[-26, -22], [26, -22], [34, -90], [-34, -90]], null, { w: LW, sharp: true });
    k.stroke([[-26, -58], [26, -58]], LT);
    k.rect(-8, -118, 8, -90, 'K', { w: LT });
    k.shape([[-46, -118], [46, -118], [30, -176], [-30, -176]], 'G', { w: LW, sharp: true });
    if (flame > 0) k.shape([[-10 * flame, -120], [0, -120 - 50 * flame + f * flame], [10 * flame, -120]], 'Y', { w: LT, sharp: true });
    if (smoke) for (let i = 0; i < 2; i++) k.stroke(q([0, -184 - i * 40], [[0, 12, -10][(P + i) % 3], -204 - i * 40], [0, -224 - i * 40], 4), LT, { taper: [.1, .6] });
  });
}

// a red arrow (shaft + filled head) for the read arrow of the back of the sheet
export function redArrow(k, x0, y0, x1, y1, w = 9) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 22 + w * 1.4, hw = 11 + w * .8;
  thickPoly(k, [[x0, y0], [x1 - ux * hl * .6, y1 - uy * hl * .6]], w, 'R');
  k.shape([[x1, y1], [x1 - ux * hl + nx * hw, y1 - uy * hl + ny * hw], [x1 - ux * hl - nx * hw, y1 - uy * hl - ny * hw]], 'R', { w: LT - 1.5, sharp: true });
}


// ───────────────────────────── v2 additions (completeness pass: thick outlines, closed shapes, readable on a phone) ─────────────────────────────
// far roofs (the rest of the village), v2: a row of small houses, each a teal tiled roof with a ridge cap over a walled body with a dark doorway. y = top of the roofs, ~62 px tall.
export function farRoofs10(k, x0, x1, y, n = 9) {
  for (let i = 0; i < n; i++) {
    const cx = lerp(x0, x1, i / (n - 1)), w = 40 + (i % 3) * 4, h = 26 + (i % 2) * 4, bw = w * .78;
    k.rect(cx - bw, y + h, cx + bw, y + h + 26, null, { w: LT + 1 });
    k.rect(cx - 7, y + h + 8, cx + 7, y + h + 26, 'K', { w: LT - 1.4 });
    k.shape([[cx - w, y + h], [cx - w * .55, y], [cx + w * .55, y], [cx + w, y + h]], 'G', { w: LT + 1.4, sharp: true });
    k.cut('G', q([cx - w * .42, y + h * .66], [cx, y + h * .3], [cx + w * .42, y + h * .66], 6), 2.2);
    k.rect(cx - w * .55 - 4, y - 7, cx + w * .55 + 4, y, 'K', { w: LT - 1.4, sharp: true });
  }
}

// the hanging sign (biển gỗ treo), v2: a solid board with a thick outline, teal end caps and two thick cords with knots; the symbol is set on top (brush / eye)
export function signBoard10(k, cx, y0, w = 200, h = 92, topY = null) {
  const x0 = cx - w / 2, x1 = cx + w / 2;
  if (topY !== null && y0 > topY + 4) [x0 + 36, x1 - 36].forEach(x => { k.stroke([[x, topY], [x, y0 + 4]], LT + 1); k.dot('K', x, y0 + 2, 7); });
  k.rect(x0, y0, x1, y0 + h, null, { w: LW + 1 });
  k.rect(x0, y0, x0 + 24, y0 + h, 'G', { w: LW - 1 });
  k.rect(x1 - 24, y0, x1, y0 + h, 'G', { w: LW - 1 });
  k.rect(x0 + 34, y0 + 10, x1 - 34, y0 + h - 10, null, { w: LT - .6 });
}

// a machine/book box of the back diagrams, v2: a CLOSED thick frame, a teal spine, a header strip for the label (the label is set by main.js at y0 + 42) and ruled "lines written".
// state 'ghost' = a thick dashed outline only. n = how many lines are written (0..6)
export function ledgerBox(k, x0, y0, x1, y1, { state = 'normal', n = 3 } = {}) {
  if (state === 'ghost') {
    for (let x = x0; x < x1 - 6; x += 30) { k.stroke([[x, y0], [Math.min(x + 18, x1), y0]], LT + 1); k.stroke([[x, y1], [Math.min(x + 18, x1), y1]], LT + 1); }
    for (let y = y0; y < y1 - 6; y += 30) { k.stroke([[x0, y], [x0, Math.min(y + 18, y1)]], LT + 1); k.stroke([[x1, y], [x1, Math.min(y + 18, y1)]], LT + 1); }
    return;
  }
  const LL = [1, .78, 1, .86, .7, .92];
  k.rect(x0, y0, x1, y1, null, { w: LW + 1 });
  k.rect(x0, y0, x0 + 15, y1, 'G', { w: LW - 2 });
  for (let i = 0; i < 3; i++) k.cut('G', [[x0 + 4, y0 + 38 + i * 44], [x0 + 11, y0 + 38 + i * 44]], 3);
  k.stroke([[x0 + 15, y0 + 68], [x1, y0 + 68]], LT + 1);
  for (let i = 0; i < Math.min(n, 6); i++) { const y = y0 + 86 + i * 13.5; k.stroke([[x0 + 44, y], [x0 + 44 + (x1 - x0 - 76) * LL[i], y]], LT - .4); }
  k.rect(x0 - 10, y1, x1 + 10, y1 + 12, 'K', { w: LT });
}

// a thick arrow (shaft + a solid, outlined head exactly on the axis) for the back diagrams
export function arrow10(k, x0, y0, x1, y1, w = 9) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = 32 + w * 1.2, hw = 15 + w * .9;
  k.stroke([[x0, y0], [x1 - ux * hl * .7, y1 - uy * hl * .7]], w + 1, { taper: [0, 0] });
  k.shape([[x1, y1], [x1 - ux * hl + nx * hw, y1 - uy * hl + ny * hw], [x1 - ux * hl - nx * hw, y1 - uy * hl - ny * hw]], 'K', { w: LT, sharp: true });
}

// a loose page, v2: tilted sheet with a thick outline, a folded corner and three ruled lines
export function pageLeaf10(k, cx, cy, rot = -.2, s = 1) {
  const c = Math.cos(rot), sn = Math.sin(rot), P = ([a, b]) => [cx + (a * c - b * sn) * s, cy + (a * sn + b * c) * s];
  k.shape([[-24, -30], [24, -30], [24, 30], [-24, 30]].map(P), null, { w: LT + 2, sharp: true });
  k.shape([[10, -30], [24, -16], [10, -16]].map(P), 'K', { w: LT - 1, sharp: true });
  for (let i = 0; i < 3; i++) k.stroke([[-15, -6 + i * 13], [15 - (i === 2 ? 9 : 0), -6 + i * 13]].map(P), LT - .8);
}

// a tree beside a house (v2): filled teal crown with white leaf cuts, a thick trunk with a root line. Stands to the right of the house centred on cx (width w), trunk foot at footY.
export function houseTree(k, cx, w, y0, footY) {
  const tx = cx + w / 2 + 40, ty = footY - 140;
  k.rect(tx - 10, ty + 36, tx + 10, footY, 'K', { w: LT });
  k.stroke([[tx - 28, footY], [tx + 28, footY]], LT + 2);
  k.shape(bumpy(tx, ty, 46, 58, 5, .26, 7), 'G', { w: LW });
  for (let i = 0; i < 3; i++) k.cut('G', q([tx - 26 + i * 5, ty - 26 + i * 25], [tx + i * 4, ty - 38 + i * 25], [tx + 26 - i * 5, ty - 26 + i * 25], 6), 2.6);
}

// moon, v2: a thick ink crescent with paper fill (bigger and heavier than the first version)
export function moon10(k, cx, cy, r) {
  const outer = [], n = 16, phi = 1.8;
  for (let i = 0; i <= n; i++) { const a = Math.PI - phi + (2 * phi) * i / n; outer.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  k.shape([...outer, ...q(outer[n], [cx - r * .35, cy], outer[0], 10).slice(1, -1)], null, { w: LW });
}
// sun, v2: a thick ring and eight solid rays
export function sun10(k, cx, cy, r) {
  k.shape(ell(cx, cy, r, r, 20), null, { w: LW });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, ux = Math.cos(a), uy = Math.sin(a); k.stroke([[cx + ux * (r + 10), cy + uy * (r + 10)], [cx + ux * (r + 26), cy + uy * (r + 26)]], LT + 2, { taper: [0, .4] }); }
}
