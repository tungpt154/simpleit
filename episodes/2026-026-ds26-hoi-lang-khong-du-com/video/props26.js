// Props for ds26 "Hội làng không đủ cơm" (the ds25 pieces below are kept; new ones for ds26 start at section 9). Originally: New props for ds25 "Chợ phiên mười làng" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth, the cast colours (cast.js) and the small core of a flame;
// gate roofs red, stall roofs and bamboo teal, sacks / pots black and paper; the back of the sheet is ink + teal + ONE thin vermilion accent at a time.
// Counts are pictures, never digits, except where the script says them (ten flags = ten villages, ten boxes per village on the board). No product names.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST } from './cast.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { arrow10 } from './props10.js';

export const put = (k, who, cx, by, s, dir = 1) => { k.opt = {}; CAST[who].draw(k, cx, by, s, dir); };
const rotP = (pts, cx, cy, a) => pts.map(([x, y]) => { const dx = x - cx, dy = y - cy; return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)]; });

// ───────────── 1. the market gate (cổng chợ): two brick posts, a red roof, a teal pennant board without lettering. ~540 px wide at s = 1, 470 tall ─────────────
export function gateCho25(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    [-1, 1].forEach(sd => {
      const x = sd * 190;
      k.rect(x - 34, -330, x + 34, 0, null, { w: LW });
      for (let r = 0; r < 7; r++) k.stroke([[x - 34, -44 - r * 40], [x + 34, -44 - r * 40]], LT - .6);
      k.rect(x - 46, -354, x + 46, -330, 'K', { w: LT + 1 });
    });
    k.rect(-232, -388, 232, -354, null, { w: LW - 1 });
    k.shape([[-276, -382], [-206, -482], [206, -482], [276, -382]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = -190 + i * 47 + r * 22; k.cut('R', q([x - 15, -410 - r * 30], [x, -426 - r * 30], [x + 15, -410 - r * 30], 4), 2.6); }
    k.rect(-70, -352, 70, -330, 'G', { w: LT, sharp: true });    // a teal board under the beam, no lettering
  });
}
// a pennant (cờ phướn) on a pole: foot (x, by), top at topY; fill colour R or G; flutters with P
export function phuon25(k, x, by, topY, fill = 'R', P = 0, dir = 1) {
  const sw = [0, 7, -5][P % 3];
  k.stroke([[x, by], [x, topY]], LT + 2, { taper: [.1, .3] });
  k.dot('K', x, topY - 4, 6);
  const L = 70, H = 36;
  k.shape([[x + 2, topY + 2], ...q([x + 2, topY + 2], [x + dir * L * .6 + sw, topY + 4 + sw], [x + dir * L, topY + H * .5], 5).slice(1), [x + dir * (L - 18), topY + H * .5 + 8], [x + dir * L, topY + H], ...q([x + dir * L, topY + H], [x + dir * L * .6 - sw, topY + H + 4 - sw], [x + 2, topY + H - 2], 5).slice(1)], fill, { w: LT + 1, sharp: true });
}

// ───────────── 2. a clear rice sack (bao gạo): tied neck with two ears and a red cord, woven body, stitched seam, a few grains spilled ─────────────
export function sack25(k, cx, by, s = 1, rot = 0, spill = true) {
  const R = pts => rot ? rotP(pts, 0, -50, rot) : pts;
  k.at(cx, by, s, 1, () => {
    k.shape(R([[-46, 0], [-54, -46], [-46, -84], [-20, -98], [20, -98], [46, -84], [54, -46], [46, 0]]), null, { w: LT + 3 });
    k.shape(R([[-15, -98], [-19, -116], [19, -116], [15, -98]]), null, { w: LT + 1.5, sharp: true });
    k.shape(R([[-19, -116], [-34, -140], [-8, -124]]), null, { w: LT + 1, sharp: true }); k.shape(R([[19, -116], [34, -140], [8, -124]]), null, { w: LT + 1, sharp: true });
    k.shape(R([[-21, -112], [21, -112], [21, -102], [-21, -102]]), 'R', { w: LT - 1, sharp: true });
    [-30, -52, -74].forEach(y => k.stroke(R([[-46, y], [46, y]]), LT - 1.4));
    for (let i = -2; i <= 2; i++) [[-30, -52], [-52, -74]].forEach(([a, b], j) => k.stroke(R([[i * 17 + (j % 2) * 8, a], [i * 17 + (j % 2) * 8, b]]), LT - 1.8));
    k.stroke(R(q([0, -96], [4, -50], [0, -4], 6)), LT);
    if (spill) [[62, -4], [78, 2], [94, -6], [70, 8]].forEach(([x, y], i) => k.shape(ell(x, y, 8, 4, 8, i * .6), null, { w: LT - 1 }));
  });
}
// a rice basket (thúng) with a heap of grains
export function thung25(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-62, -2], [62, -2], [52, -44], [-52, -44]], 'G', { w: LT + 2, sharp: true });
    for (let i = 0; i < 5; i++) k.cut('G', [[-48 + i * 24, -8], [-42 + i * 21, -40]], 2.2);
    k.shape(q([-54, -44], [0, -100], [54, -44], 8), null, { w: LT + 1 });
    for (let i = 0; i < 7; i++) k.dot('K', -32 + i * 10, -56 - (i % 3) * 8 + (i > 3 ? 4 : 0), 2.3);
  });
}

// ───────────── 3. the rice stall of bà Hai (quầy gạo), tiltable about its feet. ~520 wide, 540 tall at s = 1 ─────────────
export function stall25(k, cx, by, s, ang = 0) {
  const T = pts => rotP(pts, 0, 0, ang);
  k.at(cx, by, s, 1, () => {
    [-218, 200].forEach(x => k.shape(T([[x, -436], [x + 18, -436], [x + 18, 0], [x, 0]]), 'G', { w: LT + 2, sharp: true }));
    k.shape(T([[-262, -430], [-214, -552], [214, -552], [262, -430]]), 'G', { w: LW, sharp: true });
    for (let r = 0; r < 4; r++) {
      const y = -524 + r * 26, x0 = -208 - r * 12, x1 = 208 + r * 12;
      k.cut('G', T([[x0, y], [x1, y]]), 3);
      for (let i = 0; i < 12; i++) { const x = lerp(x0 + 14, x1 - 14, i / 11) + (r % 2) * 14; k.cut('G', T([[x, y], [x - 6, y + 22]]), 2.2); }
    }
    k.shape(T([[-266, -440], [266, -440], [266, -428], [-266, -428]]), 'K', { w: LT, sharp: true });
    k.shape(T([[-215, -190], [215, -190], [215, 0], [-215, 0]]), null, { w: LW, sharp: true });
    for (let i = 1; i < 10; i++) k.stroke(T([[-215 + i * 43, -184], [-215 + i * 43, -6]]), LT - 1.5);
    k.shape(T([[-230, -206], [230, -206], [230, -186], [-230, -186]]), null, { w: LW - 1, sharp: true });
    k.shape(T([[-226, -186], [226, -186], [226, -178], [-226, -178]]), 'R', { w: LT - 1, sharp: true });
  });
}
// a counter top position in sheet coordinates for things standing on the stall (so sacks follow the tilt)
export const counterPt = (cx, by, s, ang, lx) => { const [[x, y]] = rotP([[lx, -208]], 0, 0, ang); return [cx + x * s, by + y * s]; };

// ───────────── 4. a villager with a shoulder pole and two baskets (gánh); ang tilts the pole (the poles of the crowd get tangled) ─────────────
export function ganh25(k, cx, by, s, dir = 1, ang = 0, who = 'danQuaiThao') {
  put(k, who, cx, by, s, dir);
  k.at(cx, by, s, dir, () => {
    const y0 = -246, A = [-150 * Math.cos(ang), y0 - 150 * Math.sin(ang)], B = [150 * Math.cos(ang), y0 + 150 * Math.sin(ang)];
    k.stroke([A, B], LT + 4, { taper: [.1, .1] });
    [A, B].forEach(([x, y]) => {
      k.stroke([[x - 20, y], [x - 24, y + 70]], LT - 1); k.stroke([[x + 20, y], [x + 24, y + 70]], LT - 1);
      k.shape([[x - 40, y + 70], [x + 40, y + 70], [x + 28, y + 108], [x - 28, y + 108]], 'G', { w: LT + 2, sharp: true });
      k.shape(q([x - 38, y + 70], [x, y + 36], [x + 38, y + 70], 6), null, { w: LT });
    });
  });
}

// ───────────── 5. the bamboo tube of tokens (ống tre): body teal, two nodes, a cutaway window showing the tokens inside as rows. rows 0..N ─────────────
// local frame: feet at 0, 300 tall, 72 wide. notch = a red marker at the rim (the "30" line); ink = no fill (back of the sheet keeps teal, so ink only for ghost)
export function tube25(k, cx, by, s, { rows = 0, N = 12, notch = false, red = false, ghost = false } = {}) {
  k.at(cx, by, s, 1, () => {
    if (ghost) {
      for (let y = -300; y < -8; y += 34) { k.stroke([[-36, y], [-36, Math.min(y + 20, 0)]], LT + 1); k.stroke([[36, y], [36, Math.min(y + 20, 0)]], LT + 1); }
      for (let x = -36; x < 30; x += 30) { k.stroke([[x, 0], [x + 18, 0]], LT + 1); k.stroke([[x, -300], [x + 18, -300]], LT + 1); }
      return;
    }
    k.shape([[-36, -300], [36, -300], [36, 0], [-36, 0]], 'G', { w: LW, sharp: true });
    [-100, -200].forEach(y => k.rect(-41, y - 6, 41, y + 6, 'K', { w: LT, sharp: true }));
    k.rect(-22, -288, 22, -14, null, { w: LT + 1 });
    const h = 270 / N;
    for (let i = 0; i < rows; i++) { const y1 = -16 - i * h; k.rect(-17, y1 - h + 4, 17, y1, red && i === rows - 1 ? 'R' : null, { w: LT - .6 }); }
    k.shape(ell(0, -300, 36, 9, 16), null, { w: LT + 2 });
    if (notch) { k.shape([[36, -283], [64, -297], [64, -269]], 'R', { w: LT, sharp: true }); k.stroke([[-36, -283], [36, -283]], LT + 1); }
  });
}
// one token (thẻ tre): a small tag with a hole and a red tassel; s scales it
export function tok25(k, cx, cy, s = 1, rot = 0) {
  const R = pts => rot ? rotP(pts, 0, 0, rot) : pts;
  k.at(cx, cy, s, 1, () => {
    k.shape(R([[-24, -13], [24, -13], [24, 13], [-24, 13]]), null, { w: LT + 2, sharp: true });
    k.cutDot('K', -14, 0, 0); k.shape(ell(-14, 0, 4, 4, 8), 'K', { w: 1, line: false });
    k.stroke(R([[24, 0], [38, 6], [34, 22]]), LT - .5); k.dot('R', 34, 22, 5);
  });
}

// ───────────── 6. the count board (bảng đếm thẻ) of the villages: rows of ten boxes. filled[i] = boxes filled in row i. x0, y0 = top-left; width 392 ─────────────
export function board25(k, x0, y0, filled = [0, 0, 0], dim = false) {
  const rows = filled.length, w = 392, h = 38 + rows * 54;
  k.rect(x0, y0, x0 + w, y0 + h, null, { w: LW });
  k.rect(x0 + 8, y0 + 8, x0 + w - 8, y0 + h - 8, null, { w: LT - 1.4 });
  [x0 + 40, x0 + w - 40].forEach(x => k.rect(x - 9, y0 + h, x + 9, y0 + h + 70, 'G', { w: LT, sharp: true }));
  for (let r = 0; r < rows; r++) for (let i = 0; i < 10; i++) {
    const bx = x0 + 22 + i * 35, by = y0 + 22 + r * 54;
    k.rect(bx, by, bx + 28, by + 34, i < filled[r] ? 'K' : null, { w: LT - .4, sharp: true });
  }
  k.rect(x0 + 22 + 10 * 35 - 8, y0 + 14, x0 + 22 + 10 * 35 - 3, y0 + h - 14, 'R', { w: 1, sharp: true });    // the limit edge after the tenth box
}

// ───────────── 7. the courtyard of the teaser: a tray with food (mâm cỗ), the big empty rice pot on a hearth ─────────────
export function mam25(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-40, 0], [-30, -34], [30, -34], [40, 0]], 'G', { w: LT + 1, sharp: true });
    k.shape(ell(0, -44, 110, 30, 22), null, { w: LW });
    k.shape(ell(0, -44, 92, 22, 22), null, { w: LT - .6 });
    [[-48, -46, 'R'], [0, -52, 'K'], [48, -46, 'R'], [-20, -36, 'K'], [26, -38, 'R']].forEach(([x, y, f]) => k.shape(ell(x, y, 18, 8, 10), f, { w: LT - .4 }));
  });
}
export function noiCom25(k, cx, by, s, P = 0, { steam = true, fire = true } = {}) {
  k.at(cx, by, s, 1, () => {
    [-90, 90].forEach(x => k.shape([[x - 28, 0], [x + 28, 0], [x + 22, -48], [x - 22, -48]], 'G', { w: LT + 2, sharp: true }));
    if (fire) { const f = [0, 6, -5][P % 3]; k.shape([[-50, -4], [-44, -44 + f], [-18, -70], [0, -40 - f], [22, -76 + f], [50, -4]], 'R', { w: LT + 1, sharp: true }); k.shape([[-16, -4], [0, -34], [18, -4]], 'Y', { w: LT, sharp: true }); }
    k.shape([[-128, -70], ...q([-128, -70], [-150, -200], [-96, -250], 8).slice(1), ...q([-96, -250], [0, -270], [96, -250], 8).slice(1), ...q([96, -250], [150, -200], [128, -70], 8).slice(1)], 'K', { w: LW + 1 });
    k.shape(ell(0, -250, 100, 22, 22), null, { w: LW });                                // the open mouth: bare paper inside
    k.shape(ell(0, -240, 74, 10, 16), null, { w: LT - .6 });
    for (let i = 0; i < 5; i++) k.dot('K', -40 + i * 20, -236 + (i % 2) * 5, 2.6);    // the last few grains
    k.shape([[-136, -230], [-126, -250], [-110, -244], [-122, -222]], 'K', { w: LT, sharp: true });
    k.stroke(q([60, -330], [20, -280], [8, -244], 6), LT + 3);                          // the ladle
    k.shape(ell(8, -240, 16, 8, 10), 'K', { w: LT });
    if (steam) for (let i = 0; i < 2; i++) { const sw = [0, 6, -5][(P + i) % 3]; k.stroke(q([-30 + i * 60, -290], [-34 + i * 60 + sw, -330], [-26 + i * 60 - sw, -380 - (P % 3) * 4], 6), LT, { taper: [0, .7] }); }
  });
}

// ───────────── 8. back of the sheet: ink + teal ─────────────
// a user (người dùng): a round blank head on shoulders
export function user25(k, cx, cy, r = 30) {
  k.shape(ell(cx, cy - r * .9, r * .62, r * .62, 14), null, { w: LT + 2 });
  k.shape([[cx - r, cy + r * .9], [cx - r * .86, cy + r * .1], [cx + r * .86, cy + r * .1], [cx + r, cy + r * .9]], 'G', { w: LT + 2, sharp: true });
}
// the limiter (bộ giới hạn): a thick vertical wall with one slit; the slit sits at slitY0..slitY1. red = the one accent
export function wall25(k, cx, y0, y1, slitY0, slitY1, { red = false } = {}) {
  const f = red ? 'R' : null;
  k.rect(cx - 20, y0, cx + 20, slitY0, f, { w: LW, sharp: true });
  k.rect(cx - 20, slitY1, cx + 20, y1, f, { w: LW, sharp: true });
  [y0, y1].forEach(y => k.rect(cx - 30, y - (y === y0 ? 12 : 0), cx + 30, y + (y === y0 ? 0 : 12), 'K', { w: LT, sharp: true }));
}
// an arrow that stops at a wall: shaft with a short head, and a bar at the tip
export function stopArrow25(k, x0, y, x1, w = 8) {
  k.stroke([[x0, y], [x1, y]], w + 1, { taper: [0, 0] });
  k.stroke([[x1 + 1, y - 17], [x1 + 1, y + 17]], w + 3, { taper: [.1, .1] });
}
// a small machine (máy) with a counter window; tally = strokes written in the window; red = red frame on the counter
export function machine25(k, x0, y0, x1, y1, tally = 0, { red = false, cnt = true } = {}) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0 + 10, y0 + 10, x1 - 10, y0 + 40, 'G', { w: LT, sharp: true });
  [0, 1].forEach(i => k.stroke([[x0 + 20 + i * 24, y0 + 25], [x0 + 32 + i * 24, y0 + 25]], LT - 1));
  k.dot('K', x1 - 26, y0 + 25, 6);
  if (cnt) {
    k.rect(x0 + 18, y0 + 58, x1 - 18, y1 - 18, red ? null : null, { w: LT + 1 });
    for (let i = 0; i < tally; i++) k.stroke([[x0 + 40 + i * 20, y0 + 74], [x0 + 42 + i * 20, y1 - 34]], LT + 3, { taper: [.1, .1] });
  }
  k.rect(x0 - 8, y1, x1 + 8, y1 + 10, 'K', { w: LT, sharp: true });
}
// a double-headed dashed link between two points (synchronising)
export function syncLink25(k, x0, y0, x1, y1) {
  dashedInk(k, x0, y0, x1, y1, 6, 20, 14);
  [[x0, y0, x1, y1], [x1, y1, x0, y0]].forEach(([a, b, c, d]) => { const m = Math.hypot(c - a, d - b), ux = (c - a) / m, uy = (d - b) / m; k.shape([[a, b], [a + ux * 26 - uy * 12, b + uy * 26 + ux * 12], [a + ux * 26 + uy * 12, b + uy * 26 - ux * 12]], 'K', { w: LT - 1, sharp: true }); });
}

// ═════════════════════════════════════ ds26 "Hội làng không đủ cơm" ═════════════════════════════════════
// 9. food and the feast. Colour rules: yellow only in small things (nem rolls, the ground strip); teal for leaves / soup / roofs; red for mats, drum, fire; ink for pots.
// a rectangle with ALL four edges: the kit's sharp closed shapes lose the closing edge (the left one); repeating the first point draws it
export const box26 = (k, x0, y0, x1, y1, fill = null, o = {}) => k.shape([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], fill, { ...o, sharp: true });
const dashPoly26 = (k, pts, w = 5, dash = 18, gap = 12) => {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    for (let s = 0; s < m - 3; s += dash + gap) { const e = Math.min(m, s + dash); k.stroke([[a[0] + (b[0] - a[0]) * s / m, a[1] + (b[1] - a[1]) * s / m], [a[0] + (b[0] - a[0]) * e / m, a[1] + (b[1] - a[1]) * e / m]], w, { taper: [0, 0] }); }
  }
};
export { dashPoly26 };
// a bowl (bát): half-ellipse body with a foot ring; content 'rice' = a white mound of grains, 'soup' = teal surface, 'empty' = bare. (cx, cy) = centre of the rim
export function bowl26(k, cx, cy, r, content = 'empty', P = 0) {
  k.shape([[cx - r, cy], ...q([cx - r, cy], [cx - r * .8, cy + r * 1.05], [cx, cy + r * 1.1], 8).slice(1), ...q([cx, cy + r * 1.1], [cx + r * .8, cy + r * 1.05], [cx + r, cy], 8).slice(1)], null, { w: LT + 2 });
  k.stroke([[cx - r * .42, cy + r * 1.12], [cx + r * .42, cy + r * 1.12]], LT + 1.5);
  if (content === 'rice') {
    k.shape([[cx - r * .92, cy - 2], ...q([cx - r * .92, cy - 2], [cx, cy - r * 1.25], [cx + r * .92, cy - 2], 10).slice(1)], null, { w: LT + 1 });
    for (let i = 0; i < 7; i++) k.dot('K', cx - r * .5 + (i % 4) * r * .33 + (i > 3 ? r * .16 : 0), cy - r * (.25 + (i > 3 ? .55 : .1)), Math.max(2, r * .07));
  } else if (content === 'soup') {
    k.shape(ell(cx, cy, r, r * .26, 14), 'G', { w: LT + 1 });
    for (let i = 0; i < 2; i++) { const sw = [0, 5, -4][(P + i) % 3]; k.stroke(q([cx - r * .3 + i * r * .55, cy - r * .3], [cx - r * .3 + i * r * .55 + sw, cy - r * .8], [cx - r * .2 + i * r * .55 - sw, cy - r * 1.3], 6), LT, { taper: [0, .7] }); }
  } else { k.shape(ell(cx, cy, r, r * .26, 14), null, { w: LT + 1 }); }
}
// greens on a small plate (rau): a flat dish with a heap of teal leaves
export function rau26(k, cx, cy, r) {
  k.shape(ell(cx, cy + r * .25, r * 1.05, r * .3, 14), null, { w: LT + 1 });
  [[-.45, -.2, .5], [.1, -.5, .56], [.5, -.18, .5], [-.1, -.1, .5]].forEach(([dx, dy, rr], i) => { k.shape(ell(cx + dx * r, cy + dy * r, r * rr, r * rr * .62, 10, (i - 1.5) * .45), 'G', { w: LT }); });
}
// giò (a wrapped log, teal leaf with cords) and nem (rolls)
export function gio26(k, cx, cy, s = 1, ghost = false) {
  k.at(cx, cy, s, 1, () => {
    const body = [[-64, -17], [64, -17], [72, 0], [64, 17], [-64, 17], [-72, 0]];
    if (ghost === 'thin') { k.stroke([...body, body[0]], LT - 1.6, { taper: [0, 0] }); [-36, -6, 24].forEach(x => k.stroke([[x, -17], [x + 6, 17]], LT - 2.2)); return; }
    if (ghost) { dashPoly26(k, [...body, body[0]], 4, 14, 10); return; }
    k.shape(body, 'G', { w: LT + 2 });
    [-36, -6, 24].forEach(x => k.stroke([[x, -17], [x + 6, 17]], LT + 1)); k.shape(ell(-72, 0, 6, 17, 10), null, { w: LT });
  });
}
export function nem26(k, cx, cy, s = 1, ghost = false) {
  k.at(cx, cy, s, 1, () => {
    const roll = (x, y, ang) => {
      const body = [[-34, -11], [34, -11], [34, 11], [-34, 11]].map(([a, b]) => [x + a * Math.cos(ang) - b * Math.sin(ang), y + a * Math.sin(ang) + b * Math.cos(ang)]);
      if (ghost === 'thin') k.stroke([...body, body[0]], LT - 1.6, { taper: [0, 0] });
      else if (ghost) dashPoly26(k, [...body, body[0]], 4, 12, 9);
      else { k.shape(body, 'Y', { w: LT + 1, sharp: true }); k.shape(ell(x + 34 * Math.cos(ang), y + 34 * Math.sin(ang), 5, 11, 8, ang), null, { w: LT - 1 }); }
    };
    roll(-18, -14, -.06); roll(22, -10, .08); roll(2, 14, .0);
  });
}
// the tray of the feast (mâm): a pedestal, a wide rim; items = { rice, soup, rau, gio, nem } (booleans); ghost = dashed giò + nem that are missing. ~220 wide at s = 1
export function mam26(k, cx, by, s, items = {}, P = 0) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-40, 0], [-30, -34], [30, -34], [40, 0]], 'G', { w: LT + 1, sharp: true });
    k.shape(ell(0, -48, 118, 32, 22), null, { w: LW });
    k.shape(ell(0, -48, 98, 24, 22), null, { w: LT - .6 });
    if (items.rice) bowl26(k, -56, -58, 24, 'rice');
    if (items.soup) bowl26(k, 2, -52, 22, 'soup', P);
    if (items.rau) rau26(k, 58, -58, 24);
  });
  // gio26 / nem26 open their own frame (k.at does not nest): absolute coordinates
  if (items.gio) gio26(k, cx, by - 66 * s, .58 * s);
  if (items.nem) nem26(k, cx + 62 * s, by - 52 * s, .5 * s);
  if (items.ghost) { gio26(k, cx, by - 92 * s, .5 * s, true); nem26(k, cx + 78 * s, by - 78 * s, .45 * s, true); }
}
// a wooden table (bàn) with legs, for the side dishes before they are cut: x0..x1 top at y
export function ban26(k, x0, x1, y, h = 150) {
  [x0 + 22, x1 - 22].forEach(x => { box26(k, x - 9, y + 14, x + 9, y + h, 'K', { w: LT, sharp: true }); });
  box26(k, x0, y, x1, y + 16, null, { w: LW, sharp: true });
  k.stroke([[x0 + 22, y + h * .6], [x1 - 22, y + h * .6]], LT);
}

// ───────────── the village kitchen (bếp): two posts, a teal roof, a brick hearth. pot: 'empty' | 'water' | 'lid' | 'none'; smoke curls from the roof; ~420 wide, 420 tall at s = 1 ─────────────
export function pot26(k, cx, by, s, P = 0, { pot = 'empty', fire = true, steam = false } = {}) {
  k.at(cx, by, s, 1, () => {
    [-70, 70].forEach(x => k.shape([[x - 26, 0], [x + 26, 0], [x + 20, -42], [x - 20, -42]], 'G', { w: LT + 2, sharp: true }));
    if (fire) { const f = [0, 6, -5][P % 3]; k.shape([[-48, -4], [-42, -42 + f], [-16, -66], [0, -38 - f], [22, -72 + f], [48, -4]], 'R', { w: LT + 1, sharp: true }); k.shape([[-14, -4], [0, -32], [16, -4]], 'Y', { w: LT, sharp: true }); }
    if (pot === 'none') return;
    const top = -218;
    k.shape([[-98, -64], ...q([-98, -64], [-118, -150], [-80, top + 20], 8).slice(1), ...q([-80, top + 20], [0, top - 4], [80, top + 20], 8).slice(1), ...q([80, top + 20], [118, -150], [98, -64], 8).slice(1)], 'K', { w: LW + 1 });
    if (pot === 'lid') {
      k.shape([[-92, top + 8], ...q([-92, top + 8], [0, top - 70], [92, top + 8], 12).slice(1)], 'G', { w: LW });
      k.shape(ell(0, top - 52, 14, 10, 8), 'K', { w: LT });
      for (let i = 0; i < 2; i++) k.cut('G', q([-46 + i * 54, top - 6], [-30 + i * 54, top - 42], [-8 + i * 54, top - 10], 6), 2.6);
    } else {
      k.shape(ell(0, top + 14, 78, 17, 20), pot === 'water' ? 'G' : null, { w: LW });
      if (pot === 'empty') { for (let i = 0; i < 4; i++) k.dot('K', -22 + i * 15, top + 16 + (i % 2) * 4, 2.6); k.stroke(q([44, top - 70], [20, top - 26], [8, top + 12], 6), LT + 3); k.shape(ell(8, top + 14, 13, 6, 10), 'K', { w: LT }); }
      else { for (let i = 0; i < 6; i++) k.cut('G', [[-48 + i * 19, top + 12], [-40 + i * 19, top + 18]], 2.4); }
    }
    if (steam) for (let i = 0; i < 3; i++) { const sw = [0, 7, -6][(P + i) % 3]; k.stroke(q([-40 + i * 40, top - 84], [-48 + i * 40 + sw, top - 128], [-36 + i * 40 - sw, top - 176 - (P % 3) * 4], 6), LT + 1, { taper: [0, .7] }); }
  });
}
export function bep26(k, cx, by, s, P = 0, { pot = 'empty', fire = true, steam = false, smoke = true, roof = true } = {}) {
  k.at(cx, by, s, 1, () => {
    if (roof) {
      [-170, 170].forEach(x => box26(k, x - 11, -360, x + 11, 0, 'K', { w: LT, sharp: true }));
      k.shape([[-228, -352], [-170, -460], [170, -460], [228, -352]], 'G', { w: LW, sharp: true });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -176 + i * 44 + (r % 2) * 22; k.cut('G', q([x - 14, -400 + r * 18], [x, -414 + r * 18], [x + 14, -400 + r * 18], 4), 2.6); }
      box26(k, -236, -364, 236, -350, 'K', { w: LT, sharp: true });
    }
    if (smoke) for (let i = 0; i < 3; i++) { const sw = [0, 10, -8][(P + i) % 3]; k.stroke(q([-60 + i * 56, -470], [-70 + i * 56 + sw, -520], [-48 + i * 56 - sw, -580 - ((P + i) % 3) * 6], 6), LT + 3, { taper: [0, .8] }); }
  });
  pot26(k, cx, by - 4 * s, s, P, { pot, fire, steam });   // pot26 opens its own frame (k.at does not nest)
}

// ───────────── the festival drum (trống hội) on a stand, two sticks. ~250 wide, 250 tall ─────────────
export function trong26(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    [-1, 1].forEach(sd => { k.stroke([[sd * 70, -150], [sd * 120, 0]], LT + 6, { taper: [.1, .1] }); k.stroke([[sd * 40, -150], [sd * 8, 0]], LT + 6, { taper: [.1, .1] }); });
    k.shape([[-96, -150], ...q([-96, -150], [-124, -220], [-96, -290], 8).slice(1), ...q([-96, -290], [0, -312], [96, -290], 8).slice(1), ...q([96, -290], [124, -220], [96, -150], 8).slice(1), ...q([96, -150], [0, -130], [-96, -150], 8).slice(1)], 'R', { w: LW });
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) k.dot('K', -78 + i * 26, -164 - r * 118 + (i % 2) * 3, 4.4);
    k.shape(ell(0, -291, 96, 22, 20), null, { w: LW });
    k.shape(ell(0, -291, 62, 13, 16), null, { w: LT - .6 });
    k.stroke([[150, -250], [120, -320]], LT + 4, { taper: [.1, .1] }); k.stroke([[176, -246], [138, -316]], LT + 4, { taper: [.1, .1] }); k.dot('K', 120, -322, 8); k.dot('K', 138, -318, 8);
  });
}
// a walking stick (gậy tre) with a crook: stands beside a figure; hand at height h
export function gay26(k, x, by, h, dir = 1) {
  k.stroke([[x, by], [x + dir * 4, by - h + 24]], LT + 5, { taper: [.2, .1] });
  k.stroke(q([x + dir * 4, by - h + 24], [x + dir * 6, by - h - 8], [x + dir * 34, by - h + 4], 8), LT + 5, { taper: [0, .5] });
  [.3, .6].forEach(u => k.stroke([[x - 7 + dir * 4 * u, by - h * u], [x + 7 + dir * 4 * u, by - h * u - 3]], LT + 1));
}
// the tea set (ấm chè + a small bowl with steam) on the ground
export function tea26(k, cx, by, s, P = 0) {
  k.at(cx, by, s, 1, () => {
    k.shape(ell(0, -42, 46, 36, 14), null, { w: LT + 2 });
    k.shape([[-20, -80], [20, -80], [14, -70], [-14, -70]], 'G', { w: LT, sharp: true });
    k.stroke(q([42, -48], [78, -66], [46, -70], 6), LT + 2); k.stroke(q([-44, -46], [-82, -26], [-56, -18], 6), LT + 2);
    bowl26(k, 112, -22, 22, 'soup', P);
  });
}

// ───────────── the grain store (kho lương) with an open door: paper walls with plank strokes, a teal tiled roof, sacks inside; the door leaf swung open to one side ─────────────
export function kho26(k, cx, by, s, open = 1) {
  k.at(cx, by, s, 1, () => {
    box26(k, -170, -214, 170, 0, null, { w: LW });
    for (let i = 0; i < 11; i++) if (Math.abs(-150 + i * 30) > 80) k.stroke([[-150 + i * 30, -204], [-150 + i * 30, -10]], LT - .6, { taper: [.2, .2] });
    k.shape([[-226, -210], [-166, -310], [166, -310], [226, -210], [198, -196], [-198, -196]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -168 + i * 42 + (r % 2) * 21; k.cut('G', q([x - 14, -262 + r * 17], [x, -276 + r * 17], [x + 14, -262 + r * 17], 4), 2.6); }
    box26(k, -176, -322, 176, -310, 'K', { w: LT });
    box26(k, -190, -2, 190, 10, 'K', { w: LT });
    // the doorway: bare paper, sacks stacked inside, a dark lintel
    box26(k, -70, -176, 70, 0, null, { w: LW, sharp: true });
    box26(k, -76, -190, 76, -176, 'K', { w: LT, sharp: true });
    const sk = (x, y) => { k.shape([[x - 24, y], [x - 28, y - 34], [x - 14, y - 58], [x + 14, y - 58], [x + 28, y - 34], [x + 24, y]], null, { w: LT + 1 }); k.stroke([[x - 13, y - 54], [x + 13, y - 54]], LT + 1); k.dot('R', x, y - 58, 4); };
    [-40, 8, 56].forEach(x => sk(x, -2)); [-16, 32].forEach(x => sk(x, -60));
    // the door leaf, swung open on the right hinge (a narrow dark slab drawn in perspective)
    if (open > 0) { const w = 70 * (1 - .5 * open); k.shape([[70, -176], [70 + w * .3 + 28 * open, -168], [70 + w * .3 + 28 * open, -8], [70, 0]], 'K', { w: LT + 1, sharp: true }); }
    else box26(k, -70, -176, 70, 0, 'K', { w: LW, sharp: true });
  });
}

// ═══ 10. back of the sheet (ink + teal + ONE red accent) ═══
// an application window: a frame with a title bar and three dots
export function appWin26(k, x0, y0, x1, y1, bar = 52, fill = null) {
  box26(k, x0, y0, x1, y1, fill, { w: LW });
  box26(k, x0, y0, x1, y0 + bar, 'G', { w: LT + 1, sharp: true });
  for (let i = 0; i < 3; i++) k.dot('K', x0 + 30 + i * 30, y0 + bar / 2, 7);
}
// a tile (ô) of the application. kind: 'gio' | 'nem' | 'com'. on = solid (core tiles are teal), off = dashed frame + thin ghost icon. The word is set in main.js.
export function tile26(k, x0, y0, x1, y1, kind, { on = true, core = false, ix: ixIn = null, sc = 1 } = {}) {
  const cy = (y0 + y1) / 2, ix = ixIn ?? x0 + 76;
  if (on) box26(k, x0, y0, x1, y1, core ? 'G' : null, { w: LW, sharp: true });
  else { dashPoly26(k, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], 5, 20, 14); }
  if (kind === 'gio') gio26(k, ix, cy, .86 * sc, on ? false : 'thin');
  else if (kind === 'nem') nem26(k, ix, cy, .86 * sc, on ? false : 'thin');
  else if (on) { k.shape(ell(ix, cy + 6 * sc, 50 * sc, 50 * sc, 16), null, { w: LT + 2 }); bowl26(k, ix, cy - 6 * sc, 40 * sc, 'rice'); }
  else bowl26(k, ix, cy - 6 * sc, 40 * sc, 'empty');
}
// a document with text lines: full lines solid, the rest dashed (an answer that is less complete)
export function doc26(k, x0, y0, x1, y1, full = 4, solid = 4) {
  box26(k, x0, y0, x1, y1, null, { w: LW });
  const gap = (y1 - y0 - 40) / full;
  for (let i = 0; i < full; i++) { const y = y0 + 28 + i * gap; if (i < solid) k.stroke([[x0 + 22, y], [x1 - 22 - (i % 2) * 30, y]], LT + 3); else dashPoly26(k, [[x0 + 22, y], [x1 - 22 - (i % 2) * 30, y]], 5, 14, 10); }
}
// a person (người): a round head and shoulders; kind 'hat' adds a conical hat (guest), 'elder' a stick, 'maker' a pen
export function person26(k, cx, cy, r, kind = 'plain') {
  user25(k, cx, cy, r);
  if (kind === 'hat') k.shape([[cx - r * .95, cy - r * 1.18], [cx, cy - r * 2.05], [cx + r * .95, cy - r * 1.18]], 'G', { w: LT + 2, sharp: true });
  if (kind === 'elder') { k.stroke([[cx + r * 1.3, cy + r * .9], [cx + r * 1.3, cy - r * .6]], LT + 4); k.stroke(q([cx + r * 1.3, cy - r * .6], [cx + r * 1.3, cy - r * 1.0], [cx + r * .95, cy - r * .9], 5), LT + 4); }
}
// the load gauge: a tall bar filled from the bottom to `level` (0..1); a dashed line at `mark`
export function gauge26(k, x0, y0, x1, y1, level = .9, mark = .84) {
  box26(k, x0, y0, x1, y1, null, { w: LW });
  const fy = y1 - (y1 - y0) * level;
  box26(k, x0 + 6, fy, x1 - 6, y1 - 6, 'G', { w: LT - 1, sharp: true });
  const my = y1 - (y1 - y0) * mark; dashPoly26(k, [[x0 - 18, my], [x1 + 18, my]], 5, 12, 8);
}
// a hump of demand over time: a smooth bell from x0 to x1, base y, peak height h; f = how much of it is drawn (0..1)
export function hump26(k, x0, x1, yb, h, f = 1) {
  const n = Math.max(2, Math.round(f * 40)), pts = [];
  for (let i = 0; i <= n; i++) { const u = i / 40, x = x0 + (x1 - x0) * u, g = Math.exp(-Math.pow((u - .5) / .2, 2)); pts.push([x, yb - h * g]); }
  k.stroke(pts, LT + 5, { taper: [0, 0] });
}
// a ghost (not yet ready) server in dashes: same footprint as serverBox
export function serverGhost26(k, x0, y0, x1, y1) {
  dashPoly26(k, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], 5, 20, 14);
  const n = 3, h = (y1 - y0 - 24) / n;
  for (let i = 0; i < n; i++) { const y = y0 + 12 + i * h; dashPoly26(k, [[x0 + 16, y + h * .3], [x0 + (x1 - x0) * .55, y + h * .3]], 4, 12, 9); }
}

// a server in ink with all four edges: a box with drawers and lamps, a base (same drawing as serverBox of props8)
export function server26(k, x0, y0, x1, y1) {
  box26(k, x0, y0, x1, y1, null, { w: LW });
  const n = 3, h = (y1 - y0 - 24) / n;
  for (let i = 0; i < n; i++) { const y = y0 + 12 + i * h; box26(k, x0 + 16, y, x1 - 16, y + h - 10, null, { w: LT }); box26(k, x0 + 32, y + h * .3, x0 + (x1 - x0) * .55, y + h * .6, null, { w: LT - 1 }); k.dot('K', x1 - 38, y + (h - 10) / 2, 7); }
  box26(k, x0 - 10, y1, x1 + 10, y1 + 10, 'K', { w: LT });
}

// an open ledger (sổ): two pages with ruled lines and a red spine
export function book26(k, x0, y0, x1, y1) {
  const mx = (x0 + x1) / 2;
  box26(k, x0, y0, mx, y1, null, { w: LW }); box26(k, mx, y0, x1, y1, null, { w: LW });
  box26(k, mx - 9, y0 - 5, mx + 9, y1 + 5, 'R', { w: LW - 1 });
  for (let i = 0; i < 4; i++) { const y = y0 + 20 + i * ((y1 - y0 - 34) / 3); k.stroke([[x0 + 14, y], [mx - 22, y]], LT); k.stroke([[mx + 22, y], [x1 - 14, y]], LT); }
}
