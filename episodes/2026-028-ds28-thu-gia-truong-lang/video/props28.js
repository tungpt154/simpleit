// Props for ds28 "Thư giả của trưởng làng": the ds25 props (gate, stall, user icon, wall, arrows...) + the new ones from section 9 down. No lettering: words are set by main.js.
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

// ═════════════════════════ 9. ds28: letters, seals, keys ═════════════════════════
import { dashedRect13, bigX13 } from './props13.js';
const wob = (i, r) => ((i * 7 + r * 5) % 5);
export const putO = (k, who, cx, by, s, dir = 1, opt = {}) => { k.opt = opt; CAST[who].draw(k, cx, by, s, dir); k.opt = {}; };

// an open letter on two rollers (hook): rows of identical brush strokes (no lettering). w x h, centre (cx, cy)
export function scroll28(k, cx, cy, w, h, { tilt = 0 } = {}) {
  const x0 = cx - w / 2, y0 = cy - h / 2, R = pts => tilt ? rotP(pts, cx, cy, tilt) : pts;
  k.shape(R([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]]), null, { w: LW, sharp: true });
  [y0 - 16, y0 + h].forEach(y => k.shape(R([[x0 - 20, y], [x0 + w + 20, y], [x0 + w + 20, y + 16], [x0 - 20, y + 16]]), 'G', { w: LT + 1, sharp: true }));
  const rows = 6;
  for (let r = 0; r < rows; r++) {
    const yy = y0 + 40 + r * (h - 80) / (rows - 1); let x = x0 + 26, i = 0;
    while (x < x0 + w - 40) { const e = Math.min(x + 26 + wob(i, r) * 9, x0 + w - 28); k.stroke(R(q([x, yy], [(x + e) / 2, yy + ((i + r) % 2 ? -8 : 8)], [e, yy], 4)), LT + 1, { taper: [.25, .25] }); x = e + 14; i++; }
  }
}
// a seal imprint (red square): kind 'ok' = roof + two posts (as the series seal), 'bad' = ring + cross (a different seal)
export function imprint28(k, cx, cy, a = 60, kind = 'ok', fill = 'R') {
  const h = a / 2, u = a / 60;
  k.shape([[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], fill, { w: LT, sharp: true });
  if (kind === 'ok') {
    k.cut(fill, [[cx - 21 * u, cy - 4 * u], [cx, cy - 22 * u], [cx + 21 * u, cy - 4 * u]], 3.2 * u); k.cut(fill, [[cx - 24 * u, cy - 4 * u], [cx + 24 * u, cy - 4 * u]], 3.2 * u);
    k.cut(fill, [[cx - 13 * u, cy], [cx - 13 * u, cy + 22 * u]], 3.4 * u); k.cut(fill, [[cx + 13 * u, cy], [cx + 13 * u, cy + 22 * u]], 3.4 * u);
  } else {
    k.cut(fill, ell(cx, cy, 20 * u, 20 * u, 14).concat([ell(cx, cy, 20 * u, 20 * u, 14)[0]]), 3.4 * u);
    k.cut(fill, [[cx - 14 * u, cy - 14 * u], [cx + 14 * u, cy + 14 * u]], 3.2 * u); k.cut(fill, [[cx + 14 * u, cy - 14 * u], [cx - 14 * u, cy + 14 * u]], 3.2 * u);
  }
}
// the physical seal (con dấu): a red square face under a short black handle; stands on y = by
export function sealStamp28(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-34, -40], [34, -40], [34, 0], [-34, 0]], 'R', { w: LT + 1, sharp: true });
    k.cut('R', [[-18, -22], [0, -34], [18, -22]], 3); k.cut('R', [[-18, -22], [18, -22]], 3); k.cut('R', [[-10, -22], [-10, -8]], 3); k.cut('R', [[10, -22], [10, -8]], 3);
    k.shape([[-14, -44], [14, -44], [10, -96], [-10, -96]], 'K', { w: LT, sharp: true });
    k.shape(ell(0, -102, 22, 10, 12), 'K', { w: LT });
  });
}
// a wooden box (hộp gỗ) for the seal: teal lid; open = lid hinged up at the back, the seal inside
export function sealBox28(k, cx, by, s, open = true, seal = true) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-110, -110], [110, -110], [110, 0], [-110, 0]], null, { w: LW, sharp: true });
    for (let i = 1; i < 5; i++) k.stroke([[-110 + i * 44, -104], [-110 + i * 44, -6]], LT - 1.4);
    k.rect(-110, -66, 110, -52, 'K', { w: LT, sharp: true });
    if (seal && open) { k.shape([[-44, -110], [44, -110], [44, -76], [-44, -76]], 'R', { w: LT, sharp: true }); k.cut('R', [[-24, -90], [0, -104], [24, -90]], 3); k.cut('R', [[-24, -90], [24, -90]], 3); }
    if (open) k.shape([[-116, -118], [116, -118], [100, -230], [-100, -230]], 'G', { w: LW - 1, sharp: true });
    else { k.shape([[-120, -112], [120, -112], [120, -150], [-120, -150]], 'G', { w: LW - 1, sharp: true }); k.rect(-18, -122, 18, -104, 'K', { w: LT, sharp: true }); }
  });
}
// the sample board of the seal (mẫu dấu): two posts, a board carrying the seal imprint
export function boardSeal28(k, cx, by, s, { red = true } = {}) {
  k.at(cx, by, s, 1, () => {
    [-92, 92].forEach(x => k.rect(x - 9, -250, x + 9, 0, 'G', { w: LT + 1, sharp: true }));
    k.shape([[-130, -330], [130, -330], [130, -170], [-130, -170]], null, { w: LW, sharp: true });
    k.rect(-118, -318, 118, -182, null, { w: LT - 1.2 });
    imprint28(k, 0, -250, 84, 'ok', red ? 'R' : 'K');
  });
}
// a flat letter with a seal imprint in the corner (kind ok | bad | none); rows of brush marks
export function letterSeal28(k, cx, cy, w, h, kind = 'ok', rows = 3, rot = 0, fill = 'R', aMax = null) {
  const x0 = cx - w / 2, y0 = cy - h / 2, R = pts => rot ? rotP(pts, cx, cy, rot) : pts;
  k.shape(R([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]]), null, { w: LT + 2, sharp: true });
  for (let r = 0; r < rows; r++) { const yy = y0 + 20 + r * 22; k.stroke(R(q([x0 + 14, yy], [cx - 6, yy + (r % 2 ? -4 : 4)], [x0 + w - 22 - (r === rows - 1 ? 40 : 0), yy], 4)), LT - .4, { taper: [.2, .2] }); }
  if (kind !== 'none') { const a = aMax || Math.min(46, h * .5); const [[X, Y]] = R([[x0 + w - a / 2 - 10, y0 + h - a / 2 - 8]]); imprint28(k, X, Y, a, kind, fill); }
}
// a key (khoá): ring on the left, shaft, two teeth; fill 'G' = private (solid), null = public (outline); rot in radians; s scales
export function key28(k, cx, cy, s = 1, { fill = 'G', rot = 0 } = {}) {
  const R = pts => rot ? rotP(pts, 0, 0, rot) : pts;
  k.at(cx, cy, s, 1, () => {
    k.shape(R(ell(-62, 0, 36, 36, 16)), fill, { w: LW - 1 });
    k.shape(R(ell(-62, 0, 14, 14, 10)), null, { w: LT });
    k.shape(R([[-28, -9], [92, -9], [92, 9], [-28, 9]]), fill, { w: LW - 1, sharp: true });
    k.shape(R([[56, 9], [72, 9], [72, 34], [56, 34]]), fill, { w: LT + 1, sharp: true });
    k.shape(R([[78, 9], [92, 9], [92, 26], [78, 26]]), fill, { w: LT + 1, sharp: true });
  });
}
// the signature strip: a band of marks (no meaning) under or beside a letter. fill 'G' (teal), 'R' (mismatch) ; ghost = dashed outline only
export function strip28(k, x0, y0, x1, y1, { fill = 'G', ghost = false } = {}) {
  if (ghost) { dashedRect13(k, x0, y0, x1, y1, 5, 16, 12); return; }
  k.rect(x0, y0, x1, y1, fill, { w: LT + 1 });
  for (let x = x0 + 14, i = 0; x < x1 - 8; x += 15, i++) k.cut(fill, [[x, y0 + 8 + (i % 3) * 3], [x, y1 - 8 - ((i + 1) % 2) * 5]], 3.4);
}
// a letter of the back diagrams: frame, rows of strokes (fractions of the width); edit = index of a row that was changed (shorter, plus a mark); cover = rows blotted out by ink
export function letter28(k, x0, y0, x1, y1, { rows = [1, .85, 1, .7, .95], edit = -1, cover = false } = {}) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  const w = x1 - x0, n = rows.length;
  rows.forEach((f, i) => {
    const y = y0 + 34 + i * (y1 - y0 - 68) / Math.max(1, n - 1), len = (w - 48) * f;
    if (i === edit) { k.stroke([[x0 + 24, y], [x0 + 24 + len * .45, y]], LT + 1.5, { taper: [.2, .2] }); k.stroke([[x0 + 24 + len * .55, y], [x0 + 24 + len * .8, y]], LT + 1.5, { taper: [.2, .2] }); k.dot('K', x0 + 24 + len * .5, y - 12, 4); }
    else k.stroke([[x0 + 24, y], [x0 + 24 + len, y]], LT + 1.5, { taper: [.2, .2] });
  });
  if (cover) rows.forEach((f, i) => { const y = y0 + 34 + i * (y1 - y0 - 68) / Math.max(1, n - 1); k.rect(x0 + 10, y - 17, x1 - 10, y + 17, 'K', { w: 1, sharp: true }); });
}
// hash bars: the short digest (marks of different heights, no meaning)
export function hashBars28(k, x0, y0, x1, y1) {
  const n = 9, w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const hh = (y1 - y0) * [.5, .9, .65, 1, .4, .8, .55, .95, .7][i]; k.rect(x0 + i * w + 4, y1 - hh, x0 + (i + 1) * w - 4, y1, 'K', { w: 1, sharp: true }); }
}
// a circle with a tick (red = the one accent)
export function tick28(k, cx, cy, r = 36, red = false) {
  k.shape(ell(cx, cy, r, r, 18), null, { w: LT + 2 });
  const p = [[cx - r * .5, cy + r * .02], [cx - r * .12, cy + r * .44], [cx + r * .56, cy - r * .42]];
  if (red) thickPoly(k, p, 11, 'R'); else k.stroke(p, LT + 4, { taper: [.1, .1] });
}
// a roofed board (the village house's notice board): teal roof, two posts, a hanging board with an ink imprint
export function roofBoard28(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    [-90, 90].forEach(x => k.rect(x - 8, -230, x + 8, 0, null, { w: LT + 1, sharp: true }));
    k.shape([[-136, -226], [-96, -290], [96, -290], [136, -226]], 'G', { w: LW, sharp: true });
    for (let i = 0; i < 4; i++) k.cut('G', q([-90 + i * 52, -250], [-90 + i * 52 + 14, -266], [-90 + i * 52 + 28, -250], 4), 2.4);
    k.rect(-70, -214, 70, -92, null, { w: LW - 1 });
    imprint28(k, 0, -153, 62, 'ok', 'K');
  });
}
// a cart with sacks (xe chở gạo): wooden bed, one big wheel, shafts; n sacks on top
export function cart28(k, cx, by, s = 1, n = 5) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-150, -120], [150, -120], [130, -70], [-130, -70]], null, { w: LT + 2.5, sharp: true });
    for (let i = 1; i < 6; i++) k.stroke([[-150 + i * 50 + 6, -116], [-130 + i * 43 + 4, -74]], LT - 1.5);
    k.stroke([[130, -96], [300, -60]], LT + 3); k.stroke([[110, -80], [290, -34]], LT + 3);
    k.shape(ell(-20, -40, 54, 54, 20), 'K', { w: LT + 2 }); k.cut('K', [[-20, -88], [-20, 8]], 2.8); k.cut('K', [[-68, -40], [28, -40]], 2.8); k.cut('K', [[-54, -74], [14, -6]], 2.6); k.cut('K', [[-54, -6], [14, -74]], 2.6);
    k.shape(ell(-20, -40, 12, 12, 8), null, { w: LT });
  });
  for (let i = 0; i < n; i++) sack25(k, cx + (-110 + (i % 3) * 100) * s, by - (124 + (i > 2 ? 76 : 0)) * s, .52 * s, 0, false);
}
// a village gate with luỹ tre posts could be reused from gateCho25; here: a short bamboo hedge
export function hedge28(k, x0, x1, by, seed = 3) { for (let x = x0; x < x1; x += 30) { const top = by - 150 - ((x * 7 + seed) % 30); k.shape([[x - 11, by], [x - 11, top + 12], [x, top], [x + 11, top + 12], [x + 11, by]], 'G', { w: LT + .5, sharp: true }); } k.stroke([[x0 - 12, by - 60], [x1 + 12, by - 60]], LT + 1.5); }
export { bigX13 };
