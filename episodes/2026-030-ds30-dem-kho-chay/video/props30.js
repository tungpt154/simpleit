// Props for ds30 "Đêm kho lương cháy" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth, the cast colours (cast.js) and the small core of a flame; roofs teal; the back of the sheet is ink + teal + ONE thin red accent at a time;
// the sky of the night scenes is a flat black block. Counts are pictures, never digits, except where the script says them (ten days, three days). No product names.
// First part: pieces carried over from ds25 (put, sack, stall, tube25, tok25, user25 …). Second part (from "ds30 additions"): new for ds30.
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

// ═════════════════════════════════════ ds30 additions ═════════════════════════════════════
import { mulberry } from '/core/lib.js';
import { FR } from './print.js';
import { drawCourier } from './cast.js';
import { thickBook, slimArrow, miniBridge, serverBox } from './props8.js';
import { fireOnBook, burntBook, bookInk, dbBox, ledgerLines, slotY, LEDGER_SLOTS, miniRoof } from './props9.js';
import { khoLuong13, redRing13, dashedRect13 } from './props13.js';
import { dinh } from './common.js';
import { hourglass, miniRoof10, miniHouse, signBoard10 } from './props10.js';

// ───────────── the night: a flat black block of sky with stars and a crescent moon cut out of it ─────────────
export function nightSky30(k, y0 = 470, y1 = 1010) {
  k.rect(FR.x0 + 8, y0, FR.x1 - 8, y1, 'K', { w: LT });
  const R = mulberry(31);
  for (let i = 0; i < 24; i++) k.cutDot('K', 90 + R() * 840, y0 + 24 + R() * (y1 - y0 - 50), 2.6 + R() * 3);
  k.shape(ell(480, y0 + 70, 40, 40, 24), null, { w: LT + 1 });                // the moon: bare paper cut out of the black
  k.shape(ell(498, y0 + 60, 36, 36, 24), 'K', { w: 1, line: false });         // the bite of the crescent
}

// ───────────── the grain store (kho lương) and the communal hall (gian đình), intact or burnt out ─────────────
export const khoIntact30 = (k, cx, by, s) => khoLuong13(k, cx, by, s);
export const dinhIntact30 = (k, cx, by, s) => k.at(cx, by, s, 1, () => dinh(k), 720, 1066);
// a burnt-out shell: black ragged walls, leaning charred rafters, rubble; smoke curls (P animates them)
export function khoRuin30(k, cx, by, s, P = 0) {
  k.at(cx, by, s, 1, () => {
    k.rect(-196, -4, 196, 10, 'K', { w: LT });
    k.shape([[-172, 0], [-172, -132], [-142, -98], [-120, -178], [-86, -100], [-52, -152], [-22, -86], [24, -134], [60, -72], [96, -162], [132, -102], [172, -140], [172, 0]], 'K', { w: LW, sharp: true });
    [[-110, -30, -70, -100], [-20, -20, 10, -80], [70, -30, 104, -96]].forEach(([a, b, c, d]) => k.cut('K', [[a, b], [c, d]], 3.4));
    k.stroke([[-206, -118], [-70, -262]], LT + 8, { taper: [.1, .1] }); k.stroke([[196, -96], [96, -244]], LT + 8, { taper: [.1, .1] });
    k.stroke([[-30, -150], [64, -240]], LT + 6, { taper: [.1, .1] });
    [[-134, -6, 30], [-40, -4, 26], [96, -6, 34]].forEach(([x, y, w], i) => k.shape(ell(x, y - 8, w, 12, 10), 'K', { w: LT, seed: i }));
  });
  smoke30(k, cx - 40 * s, by - 150 * s, s, P); smoke30(k, cx + 70 * s, by - 150 * s, s * .9, P + 1);
}
export function dinhRuin30(k, cx, by, s, P = 0) {
  k.at(cx, by, s, 1, () => {
    k.rect(-284, -56, 284, 0, null, { w: LW - 1 });
    [-240, -120, 0, 120, 240].forEach((x, i) => {
      const h = [128, 196, 112, 168, 120][i];
      k.rect(x - 13, -56 - h, x + 13, -56, 'R', { w: LT + 1 });
      k.shape([[x - 15, -56 - h], [x - 6, -56 - h - 22], [x + 2, -56 - h - 6], [x + 12, -56 - h - 26], [x + 15, -56 - h]], 'K', { w: LT, sharp: true });
    });
    k.shape([[-270, -56], [-270, -92], [-236, -76], [-196, -100], [-150, -70], [-100, -96], [-40, -66], [10, -92], [70, -64], [120, -90], [180, -62], [226, -88], [270, -70], [270, -56]], 'K', { w: LW, sharp: true });
    k.stroke([[-250, -250], [-110, -150]], LT + 7, { taper: [.1, .1] }); k.stroke([[260, -240], [150, -176]], LT + 7, { taper: [.1, .1] });
  });
  smoke30(k, cx - 60 * s, by - 180 * s, s, P); smoke30(k, cx + 100 * s, by - 170 * s, s * .9, P + 2);
}
export function smoke30(k, x, y, s, P = 0) {
  for (let i = 0; i < 2; i++) { const sw = [0, 9, -7][(P + i) % 3] * s; k.stroke(q([x + i * 26 * s, y], [x + i * 26 * s + sw, y - 70 * s], [x + i * 26 * s - sw, y - (150 + (P % 3) * 8) * s], 8), LT + 1, { taper: [0, .7] }); }
}
// flames along a roof: list of [x, y, s]; the first `n` are drawn (red tongues, yellow core only in the tongue itself)
export function roofFire30(k, spots, n, P = 0) { spots.slice(0, n).forEach(([x, y, s], i) => fireOnBook(k, x, y, s, P + i)); }

// ───────────── a lens (a round window with a thick border) that shows the book inside a building ─────────────
export function lens30(k, cx, cy, r) {
  k.shape(ell(cx, cy, r, r, 40), null, { w: LW + 1 });
  k.shape(ell(cx, cy, r - 12, r - 12, 36), null, { w: LT - 1.4 });
}
// the village book in a given state: 0 whole · 1 first flame · 2 burning, edge charred · 3 burning, half charred · 4 charred, smoking · 5 a heap of ash
//   (a ledger with a teal cover, a red spine, a paper label on the cover and a red tie, so it does not read as a screen)
const BURN30 = [
  [[135, -66], [112, -46], [124, -26], [102, -6], [120, 18], [98, 42], [135, 62]],
  [[135, -102], [74, -102], [96, -80], [84, -58], [108, -38], [88, -14], [112, 12], [90, 40], [114, 66], [96, 102], [135, 102]],
  [[135, -102], [40, -102], [62, -80], [50, -60], [80, -40], [60, -12], [86, 10], [62, 38], [92, 64], [66, 90], [86, 102], [135, 102]],
];
export function book30(k, cx, cy, s, st = 0, P = 0) {
  if (st >= 5) {
    const u = s * 1.7, by = cy + 96 * s * 1.0 + 14;
    k.shape([[cx - 150 * u, by], [cx - 112 * u, by - 40 * u], [cx - 52 * u, by - 70 * u], [cx + 8 * u, by - 46 * u], [cx + 66 * u, by - 76 * u], [cx + 118 * u, by - 38 * u], [cx + 152 * u, by]], 'K', { w: LW, sharp: true });
    k.at(cx - 4 * u, by - 70 * u, u, 1, () => {                                                                                                // the charred book on top of the heap: black, with the white edges of its leaves
      k.shape([[-64, -34], [58, -52], [70, 4], [-52, 24]], 'K', { w: LT, sharp: true });
      [[-48, -16, 52, -30], [-44, -2, 56, -16], [-40, 12, 60, -2]].forEach(([a, b, c, d]) => k.cut('K', [[a, b], [c, d]], 2.8));
    });
    k.shape([[cx + 36 * u, by - 40 * u], [cx + 86 * u, by - 62 * u], [cx + 92 * u, by - 36 * u], [cx + 50 * u, by - 24 * u]], 'G', { w: LT + 1, sharp: true });   // a scrap of the teal cover
    [[-96, -14], [-30, -28], [40, -22], [96, -16], [0, -50]].forEach(([dx, dy]) => k.cutDot('K', cx + dx * u, by + dy * u, 3.4));
    k.dot('R', cx + 70 * u, by - 62 * u, 4.4); k.dot('Y', cx - 20 * u, by - 16 * u, 3.6);
    smoke30(k, cx - 40 * u, by - 90 * u, s * 1.3, P); smoke30(k, cx + 60 * u, by - 96 * u, s * 1.1, P + 1);
    return;
  }
  thickBook(k, cx, cy, s);
  k.at(cx, cy, s, 1, () => {                                  // the label on the cover and the red tie
    k.rect(-52, -52, 90, 16, null, { w: LT + 2 });
    k.stroke([[-32, -30], [70, -30]], LT); k.stroke([[-32, -12], [54, -12]], LT); k.stroke([[-32, 6], [62, 6]], LT);
    k.rect(-6, 22, 18, 74, 'R', { w: LT - .5, sharp: true });
  });
  if (st >= 2) k.at(cx, cy, s, 1, () => k.shape(BURN30[Math.min(2, st - 2)], 'K', { w: LT, sharp: true }));
  if (st >= 4) smoke30(k, cx + 60 * s, cy - 100 * s, s * 1.2, P);
  const top = cy - 102 * s;
  if (st === 1) fireOnBook(k, cx + 50 * s, top + 4 * s, s * 1.5, P);
  if (st === 2) { fireOnBook(k, cx + 20 * s, top + 4 * s, s * 1.7, P); fireOnBook(k, cx + 86 * s, top + 8 * s, s * 1.4, P + 1); }
  if (st === 3) { fireOnBook(k, cx - 30 * s, top + 4 * s, s * 1.7, P + 1); fireOnBook(k, cx + 40 * s, top + 4 * s, s * 1.9, P); fireOnBook(k, cx + 100 * s, top + 8 * s, s * 1.4, P + 2); }
}

// ───────────── the alarm drum (trống) on a stand, a bucket (xô) ─────────────
export function trong30(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.stroke([[-70, 0], [-24, -92]], LT + 6, { taper: [.1, .1] }); k.stroke([[70, 0], [24, -92]], LT + 6, { taper: [.1, .1] });
    k.shape([[-92, -250], [-104, -190], [-92, -126], [92, -126], [104, -190], [92, -250]], 'R', { w: LW, sharp: true });
    for (let i = 0; i < 6; i++) k.cutDot('R', -72 + i * 29, -138, 3.6);
    for (let i = 0; i < 6; i++) k.cutDot('R', -72 + i * 29, -238, 3.6);
    k.stroke([[-96, -196], [96, -196]], LT, { taper: [.1, .1] });
    k.shape(ell(0, -250, 92, 26, 22), null, { w: LW });
    k.shape(ell(0, -250, 70, 16, 18), null, { w: LT - 1 });
  });
}
export function xo30(k, x, y, s = 1) {   // a wooden bucket held at the hip (x, y = bottom centre)
  k.at(x, y, s, 1, () => {
    k.shape([[-34, -50], [34, -50], [26, 0], [-26, 0]], 'G', { w: LT + 2, sharp: true });
    k.cut('G', [[-18, -44], [-14, -6]], 2.4); k.cut('G', [[0, -44], [0, -6]], 2.4); k.cut('G', [[18, -44], [14, -6]], 2.4);
    k.stroke(q([-30, -50], [0, -96], [30, -50], 8), LT);
    k.stroke([[-30, -34], [30, -34]], LT - .6);
  });
}
// a splash of water thrown at the fire (ink strokes + a few drops)
export function splash30(k, x0, y0, x1, y1, P = 0) {
  for (let i = 0; i < 3; i++) { const u = i / 2; k.stroke(q([x0, y0 - 10 + i * 10], [lerp(x0, x1, .5), Math.min(y0, y1) - 50 + i * 8 + P * 4], [lerp(x0, x1, .9 + u * .08), lerp(y0, y1, .8) + i * 12], 8), LT, { taper: [.1, .6] }); }
  [[.9, -8], [.96, 10], [1.02, 2]].forEach(([u, dy], i) => k.shape(ell(lerp(x0, x1, u), lerp(y0, y1, .8) + dy + P * 2, 5, 7, 8), null, { w: LT - 1.4 }));
}

// ───────────── the chest for the copy of the book (hòm sổ) ─────────────
export function hom30(k, cx, by, s, { open = false, book = false } = {}) {
  k.at(cx, by, s, 1, () => {
    if (open) {                                                  // the lid stands open at the back, then the body of the chest in front of it
      k.shape([[-92, -96], [92, -96], [74, -184], [-74, -184]], null, { w: LW, sharp: true });
      k.stroke([[-50, -160], [50, -160]], LT - .6); k.stroke([[-58, -136], [58, -136]], LT - .6);
      k.rect(-14, -122, 14, -98, 'R', { w: LT, sharp: true });
    }
    k.rect(-96, -90, 96, 0, null, { w: LW });
    for (let i = 1; i < 4; i++) k.stroke([[-96 + i * 48, -84], [-96 + i * 48, -6]], LT - 1.2);
    k.rect(-96, -90, -72, 0, 'K', { w: LT, sharp: true }); k.rect(72, -90, 96, 0, 'K', { w: LT, sharp: true });
    if (!open) {
      k.shape([[-104, -90], [104, -90], [90, -138], [-90, -138]], null, { w: LW, sharp: true });
      k.rect(-14, -102, 14, -78, 'R', { w: LT, sharp: true });
    }
  });
  if (open && book) thickBook(k, cx, by - 128 * s, .5 * s * 1.15);
}
// the villager who carries a chest on a shoulder pole (a small sack at the other end)
export function ganhHom30(k, cx, by, s, dir = 1) {
  put(k, 'danNonLa', cx, by, s, dir);
  k.at(cx, by, s, dir, () => {
    k.stroke([[-150, -246], [150, -246]], LT + 4, { taper: [.1, .1] });
    k.stroke([[-110, -246], [-110, -190]], LT - 1); k.stroke([[-60, -246], [-60, -190]], LT - 1);
    k.rect(-134, -190, -36, -118, null, { w: LT + 2 }); k.rect(-134, -190, -118, -118, 'K', { w: LT - 1 }); k.rect(-52, -190, -36, -118, 'K', { w: LT - 1 });
    k.stroke([[136, -246], [136, -190]], LT - 1);
    k.shape(ell(136, -160, 30, 36, 10), null, { w: LT + 2 });
  });
}
// a row of day boxes (the ten days of the rule): n boxes, `fill` of them teal; the boxes from `ghost` on are drawn dashed
export function days30(k, x0, y0, n, w, h, gap, fill = 0, ghost = 99) {
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (w + gap);
    if (i >= ghost) { dashedRect13(k, x, y0, x + w, y0 + h, 4, 10, 9); continue; }
    k.rect(x, y0, x + w, y0 + h, i < fill ? 'G' : null, { w: LT + 1 });
    if (i < fill) k.cut('G', [[x + 10, y0 + h - 12], [x + w / 2, y0 + 12], [x + w - 10, y0 + h - 12]], 3);
  }
}
// sweat drops by a head
export function sweat30(k, x, y, P = 0) { [[0, 0], [22, 12], [-4, 22]].forEach(([dx, dy], i) => k.shape(ell(x + dx, y + dy + ((P + i) % 3) * 3, 4.6, 7, 8), null, { w: LT - 1 })); }

// ───────────── the retrospective: one little framed print per episode ─────────────
export const CELL = { w: 250, h: 176 };
export function frame30(k, cx, cy) {
  k.rect(cx - CELL.w / 2, cy - CELL.h / 2, cx + CELL.w / 2, cy + CELL.h / 2, null, { w: LW - 1 });
  k.rect(cx - CELL.w / 2 + 7, cy - CELL.h / 2 + 7, cx + CELL.w / 2 - 7, cy + CELL.h / 2 - 7, null, { w: LT - 1.4 });
}
export function recapCell30(k, i, cx, cy, P = 0) {
  frame30(k, cx, cy);
  const by = cy + 74;
  switch (i) {
    case 0: k.opt = { scroll: true }; CAST.cuBa.draw(k, cx - 48, by, .34, 1); k.opt = {}; drawCourier('cam', k, cx + 62, by, .34, -1, 'run'); break;                                  // ds01: cụ Bá passes the news
    case 1: deskSet(k, cx, by + 4, .46, { n: [2, 1, 3, 1, 2], red: false, bands: false }); break;                                                                                         // ds02: the sorting desk
    case 2: mailbox(k, cx, by, .58, { n: 3 }); break;                                                                                                                                    // ds03: the mailbox
    case 3: thickBook(k, cx - 56, by - 52, .36); thickBook(k, cx + 56, by - 50, .36); elbow30(k, [[cx - 12, by - 52], [cx + 6, by - 52]], 6); break;                                      // ds09: the book and its copy
    case 4: [-82, 0, 82].forEach((dx, j) => { k.rect(cx + dx - 34, by - 110, cx + dx + 34, by - 14, j === 1 ? 'G' : null, { w: LT + 1 }); k.rect(cx + dx - 34, by - 110, cx + dx - 22, by - 14, 'R', { w: LT - 1, sharp: true }); k.stroke([[cx + dx - 10, by - 80], [cx + dx + 24, by - 80]], LT - 1); k.stroke([[cx + dx - 10, by - 56], [cx + dx + 24, by - 56]], LT - 1); }); break;   // ds14: a book per hamlet
    case 5: gateCho25(k, cx - 8, by, .3); signBoard10(k, cx + 2, by - 160, 128, 50, by - 186); break;                                                                                     // ds16: the price board at the market gate
    case 6: miniHouse(k, cx - 80, by - 84, 66, 'nha'); miniHouse(k, cx, by - 96, 84, 'dinh'); miniHouse(k, cx + 80, by - 84, 66, 'nha'); break;                                            // ds21: the trade quarters
    case 7: tube25(k, cx - 44, by, .44, { rows: 6 }); tok25(k, cx + 52, by - 66, 1.0, .2); tok25(k, cx + 60, by - 22, 1.0, -.2); break;                                                    // ds25: the bamboo tokens at the gate
    case 8: letterBox30(k, cx - 6, by - 56, 2.4); seal11(k, cx + 52, by - 96, 64, 1); break;                                                                                              // ds28: the seal
    case 9: put(k, 'thayPhuc', cx - 40, by, .34, 1); put(k, 'danNonLa', cx + 62, by, .3, -1); break;                                                                                     // ds29: thầy Phúc takes a pulse
    case 10: miniHouse(k, cx + 60, by - 120, 70, 'nha'); hom30(k, cx - 38, by, .62, { open: true, book: true }); break;                                                                  // ds30: the chest in the next village
  }
}
const miniHouse30 = (k, cx, y0, w, kind) => miniRoof10(k, cx, y0, w, kind);
const letterBox30 = (k, x, y, s) => { k.shape([[x - 20 * s, y - 14 * s], [x + 20 * s, y - 14 * s], [x + 20 * s, y + 14 * s], [x - 20 * s, y + 14 * s]], null, { w: LT + 1, sharp: true }); k.stroke([[x - 20 * s, y - 14 * s], [x, y + 2 * s], [x + 20 * s, y - 14 * s]], LT); };
import { deskSet, mailbox } from './props.js';
import { seal11 } from './props11.js';

// ───────────── the teaser: the village seen from above, roads to new villages, a line of carts ─────────────
export function roadPoly30(k, pts, w = 44) { thickPoly(k, pts, w, null); }
export const ROADS30 = [   // from the village (540, 1010) to the far villages; the width shrinks with the distance
  { pts: [[540, 960], [470, 880], [330, 800], [230, 700]], w: 44 },
  { pts: [[560, 940], [620, 860], [740, 780], [830, 690]], w: 44 },
  { pts: [[580, 1000], [700, 990], [800, 940], [880, 880]], w: 38 },
  { pts: [[520, 930], [540, 840], [520, 740], [540, 650]], w: 34 },
];
export const FARV30 = [[220, 650, 70], [840, 640, 70], [885, 840, 62], [545, 600, 56]];   // far villages: [x, y roof top, width]
export function cartAlong30(k, road, u, n, P = 0) {   // a handcart on a road at 0..1
  const pts = ROADS30[road].pts, seg = pts.length - 1, f = clamp(u) * seg, i = Math.min(seg - 1, Math.floor(f)), r = f - i;
  const x = lerp(pts[i][0], pts[i + 1][0], r), y = lerp(pts[i][1], pts[i + 1][1], r), sc = lerp(.5, .24, clamp(u));
  cart30(k, x, y, sc, n, P);
}
export function cart30(k, x, y, s, n = 2, P = 0) {
  k.at(x, y, s, 1, () => {
    k.shape([[-90, -100], [90, -100], [70, -34], [-70, -34]], null, { w: LW, sharp: true });
    for (let i = 1; i < 4; i++) k.stroke([[-90 + i * 45, -98], [-70 + i * 35, -36]], LT - 1.4);
    k.stroke([[60, -60], [190, -34]], LT + 4); k.stroke([[50, -46], [180, -4]], LT + 4);
    k.shape(ell(-50, -26, 34, 34, 16), 'K', { w: LT + 1 }); k.cut('K', [[-50, -52], [-50, 0]], 3); k.cut('K', [[-76, -26], [-24, -26]], 3);
    for (let i = 0; i < n; i++) { const bx = -48 + i * 44; k.shape([[bx - 22, -100], [bx + 22, -100], [bx + 26, -150], [bx - 26, -150]].map(([a, b]) => [a, b]), 'G', { w: LT + 1, sharp: true }); k.rect(bx - 14, -158, bx + 14, -148, 'R', { w: LT - 1, sharp: true }); }
  });
}

// ───────────── the back of the sheet: ink + teal + one red accent ─────────────
// the village book as a machine: a box (dbBox) with only the lines asked for (mask: array of booleans, false = line missing), state normal | lit | ghost
export function db30(k, x0, y0, x1, y1, { state = 'normal', mask = [1, 1, 1, 1, 1], icon = true } = {}) {
  if (state === 'ghost') return dbBox(k, x0, y0, x1, y1, { state: 'ghost' });
  dbBox(k, x0, y0, x1, y1, { state, n: 0, icon: false });
  if (icon) {                                                       // the village book, open: two pages, a spine, ruled lines
    const cx = (x0 + x1) / 2, cy = (y0 + slotY(y1, 0) - 14) / 2 + 4, u = (x1 - x0) / 270 * .86;
    k.at(cx, cy, u, 1, () => {
      k.shape([[-112, -52], [-6, -30], [-6, 70], [-112, 48]], null, { w: LW });
      k.shape([[112, -52], [6, -30], [6, 70], [112, 48]], null, { w: LW });
      k.stroke([[-118, 62], [-6, 86], [0, 88], [6, 86], [118, 62]], LT + 3);
      [-6, 14, 34].forEach(dy => { k.stroke([[-92, -22 + dy], [-26, -10 + dy]], LT - .6); k.stroke([[92, -22 + dy], [26, -10 + dy]], LT - .6); });
    });
  }
  mask.forEach((on, i) => { if (!on) return; const y = slotY(y1, i); k.stroke([[x0 + 22, y], [x0 + 22 + (x1 - x0 - 44) * [1, .78, 1, .88, .7, 1, .82][i], y]], LT - 1.4); });
}
export function redFlame30(k, x, y, s, P = 0) {   // a red flame without yellow (the back of the sheet keeps ink, teal and ONE red)
  const f = [0, 6, -5][P % 3];
  k.at(x, y, s, 1, () => {
    k.shape([[-44, 0], [-52, -60 + f], [-24, -40], [-16, -120], [6, -66 + f], [24, -150 + f], [44, -60], [58, -86], [48, 0]], 'R', { w: LT + 1, sharp: true });
    k.cut('R', [[-4, -8], [2, -52], [14, -8]], 3);
  });
}
// a small snapshot sheet of the book at one point in time: a page with ruled lines, a clock face in the corner
export function snap30(k, cx, cy, ang, s = 1) {
  k.rect(cx - 52 * s, cy - 62 * s, cx + 52 * s, cy + 62 * s, null, { w: LW - 1 });
  for (let i = 0; i < 3; i++) k.stroke([[cx - 36 * s, cy + (-10 + i * 20) * s], [cx + (36 - (i === 2 ? 20 : 0)) * s, cy + (-10 + i * 20) * s]], LT - 1);
  const r = 22 * s, ox = cx + 22 * s, oy = cy - 38 * s;
  k.shape(ell(ox, oy, r, r, 18), null, { w: LT + 1 });
  k.stroke([[ox, oy], [ox + Math.sin(ang) * r * .75, oy - Math.cos(ang) * r * .75]], LT + 1); k.stroke([[ox, oy], [ox + Math.sin(ang / 12) * r * .5, oy - Math.cos(ang / 12) * r * .5]], LT + 2);
}
// a timeline arrow with ticks: from x0 to x1 at y
export function axis30(k, x0, x1, y) {
  k.stroke([[x0, y], [x1 - 22, y]], LT + 4, { taper: [0, 0] });
  k.shape([[x1, y], [x1 - 34, y - 18], [x1 - 34, y + 18]], 'K', { w: LT, sharp: true });
}
// a horizontal bracket with end ticks and a stem: from x0 to x1, opening upwards at y (labels are set by main.js)
export function bracket30(k, x0, x1, y, w = 6) {
  k.stroke([[x0, y - 26], [x0, y], [x1, y], [x1, y - 26]], w, { taper: [0, 0] });
}
// a check mark in a circle, big, ink or red
export function bigCheck30(k, cx, cy, r = 40, fill = 'R') {
  thickPoly(k, [[cx - r * .6, cy + r * .05], [cx - r * .15, cy + r * .5], [cx + r * .7, cy - r * .5]], 28, fill);
}
// a strip of many thin ticks (a backup nearly every moment): n ticks from x0 to x1 at y, each h tall; `bad` = index of the damaged tick (red), `good` = the tick before it (teal check)
export function strip30(k, x0, x1, y, n, h, upto = n) {
  for (let i = 0; i < Math.min(n, upto); i++) { const x = lerp(x0, x1, i / (n - 1)); k.stroke([[x, y - h / 2], [x, y + h / 2]], LT + 1, { taper: [.1, .1] }); }
  k.stroke([[x0 - 14, y + h / 2 + 8], [x1 + 14, y + h / 2 + 8]], LT + 2);
}

// an arrow along a polyline: a thick stroke, then a solid head on the last segment
export function elbow30(k, pts, w = 8) {
  const n = pts.length, [x1, y1] = pts[n - 1], [x0, y0] = pts[n - 2], m = Math.hypot(x1 - x0, y1 - y0);
  const ux = (x1 - x0) / m, uy = (y1 - y0) / m, hl = 38;
  k.stroke([...pts.slice(0, n - 1), [x1 - ux * hl * .6, y1 - uy * hl * .6]], w + 1, { taper: [0, 0] });
  const nx = -uy, ny = ux;
  k.shape([[x1, y1], [x1 - ux * hl + nx * 17, y1 - uy * hl + ny * 17], [x1 - ux * hl - nx * 17, y1 - uy * hl - ny * 17]], 'K', { w: LT, sharp: true });
}
// the bamboo ring (luỹ tre) round a village seen from above, roofs without legs inside, an optional communal hall in the middle
export function villageTop30(k, cx, cy, rx, ry, roofs, hall = true) {
  k.shape(ell(cx, cy, rx, ry, 36), 'G', { w: LW });
  k.shape(ell(cx, cy, rx - 20, ry - 14, 32), null, { w: LT });
  for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; k.cut('G', [[cx + Math.cos(a) * (rx - 4), cy + Math.sin(a) * (ry - 3)], [cx + Math.cos(a) * (rx - 17), cy + Math.sin(a) * (ry - 12)]], 3); }
  roofs.forEach(([dx, dy, w]) => miniRoof10(k, cx + dx, cy + dy, w, 'nha'));
  if (hall) miniRoof10(k, cx, cy - ry * .55, rx * .7, 'dinh');
}

// a plain bridge seen from the side: planks (teal), a rail on posts, two piles into the water
export function bridge30(k, x0, x1, y) {
  k.rect(x0, y, x1, y + 22, null, { w: LW - 1, sharp: true });
  for (let x = x0 + 24; x < x1 - 10; x += 36) k.stroke([[x, y + 3], [x, y + 19]], LT - 1);
  for (let i = 0; i <= 5; i++) { const x = lerp(x0 + 10, x1 - 10, i / 5); k.stroke([[x, y], [x, y - 52]], LT + 1); }
  k.stroke([[x0 + 10, y - 52], [x1 - 10, y - 52]], LT + 3);
  [x0 + 60, x1 - 60].forEach(x => { k.rect(x - 10, y + 22, x + 10, y + 130, 'K', { w: LT, sharp: true }); });
}
