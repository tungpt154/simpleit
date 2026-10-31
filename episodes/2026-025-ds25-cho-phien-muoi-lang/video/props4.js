// New props for ds04 "Hòm thư tràn" (everything drawn with the kit; the only lettering is the two exceptions of the storyboard: `sign_text` on the bamboo sign and `old_letter_tag` on the tag).
// Coordinates: absolute on the sheet unless a function says "local" (k.at: feet at (0,0), y up = negative).
import { PAL, FR, carve, fontB } from './print.js';
import { lerp, clamp, mulberry, TAU, hash } from '/core/lib.js';
import { LW, LT, ell, bumpy, q } from './kit.js';
import { letterBox } from './common.js';
import { drawCourier } from './cast.js';

// ───────── the mailbox as a queue: an open crate on a post. level 0..1 = how full (flat letters stacked inside, visible through the open front);
// over 0..1 = letters sticking out of the mouth; fall = letters on the ground; cells >= 0 = a card rack of 5 slots (n letters standing) instead of a pile;
// wall = colour of the posts / floor plank ('Y' wood, 'R' the one red accent on the back, null = ink only); redPile = pile letters filled red (the "backlog" column).
// local frame: feet of the post at (0,0); about 140 wide x 270 tall at s = 1; the mouth (rim) is at y = -262.
export const BOX_RIM = -262;
export function inbox(k, cx, by, s, { level = .5, over = 0, fall = 0, cells = -1, wall = 'G', redPile = false, ink = false, tower = 0 } = {}) {
  const { rect, stroke, cut, shape } = k;
  k.at(cx, by, s, 1, () => {
    rect(-14, -108, 14, 0, ink ? null : wall, { w: LT + 2 });
    rect(-64, -258, 64, -104, null, { w: LW });                                      // inside: bare paper
    if (cells >= 0) {                                                               // a rack with 5 slots; a standing letter in each filled slot
      [-39, -13, 13, 39].forEach(x => stroke([[x, -258], [x, -112]], LT + 1));
      for (let i = 0; i < 5; i++) if (i < cells) { const x = -52 + i * 26; rect(x - 9, -226, x + 9, -114, null, { w: LT, seed: i + 2 }); k.dot('R', x, -200, 3.4); stroke([[x - 4, -180], [x + 4, -180]], LT - 1); stroke([[x - 4, -164], [x + 4, -164]], LT - 1); }
    } else {
      const n = Math.round(clamp(level) * 11) + tower;
      for (let i = 0; i < n; i++) { const j = (i % 3 - 1) * 3, y1 = -112 - i * 12; rect(-52 + j, y1 - 12, 52 + j, y1, redPile ? 'R' : null, { w: LT, seed: i + 3 }); if (!redPile && i % 2 === 0) k.dot('R', 30 + j, y1 - 6, 3); }
    }
    rect(-72, -268, -54, -98, wall, { w: LT + 2 }); rect(54, -268, 72, -98, wall, { w: LT + 2 });   // the posts of the crate
    rect(-72, -120, 72, -98, wall, { w: LT + 2 });                                   // floor plank
    if (!ink && wall) for (let i = 0; i < 3; i++) { cut(wall, [[-60 + i * 50, -116], [-60 + i * 50, -102]], 2.2); }
    const no = Math.round(over * 7);
    for (let j = 0; j < no; j++) {                                                   // letters pushed out of the mouth, fanned
      const a = (j - (no - 1) / 2) * .3, x = (j - (no - 1) / 2) * 24, y = BOX_RIM - 6 - (j % 3) * 10 - Math.abs(j - (no - 1) / 2) * -4;
      letterBox(k, x, y - 8, a, 1.35);
    }
    for (let j = 0; j < fall; j++) letterBox(k, -118 + j * 62 + (j % 2) * 14, 16 + (j % 3) * 10, (j - 1) * .55, 1.2);
  });
}

// thick polyline as ONE polygon (mitred offsets); fill 'R' | 'G' | 'Y'
export function thickPoly(k, pts, w = 10, fill = 'G') {
  const L = [], R = [], h = w / 2;
  pts.forEach((p, i) => {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
    const d0 = i > 0 ? [p[0] - p0[0], p[1] - p0[1]] : [p1[0] - p[0], p1[1] - p[1]], d1 = i < pts.length - 1 ? [p1[0] - p[0], p1[1] - p[1]] : d0;
    const nn = d => { const l = Math.hypot(...d) || 1; return [-d[1] / l, d[0] / l]; };
    const n0 = nn(d0), n1 = nn(d1); let mx = n0[0] + n1[0], my = n0[1] + n1[1]; const ml = Math.hypot(mx, my) || 1; mx /= ml; my /= ml;
    const kk = h / Math.max(.5, mx * n0[0] + my * n0[1]);
    L.push([p[0] + mx * kk, p[1] + my * kk]); R.push([p[0] - mx * kk, p[1] - my * kk]);
  });
  k.shape([...L, ...R.reverse()], fill, { w: LT + 1, sharp: true });
}

// measuring stake (cọc đo mực): a bamboo pole with notches (no numbers) and a red band at `mark` 0..1 of its height
export function stake(k, cx, by, h, mark = 0) {
  const { rect, shape, cut, stroke } = k;
  shape([[cx - 12, by], [cx - 12, by - h], [cx, by - h - 18], [cx + 12, by - h], [cx + 12, by]], 'Y', { w: LT + 2, sharp: true });
  for (let i = 1; i < 10; i++) { const y = by - i * (h / 10); cut('Y', [[cx - 12, y], [cx + 12, y]], 2.6); stroke([[cx - 12, y], [cx - (i % 2 ? 24 : 34), y]], LT - .5); }
  const my = by - 24 - mark * (h - 60); rect(cx - 17, my - 8, cx + 17, my + 8, 'R', { w: LT });
}

// bamboo pole with an arm on top; the sign hangs from the arm by two cords
export function signPole(k, px, by, topY, armX1) {
  const { shape, rect, cut, stroke } = k;
  shape([[px - 12, by], [px - 12, topY], [px + 12, topY], [px + 12, by]], 'G', { w: LT + 2, sharp: true });
  for (let i = 1; i < 8; i++) cut('G', [[px - 12, topY + i * (by - topY) / 8], [px + 12, topY + i * (by - topY) / 8]], 2.4);
  rect(px - 12, topY, armX1, topY + 16, 'G', { w: LT + 1 });
  for (let i = 1; i < 6; i++) cut('G', [[px + i * (armX1 - px) / 6, topY], [px + i * (armX1 - px) / 6, topY + 16]], 2);
}
// the bamboo sign "khoan đã" hanging: cx, cy = centre. u 0..1 = how far it has dropped (swings once when it lands)
export function bambooSign(k, cx, cy, { text = '', w = 292, h = 92, topY = cy - 70, sway = 0, fill = 'Y' } = {}) {
  const { rect, cut, stroke } = k, x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
  stroke([[x0 + 30 + sway, topY + 16], [x0 + 30, y0]], LT + 1); stroke([[x1 - 30 + sway, topY + 16], [x1 - 30, y0]], LT + 1);
  rect(x0 + sway * .3, y0, x1 + sway * .3, y1, fill, { w: LW });
  if (fill) for (let i = 1; i < 5; i++) cut(fill, [[x0 + 4 + sway * .3, y0 + i * h / 5], [x0 + 22 + sway * .3, y0 + i * h / 5]], 2);
  if (text) { const c = k.L.K; c.save(); c.font = fontB(44, 700); c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cx + sway * .3, cy + 3); c.restore(); }
}

// the tag tied to the oldest letter: a cord and a paper slip with `text` (44 px)
export function oldTag(k, x, y, text, to, w = 200, h = 70) {
  const { rect, stroke } = k;
  stroke(q([x, y - h / 2], [(x + to[0]) / 2 + 24, (y + to[1]) / 2], to, 8), LT);
  rect(x - w / 2, y - h / 2, x + w / 2, y + h / 2, null, { w: LT + 3 });
  const c = k.L.K; c.save(); c.font = fontB(44, 700); c.fillStyle = PAL.K; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + 3); c.restore();
}

// the reading desk (bàn đọc thư): low wooden table that hides the legs of whoever stands behind it; unread pile on the left, read pile on the right
// local frame at scale s (the same s as the person): top of the table at y = -150
export function readDesk(k, cx, by, s, { unread = 3, read = 1, moving = 0, tea = false, P = 0 } = {}) {
  const { rect, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    [-150, 126].forEach(x => rect(x, -130, x + 24, 0, 'G', { w: LT + 2 }));
    rect(-170, -152, 170, -122, 'R', { w: LW });
    rect(-156, -122, 156, -18, 'G', { w: LW - 1 });
    for (let i = 0; i < 9; i++) cut('G', [[-132 + i * 33, -112], [-132 + i * 33, -28]], 2.4);
    stroke([[-156, -70], [156, -70]], LT - .5);
    for (let i = 0; i < unread; i++) { const j = (i % 3 - 1) * 3; rect(-130 + j, -164 - i * 11, -48 + j, -153 - i * 11, null, { w: LT, seed: i + 5 }); if (i % 2 === 0) k.dot('R', -110 + j, -158 - i * 11, 3); }
    for (let i = 0; i < read; i++) { const j = (i % 3 - 1) * 3; rect(54 + j, -164 - i * 11, 126 + j, -153 - i * 11, null, { w: LT, seed: i + 9 }); }
    if (moving > 0 && moving < 1) letterBox(k, lerp(-90, 90, moving), -190 - Math.sin(moving * Math.PI) * 50, moving * 2, 1.2);
    if (tea) { k.shape(ell(8, -178, 22, 18, 10), 'Y', { w: LT + 1 }); stroke([[30, -182], [48, -192]], LT + 1); stroke(q([-14, -186], [-34, -194], [-14, -170], 5), LT); stroke([[-6, -198], [20, -198]], LT); }
  });
}

// a wet letter lying on the ground: flat letter + a teal ink blot that spreads (spread 0..1, in steps) + a few dark drips
export function wetLetter(k, x, y, rot, spread, s = 1.3, seed = 1) {
  letterBox(k, x, y, rot, s);
  if (spread <= 0) return;
  const r = 10 + spread * 30;
  k.shape(bumpy(x + 6, y + 4, r * 1.25, r * .8, 5, .45, seed), 'G', { w: LT - 1, seed });
  for (let i = 0; i < 3; i++) k.dot('K', x - 12 + i * 14, y + 6 + (i % 2) * 8 + spread * 10, 2.2 + spread * 1.6);
}

// puddle (vũng nước): teal flat patch with white ripple lines
export function puddle(k, cx, cy, rx, ry) {
  k.shape(ell(cx, cy, rx, ry, 18), 'G', { w: LT + 1 });
  for (let i = 0; i < 3; i++) k.cut('G', q([cx - rx * .6 + i * rx * .3, cy - ry * .2 + i * 3], [cx - rx * .35 + i * rx * .3, cy - ry * .45], [cx - rx * .1 + i * rx * .3, cy - ry * .2 + i * 3], 4), 2.4);
}

// rain + ripples, drawn straight onto the sheet canvas every frame at 12 fps (not part of the cached ink): plain strokes in the key ink
export function rainStrokes(c, t, { x0 = 60, y0 = 270, x1 = 1020, y1 = 1500, n = 60, len = 54, slant = .3, alpha = .5, stopBoxes = [], seed = 3 } = {}) {
  const st = Math.floor(t * 12 + 1e-6), H = y1 - y0;
  c.save(); c.strokeStyle = PAL.K; c.lineCap = 'round'; c.lineWidth = 4; c.globalAlpha = alpha;
  for (let i = 0; i < n; i++) {
    const x = x0 + (hash(i * 1.37 + seed) * (x1 - x0 + 200)), y = y0 + ((hash(i * 2.71 + seed) * H + st * (H / 5.5) * (.8 + .4 * hash(i + 11))) % H);
    const xx = x - (y - y0) * slant * .0 + 0, yy = y;
    let stop = false; for (const [a, b, cc, d] of stopBoxes) if (xx - len * slant > a && xx < cc && yy + len > b && yy < d) stop = true;
    if (stop) continue;
    c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx - len * slant, yy + len); c.stroke();
  }
  c.restore();
}
export function ripples(c, t, x, y, rx, ry, count = 3, seed = 5) {
  const st = Math.floor(t * 12 + 1e-6);
  c.save(); c.strokeStyle = PAL.K; c.lineWidth = 3.4; c.globalAlpha = .75;
  for (let i = 0; i < count; i++) {
    const ph = ((st + i * 4) % 12) / 12, px = x + (hash(i * 3.1 + seed + Math.floor((st + i * 4) / 12)) - .5) * rx * 1.6, py = y + (hash(i * 5.3 + seed + Math.floor((st + i * 4) / 12)) - .5) * ry * 1.2;
    c.beginPath(); c.ellipse(px, py, 6 + ph * 26, 2.4 + ph * 8, 0, 0, TAU); c.globalAlpha = .75 * (1 - ph); c.stroke();
  }
  c.restore();
}

// oil lamp (đèn dầu): a small foot, a bowl, a flame that flickers with P; halo = lit disc
export function oilLamp(k, x, y, s, P = 0, halo = true) {
  const { shape, rect, stroke } = k, f = [0, 5, -4][P % 3];
  if (halo) shape(ell(x, y - 40 * s, 96 * s, 96 * s, 20), 'Y', { line: false });
  k.at(x, y, s, 1, () => {
    rect(-8, -44, 8, 0, 'K', { w: LT });
    shape([[-34, -44], [34, -44], [24, -66], [-24, -66]], 'R', { w: LT + 2, sharp: true });
    stroke([[-22, -66], [-26, -78], [-14, -84]], LT);
    shape([[-6, -66], [0, -92 + f], [6, -66]], 'Y', { w: LT, sharp: true });
    shape([[-3, -68], [0, -84 + f], [3, -68]], 'R', { w: LT - 2, sharp: true });
  });
}
// red lantern (đèn lồng) hanging from a cord that starts at (x, yTop)
export function lantern(k, x, yTop, len, s = 1) {
  const { shape, stroke, cut, rect } = k;
  stroke([[x, yTop], [x, yTop + len]], LT);
  k.at(x, yTop + len, s, 1, () => {
    rect(-16, 0, 16, 10, 'K', { w: LT });
    shape(ell(0, 48, 40, 46, 16), 'R', { w: LW - 2 });
    for (let i = -1; i <= 1; i++) cut('R', q([i * 12, 6], [i * 30, 48], [i * 12, 92], 6), 2.4);
    rect(-16, 90, 16, 100, 'K', { w: LT });
    stroke([[0, 100], [0, 124]], LT); stroke([[-8, 112], [8, 112]], LT);
  });
}
// ferry landing (bến đò): water with ripples, a pier on posts, a small boat
export function ferryLanding(k, x0, y0, x1, y1, step = 0) {
  const { rect, shape, cut } = k;
  rect(x0, y0 + 60, x1, y1, 'G', { w: LT });
  for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) { const x = x0 + 24 + i * (x1 - x0 - 48) / 3 + ((step + r) % 3) * 8 + (r % 2) * 20, y = y0 + 84 + r * (y1 - y0 - 100) / 5; if (x + 36 < x1 - 4) cut('G', q([x, y], [x + 18, y - 7], [x + 36, y], 4), 2.4); }
  rect(x0, y0 + 20, x0 + 150, y0 + 52, 'Y', { w: LT + 1 }); [18, 74, 128].forEach(x => rect(x0 + x - 7, y0 + 52, x0 + x + 7, y0 + 110, 'Y', { w: LT }));
  shape([[x0 + 130, y0 + 150], [x0 + 232, y0 + 150], [x0 + 212, y0 + 182], [x0 + 150, y0 + 182]], 'Y', { w: LT + 1, sharp: true });
}

// ───────── icons for the back of the sheet (ink and teal; one red thing at a time) ─────────
export function senderIcon(k, cx, by, s, { pose = 'stand', dir = 1 } = {}) { drawCourier('dua', k, cx, by, s, dir, pose, { scarf: 'K', jacket: 'G', bag: 'G' }); }
export function readerIcon(k, cx, by, s, { read = true } = {}) {   // a reader behind a small desk: teal body, bare head, conical hat, a letter on the desk
  k.at(cx, by, s, 1, () => {
    k.shape([[-34, -122], [-46, -50], [46, -50], [34, -122], [0, -138]], 'G', { w: LW - 1 });
    k.shape(ell(0, -170, 25, 26, 12), null, { w: LW - 1 });
    k.shape([[-58, -178], [0, -246], [58, -178], [30, -190], [-30, -190]], null, { w: LW - 1, sharp: true });
    k.dot('K', -9, -170, 3); k.dot('K', 9, -170, 3);
    [-52, 44].forEach(x => k.rect(x, -56, x + 10, 0, null, { w: LT + 1 }));
    k.rect(-66, -66, 66, -48, null, { w: LT + 3 });
    if (read) k.rect(-40, -80, 0, -66, null, { w: LT + 1 });
  });
}
export function miniStore(k, cx, by, s, { dx = 0 } = {}) {   // grain store, ink and teal only
  k.at(cx + dx, by, s, 1, () => {
    k.rect(-150, -170, 150, 0, null, { w: LW });
    k.shape([[-190, -166], [-132, -250], [132, -250], [190, -166]], 'G', { w: LW, sharp: true });
    k.rect(-44, -120, 44, 0, null, { w: LT + 2 }); k.stroke([[0, -120], [0, 0]], LT);
    [[-110, 0], [110, 0]].forEach(([x, y]) => k.shape(ell(x, y - 26, 26, 28, 10), null, { w: LT + 2 }));
  });
}
export function lightning(k, x, y, s = 1) {   // a red zigzag from (x, y) downwards, about 130 x 300
  k.shape([[x, y], [x + 70 * s, y], [x + 28 * s, y + 130 * s], [x + 76 * s, y + 130 * s], [x - 20 * s, y + 300 * s], [x + 6 * s, y + 160 * s], [x - 34 * s, y + 160 * s]], 'R', { w: LW - 1, sharp: true });
}
export function clockIcon(k, cx, cy, r, ang) {   // a plain face: no numbers, no ticks; two hands
  k.shape(ell(cx, cy, r, r, 22), null, { w: LW });
  k.shape(ell(cx, cy, r - 12, r - 12, 20), null, { w: LT - 1 });
  k.stroke([[cx, cy], [cx + Math.sin(ang) * r * .74, cy - Math.cos(ang) * r * .74]], LT + 3);
  k.stroke([[cx, cy], [cx + Math.sin(ang / 12) * r * .5, cy - Math.cos(ang / 12) * r * .5]], LT + 4);
  k.dot('K', cx, cy, 6);
}
export function bigCross(k, x, y, r = 24) { k.stroke([[x - r, y - r], [x + r, y + r]], LT + 4); k.stroke([[x + r, y - r], [x - r, y + r]], LT + 4); }
export function dotsLine(k, x0, y0, x1, y1, step = 20, r = 3.6) { const n = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / step)); for (let j = 0; j <= n; j++) k.dot('K', lerp(x0, x1, j / n), lerp(y0, y1, j / n), r); }

// ───────── ds04 colour pass: yellow stays in the sun, the earth strip, bamboo and lamp light; props use teal / red / bare paper ─────────
// the ground: bare paper with a hand-drawn horizon, dashes and grass tufts; a narrow yellow strip of earth at the horizon (top..top+60)
export function ground4(k, top = 1060, bottom = 1566, seed = 2026) {
  const R = mulberry(seed);
  const gtop = q([FR.x0 - 6, top], [540, top - 18], [FR.x1 + 6, top], 20);
  k.shape([...gtop, [FR.x1 + 6, top + 56], [FR.x0 - 6, top + 56]], 'Y', { line: false, sharp: true });
  carve(k.L.K, gtop, LW - 1, { col: PAL.K, per: 1, taper: [0, 0] });
  const h = bottom - top;
  for (let i = 0; i < 80; i++) { const x = FR.x0 + 30 + R() * 900, y = top + 70 + R() * (h - 150); k.stroke([[x, y], [x + 18 + R() * 28, y + (R() - .5) * 4]], LT - 1.2, { taper: [.2, .2] }); }
  for (let i = 0; i < 16; i++) { const x = FR.x0 + 50 + R() * 880, y = top + 90 + R() * (h - 200); for (let j = -1; j <= 1; j++) k.stroke(q([x, y], [x + j * 9, y - 12], [x + j * 16, y - 30 - Math.abs(j) * -6], 4), LT, { taper: [0, .6] }); }
}
// a dirt lane (the only big yellow area on the ground)
export function lane4(k, y0 = 1085, y1 = 1165) { k.shape([[FR.x0 - 6, y0 + 8], [300, y0 - 4], [700, y0 + 6], [FR.x1 + 6, y0 - 6], [FR.x1 + 6, y1 - 4], [700, y1 + 8], [300, y1 - 2], [FR.x0 - 6, y1 + 6]], 'Y', { line: false }); }
// the grain store: teal plank walls, red tiled roof, black doorway, paper sacks
export function granary4(k, cx, by, s) {
  const { rect, shape, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    rect(-190, -230, 190, 0, 'G', { w: LW });
    for (let i = 0; i < 12; i++) cut('G', [[-174 + i * 32, -220], [-174 + i * 32, -10]], 2.4);
    shape([[-236, -226], [-170, -330], [170, -330], [236, -226], [208, -212], [-208, -212]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const x = -176 + i * 38 + (r % 2) * 19; cut('R', q([x - 13, -260 + r * 14], [x, -272 + r * 14], [x + 13, -260 + r * 14], 4), 2.4); }
    rect(-60, -170, 60, 0, 'K', { w: LT + 2 }); stroke([[0, -170], [0, 0]], LT + 2);
    [[-150, 0], [-110, -2], [140, 0], [100, -2]].forEach(([x, y], i) => { shape(ell(x, y - 34, 30, 36, 10), null, { w: LT + 2, seed: i }); stroke([[x - 14, y - 70], [x + 14, y - 70]], LT); stroke([[x - 16, y - 34], [x + 16, y - 34]], LT - 1); });
  });
}
// night market stall: black posts, red striped canopy, paper counter
export function stall4(k, cx, by, s, part = 'all') {
  const { rect, shape, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    if (part !== 'front') {
      [-150, 138].forEach(x => rect(x, -300, x + 12, 0, 'K', { w: LT + 2 }));
      shape([[-190, -300], [-150, -380], [150, -380], [190, -300]], 'R', { w: LW, sharp: true });
      for (let i = 0; i < 7; i++) cut('R', [[-150 + i * 50, -374], [-170 + i * 56, -306]], 4);
    }
    if (part !== 'back') {
      rect(-170, -120, 170, 0, null, { w: LW });
      for (let i = 0; i < 6; i++) stroke([[-140 + i * 56, -110], [-140 + i * 56, -10]], LT - .5);
      [-100, 60].forEach(x => { shape(ell(x, -140, 52, 24, 12), 'R', { w: LT + 2 }); cut('R', [[x - 40, -140], [x + 40, -140]], 2.4); });
    }
  });
}
// ferry landing, clear: bare-paper water with ink ripples, a plank pier (yellow) on black posts reaching out from the bank, a red boat with a sail
export function ferry4(k, x0, y0, x1, y1, step = 0) {
  const { rect, shape, stroke } = k;
  rect(x0, y0, x1, y1, null, { w: LT + 2 });
  for (let r = 0; r < 6; r++) for (let i = 0; i < 4; i++) { const x = x0 + 24 + i * (x1 - x0 - 48) / 3 + ((step + r) % 3) * 8 + (r % 2) * 20, y = y0 + 70 + r * (y1 - y0 - 90) / 6; if (x + 36 < x1 - 4) stroke(q([x, y], [x + 18, y - 7], [x + 36, y], 4), LT - .5); }
  [x0 - 40, x0 + 30, x0 + 100, x0 + 170].forEach(x => rect(x - 6, y0 + 34, x + 6, y0 + 96, 'K', { w: LT }));
  rect(x0 - 90, y0 + 6, x0 + 210, y0 + 36, 'Y', { w: LT + 2 });
  for (let i = 0; i < 8; i++) k.cut('Y', [[x0 - 70 + i * 40, y0 + 6], [x0 - 70 + i * 40, y0 + 36]], 2);
  shape([[x1 - 190, y0 + 190], [x1 - 40, y0 + 190], [x1 - 70, y0 + 232], [x1 - 160, y0 + 232]], 'R', { w: LW - 1, sharp: true });
  rect(x1 - 118, y0 + 100, x1 - 108, y0 + 190, 'K', { w: LT });
  shape([[x1 - 108, y0 + 108], [x1 - 62, y0 + 176], [x1 - 108, y0 + 176]], null, { w: LT + 1, sharp: true });
}
